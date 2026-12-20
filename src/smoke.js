import * as T from 'three'
import {stopLamp} from './rolling.js'
import {LIGHT} from './bake-layout.js'

const sun=new T.Vector3(...LIGHT.sun).normalize()

// Integrate each compact ellipsoid along the actual solar ray, clipping the
// lower limit at the pavement. The low sun stretches the result behind the
// car. This is optical depth, so overlapping contributions simply add.
export class PlumeShadow {
  constructor(scale){
    const n=this.n=48*scale
    this.scale=scale
    this.bytes=new Uint8Array(n*n)
    this.texture=new T.DataTexture(this.bytes,n,n,T.RedFormat)
    this.texture.magFilter=this.texture.minFilter=T.LinearFilter
    this.texture.needsUpdate=true
  }
  project(x,y,z,r,h,sigma){
    // 48 m square aligned with the volume on its upwind edges. Local
    // coordinates in metres are relative to the 32 m wheelMist anchor.
    const {n,scale,bytes}=this
    const w=1/scale
    const cx=x+16-sun.x*y/sun.y,cz=z-sun.z*y/sun.y
    const rx=Math.hypot(r,h*sun.x/sun.y),rz=Math.hypot(r,h*sun.z/sun.y)
    const loX=Math.max(0,Math.ceil((cx-rx)*scale-.5)),hiX=Math.min(n-1,Math.floor((cx+rx)*scale-.5))
    const loZ=Math.max(0,Math.ceil((cz-rz)*scale-.5)),hiZ=Math.min(n-1,Math.floor((cz+rz)*scale-.5))
    const a=1/(r*r),b=1/(h*h),inv=1/(a+(b-a)*sun.y*sun.y)
    for(let j=loZ;j<=hiZ;j++){
      const dz=(j+.5)*w-z,base=j*n
      const c=1-a*dz*dz-b*y*y,slope=b*sun.y*y-a*sun.z*dz
      for(let i=loX;i<=hiX;i++){
        const dx=(i+.5)*w-x-16
        const along=slope-a*sun.x*dx
        const peak=c-a*dx*dx+along*along*inv
        if(peak<=0)continue
        const span=Math.sqrt(peak*inv)
        const q=along*inv/span
        if(q<=-1)continue
        // Primitive of (1-s²)² from max(-1,-q) to +1.
        const weight=q>=1?16/15:8/15+q*(1+q*q*(.2*q*q-2/3))
        const density=48*sigma*peak*peak*span*weight
        bytes[base+i]=Math.min(255,bytes[base+i]+Math.round(density))
      }
    }
  }
}

// Rasterise hot parcels from the pressure solver and ballistic spray into
// a shared extinction field for the air pass and its shadow samples.
// The grid follows the driver in whole voxel increments. A puff therefore
// never swims through the texture when the car turns. Shared by both vehicles.
export class TireVolume {
  constructor(small=false){
    const n=this.n=small?64:96,h=this.h=small?12:18
    this.scale=n/32
    this.shadow=new PlumeShadow(this.scale)
    this.bytes=new Uint8Array(n*h*n)
    this.texture=new T.Data3DTexture(this.bytes,n,h,n)
    this.texture.format=T.RedFormat
    this.texture.magFilter=this.texture.minFilter=T.LinearFilter
    this.texture.needsUpdate=true
    this.anchor=new T.Vector3()
    this.active=false
    this.uniforms={wheelMist:{value:this.texture},mistOrigin:{value:this.anchor},mistActive:{value:false},
      secondMotor:{value:new T.Vector4()},rearPower:{value:new T.Vector2()}}
  }
  update(car,own,secondary,other,input,otherInput){
    const {scale,anchor,uniforms}=this
    const active=own.clouds.mesh.visible||!!secondary?.clouds.mesh.visible
    this.active=uniforms.mistActive.value=active
    uniforms.rearPower.value.set(.32+.68*stopLamp(car,input),secondary?.32+.68*stopLamp(other,otherInput):0)
    if(secondary)uniforms.secondMotor.value.set(other.x,other.z,Math.cos(other.heading),Math.sin(other.heading))
    if(!active)return
    const snap=x=>Math.floor(x*scale)/scale-16
    anchor.set(snap(car.x),0,snap(car.z))
    this.bytes.fill(0)
    this.shadow.bytes.fill(0)
    if(own.clouds.mesh.visible)this.add(own)
    if(secondary?.clouds.mesh.visible)this.add(secondary)
    this.shadow.texture.needsUpdate=true
    this.texture.needsUpdate=true
  }
  add(tires){
    const data=tires.clouds.buffer.array,clock=tires.clock.value
    const count=tires.clouds.mesh.geometry.instanceCount
    const {scale,anchor}=this
    for(let i=0;i<12*count;i+=12){
      const age=clock-data[i+11],life=data[i+7]
      if(age>=life||age<-.0001)continue
      const spray=data[i+3]<0
      const drift=spray?(1-Math.exp(-1.9*age))/1.9:0
      const spin=spray?data[i+9]+age*Math.sin(5.7*data[i+9]):0
      const x=data[i]+(spray?data[i+4]*drift+Math.sin(spin)*age*.3:0)-anchor.x
      const z=data[i+2]+(spray?data[i+6]*drift+Math.cos(spin)*age*.3:0)-anchor.z
      if(x<0||x>32||z<0||z>32)continue
      const y=data[i+1]+(spray?data[i+5]*drift+.04*age:0)
      const t=Math.min(1,Math.max(0,age/life))
      const radius=.54*Math.abs(data[i+3])*(1+(spray?1.35:4.27)*Math.sqrt(t))
      const height=radius*(spray?.43:.88)
      // A slice through the compact polynomial kernel integrates to 16r/15.
      // Fade at the rolling volume boundary and keep thin mist subvoxel-safe.
      const fade=Math.min(1,x*.46,z*.46,(32-x)*.46,(32-z)*.46)
      const sigma=(spray?.76:1.13)*data[i+8]*(1-t)*fade/radius
      const rx=Math.max(.92,radius*scale),ry=Math.max(.87,height*scale)
      this.deposit(x*scale-.5,y*scale-.5,z*scale-.5,rx,ry,sigma)
      this.shadow.project(x,y,z,rx/scale,ry/scale,sigma)
    }
  }
  deposit(cx,cy,cz,rx,ry,sigma){
    const {n,h,bytes}=this
    const loX=Math.max(0,Math.ceil(cx-rx)),hiX=Math.min(n-1,Math.floor(cx+rx))
    const loY=Math.max(0,Math.ceil(cy-ry)),hiY=Math.min(h-1,Math.floor(cy+ry))
    const loZ=Math.max(0,Math.ceil(cz-rx)),hiZ=Math.min(n-1,Math.floor(cz+rx))
    const a=1/(rx*rx),b=1/(ry*ry)
    for(let z=loZ;z<=hiZ;z++)for(let y=loY;y<=hiY;y++){
      const base=n*(h*z+y),section=1-(z-cz)**2*a-(y-cy)**2*b
      if(section<=0)continue
      for(let x=loX;x<=hiX;x++){
        const w=section-(x-cx)**2*a
        if(w>0)bytes[base+x]=Math.min(255,bytes[base+x]+Math.round(63.75*sigma*w*w))
      }
    }
  }
}
