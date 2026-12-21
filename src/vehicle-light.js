import * as T from 'three'

// One sample every 15.625 mm on a 4 × 6 m patch, centred between axles.
export const ground=Object.freeze({width:256,height:384,density:64})
export const contactUV=/* glsl */`
  vec2 footprintUV(vec2 local){
    return vec2(.5)+local*vec2(${ground.density/ground.width},${ground.density/ground.height});
  }
`

// Each packed attribute is attached to the source geometry once. Lower
// detail indices, wheels, mirror views and the other car share the bytes.
export function installVehicleLight(model,buffer){
  if(buffer.byteLength<12)throw Error('Неполные данные освещения Toyota')
  const view=new DataView(buffer),length=view.getUint32(4,true)
  if(view.getUint32(0)!==0x56495332||length>buffer.byteLength-12||!view.getUint32(8,true))
    throw Error('Неизвестный формат освещения Toyota')
  const groups=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,12,length)))
  const pending=new Map()
  let offset=12+length
  const expected=new Map()
  model.traverse(o=>{if(o.isMesh&&!o.material.transparent)expected.set(o.name,o.geometry)})
  for(const [key,count,indices] of groups){
    const g=expected.get(key)
    if(!g||g.attributes.position.count!==count||g.index.count!==indices||offset+count*4>buffer.byteLength)
      throw Error('Карта освещения не соответствует модели Toyota')
    expected.delete(key)
    const packed=new Uint8Array(buffer,offset,count*4)
    pending.set(g,new T.BufferAttribute(packed,4,true))
    offset+=4*count
  }
  if(expected.size||!pending.size||offset+ground.width*ground.height!==buffer.byteLength)throw Error('Неполная карта освещения Toyota')
  for(const [g,attribute] of pending)g.setAttribute('visibilityCone',attribute)
  const map=new T.DataTexture(new Uint8Array(buffer,offset),ground.width,ground.height,T.RedFormat)
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

// The mean accessible direction belongs to the mesh. Steering and rolling
// the wheels must rotate it, independently of the surrounding light probes.
export const coneVertex=/* glsl */`
  varying vec4 vCone;
  attribute vec4 visibilityCone;
`
export const coneTransform=/* glsl */`
  vec3 openAxis=normalMatrix*(visibilityCone.xyz*2.-1.);
  vCone=vec4(inverseTransformDirection(openAxis,viewMatrix),visibilityCone.w);
`
export const coneFragment=/* glsl */`
  #define HAS_VISIBILITY_CONE
  varying vec4 vCone;
  vec3 openNormal(vec3 n){
    vec3 bent=vCone.xyz;
    float agreement=smoothstep(.05,.57,dot(n,bent));
    return normalize(mix(n,bent,.74*agreement));
  }
  float openSun(vec3 ray){
    float a=clamp(vCone.w,0.,1.);
    float edge=sqrt(1.-a);
    float through=smoothstep(edge-.32,edge+.08,dot(vCone.xyz,ray));
    // A centimetre-scale PCF texel cannot resolve a recessed screw or
    // folded door return. Bound the correction to concave surfaces only.
    return mix(1.,.12+.88*through,1.-smoothstep(.24,.98,a));
  }
  float openReflection(vec3 ray){
    // Approximate the visible solid angle by a cone. The contribution of a
    // mirror facing the wheel well falls faster than the diffuse fill.
    float a=clamp(vCone.w,0.,1.);
    float edge=sqrt(1.-a);
    float aligned=smoothstep(edge-.89,edge+.08,dot(vCone.xyz,ray));
    return mix(1.,.16+.34*a+.5*aligned,smoothstep(.01,.88,1.-a));
  }
`
export const contactLight=/* glsl */`
  float access=clamp(vCone.w,0.,1.);
  float ambientFill=.21+.79*sqrt(access);
  vec3 mirrorRay=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
  float specularFill=mix(openReflection(mirrorRay),ambientFill,material.roughness);
  #ifdef USE_CLEARCOAT
    // Broad stamped panels interpolate between narrow creases. Preserve the
    // large smooth painted areas while retaining recesses at panel edges.
    ambientFill=mix(1.,ambientFill,.62);
    clearcoatSpecularIndirect*=specularFill;
  #endif
  reflectedLight.indirectDiffuse*=ambientFill;
  reflectedLight.indirectSpecular*=specularFill;
`
