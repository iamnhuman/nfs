import {body} from './gt500.js'
import {CarDynamics} from './dynamics.js'
import {angleDiff,clamp} from './track.js'

export function gap(a,b,length){
  const d=a-b
  return d-length*Math.round(d/length)
}

// Separating-axis test for two car footprints. Find the shallowest overlap,
// release the contact, and exchange a damped normal impulse at equal mass.
export function collide(a,b){
  const dx=b.x-a.x,dz=b.z-a.z
  const A=a.spec?.body??body,B=b.spec?.body??body
  if(dx*dx+dz*dz>(A.halfLength+B.halfLength)**2+(A.halfWidth+B.halfWidth)**2)return 0
  const ac=Math.cos(a.heading),as=Math.sin(a.heading)
  const bc=Math.cos(b.heading),bs=Math.sin(b.heading)
  const cos=Math.abs(ac*bc+as*bs),sin=Math.abs(as*bc-ac*bs)
  const width=(a,b)=>a.halfWidth+b.halfWidth*cos+b.halfLength*sin
  const depth=(a,b)=>a.halfLength+b.halfLength*cos+b.halfWidth*sin
  let overlap=Infinity,nx=0,nz=0
  function separate(x,z,span){
    const d=x*dx+z*dz
    const size=span-Math.abs(d)
    if(size<=0)return true
    if(size<overlap){
      const side=d<0?-1:1
      overlap=size;nx=side*x;nz=side*z
    }
    return false
  }
  if(separate(ac,-as,width(A,B))||separate(bc,-bs,width(B,A))||
     separate(as,ac,depth(A,B))||separate(bs,bc,depth(B,A)))return 0
  const offset=overlap*.5+.001
  a.x-=offset*nx;a.z-=offset*nz;b.x+=offset*nx;b.z+=offset*nz
  const impact=Math.max(0,(a.vx-b.vx)*nx+(a.vz-b.vz)*nz)
  if(!impact)return 0
  const impulse=.585*impact
  a.vx-=impulse*nx;a.vz-=impulse*nz
  b.vx+=impulse*nx;b.vz+=impulse*nz
  return impact
}

// The second driver plans in metres, operates the same pedals and steering
// rack as the player, and must obey tyre limits, walls and collisions.
export class Tandem{
  constructor(track,record=0){
    this.track=track
    this.car=new CarDynamics()
    this.best=record
    this.active=false
    this.input={}
    this.link=this.longest=this.grace=0
    this.near=false
    this.distance=0
  }
  reset(player,cursor){
    this.link=this.longest=this.grace=0
    this.near=false
    this.hold=this.cooldown=this.time=0
    const p=this.track.at(cursor.m+13,-2.25)
    if(player.spec)this.car.spec=player.spec
    this.car.reset(p.x,p.z,p.heading)
    const speed=this.car.speed=player.speed
    this.car.vx=-Math.sin(p.heading)*speed
    this.car.vz=-Math.cos(p.heading)*speed
    this.distance=Math.hypot(player.x-p.x,player.z-p.z)
    this.input={throttle:0,brake:0,handbrake:0,steer:0,boost:0}
  }
  step(player,cursor,rain,dt){
    if(!this.active)return 0
    const {car,track,input}=this
    const p=track.nearest(car.x,car.z)
    const lead=gap(p.m,cursor.m,track.length)
    const look=Math.max(9,.615*car.speed)
    // Aim for the line through the next bend while leaving room to pass.
    const curve=angleDiff(track.at(p.m+32).heading,p.heading)
    const pathOffset=-1.52+.66*Math.sin(p.m*.018)-clamp(curve*1.44,-1.52,1.52)
    const lateral=Math.abs(lead)<11?clamp(pathOffset-.46*(cursor.lateral-pathOffset),-5,5):pathOffset
    const aim=track.at(p.m+look,lateral)
    const bearing=Math.atan2(car.x-aim.x,car.z-aim.z)
    const target=angleDiff(bearing,car.heading-car.slip)
    const bend=Math.max(Math.abs(curve),Math.abs(angleDiff(track.at(p.m+51).heading,track.at(p.m+22).heading)))
    const maxSpeed=clamp(Math.sqrt(14*31/Math.max(bend,.09)),19.8,46)*(1-.064*rain)
    const pace=Math.max(0,player.speed+(12+.22*player.speed-lead)*.62)
    // A closing car can take the inside line in the wet hairpin. Ease off
    // the leader's speed cap before their two long noses overlap. This is
    // still a pedal command, capped by the same lateral grip as the player.
    const closing=lead>0?clamp(((car.spec?.body??body).length+9-lead)/6,0,1):0
    const escape=closing*clamp(player.speed-car.speed+.8,0,2.4)
    const goal=Math.min(maxSpeed+escape,pace)
    input.steer=clamp(2.64*target,-1,1)
    input.throttle=clamp(.26+(goal-car.speed)*.75,0,1)
    input.brake=car.speed>.5?clamp((car.speed-goal-1.35)*.45,0,.84):0
    input.boost=Number(lead<-22&&bend<.17&&goal>car.speed+2)
    this.hold=Math.max(0,this.hold-dt);this.cooldown=Math.max(0,this.cooldown-dt)
    if(!this.cooldown&&Math.abs(input.steer)>.57&&car.speed>14&&Math.abs(p.lateral)<5.8){
      this.hold=.115;this.cooldown=1.58
    }
    input.handbrake=Number(this.hold>0)
    if(Math.abs(input.steer)>.64&&car.speed<goal+1.3&&!input.brake)input.throttle=1
    car.step(dt,input,rain)
    const impact=collide(player,car)
    track.contain(car,track.nearest(car.x,car.z))
    this.distance=Math.hypot(player.x-car.x,player.z-car.z)
    const matched=player.slip*car.slip>0&&Math.abs(angleDiff(player.heading,car.heading))<.99
    this.near=this.distance<24&&Math.min(player.drift,car.drift)>.12&&matched
    this.time+=dt
    if(impact>2.6)this.breakLink()
    else if(this.near){
      this.grace=1.55;this.link+=dt
      this.longest=Math.max(this.link,this.longest)
      this.best=Math.max(this.longest,this.best)
    }else if(this.grace>0){
      this.grace-=dt
      if(this.grace<=0)this.breakLink()
    }
    return impact
  }
  breakLink(){this.grace=this.link=0;this.near=false}
}
