import * as T from 'three'

// A sparse set of Lagrangian puffs drives this Eulerian extinction field.
// The grid follows the driver in whole voxel increments. A puff therefore
// never swims through the texture when the car turns. Shared by both vehicles.
export class TireVolume {
  constructor(small=false){
    const n=this.n=small?64:96,h=this.h=small?12:18
    this.scale=n/32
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
  update(car,own,secondary,other){
    const {scale,anchor,uniforms}=this
    const active=own.clouds.mesh.visible||!!secondary?.clouds.mesh.visible
    this.active=uniforms.mistActive.value=active
    const brake=c=>.32+.68*Math.min(1,Math.max(0,-c.accel)*.135)
    uniforms.rearPower.value.set(brake(car),secondary?brake(other):0)
    if(secondary)uniforms.secondMotor.value.set(other.x,other.z,Math.cos(other.heading),Math.sin(other.heading))
    if(!active)return
    const snap=x=>Math.floor(x*scale)/scale-16
    anchor.set(snap(car.x),0,snap(car.z))
    this.bytes.fill(0)
    if(own.clouds.mesh.visible)this.add(own)
    if(secondary?.clouds.mesh.visible)this.add(secondary)
    this.texture.needsUpdate=true
  }
  add(tires){
    const data=tires.clouds.buffer.array,clock=tires.clock.value
    const count=tires.clouds.mesh.geometry.instanceCount
    const {scale,anchor}=this
    for(let i=0;i<12*count;i+=12){
      const age=clock-data[i+11],life=data[i+7]
      if(age>=life||age<-.0001)continue
      const drift=(1-Math.exp(-1.9*age))/1.9
      const spin=data[i+9]+age*Math.sin(5.7*data[i+9])
      const spray=data[i+3]<0
      const x=data[i]+data[i+4]*drift+Math.sin(spin)*age*.3-anchor.x
      const z=data[i+2]+data[i+6]*drift+Math.cos(spin)*age*.3-anchor.z
      if(x<0||x>32||z<0||z>32)continue
      const y=data[i+1]+data[i+5]*drift+(spray?.04:.32)*age
      const t=Math.min(1,Math.max(0,age/life))
      const radius=.54*Math.abs(data[i+3])*(1+(spray?1.35:3.5)*Math.sqrt(t))
      const height=radius*(spray?.43:.88)
      // A slice through the compact polynomial kernel integrates to 16r/15.
      // Fade at the rolling volume boundary and keep thin mist subvoxel-safe.
      const fade=Math.min(1,x*.46,z*.46,(32-x)*.46,(32-z)*.46)
      const sigma=.76*data[i+8]*(1-t)*fade/radius
      this.deposit(x*scale-.5,y*scale-.5,z*scale-.5,Math.max(.92,radius*scale),
        Math.max(.87,height*scale),sigma)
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
