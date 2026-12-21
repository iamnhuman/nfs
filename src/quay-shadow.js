import * as T from 'three'
import {sun} from './light.js'

// Fixed in the harbour, independent of the small shadow window following
// the Toyota. The receiver and the depth draw share exactly one palette.
export const sectionMatrix=/* glsl */`
  uniform highp sampler2D bodyTransforms;
  attribute float segment;
  mat4 rigidPose(){
    int i=int(segment+.5);
    return mat4(texelFetch(bodyTransforms,ivec2(0,i),0),
                texelFetch(bodyTransforms,ivec2(1,i),0),
                texelFetch(bodyTransforms,ivec2(2,i),0),
                texelFetch(bodyTransforms,ivec2(3,i),0));
  }
`

export const shadowFields=()=>({
  castMap:{value:null},castVP:{value:new T.Matrix4()},castReady:{value:0},resolution:{value:1}
})

const span=218
export const castField=/* glsl */`
  uniform highp sampler2D castMap;
  uniform mat4 castVP;
  uniform float castReady,resolution;
  float insideQuay(vec3 uvw){
    vec3 margin=.5-abs(uvw-.5);
    return castReady*smoothstep(.004,.045,min(min(margin.x,margin.y),margin.z));
  }
  vec3 shadowCoord(vec3 world){
    return (castVP*vec4(world,1.)).xyz*.5+.5;
  }
`

// Soft penumbra inside the swept volume. A wider filter in depth is
// appropriate here because segments on the view ray are several metres long.
export const dustCast=castField+/* glsl */`
  float volumeLight(vec3 pos){
    if(castReady<.001)return 1.;
    vec3 q=shadowCoord(pos);
    float w=insideQuay(q);
    if(w<=.0)return 1.;
    float z=textureLod(castMap,q.xy,0.).x;
    return mix(1.,smoothstep(q.z-.009,q.z+.003,z),w);
  }
`

export const quayCast=castField+/* glsl */`
  #ifdef HAS_QUAY_ASH
    uniform highp sampler3D ashGrid;
    uniform bool ashLive;
    uniform vec3 ashBase,ashSpan;
  #endif
  float quayLight(vec3 world,vec3 n,vec3 direction){
    if(castReady<.001)return 1.;
    float span=${span}./resolution;
    vec3 p=world+n*(.8*span)+direction*span*.36;
    vec3 coord=shadowCoord(p);
    float weight=insideQuay(coord);
    if(weight<=0.)return 1.;
    vec2 at=coord.xy*resolution-.5;
    vec2 f=fract(at);
    float vis=0.;
    // A tent sliding over a 3x3 neighbourhood. Use the original geometric
    // normal for the slope bias so pores cannot make the shadow shimmer.
    float bias=span*(.37+1.54*(1.-abs(dot(n,direction))))/390.;
    for(int i=-1;i<3;i++)for(int j=-1;j<3;j++){
      vec2 d=vec2(i,j)-f;
      vec2 w=max(vec2(0.),vec2(2.)-abs(d));
      ivec2 tap=clamp(ivec2(floor(at))+ivec2(i,j),ivec2(0),ivec2(int(resolution)-1));
      float z=texelFetch(castMap,tap,0).r;
      vis+=w.x*w.y*smoothstep(coord.z-bias*1.36,coord.z-bias*.41,z);
    }
    vis*=.0625;
    #ifdef HAS_QUAY_ASH
      if(ashLive){
        vec3 uvw=(p-ashBase)/ashSpan;
        if(all(lessThan(abs(uvw-.5),vec3(.5))))
          vis*=exp(-5.16*textureLod(ashGrid,uvw,0.).b);
      }
    #endif
    return mix(1.,vis,weight);
  }
`

function towerDepth(palette){
  if(!palette)return new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
  return new T.ShaderMaterial({
    name:'Pier shadow / displaced decks',side:T.DoubleSide,colorWrite:false,
    uniforms:{bodyTransforms:{value:palette}},
    vertexShader:`
      ${sectionMatrix}
      void main(){
        mat4 tr=rigidPose();
        tr[0].w=0.;tr[1].w=0.;
        gl_Position=projectionMatrix*modelViewMatrix*tr*vec4(position,1.);
      }`,
    fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
  })
}

export function harbourSun(model,casters,compact){
  const size=compact?768:1536
  const depthTexture=new T.DepthTexture(size,size)
  const cache=new T.WebGLRenderTarget(size,size,{depthTexture})
  const camera=new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,2,392)
  const target=new T.Vector3(-89,43,-352)
  function aim(){
    camera.position.copy(target).addScaledVector(sun,194)
    camera.lookAt(target)
    camera.updateMatrixWorld()
  }
  aim()
  const world=new T.Scene()
  const cast=new T.SkinnedMesh(model.geometry,towerDepth(null))
  cast.frustumCulled=false
  cast.bind(model.skeleton,new T.Matrix4())
  world.add(cast)
  for(const surface of casters){
    const solid=new T.Mesh(surface.geometry,towerDepth(surface.userData.palette))
    surface.updateWorldMatrix(true,false)
    solid.matrixAutoUpdate=false
    solid.matrix.copy(surface.matrixWorld)
    world.add(solid)
  }
  const u=model.material.uniforms
  u.castVP.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  u.castMap.value=depthTexture
  u.resolution.value=size
  let last=NaN
  return function update(renderer,exposed,enabled,run=null){
    u.castReady.value=exposed
    const time=enabled?u.tide.value:-Infinity
    if(!exposed||time===last)return
    target.set(run?.x??-89,43,run?.z??-352)
    aim()
    u.castVP.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    cast.visible=enabled
    const save=renderer.getRenderTarget(),active=renderer.shadowMap.enabled
    try{
      renderer.shadowMap.enabled=false
      renderer.setRenderTarget(cache)
      renderer.render(world,camera)
      last=time
    }finally{
      renderer.setRenderTarget(save)
      renderer.shadowMap.enabled=active
    }
  }
}
