import * as T from 'three'

// Thin luminous diffusers are smaller than a pixel long before the end of
// the bridge. An opaque fragment at their centre is either full HDR or black.
// Integrate their projected size with a unit-area quadratic B-spline instead.
// The mesh is a unit quad. The original 3D dimensions stay in instanceMatrix.
const project=/* glsl */`
  uniform vec4 lampViewport;
  uniform float emittingSide;
  varying vec4 lampFootprint;
  varying float lensPower;
  #ifdef GRID_DIFFUSER
    varying vec2 lampAxis;
  #endif
  float det2(vec2 a,vec2 b){ return abs(a.x*b.y-a.y*b.x); }
  void diffuser(inout vec4 viewPos,inout vec4 clipPos){
    mat4 frame=modelViewMatrix*instanceMatrix;
    vec3 p=frame[3].xyz;
    lensPower=1.;
    // Avoid exploding perspective derivatives when a lamp passes the eye
    // outside the frustum. Long strips can still enter it through either end.
    vec3 bound=.5*(abs(frame[0].xyz)+abs(frame[1].xyz)+abs(frame[2].xyz));
    vec2 side=(abs(p.xy)-bound.xy)*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    if(p.z>-.05 || max(side.x,side.y)>(-p.z+bound.z)*1.08){
      clipPos=vec4(2.,2.,2.,1.);
      lampFootprint=vec4(0.);
      return;
    }
    vec2 viewport=lampViewport.zw;
    vec2 scale=-.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/p.z;
    vec3 u=frame[0].xyz,v=frame[1].xyz,w=frame[2].xyz;
    // A delineator recessed in concrete emits towards the road. Suppress
    // the filter's tail behind its backing, retaining the slight wrap of
    // the exposed glass edge at grazing angles in both camera passes.
    if(emittingSide!=0.){
      float facing=-emittingSide*dot(normalize(u),normalize(p));
      lensPower=smoothstep(-.14,.044,facing);
    }
    // Project the complete solid, including the side visible at grazing angles.
    vec2 x=scale*(u.xy-p.xy*(u.z/p.z));
    vec2 y=scale*(v.xy-p.xy*(v.z/p.z));
    vec2 z=scale*(w.xy-p.xy*(w.z/p.z));
    float area=det2(x,y)+det2(y,z)+det2(z,x);
    vec2 axis=length(v)>3.*max(length(u),length(w))?y:
             (length(w)>3.*max(length(u),length(v))?z:x);
    vec2 a=dot(axis,axis)>.0000001?normalize(axis):vec2(1.,0.);
    vec2 b=vec2(-a.y,a.x);
    float span=max(.0001,abs(dot(x,a))+abs(dot(y,a))+abs(dot(z,a)));
    vec2 radius=.5*vec2(span,area/span);
    #ifdef GRID_DIFFUSER
      lampAxis=a;
    #endif
    vec2 local=position.xy*2.*(radius+1.501);
    lampFootprint=vec4(local,radius);
    // Place the optical surface on the front of the lens, keeping the
    // original direction to its centre for each view and reflection.
    float face=.5*(abs(u.z)+abs(v.z)+abs(w.z));
    // A grazing-angle sample can otherwise hit the casing half a pixel
    // in front of the emitting face. Bound the support to the lens filter
    // and keep depth testing for independent objects in the foreground.
    float footprint=1./max(abs(scale.y),.001);
    float shift=min(.023,footprint/max(4.,max(abs(p.x),abs(p.y))));
    face+=min(2.8,-p.z*shift)*(1.-smoothstep(1.,3.,min(radius.x,radius.y)));
    viewPos=vec4(p*max(.2,1.+face/p.z),1.);
    clipPos=projectionMatrix*viewPos;
    clipPos.xy+=(a*local.x+b*local.y)*2./viewport*clipPos.w;
  }
`
const integrate=/* glsl */`
  varying vec4 lampFootprint;
  varying float lensPower;
  #ifdef GRID_DIFFUSER
    varying vec2 lampAxis;
  #endif
  // Integral from -infinity to t. The difference across both edges is
  // continuous even for a 0.05 pixel high lens crossing a sample centre.
  vec2 integratedLight(vec2 t){
    vec2 a=abs(t),k=max(1.5-a,0.);
    vec2 tail=mix(.5-.75*a+a*a*a/3.,k*k*k/6.,step(.5,a));
    return mix(tail,1.-tail,step(vec2(0.),t));
  }
  #ifdef GRID_DIFFUSER
    // The two 1D integrals below assume the sample grid is parallel to
    // the rectangle. Tiny diagonal filaments rotate through that grid on
    // the wheel. Integrate five sub-pixel emitters in screen axes so their
    // bilinear weights sum to one at *every* fractional pixel centre.
    float pointFlux(vec2 p){
      vec2 w=max(vec2(0.),1.-abs(p));
      return w.x*w.y;
    }
    float glowingLine(vec2 radii){
      vec2 q=lampFootprint.xy;
      vec2 offset=lampAxis*q.x+vec2(-lampAxis.y,lampAxis.x)*q.y;
      vec2 d=lampAxis*(.4*radii.x);
      float sum=pointFlux(offset)+pointFlux(offset-d)+pointFlux(offset+d)
        +pointFlux(offset-2.*d)+pointFlux(offset+2.*d);
      return sum*.8*radii.x*radii.y;
    }
  #endif
  float lampCoverage(){
    vec2 p=abs(lampFootprint.xy),r=lampFootprint.zw;
    vec2 coverage=integratedLight(r-p)-integratedLight(-r-p);
    float light=coverage.x*coverage.y;
    #ifdef GRID_DIFFUSER
      float weight=(1.-smoothstep(2.42,3.56,r.x))*(1.-smoothstep(.18,.395,r.y));
      light=mix(light,glowingLine(r),weight);
    #endif
    return lensPower*clamp(light,0.,1.);
  }
`

