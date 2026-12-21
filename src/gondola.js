import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {pt} from './structure.js'
import {sun,panoramaRotation} from './light.js'

const navy=0x16222b,aluminium=0xc5ced3,seal=0x13191b,champagne=0xd7a869
const ink=0x384448
const paint=1,glass=2,strip=3
const fleet=[0xc63221,0x127088,0xf2982e,0x1e729d,0xe25226,0x247061,0xae1c21,0xf6d9be,0x266294]

// Origin is the hanging pin. The glazing, frame and pressed shells share
// the same rounded-square loft. One opaque material includes a view into the
// cabins, so front and rear glass never fight for order in the wet mirrors.
export function gondolaGeometry(){
  const parts=[]
  function add(g,tint,type=0){
    const n=g.attributes.position.count
    const colors=new Float32Array(n*3),c=new T.Color(tint)
    for(let k=0;k<n;k++)c.toArray(colors,3*k)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    g.setAttribute('region',new T.Float32BufferAttribute(new Float32Array(n).fill(type),1))
    parts.push(g)
  }
  function section(y,r){
    const ring=[]
    for(let i=0;i<4;i++)for(let j=0;j<=3;j++){
      const angle=i*Math.PI*.5,bevel=j*Math.PI/6
      const x=(.663+.337*Math.sin(bevel))*r,z=(.663+.337*Math.cos(bevel))*r
      ring.push(pt((x*Math.cos(angle)+z*Math.sin(angle))*.965,y,(z*Math.cos(angle)-x*Math.sin(angle))*1.035))
    }
    return ring
  }
  function band(bot,top,col,type=0){
    const positions=[],indices=[],uv=[]
    for(let i=0;i<bot.length;i++){
      const j=(i+1)%bot.length,k=4*i
      for(const p of [bot[i],bot[j],top[j],top[i]])positions.push(p.x,p.y,p.z)
      uv.push(0,0,1,0,1,1,0,1)
      indices.push(k,k+1,k+2,k,k+2,k+3)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(indices);g.computeVertexNormals()
    add(g,col,type)
  }
  function rod(a,b,width,col,depth=0,type=0){
    const axis=b.clone().sub(a),len=axis.length()
    const g=depth?new T.BoxGeometry(width,len,depth):new T.CylinderGeometry(width/2,width/2,len,10)
    const q=new T.Quaternion().setFromUnitVectors(pt(0,1,0),axis.normalize())
    add(g.applyQuaternion(q).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2),col,type)
  }
  let prior=section(-3.201,.045)
  for(const [y,r,col,mode] of [
    [-3.18,.874,navy],[-3.1,1.042,ink],[-3.04,1.105,seal],
    [-2.867,1.238,0xdddddd,paint],[-2.601,1.327,0xffffff,paint],
    [-2.487,1.33,0xffffff,paint],[-2.441,1.342,aluminium],[-2.382,1.336,seal],
    [-2.342,1.301,navy],[-.922,1.281,0x334a54,glass],[-.872,1.319,seal],
    [-.82,1.34,0xffe1a4,strip],[-.75,1.387,navy],[-.674,1.384,aluminium],
    [-.53,1.23,0xffffff,paint],[-.44,.87,0xe7e7e7,paint],[-.39,.043,ink]
  ]){
    const next=section(y,r)
    band(prior,next,col,mode)
    prior=next
  }
  // Swing bearing and two triangular straps. The wheel cross shaft itself
  // stays with the rotating annulus.
  rod(pt(0,0,-.873),pt(0,0,.873),.42,ink)
  const pane=section(-2.34,1.318),roof=section(-.89,1.302)
  for(let j=0;j<16;j+=4)for(const k of [j,j+3])
    rod(pane[k],roof[k],.074,aluminium,.087)
  for(const s of [-1,1]){
    rod(pt(s*.404,-.437,-.917),pt(s*.404,-.437,.917),.161,navy,.137)
    rod(pt(0,0,s*.803),pt(0,0,s*.944),.493,aluminium)
    rod(pt(0,0,s*.927),pt(0,0,s*.983),.307,champagne)
    for(const d of [-1,1]){
      rod(pt(0,0,s*.732),pt(d*.8,-.526,s*.783),.143,ink,.165)
      // Two folding doors and the stationary window seals.
      rod(pt(d*.686,-2.493,1.39*s),pt(d*.686,-.766,1.353*s),.056,seal,.069)
      rod(pt(d*.693,-1.94,1.407*s),pt(d*.693,-1.64,1.407*s),.038,champagne,.049)
    }
    rod(pt(0,-2.465,1.38*s),pt(0,-.738,1.36*s),.07,aluminium,.069)
    rod(pt(1.261*s,-2.38,0),pt(1.249*s,-.851,0),.066,navy,.073)
    rod(pt(-1.04,-2.644,1.389*s),pt(1.04,-2.644,1.389*s),.052,champagne,.057)
    rod(pt(1.296*s,-2.651,-.864),pt(1.296*s,-2.651,.864),.052,champagne,.047)
  }
  const body=mergeGeometries(parts)
  for(const g of parts)g.dispose()
  return body
}

