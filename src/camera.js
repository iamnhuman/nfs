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

// One lens, one sensor, uniform perspective. Move the parked camera
// farther away than the chase camera. A longer lens then keeps the nose
// and rear quarter in proportion, without a change to the world transform.
const portraitAngles={
  a90:{azimuth:-159.15,distance:14.72,height:1.455,width:4.62,print:4.57,lift:.065,pan:.005,roll:.0198},
  a80:{azimuth:140.05,distance:8.63,height:1.473,width:4.83,print:4.407,lift:.009,pan:-.033},
  gt500:{azimuth:-143,distance:9.23,height:1.19,width:5.86,print:5.56,lift:.025,pan:0}
}
// In the workshop the eye can move beyond the walls. Use a long trackside
// lens for the race car so the fenders don't hide the two hood extractors.
const pits={azimuth:-145,distance:17.8,height:3.23,width:5.6,print:5.41,lift:-.034,pan:-.03}
const direction=car=>car.heading-car.slip*.84
export const inspectionAngles=['cover','side','front','rear','driver']
export class Chase {
  constructor(camera,canvas,track){
    this.camera=camera
    this.track=track
    this.mode=0
    this.front=false
    this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    this.reset()
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0||this.mode>=2||this.blocked)return
      const p={x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType==='touch'}
      if(!this.drag)this.drag=p
      else if(this.inspection&&!this.partner&&this.drag.touch&&p.touch)this.partner=p
      else return
      canvas.setPointerCapture(e.pointerId)
    })
    canvas.addEventListener('pointermove',e=>{
      const a=this.drag,b=this.partner
      if(!a||this.blocked)return
      const p=a.id===e.pointerId?a:b?.id===e.pointerId?b:null
      if(!p)return
      if(b){
        const d=Math.hypot(a.x-b.x,a.y-b.y),x=(a.x+b.x)/2,y=(a.y+b.y)/2
        p.x=e.clientX;p.y=e.clientY
        const after=Math.hypot(a.x-b.x,a.y-b.y)
        if(d<5||after<5)return
        const r=canvas.getBoundingClientRect()
        this.onPinch?.(after/d,(x-r.left)/r.width,(y-r.top)/r.height,
          ((a.x+b.x)/2-r.left)/r.width,((a.y+b.y)/2-r.top)/r.height)
        return
      }
      this.orbit+=(a.x-e.clientX)*.007
      this.height=clamp(this.height+(e.clientY-a.y)*.016,this.minLift??-.76,3.5)
      a.x=e.clientX;a.y=e.clientY
    })
    const release=e=>{
      if(this.drag?.id===e.pointerId)this.drag=this.partner
      else if(this.partner?.id!==e.pointerId)return
      this.partner=null
    }
    for(const name of ['lostpointercapture','pointerup','pointercancel'])canvas.addEventListener(name,release)
  }
  clearDrag(){
    this.drag=this.partner=null
  }
  align(index){
    // Retain the neutral steering and centred orbit while dragging away
    // from a side, front or rear elevation. The last click restores the
    // reference angle and steering lock for the selected car.
    this.clearDrag()
    this.elevation=index
    this.height=this.orbit=0
  }
  elevationView(car){
    const c=this.camera,{length,width,height}=car.spec.body
    if(inspectionAngles[this.elevation]==='driver'){
      const [x,y,z]=car.spec.cockpitFrame.eye
      const s=Math.sin(car.heading),co=Math.cos(car.heading)
      const px=car.x+x*co+(z-.052)*s,pz=car.z+(z-.052)*co-x*s
      const a=car.heading+Math.PI-Math.sign(x)*.092+this.orbit
      this.minLift=-1
      c.position.set(px+Math.sin(a)*6,y+.21+this.height,pz+Math.cos(a)*6)
      c.lookAt(px,y-.033,pz)
      c.fov=T.MathUtils.radToDeg(2*Math.atan(Math.max(1.61/c.aspect,.824)/12))
      c.near=.42
      c.updateProjectionMatrix()
      this.inside=false
      return
    }
    const side=car.spec.id==='a80'?1:-1
    const angle=(this.elevation===1?side*Math.PI/2:this.elevation===2?Math.PI:0)+this.orbit
    const h=angle+car.heading,r=14.72,y=height*.5
    // At zero lift the sensor is vertical, with the principal ray normal
    // to the chosen face. Left and right wheels at equal depth project
    // to circles with identical scale. No changes to the model matrix.
    this.minLift=.28-y
    this.height=Math.max(this.height,this.minLift)
    c.position.set(car.x+Math.sin(h)*r,y+this.height,car.z+Math.cos(h)*r)
    c.lookAt(car.x,y,car.z)
    const span=length*Math.abs(Math.sin(angle))+width*Math.abs(Math.cos(angle))+1.05
    const framing=Math.max(span/c.aspect,height*1.72+.85*Math.max(0,this.height))
    c.fov=T.MathUtils.radToDeg(2*Math.atan(framing/(2*r)))
    c.near=.42
    this.inside=false
    c.updateProjectionMatrix()
  }
  reset(car=null,running=false){
    // A cut to a different point on the course has no common camera
    // trajectory with the previous frame. Only ease real changes of heading.
    this.align(0)
    this.yaw=car?direction(car):0
    this.orbit=this.height=this.shake=this.assist=0
    this.nitro=car?.boosting?1:0
    this.preview=running?0:1
  }
  change(){
    this.mode=(this.mode+1)%4
    this.height=this.orbit=this.preview=0
    return ['Погоня','Дальняя камера','Капот','Из салона'][this.mode]
  }
  update(car,dt,t,started,lookBack,cabinPose,horizon=0){
    if(this.inspection&&this.elevation&&!started&&!lookBack)return this.elevationView(car)
    const c=this.camera, a=c.aspect
    const dash=this.mode===2&&!lookBack
    const far=this.mode===1
    const rate=1-Math.exp(-dt*7)
    const target=direction(car)
    this.yaw+=angleDiff(target,this.yaw)*rate
    if(started){
      // Cut straight to the road on takeoff from a front inspection.
      // Orbiting through the bridge cables would obscure the first turn.
      if(this.front&&this.preview){this.preview=this.orbit=this.height=0}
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
    const garageGT=this.inspection&&car.spec?.id==='gt500'
    const portrait=garageGT?pits:portraitAngles[car.spec?.id]??portraitAngles.gt500
    this.minLift=garageGT ? .4-pits.height : -.76
    const showcase=(this.showcase||this.front)&&!lookBack?s:0
    const resting=this.front?T.MathUtils.degToRad(portrait.azimuth):this.showcase?-.976:.226
    const orbit=this.orbit+s*(resting+(this.reduced||this.front?0:.042*Math.sin(t*.21)))
    const speed=clamp(car.speed/54,0,1)
    const h=lookBack?car.heading+Math.PI:this.yaw+orbit
    const cameraShake=shake*Math.sin(102*t)
    const vertical=clamp((1.48-a)*20,0,18)
    const speedFov=this.reduced?0:speed*7+this.nitro*9
    this.inside=this.mode===3&&!lookBack&&!!cabinPose
    c.near=this.inside?.055:dash?.155:.42
    if(this.inside){
      const head=this.reduced?0:clamp(car.lateralAccel*.00066,-.013,.013)
      const [x,y,z]=(car.spec?.cockpitFrame??cockpitFrame).eye
      c.position.set(x+head,y+cameraShake*.021,z+clamp(car.accel*.0014,-.03,.018))
        .applyMatrix4(cabinPose)
      c.quaternion.setFromRotationMatrix(cabinPose)
      c.rotateY(-car.slip*.38)
      c.rotateX(-.091+cameraShake*.014)
      c.fov=67.5+vertical*.85+speedFov*.47
    }else if(dash){
      const sin=Math.sin(car.heading),cos=Math.cos(car.heading)
      c.position.set(car.x-sin*.887,.973+(car.spec?.glazing[0]??0)+cameraShake*.033,car.z-cos*.887)
      c.lookAt(car.x-sin*14,.52,car.z-cos*14)
      c.fov=67+vertical+speedFov
    }else{
      const narrow=clamp(1/a-.85,0,2)
      const viewing=this.front?portrait.distance:8.36
      const parkedAngle=Math.abs(Math.sin(orbit))
      const distance=T.MathUtils.lerp((far?8:5.76)+.57*speed+narrow*(2.67-s*.36)-s*.46,viewing,showcase)
      const lift=T.MathUtils.lerp((far?3.56:2.01)+speed*.27-s*.82,this.front?portrait.height:1.33,showcase)+this.height
      const pos=c.position
      pos.set(car.x+Math.sin(h)*distance,lift+cameraShake*.11,car.z+Math.cos(h)*distance)
      if(!this.inspection)confineCamera(this.track,pos,car)
      const behind=lookBack?-1:1
      const ahead=(1-s)*behind*(far?2:1.27)
      const bridge=lookBack?0:horizon*(1-.71*s)*(1-showcase)*(1-T.MathUtils.smoothstep(Math.abs(orbit),.25,1.2))
      // In a narrow portrait crop keep the far shoulder and second strike
      // in view. A deliberate orbit still wins over this automatic framing.
      // Perspective moves the near bumper outwards in three-quarter views.
      // Aim through the projected centre of the two ends of the car.
      const half=car.spec?.body.halfLength??2.36
      const depth=Math.cos(orbit)*half
      const focus=-Math.sin(orbit)*half*depth*distance/(distance*distance-depth*depth)
      // At the reference angle use a small optical reframe. Fade it
      // away during the orbit so both flanks have an equal safe margin.
      const match=this.inspection?(1-T.MathUtils.smoothstep(1-Math.cos(this.orbit),0,.12))*
        (1-T.MathUtils.smoothstep(Math.abs(this.height),.03,.68)):0
      const center=T.MathUtils.lerp(-s*Math.sin(orbit)*.53,focus,showcase)+match*portrait.pan-
        (.45*clamp((1.22-a)*1.86,0,1)+.13)*bridge
      const aimX=car.x-ahead*Math.sin(target)+center*Math.cos(h)
      const aimZ=car.z-ahead*Math.cos(target)-center*Math.sin(h)
      c.lookAt(aimX,.87+.13*s-.33*showcase+match*portrait.lift+bridge*(far?1.26:.72),aimZ)
      if(match&&portrait.roll)c.rotateZ(portrait.roll*match)
      c.fov=(far?56:49)-s*2.8+vertical+speedFov+4.1*bridge
      if(showcase>0){
        const restAngle=Math.abs(Math.sin(resting))
        const opening=T.MathUtils.smoothstep(parkedAngle,restAngle,.97)
        const side=2*half+1.16
        const width=T.MathUtils.lerp(portrait.width,portrait.print,match)
        const coverage=this.front?T.MathUtils.lerp(width,side,opening):6.28
        const span=coverage+(car.spec?.id==='gt500'?.48*T.MathUtils.smoothstep(Math.cos(orbit),-.7,.08):0)
        // Cover the longer side silhouette and the roof at high angles.
        const minHeight=this.inspection&&car.spec?.id==='a80'?2.52:2.55
        const framing=Math.max(span/a,minHeight+.74*Math.max(0,this.height))
        const radius=Math.hypot(pos.x-car.x,pos.z-car.z,pos.y-.73)
        const parked=T.MathUtils.radToDeg(2*Math.atan(framing/(2*radius)))
        c.fov=T.MathUtils.lerp(c.fov,parked,showcase)
      }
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
