import {clamp} from './track.js'
import {confineCamera} from './camera.js'

// Replay stores the poses actually shown. Interpolation works at any refresh
// rate and does not integrate vehicle dynamics, contacts or the score twice.
const duration=12, capacity=4096
const continuous=['x','z','heading','vx','vz','speed','rpm','yawRate','slip','drift','accel',
  'lateralAccel','steerAngle','wheelSpin','boost','jet','overrun','pulse','frontRotation','rearRotation','pitch','roll']
const discrete=['gear','boosting','spec']
const pedals=['throttle','brake','steer','handbrake','boost']
const rates=[.5,.25,1]
const views=['Смена планов','У трассы','Проводка','Перед машиной']
const pose=()=>({car:{},input:{},tandem:{active:false,car:{},input:{}},time:0})
function store(car,input,rig,to,keys){
  for(const key of continuous)to[key]=car[key]||0
  for(const key of discrete)to[key]=car[key]
  for(const key of pedals)keys[key]=input[key]||0
  rig?.record(to)
}
function blend(a,b,t,car,input){
  for(const key of continuous)car[key]=a.car[key]+(b.car[key]-a.car[key])*t
  for(const key of discrete)car[key]=(t<.5?a:b).car[key]
  for(const key of pedals)input[key]=a.input[key]+(b.input[key]-a.input[key])*t
}

export class Replay{
  constructor(){
    this.buffer=new Array(capacity)
    this.current=pose()
    this.ahead=pose()
    this.speed=0
    this.mode=0
    this.reset()
  }
  reset(){
    this.active=this.hold=false
    this.count=this.index=this.clock=this.end=this.begin=0
  }
  get length(){return this.end-this.begin}
  get available(){return this.length>=1}
  get rate(){return rates[this.speed]}
  get viewLabel(){return views[this.mode]}
  get shot(){
    const section=Math.floor((this.clock-this.begin)/3)
    return this.mode||[1,2,3,1][Math.min(section,3)]
  }
  get cut(){return this.shot+' / '+Math.floor((this.clock-this.begin)/3)}
  at(n){return this.buffer[(this.index+capacity-this.count+n)%capacity]}
  record(time,car,input,tandem,rig,partner){
    if(this.active||time<=this.end&&this.count)return
    if(this.count&&tandem.active!==this.at(this.count-1).tandem.active)this.reset()
    const slot=this.buffer[this.index]??=pose()
    slot.time=time
    store(car,input,rig,slot.car,slot.input)
    slot.tandem.active=tandem.active
    if(tandem.active)store(tandem.car,tandem.input,partner,slot.tandem.car,slot.tandem.input)
    this.index=(this.index+1)%capacity
    this.count=Math.min(capacity,this.count+1)
    while(this.count>2&&this.at(1).time<time-duration)this.count--
    this.end=time
    this.begin=Math.max(this.at(0).time,this.end-duration)
  }
  sample(time,dst=this.current){
    if(!this.count)return null
    const target=clamp(time,this.begin,this.end)
    let lo=0,hi=this.count-1
    while(hi-lo>1){
      const mid=(lo+hi)>>1
      if(this.at(mid).time<=target)lo=mid
      else hi=mid
    }
    const a=this.at(lo),b=this.at(hi)
    const t=hi===lo?0:(target-a.time)/(b.time-a.time)
    dst.time=target
    blend(a,b,t,dst.car,dst.input)
    dst.tandem.active=a.tandem.active
    if(a.tandem.active)blend(a.tandem,b.tandem,t,dst.tandem.car,dst.tandem.input)
    return dst
  }
  start(){
    if(!this.available)return false
    this.active=true;this.hold=false;this.clock=this.begin
    this.sample(this.clock)
    return true
  }
  toggle(){
    if(this.clock>=this.end){this.clock=this.begin;this.hold=false}
    else this.hold=!this.hold
  }
  seek(ratio){
    this.clock=this.begin+clamp(ratio,0,1)*this.length
    this.hold=true
    return this.sample(this.clock)
  }
  advance(dt){
    if(!this.hold){
      this.clock=Math.min(this.end,this.clock+dt*this.rate)
      if(this.clock>=this.end)this.hold=true
    }
    return this.sample(this.clock)
  }
  angle(){this.mode=(this.mode+1)%views.length}
  changeSpeed(){this.speed=(this.speed+1)%rates.length}

  direct(camera,track,contacts){
    const car=this.current.car,eye=camera.position
    const offset=this.clock-this.begin
    const cut=Math.min(3,Math.floor(offset/3))
    const course=car.heading-car.slip
    let frameWidth
    if(this.shot===1){
      // Place a tripod on the opposite shoulder from the upcoming apex.
      // Fix it in space for the entire cut. Only the pan and zoom follow.
      const start=this.begin+3*cut
      const subject=this.sample(start+1.64,this.ahead).car
      const p=track.nearest(subject.x,subject.z)
      // Choose the clear shoulder for the entire shot, including seeks
      // before the stomp. Changing sides at touchdown would flash a cut.
      const strike=contacts?.find(hit=>hit.stomp&&hit.time>=start-.48&&hit.time<start+3.12)
      const side=strike?-strike.side:p.lateral>.16?-1:p.lateral<-.16?1:cut%2?1:-1
      const pos=track.at(p.m,side*9.19)
      eye.set(pos.x,cut%2?1.68:.81,pos.z)
      const near=Math.hypot(car.x-pos.x,car.z-pos.z)
      eye.y+=3.93*(1-clamp((near-1)/3,0,1))
      frameWidth=clamp(7.1+.112*near,7.1,14)
    }else{
      const aft=this.shot===2
      const swing=Math.sin(offset*.73)
      const angle=aft?course-.795+swing*.24:course+Math.PI+.36*swing
      const distance=aft?5.66:6.14
      eye.set(car.x+distance*Math.sin(angle),aft?.764+.23*swing:1.19,car.z+distance*Math.cos(angle))
      frameWidth=aft?6.74:6.24
    }
    confineCamera(track,eye,car)
    const d=Math.hypot(eye.x-car.x,eye.y-.695,eye.z-car.z)
    camera.near=.29
    camera.fov=clamp(Math.atan(frameWidth/(Math.min(camera.aspect,2.15)*2*d))*360/Math.PI,8,91)
    camera.lookAt(car.x,.695,car.z)
    camera.updateProjectionMatrix()
  }
}