export function gondolas(maps,weather,count,radius){
  const geometry=gondolaGeometry()
  const paint=new Float32Array(4*count)
  for(let i=0;i<count;i++){
    new T.Color(fleet[i%fleet.length]).toArray(paint,4*i)
    paint[4*i+3]=((i*17+5)%37)/37
  }
  geometry.setAttribute('pod',new T.InstancedBufferAttribute(paint,4))
  const material=new T.MeshBasicMaterial({vertexColors:true,fog:false,name:'Pier / suspended panorama cabins'})
  material.userData.bakeTint=new T.Color(.24,.19,.15)
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      solar:{value:sun},weather:weather?.uniform??{value:new T.Vector4(0,0,0,1)},
      skyRot:{value:panoramaRotation},panorama:{value:maps.hdr}
    })
    shader.vertexShader=/* glsl */`
      attribute float region;
      attribute vec4 pod;
      varying vec3 pos,eye,axis,tint;
      varying vec2 surface;
      void main(){
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        pos=position;
        eye=transpose(mat3(modelMatrix))*(cameraPosition-p.xyz);
        axis=normal;
        tint=color*(abs(region-1.)<.5?pod.rgb:vec3(1.));
        surface=vec2(region,pod.a);
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `
    shader.fragmentShader=/* glsl */`
      uniform vec4 weather;
      uniform vec3 solar;
      uniform mat4 modelMatrix;
      uniform sampler2D panorama;
      uniform float skyRot;
      varying vec3 pos,eye,axis,tint;
      varying vec2 surface;

      // Ray / box exit, evaluated in the local coordinates of an upright
      // cabin. Recessed bulbs, seats, floor and back windows have depth.
      vec3 cabin(vec3 v,float seed){
        vec3 origin=pos+vec3(0.,1.62,0.);
        vec3 dir=-v;
        vec3 span=vec3(1.258,.748,1.347);
        vec3 hit=(span-origin*sign(dir))/max(abs(dir),vec3(.0001));
        vec3 q=origin+dir*max(.0,min(min(hit.x,hit.y),hit.z));
        float aa=clamp(length(fwidth(q)),.027,.42);
        float ceiling=smoothstep(.71-aa,.764,q.y);
        float floorY=1.-smoothstep(-.74,-.49+aa,q.y);
        float slat=1.-smoothstep(.07,.15+aa,abs(q.z));
        float stile=1.-smoothstep(.035,.068+aa,abs(q.x));
        float wall=max(stile,slat)*smoothstep(.65,1.,max(abs(q.x),abs(q.z)));
        float lamp=ceiling*(1.-smoothstep(.66,.92+aa,abs(q.x)))*
                   (1.-smoothstep(.18,.26+aa,abs(abs(q.z)-.47)));
        vec3 hue=mix(vec3(1.,.459,.158),vec3(.254,.713,1.),smoothstep(.7,.9,seed));
        float seat=smoothstep(.43,.63,abs(q.x))*(1.-smoothstep(-.34,-.05+aa,q.y));
        float bounce=.35+.22*(q.y+.7)+.42*ceiling;
        return (.27+.61*seed)*hue*(bounce*(1.-.74*seat)*(1.-.49*wall)*(1.-.6*floorY)+lamp*1.93);
      }
      void main(){
        vec3 v=normalize(eye);
        vec3 N=mat3(modelMatrix)*normalize(axis);
        vec3 V=mat3(modelMatrix)*v;
        vec3 R=reflect(-V,N);
        float grazing=1.-clamp(dot(v,normalize(axis)),0.,1.);
        float fresnel=.055+.8*pow(grazing,4.);
        float night=weather.x;
        vec3 sky=mix(vec3(.5,.64,.85),vec3(.061,.119,.22),night);
        float sun=weather.w*max(0.,dot(N,solar));
        float glare=weather.w*pow(max(0.,dot(R,solar)),38.);
        vec3 illumination=sky*(.49+.27*N.y)+vec3(2.23,1.26,.49)*sun;
        illumination+=vec3(.38,.39,.49)*(.61+.39*night);
        illumination+=vec3(.53,.28,.082)*exp(-2.5*abs(pos.y+2.43));
        vec3 color=tint*illumination+sky*fresnel+.53*vec3(1.,.58,.22)*glare;
        if(surface.x>1.5&&surface.x<2.5){
          vec2 uv=vec2(fract(.5+(atan(R.z,R.x)+skyRot)*.15915494),
                       .5+asin(clamp(R.y-solar.y+.033,-1.,1.))*.3183099);
          vec3 env=min(textureLod(panorama,uv,0.).rgb,vec3(3.7))*sky;
          float gasket=1.-smoothstep(.018,.038+min(.2,fwidth(pos.y)),min(pos.y+2.34,-.922-pos.y));
          color=cabin(v,surface.y)*(.436+.492*night)*(1.-.82*gasket)*(1.-fresnel);
          color+=env*(.087+.63*fresnel)+vec3(.78,.46,.157)*glare;
        }else if(surface.x>2.5){
          color=tint*(1.54+.84*night);
        }
        float dist=length(eye)*(.00237+.00092*weather.y);
        vec3 fog=mix(vec3(.52,.4,.37),vec3(.017,.036,.07),night);
        gl_FragColor=vec4(mix(fog,color,exp(-dist*dist)),1.);
      }
    `
  }
  const cars=new T.InstancedMesh(geometry,material,count)
  cars.name='Passenger gondolas'
  cars.userData.mobile=true
  cars.userData.skipBake=true
  cars.instanceMatrix.setUsage(T.DynamicDrawUsage)
  cars.boundingSphere=new T.Sphere(new T.Vector3(),radius+3.68)
  return cars
}
