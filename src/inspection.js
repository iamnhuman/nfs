import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {screenVertex} from './air.js'
import {sampleCount} from './quality.js'
import {defocus,jitterPhoto} from './photo.js'
import {displayCar} from './inspection-light.js'
import {forecourt,lightBay,release} from './inspection-set.js'

// Use one sun for direct light. Limit its unresolved image in the sky
// texture before specular prefiltering, preserving the hue of hot pixels.
function skyLight(image,type){
  const {data}=image.image,{toHalfFloat,fromHalfFloat}=T.DataUtils
  if(type===T.UnsignedByteType){
    // Equirectangular backgrounds are converted to cube targets by Three.
    // Keep that target renderable when half-float attachments are absent.
    const texels=new Uint8ClampedArray(data.length)
    for(let i=0;i<data.length;i++)texels[i]=255*fromHalfFloat(data[i])
    image.image.data=texels
    image.type=T.UnsignedByteType
  }else{
    const limit=toHalfFloat(9)
    for(let i=0;i<data.length;i+=4){
      const peak=Math.max(data[i],data[i+1],data[i+2])
      if(peak<=limit)continue
      const gain=9/fromHalfFloat(peak)
      for(let j=i;j<i+3;j++)data[j]=toHalfFloat(fromHalfFloat(data[j])*gain)
    }
  }
  image.mapping=T.EquirectangularReflectionMapping
  image.needsUpdate=true
  return image
}

// Nothing from this set is requested until the driver chooses inspection.
// Retain the decoded maps for later visits, separate from live road textures.
export async function inspectionMaps(renderer,{asphalt,concrete,concreteNormal,leaves},type){
  const loader=new T.TextureLoader().setPath('/assets/')
  const load=async(name,srgb=false)=>{
    const t=await loader.loadAsync('inspection-'+name+'.jpg')
    if(srgb)t.colorSpace=T.SRGBColorSpace
    t.wrapS=t.wrapT=T.RepeatWrapping
    t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
    return t
  }
  const [lot,brick,brickNormal,floor,floorNormal,rough]=await Promise.all([
    new HDRLoader().loadAsync('/assets/inspection-lot.hdr').then(image=>skyLight(image,type)),
    load('brick',true),load('brick-norm'),load('floor',true),load('floor-norm'),load('floor-rough')
  ])
  return {lot,brick,brickNormal,floor,floorNormal,rough,asphalt,concrete,concreteNormal,leaves}
}

const glass=/* glsl */`
  varying vec2 st;
  uniform sampler2D picture,distances;
  uniform vec2 screen,clip;
  uniform float fraction;
  uniform vec3 balance;
  float linearZ(vec2 uv){
    float d=texture2D(distances,uv).r;
    return clip.x*clip.y/(clip.y-(clip.y-clip.x)*d);
  }
  vec3 sampleFrame(vec2 p,float lod){return textureLod(picture,p,lod).rgb;}
  ${defocus}
  void main(){
    vec3 raw=sampleFrame(st,.0);
    float z=linearZ(st);
    float behind=smoothstep(2.36,4.75,z-bokeh.x);
    vec3 c=raw;
    if(behind>.0)c=mix(c,opticalBlur(raw,z,st),behind);
    for(int i=1;i<=5;i++){
      vec3 glow=sampleFrame(st,float(i)+.68);
      float peak=max(glow.r,max(glow.g,glow.b));
      c+=.035*clamp(glow,0.,3.1)*smoothstep(.79,2.14,peak);
    }
    vec2 q=st-.5;
    gl_FragColor=vec4(c*balance*(1.-.24*dot(q,q)),fraction);
  }
`
const paper=/* glsl */`
  varying vec2 st;
  uniform sampler2D hdr;
  void main(){
    gl_FragColor=vec4(texture2D(hdr,st).rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    gl_FragColor.rgb+=(grain-.5)*.004;
  }
`

function pass(uniforms,fragmentShader,blend=false){
  const scene=new T.Scene()
  const mat=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
    vertexShader:screenVertex,fragmentShader,transparent:blend})
  const frame=new T.Mesh(new T.PlaneGeometry(2,2),mat)
  frame.frustumCulled=false
  scene.add(frame)
  return scene
}

const vertical=new T.Vector3(0,1,0)
export function localView(view,camera,car,zoom=1){
  // Undo the grid pose with a rigid camera transform. It is important
  // to leave the original camera, the rig and its suspension untouched.
  view.copy(camera,false)
  view.position.x-=car.x;view.position.z-=car.z
  view.position.applyAxisAngle(vertical,-car.heading)
  view.rotateOnWorldAxis(vertical,-car.heading)
  view.far=435
  view.zoom=zoom
  view.updateProjectionMatrix()
  view.updateMatrixWorld()
}