export function opticalLens(material){
  const viewport={value:new T.Vector4(0,0,1,1)}
  material.name='Road light • area filter'
  material.transparent=true
  material.depthWrite=false
  material.customProgramCacheKey=()=> 'road-led-area-v2'
  material.onBeforeRender=renderer=>renderer.getCurrentViewport(viewport.value)
  material.onBeforeCompile=shader=>{
    shader.uniforms.lampViewport=viewport
    shader.uniforms.emittingSide={value:material.userData.emittingSide??0}
    shader.vertexShader=project+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\ndiffuser(mvPosition,gl_Position);')
    shader.fragmentShader=integrate+shader.fragmentShader.replace('#include <opaque_fragment>',
      'diffuseColor.a*=lampCoverage();\n#include <opaque_fragment>')
  }
  return material
}

// Distant navigation signals need a luminous core as well as a faint halo.
// Convolve both profiles with a pixel-sized Gaussian and conserve total
// flux when the camera moves between sample centres. Use subpixel positions
// even on devices whose point primitives are snapped to whole pixels.
export function navigationLights(centres,colours){
  const g=new T.BufferGeometry()
  const p=[],c=[],corner=[],indices=[]
  for(let k=0;k<centres.length;k+=3){
    const base=p.length/3
    for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      p.push(centres[k],centres[k+1],centres[k+2])
      c.push(colours[k],colours[k+1],colours[k+2])
      corner.push(x,y)
    }
    indices.push(base,base+1,base+2,base,base+2,base+3)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(corner,2))
  g.setIndex(indices)
  const lampViewport={value:new T.Vector4()}
  const m=new T.ShaderMaterial({
    name:'Aviation and harbour lights',vertexColors:true,transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,uniforms:{lampViewport},
    vertexShader:/* glsl */`
      uniform vec4 lampViewport;
      varying vec3 power;
      varying vec2 pointPx;
      varying vec4 lobes;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float d=max(.5,-eye.z);
        float px=.5*lampViewport.w*projectionMatrix[1][1]/d;
        vec2 raw=px*vec2(.21,.505);
        vec2 variance=raw*raw+.3481;
        lobes=vec4(-.5/variance,vec2(.308,.028)*raw*raw/variance);
        pointPx=uv*(3.75*sqrt(variance.y));
        power=color*exp(-.00000152*d*d);
        gl_Position=projectionMatrix*eye;
        gl_Position.xy+=pointPx*2./lampViewport.zw*gl_Position.w;
      }`,
    fragmentShader:/* glsl */`
      varying vec3 power;
      varying vec2 pointPx;
      varying vec4 lobes;
      void main(){
        vec2 profile=exp(lobes.xy*dot(pointPx,pointPx));
        gl_FragColor=vec4(power*dot(profile,lobes.zw),1.);
      }`
  })
  m.onBeforeRender=renderer=>renderer.getCurrentViewport(lampViewport.value)
  const lights=new T.Mesh(g,m)
  lights.name='Rooftop signals'
  lights.renderOrder=-3
  return lights
}

// Mixed city batches contain large glowing windows as well as small,
// independently coloured fluorescent tubes. Preserve the former as solid
// boxes. Only the small luminaires need subpixel integration. Run once at
// scene assembly, never on the offline tracer's physical geometry.
export function filterDistrictLamps(scene){
  const work=[]
  scene.traverse(o=>{
    if(!o.isInstancedMesh||o.geometry.type!=='BoxGeometry')return
    if(!(o.userData.lightSource||o.name.endsWith(' lighting')))return
    if(o.material.isMeshBasicMaterial&&!o.material.map&&!o.material.transparent)work.push(o)
  })
  const matrix=new T.Matrix4(),size=new T.Vector3(),color=new T.Color()
  const quad=new T.PlaneGeometry(1,1)
  let total=0
  for(const src of work){
    const lenses=[],boxes=[]
    for(let i=0;i<src.count;i++){
      src.getMatrixAt(i,matrix)
      const [,width,length]=size.setFromMatrixScale(matrix).toArray().sort((a,b)=>a-b)
      const list=width<=.46&&length<=7?lenses:boxes
      list.push(i)
    }
    if(!lenses.length)continue
    const dst=new T.InstancedMesh(quad,opticalLens(src.material.clone()),lenses.length)
    dst.renderOrder=-4
    dst.name=src.name+' / diffusers'
    dst.userData.lightSource=true
    dst.position.copy(src.position)
    dst.quaternion.copy(src.quaternion)
    dst.scale.copy(src.scale)
    const transfer=(target,indices)=>{
      for(const [j,i] of indices.entries()){
        src.getMatrixAt(i,matrix);target.setMatrixAt(j,matrix)
        if(src.instanceColor){src.getColorAt(i,color);target.setColorAt(j,color)}
      }
      target.count=indices.length
      target.instanceMatrix.needsUpdate=true
      if(target.instanceColor)target.instanceColor.needsUpdate=true
      target.computeBoundingSphere()
    }
    transfer(dst,lenses)
    src.parent.add(dst)
    if(boxes.length)transfer(src,boxes)
    else src.removeFromParent()
    total+=lenses.length
  }
  return total
}
