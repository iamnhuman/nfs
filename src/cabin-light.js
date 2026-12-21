import * as T from 'three'
import {LIGHT} from './bake-layout.js'

// Driver-space skylines of the actual GLB windows. Intersect pane edges
// with vertical planes through the head. A column stores the height and
// range of the upper and lower seals. Empty columns are pillars.
const bins=256,rad=bins/(2*Math.PI)
const sin=Float64Array.from({length:bins},(_,i)=>Math.sin(i/rad))
const cos=Float64Array.from({length:bins},(_,i)=>Math.cos(i/rad))
const sun=new T.Vector3(...LIGHT.sun).normalize()
const cache=new WeakMap()

export function windowProfile(mesh,seat){
  const g=mesh.geometry
  if(cache.has(g))return cache.get(g)
  const xyz=g.attributes.position,index=g.index
  const low=new Float32Array(bins).fill(Infinity),high=new Float32Array(bins).fill(-Infinity)
  const near=new Float32Array(bins),far=new Float32Array(bins)
  const eye=new T.Vector3(...seat.eye)
  eye.y-=.023;eye.z-=.025
  const points=Array.from({length:xyz.count},(_,i)=>{
    const p=new T.Vector3().fromBufferAttribute(xyz,i).applyMatrix4(mesh.matrixWorld).sub(eye)
    p.bearing=Math.atan2(p.x,p.z)*rad
    return p
  })
  function edge(a,b){
    const u=a.bearing,v=b.bearing+bins*Math.round((u-b.bearing)/bins)
    for(let j=Math.ceil(Math.min(u,v));j<=Math.max(u,v);j++){
      const i=(j+bins)%bins,s=sin[i],c=cos[i]
      const ax=a.x*c-a.z*s,bx=b.x*c-b.z*s
      if(Math.abs(ax-bx)<1e-9)continue
      const k=ax/(ax-bx),h=a.y+k*(b.y-a.y)
      const r=(a.x+k*(b.x-a.x))*s+(a.z+k*(b.z-a.z))*c
      if(r<=0)continue
      if(h<low[i]){low[i]=h;near[i]=r}
      if(h>high[i]){high[i]=h;far[i]=r}
    }
  }
  for(let j=0;j<index.count;j+=3){
    const a=points[index.getX(j)],b=points[index.getX(j+1)],c=points[index.getX(j+2)]
    edge(a,b);edge(b,c);edge(c,a)
  }
  // A nearby A-pillar traverses the width of a head under a much
  // wider angle than the far side of the cabin. Integrate the face
  // so it cannot flash in a single sample between frames on a bend.
  const spread=12
  const smooth=T.MathUtils.smoothstep
  function through(ray){
    const r=Math.hypot(ray.x,ray.z)
    if(r<1e-6)return 0
    const slope=ray.y/r,angle=Math.atan2(ray.x,ray.z)*rad
    const center=Math.floor(angle)
    // Integrate over the head's finite width. The far tinted quarter
    // lights admit less sun than the laminated windscreen in front.
    let sum=0
    for(let j=center+1-spread;j<=center+spread;j++){
      const i=(j+bins)%bins
      const weight=(spread-Math.abs(j-angle))/(spread*spread)
      const top=high[i]-far[i]*slope,bottom=low[i]-near[i]*slope
      const visible=smooth(top,-.137,.144)-smooth(bottom,-.137,.144)
      const transmission=.145+.35*smooth(-cos[i],-.42,.78)
      sum+=weight*transmission*Math.max(0,visible)
    }
    return sum
  }
  cache.set(g,through)
  return through
}

// The chase camera tracks the chassis while shadows from each bridge rib
// cross the paint, rear wing and driver in a fraction of a frame. Integrate
// visibility over the shutter in the orthographic sun map. Its .xy and .z
// must advance together. Leave normal PCF untouched for a stopped car.
export const movingShadow=/* glsl */`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
  uniform vec3 shadowTravel;
  float chassisShadow(sampler2D tex,vec2 size,float strength,float bias,float radius,vec4 coord){
    vec3 shift=mat3(directionalShadowMatrix[0])*shadowTravel;
    float span=length(shift.xy*size);
    float blend=smoothstep(.8,4.5,span);
    // The wing is almost parallel to the shadows of the bridge crossbars.
    // A whole band can enter and leave a single pixel between two frames.
    // Overlap adjacent exposures, with a parabolic falloff at the ends.
    // Cap the travel during a frame stall. At speed use the travel filter
    // alone so we don't pay for a second, stationary PCF kernel as well.
    float fixedShadow=1.;
    if(span<4.5)fixedShadow=getShadow(tex,size,strength,bias,radius,coord);
    if(span<=.8)return fixedShadow;
    shift*=.27/max(1.,length(shadowTravel)/.59);
    vec3 center=coord.xyz/coord.w;
    center.z+=bias;
    float light=0.,total=0.;
    for(int j=0;j<9;j++){
      float offset=float(j)+.5;
      float weight=1.-(.75/81.)*offset*offset;
      vec3 delta=shift*offset;
      light+=weight*(texture2DCompare(tex,center.xy+delta.xy,center.z+delta.z)
                   +texture2DCompare(tex,center.xy-delta.xy,center.z-delta.z));
      total+=2.*weight;
    }
    return mix(fixedShadow,mix(1.,light/total,strength),blend);
  }
#endif
`

export function cabinLight(suspension,model,seat,travel,hands){
  const glass=model.getObjectByName('CarBody_Windows_0')
  const through=windowProfile(glass,seat)
  const amount={value:0},local=new T.Vector3(),inverse=new T.Matrix3()
  hands.userData.cabinWindow={sunThroughCabin:amount}
  hands.userData.shadowTravel=travel
  return ()=>{
    inverse.setFromMatrix4(suspension.matrixWorld).transpose()
    amount.value=through(local.copy(sun).applyMatrix3(inverse))
    return amount.value
  }
}

// Three normally draws both sides of transparent glass consecutively.
// Interleave them with the volume so the far pane tints only the scenery.
// Both passes share the same indices, including the mirror LOD callbacks.
export function splitWindows(model){
  const pane=model.getObjectByName('CarBody_Windows_0')
  const m=pane.material
  const far=pane.clone(false)
  far.name='Far cabin window'
  far.material=m.isShaderMaterial?new T.ShaderMaterial({
    name:m.name+' / far',transparent:true,depthWrite:false,
    uniforms:m.uniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader
  }):m.clone()
  far.material.onBeforeCompile=m.onBeforeCompile
  far.material.customProgramCacheKey=m.customProgramCacheKey
  far.onBeforeRender=pane.onBeforeRender
  far.onAfterRender=pane.onAfterRender
  far.material.side=T.BackSide
  far.renderOrder=-2
  m.side=T.FrontSide
  pane.parent.add(far)
  return far
}