export class Inspection{
  constructor(renderer,maps,type,small){
    this.renderer=renderer
    this.maps=maps
    this.type=type
    this.small=small
    this.view=new T.PerspectiveCamera()
    this.ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
    this.size=new T.Vector2()
    this.last=new T.Matrix4()
    this.footprint={value:null}
    this.shift=new T.Vector2()
    this.time=0
    this.lastTime=0
    this.resetLens()
    this.samples=small?0:sampleCount(renderer,type)
    this.photo=new T.WebGLRenderTarget(1,1,{type,
      depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
      generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
    this.print=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
    this.u={picture:{value:this.photo.texture},distances:{value:this.photo.depthTexture},
      fraction:{value:1},balance:{value:new T.Vector3(1,1,1)},screen:{value:new T.Vector2()},clip:{value:new T.Vector2()},
      bokeh:{value:new T.Vector2()},bladeRotation:{value:0}}
    this.expose=pass(this.u,glass,true)
    this.finish=pass({hdr:{value:this.print.texture}},paper)
  }
  show(spec,slot){
    if(this.model){
      this.set.scene.remove(this.model.car)
      this.model.dispose()
    }
    this.footprint.value=slot.footprint
    const outside=spec.id==='a90'
    if(!this.set||outside!==this.outside){
      this.set?.dispose()
      this.outside=outside
      this.set=outside?forecourt(this.renderer,this.maps,this.footprint,this.type,this.small):
        lightBay(this.renderer,this.maps,this.footprint,this.type)
    }
    this.u.balance.value.set(outside?1.026:1,1,outside?1.023:1)
    this.slot=slot
    this.model=displayCar(slot.template,spec,this.set.scene.environment,this.set.cube)
    this.set.scene.add(this.model.car)
    this.steered=true
    if(this.set.sun)this.set.sun.shadow.needsUpdate=true
    this.resetLens()
  }
  resetLens(){
    this.zoom=1
    this.shift.set(0,0)
    this.frame=0
  }
  magnify(delta,x,y){
    // Scale about the point under the pointer. The principal point moves
    // in sensor coordinates only. A single focal length controls both axes.
    this.pinch(Math.exp(-.00132*delta),x,y)
  }
  pinch(scale,x,y,toX=x,toY=y){
    const z=T.MathUtils.clamp(this.zoom*scale,1,3.75)
    const ratio=z/this.zoom
    this.shift.x=T.MathUtils.clamp(this.shift.x*ratio+(2*x-1)*(ratio-1)+2*(x-toX),1-z,z-1)
    this.shift.y=T.MathUtils.clamp(this.shift.y*ratio+(1-2*y)*(ratio-1)+2*(toY-y),1-z,z-1)
    this.frame=0
    this.zoom=z
  }
  render(camera,car,slot,steered=true,dt=0){
    if(this.slot!==slot)this.show(car.spec,slot)
    if(this.steered!==steered){
      this.model.setSteered(steered)
      this.steered=steered
      if(this.set.sun)this.set.sun.shadow.needsUpdate=true
      this.frame=0
    }
    const {renderer,view,set,photo,print,u}=this
    localView(view,camera,car,this.zoom)
    view.projectionMatrix.elements[8]+=this.shift.x
    view.projectionMatrix.elements[9]+=this.shift.y
    view.projectionMatrixInverse.copy(view.projectionMatrix).invert()
    const {x:w,y:h}=renderer.getDrawingBufferSize(this.size)
    if(w!==photo.width||h!==photo.height){
      photo.samples=w*h<=2500000?this.samples:0
      photo.setSize(w,h)
      print.setSize(w,h)
      this.frame=0
    }
    for(const paint of this.model.paints){
      if(!paint.color.equals(slot.toyota.paint.color)){
        paint.color.copy(slot.toyota.paint.color)
        this.frame=0
      }
    }
    if(!this.last.equals(view.matrixWorld)||this.fov!==view.fov||this.zoom!==this.lastZoom){
      this.last.copy(view.matrixWorld)
      this.fov=view.fov;this.lastZoom=this.zoom
      this.frame=0
    }
    // Start each new angle with an unshifted image. Only combine exposures
    // while the car, colour, projection and orbit are exactly stationary.
    this.time+=dt
    const count=this.small?5:9
    if(this.frame>=count&&this.time-this.lastTime<(this.small?1/18:1/28))return false
    this.lastTime=this.time
    this.model.driver.update(car,false,this.time,0,.37)
    const ev=renderer.toneMappingExposure,clear=renderer.autoClear
    renderer.toneMappingExposure=set.exposure
    try{
      const phase=this.frame++%count
      if(phase)jitterPhoto(view,w,h,phase-1,!this.small)
      renderer.setRenderTarget(photo)
      renderer.render(set.scene,view)
      const distance=Math.hypot(view.position.x,view.position.y-.66,view.position.z)
      u.screen.value.set(w/h,1)
      u.clip.value.set(view.near,view.far)
      u.bokeh.value.set(distance,this.outside?.0039:.0024)
      u.bladeRotation.value=phase*.319
      u.fraction.value=1/Math.min(this.frame,count)
      renderer.setRenderTarget(print)
      renderer.autoClear=this.frame===1
      renderer.render(this.expose,this.ortho)
      renderer.autoClear=clear
      renderer.setRenderTarget(null)
      renderer.render(this.finish,this.ortho)
      return true
    }finally{
      renderer.autoClear=clear
      renderer.toneMappingExposure=ev
      renderer.setRenderTarget(null)
    }
  }
  dispose(){
    if(this.model){
      this.set.scene.remove(this.model.car)
      this.model.dispose()
    }
    this.set?.dispose()
    this.photo.dispose();this.print.dispose()
    release(this.expose);release(this.finish)
  }
}
