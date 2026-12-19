import {clamp,angleDiff} from './track.js'

// The uncut film and the optional live demonstration share this planner.
// It may only write steering and pedal inputs. The normal 120 Hz game
// integrator owns traction, collisions, and the car's position at all times.
export class Pilot {
  constructor(track){
    this.track=track
    this.hold=this.cooldown=0
    this.input={brake:0,throttle:0,boost:0,back:0,handbrake:0,steer:0}
  }
  plan(car,p,rain,step){
    const {track,input}=this
    const v=car.speed
    const look=Math.max(9,.57*v)
    const heading=m=>track.at(m).heading
    let target=44
    for(let ahead=0;ahead<=77;ahead+=7){
      const m=p.m+ahead+12
      const k=Math.abs(angleDiff(heading(m+12),heading(m-12)))/24
      const possible=Math.sqrt((14.94-rain*1.8)/Math.max(.0001,k)+Math.max(0,ahead-9)*24)
      target=Math.min(target,Math.max(18,possible))
    }
    const curve=angleDiff(heading(p.m+32),p.heading)
    const line=clamp(-curve*3,-2.72,2.72)+.72*Math.sin(p.m*.031)*Math.min(1,p.m/280)
    const aim=track.at(p.m+look,line)
    const bearing=Math.atan2(car.x-aim.x,car.z-aim.z)
    const error=angleDiff(bearing,car.heading-car.slip)
    const turn=2*v/Math.max(look,1)*error
    const maxTurn=Math.min(1.42,(16+3.3*car.drift)/Math.max(1,v))*(1-.115*rain)
    const steer=clamp(turn/Math.max(.4,maxTurn),-1,1)
    this.cooldown=Math.max(0,this.cooldown-step)
    this.hold=Math.max(0,this.hold-step)
    if(!this.cooldown&&Math.abs(steer)>.68&&v>17.4&&Math.abs(p.lateral)<4.8){
      this.hold=.116;this.cooldown=1.49
    }
    input.handbrake=Number(this.hold>0)
    input.steer=steer
    input.throttle=clamp(.42+(target-v)*.84,0,1)
    input.brake=clamp((v-target-.73)*.65,0,.97)
    if(Math.abs(steer)>.69&&v<target+1.05&&input.brake<.16)input.throttle=1
    input.boost=Number(p.m>695&&p.m<737&&v<target-3.4&&Math.abs(steer)<.21)
    return input
  }
}

export function driving(input){
  return !!(input.steer||input.handbrake||input.boost||input.throttle>.024||input.brake>.024)
}
