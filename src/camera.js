import * as T from 'three'
import {cockpitFrame} from './gt500.js'
import {farTower,angleDiff,clamp} from './track.js'

// Keep the viewing ray on the road side of posts and warehouse walls. If
// a side-on orbit would push the eye into the car, gain clearance vertically.
export function confineCamera(track,eye,car){
  const edge=track.nearest(eye.x,eye.z)
  if(edge.distance>9.64){
    const over=edge.distance-9.64
    const side=Math.sign(edge.lateral)*(9.64+.22*Math.tanh(over/.22))
    eye.x=edge.x+side*Math.cos(edge.heading)
    eye.z=edge.z-side*Math.sin(edge.heading)
    const lateral2=(eye.x-car.x)**2+(eye.z-car.z)**2
    const minHeight=.74+Math.sqrt(Math.max(0,4.08**2-lateral2))
    eye.y=Math.max(eye.y+.82*clamp(over,0,1),minHeight)
  }
  // Leave room under the timing bridge, cranes and destination boards.
  const gate=Math.abs(eye.x)<14?1-T.MathUtils.smoothstep(Math.abs(eye.z-186.35),1.83,5):0
  eye.y=clamp(eye.y,.23,5.68-.82*gate)
}

export class Chase {
  constructor(camera,canvas,track){
    this.camera=camera
    this.track=track
    this.mode=0
    this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    this.reset()
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0 || this.mode>=2 || this.blocked)return
      canvas.setPointerCapture(e.pointerId)
      this.drag={x:e.clientX,y:e.clientY,id:e.pointerId}
    })
    canvas.addEventListener('pointermove',e=>{
      if(this.drag?.id!==e.pointerId||this.blocked)return
      this.orbit+=(this.drag.x-e.clientX)*.007
      this.height=clamp(this.height+(e.clientY-this.drag.y)*.016,-.76,3.5)
      this.drag.x=e.clientX;this.drag.y=e.clientY
    })
    canvas.addEventListener('lostpointercapture',()=>{this.drag=null})
  }
  reset(){
    this.yaw=this.orbit=this.height=this.shake=this.nitro=this.assist=0
    this.preview=1
  }
  change(){
    this.mode=(this.mode+1)%4
    this.height=this.orbit=this.preview=0
    return ['Погоня','Дальняя камера','Капот','Из салона'][this.mode]
  }
  update(car,dt,t,started,lookBack,cabinPose,horizon=0){
    const c=this.camera, a=c.aspect
    const dash=this.mode===2&&!lookBack
    const far=this.mode===1
    const rate=1-Math.exp(-dt*7)
    const target=car.heading-car.slip*.84
    this.yaw+=angleDiff(target,this.yaw)*rate
    if(started){
      this.preview*=Math.exp(-dt*3.5)
      if(!this.drag){
        this.orbit*=1-rate
        this.height*=1-rate
      }
    }
    this.shake*=Math.exp(-dt*9)
    this.nitro=T.MathUtils.damp(this.nitro,car.boosting?1:0,7,dt)
    const s=this.preview, shake=this.reduced?0:this.shake
    // The bridge opens to the left. Frame the raised claw between the stay
    // cables while the GT is parked, then settle directly into the chase.
    const orbit=this.orbit+s*(.226+(this.reduced?0:.042*Math.sin(t*.21)))
    const speed=clamp(car.speed/54,0,1)
    const h=lookBack?car.heading+Math.PI:this.yaw+orbit
    const cameraShake=shake*Math.sin(102*t)
    const vertical=clamp((1.48-a)*20,0,18)
    const speedFov=this.reduced?0:speed*7+this.nitro*9
    this.inside=this.mode===3&&!lookBack&&!!cabinPose
    c.near=this.inside?.055:dash?.155:.42
    if(this.inside){
      const head=this.reduced?0:clamp(car.lateralAccel*.00066,-.013,.013)
      const [x,y,z]=cockpitFrame.eye
      c.position.set(x+head,y+cameraShake*.021,z+clamp(car.accel*.0014,-.03,.018))
        .applyMatrix4(cabinPose)
      c.quaternion.setFromRotationMatrix(cabinPose)
      c.rotateY(-car.slip*.38)
      c.rotateX(-.091+cameraShake*.014)
      c.fov=67.5+vertical*.85+speedFov*.47
    }else if(dash){
      const sin=Math.sin(car.heading),cos=Math.cos(car.heading)
      c.position.set(car.x-sin*.887,.973+cameraShake*.033,car.z-cos*.887)
      c.lookAt(car.x-sin*14,.52,car.z-cos*14)
      c.fov=67+vertical+speedFov
    }else{
      const portrait=clamp(1/a-.85,0,2)
      const distance=(far?8:5.76)+.57*speed+portrait*(2.67-s*.36)-s*.46
      const lift=(far?3.56:2.01)+this.height+speed*.27-s*.82
      const pos=c.position
      pos.set(car.x+Math.sin(h)*distance,lift+cameraShake*.11,car.z+Math.cos(h)*distance)
      confineCamera(this.track,pos,car)
      const behind=lookBack?-1:1
      const ahead=(1-s)*behind*(far?2:1.27)
      const bridge=lookBack?0:horizon*(1-.71*s)*(1-T.MathUtils.smoothstep(Math.abs(orbit),.25,1.2))
      // In a narrow portrait crop keep the far shoulder and second strike
      // in view. A deliberate orbit still wins over this automatic framing.
      const center=-s*Math.sin(orbit)*.53-(.45*clamp((1.22-a)*1.86,0,1)+.13)*bridge
      const aimX=car.x-ahead*Math.sin(target)+center*Math.cos(h)
      const aimZ=car.z-ahead*Math.cos(target)-center*Math.sin(h)
      c.lookAt(aimX,.87+.13*s+bridge*(far?1.26:.72),aimZ)
      c.fov=(far?56:49)-s*2.8+vertical+speedFov+4.1*bridge
      // On a phone the outside rail can stop the camera following the
      // corner. Share the lost angle between the lens and a small pan,
      // with no assistance once the driver looks away from the road.
      if(bridge>0&&a<.86){
        const bearing=Math.atan2(pos.x-farTower.x,pos.z-farTower.z)
        const error=angleDiff(bearing,Math.atan2(pos.x-aimX,pos.z-aimZ))
        const half=Math.atan(a*Math.tan(c.fov*Math.PI/360))
        const weight=(1-T.MathUtils.smoothstep(a,.49,.86))*T.MathUtils.smoothstep(bridge,1.24,1.74)*
          (1-T.MathUtils.smoothstep(error,.69,1.12))
        const offset=weight*clamp(error-.78*half,0,.086)
        this.assist=T.MathUtils.damp(this.assist,offset,9,dt)
        c.rotateY(this.assist)
        c.fov+=this.assist*123
      }else this.assist=0
    }
    if(!this.reduced)c.rotateZ(clamp(-car.lateralAccel*.00145,-.037,.037)+cameraShake*.018)
    c.updateProjectionMatrix()
  }
}
