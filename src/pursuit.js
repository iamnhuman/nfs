import {angleDiff,clamp,gantries} from './track.js'
import {body as gt} from './gt500.js'
import {Footwork,committedStation,mixFoot,runningFoot,stance,stompFoot,strideLength,toeReach} from './stride.js'
export {runningFoot,stance}

const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const mix=(a,b,t)=>a+(b-a)*t
const {cos,sin,abs}=Math
const joinTurn=join=>ease((join-.48)/.52)
export const fallIn=5.66

// Four contact patches sampled at car-roof height on the supplied feet.
// Coordinates are metres outboard and forwards from the centre of impact.
// Both the asphalt shader and the narrow phase use these same ellipses.
export const sole=[
  [0,-2.4,10.28,8.87],[-.33,7.52,4.11,7.37],
  [7.72,3.95,4.07,6.78],[-7.34,-.15,2.86,4.05]
]
export const treadGLSL=sole.map(([x,y,w,h])=>
  '  d=min(d,length((p-vec2('+x.toFixed(2)+','+y.toFixed(2)+'))/vec2('+w+','+h+')));').join('\n')

// Exact intersection of the yawed rectangular chassis and an ellipse.
// Transform the four edges to a unit circle, then test each finite segment.
function contact(x,y,ax,ay,bx,by){
  const dx=x+ax,dy=y+ay
  const u=clamp(-(dx*bx+dy*by)/(bx*bx+by*by),-1,1)
  return (dx+bx*u)**2+(dy+by*u)**2<=1
}
export function trampled(target,car,body=car.spec?.body??gt){
  const {x,z,c,s,side}=target
  const u=((car.x-x)*c-(car.z-z)*s)*side
  const v=-(car.x-x)*s-(car.z-z)*c
  if(abs(u)>15||abs(v)>18)return false
  const a=car.heading-target.heading,j=sin(a),k=cos(a)
  const w=body.halfWidth,l=body.halfLength
  for(const [tx,ty,rx,ry] of sole){
    const dx=(u-tx)*side,dy=v-ty
    if(abs(dx*k+dy*j)<=w&&abs(dy*k-dx*j)<=l)return true
    const px=dx/rx,py=dy/ry,wx=w*k/rx,wy=w*j/ry,lx=-l*j/rx,ly=l*k/ry
    if(contact(px,py,wx,wy,lx,ly)||contact(px,py,-wx,-wy,lx,ly)||
       contact(px,py,lx,ly,wx,wy)||contact(px,py,-lx,-ly,wx,wy))return true
  }
  return false
}

// Keep the foot and its ankle out of the depot, the enclosed steel arch,
// cable stays, railway and the supports of the large signs.
export function openDeck(track,station){
  const m=track.raceDistance(station,0)
  if(m>track.length-41||m<337||m>1302&&m<1496||m>923&&m<1033)return false
  for(const at of gantries)if(m>at-17&&m<at+23)return false
  return true
}
export function aimFoot(track,m,side,time,lead,count=0){
  const offset=side*(7.17+.74*Math.cos(count*2.37+.82))
  const {x,z,heading}=track.at(m,offset)
  const c=cos(heading),s=sin(heading)
  return {x,z,c,s,heading,side,station:m,mark:time,hit:time+lead,lead,
    ankleX:x+toeReach*s,ankleZ:z+toeReach*c}
}

function wrapped(track,a,b){
  const len=track.length
  return a-b-len*Math.round((a-b)/len)
}
// A run owns the targeting clock. No camera, render cadence or replay
// sample can change the locked point or inflict a second hit.
export class Pursuit{
  constructor(track){this.track=track;this.reset()}
  reset(){
    this.began=null
    this.lastM=this.intent=this.current=this.defeat=null
    this.evaded=0;this.station=0;this.runner=0
    this.walk=new Footwork(this.track)
    this.contacts=[]
    this.next=0;this.serial=0;this.wake=0;this.rage=false
    this.history=[];this.recorded=-Infinity
  }
  tick(car,p,now,dt){
    if(this.defeat)return this.current
    const track=this.track
    if(this.began===null){
      this.began=now
      this.lastM=p.m
      this.station=p.m
    }
    this.station+=wrapped(track,p.m,this.lastM)
    this.lastM=p.m
    const since=now-this.began
    if(since<fallIn)return null
    const forward=-sin(p.heading)*car.vx-cos(p.heading)*car.vz
    const paceNow=clamp(forward,-12,63)
    if(!this.current){
      this.runner=this.station-72
      const position=track.at(this.runner)
      const crossing=Math.hypot(position.x+86,position.z+341)
      // Round the eastern side of the bridge entrance. A straight line
      // from the quay to the runner crosses the player on the first bend.
      // Lock the arc at departure so braking can't swing it across the car.
      const entry=track.raceDistance(this.station+.85*paceNow,0)
      this.arc=105*(1-ease((entry-330)/125))
      this.wake=now+clamp(crossing/46,3.25,6.6)
      this.next=this.wake+.15
      this.rage=true
    }
    let warning=false,landed=false,missed=false
    const rush=clamp((now-this.wake)/67+this.evaded*.045,0,1)
    if(now>=this.next&&!this.intent){
      const lead=mix(1.78,1.29,rush)
      const prediction=this.station+paceNow*lead+clamp(car.accel||0,-4.8,6)*lead*lead*.32
      if(openDeck(track,prediction)&&prediction-this.runner<171&&prediction-this.runner>-4){
        const side=abs(p.lateral)>.65?Math.sign(p.lateral):(this.serial%2?1:-1)
        this.intent=aimFoot(track,prediction,side,now,lead,this.serial++)
        this.intent.origin=this.runner
        warning=true
      }
    }
    const target=this.intent
    const t=target?now-target.hit:-10
    if(target&&t<=stance){
      // Lean into a committed stride. At the instant of contact the hip is
      // about twenty metres behind the ankle, even if the driver has braked.
      this.runner=committedStation(target,t)
    }else{
      const gap=this.station-this.runner
      const speed=clamp(paceNow+(gap-66)*.86,-12,57)
      this.runner+=dt*speed
    }
    const previous=this.current
    const progress=clamp((now-this.began-fallIn)/(this.wake-this.began-fallIn),0,1)
    const swing=ease(progress)
    if(target&&t>=0&&!target.landed){
      landed=true
      target.landed=true
    }
    if(target&&t>stance&&!target.scored){
      target.scored=true
      this.evaded++
      missed=true
    }
    const frame={time:now,since,runner:this.runner,join:swing,arc:this.arc,target,evaded:this.evaded,
      warning,landed,missed,roar:this.rage,covered:!openDeck(track,this.station)}
    const body=bodyPose(track,frame)
    if(swing<1){
      // Unwrap the steering arc while crossing the channel. Otherwise a
      // moving target passing due south reverses the turn in a single tick.
      const turn=previous?.turn??body.turn
      frame.turn=turn+angleDiff(body.turn,turn)
      body.heading+=(frame.turn-body.turn)*joinTurn(swing)
    }
    this.walk.step(body,frame,dt,this.station,paceNow)
    if(frame.contact){
      this.contacts.push(frame.contact)
      if(this.contacts.length>256)this.contacts.splice(0,32)
    }
    this.rage=false
    if(target&&t>=0&&t<=stance&&trampled(target,car))this.defeat=frame
    if(target&&t>1.23){
      this.next=target.hit+mix(3.37,2.36,rush)+.36*Math.sin(this.serial*2.41)
      this.intent=null
    }
    this.current=frame
    // Keep a little more than the 12 s replay buffer. Copy only simulation
    // coordinates, never geometry or pixels.
    if(now-this.recorded>.03||warning||frame.contact||landed||missed||this.defeat||previous?.target!==target){
      this.history.push(frame)
      this.recorded=now
      if(this.history.length>540)this.history.splice(0,52)
    }
    return frame
  }
  at(time){
    if(!this.current||time<this.history[0]?.time)return null
    if(time>=this.current.time)return this.current
    const states=this.history
    let i=0,hi=states.length
    while(i+1<hi){
      const j=(i+hi)>>1
      if(states[j].time<=time)i=j
      else hi=j
    }
    const a=states[i],b=states[i+1]??this.current
    const f=clamp((time-a.time)/Math.max(.00001,b.time-a.time),0,1)
    return {...a,time,since:a.since+(time-a.time),runner:mix(a.runner,b.runner,f),join:mix(a.join,b.join,f),
      turn:a.turn==null?undefined:mix(a.turn,b.turn??a.turn,f),stride:mix(a.stride,b.stride,f),feet:a.feet.map((p,k)=>mixFoot(p,b.feet[k],f))}
  }
}

// The same pose is evaluated for live play, mirror, freeze frame and replay.
function bodyPose(track,state){
  const {runner,join,time,target,arc=0}=state
  const intro=state.since-fallIn
  const stride=state.stride??(runner+6)/strideLength*Math.PI
  const t=target?time-target.hit:-10
  const reach=ease((t+1.05)/1.05)*(1-ease((t-stance)/.86))
  const lift=ease((t+1.16)/.53)*(1-ease((t+.58)/.58))
  const weight=ease((t+.23)/.31)*(1-ease((t-.16)/.56))
  const at=track.at(runner),a=track.at(runner-12),b=track.at(runner+12)
  const yaw=Math.atan2(a.x-b.x,a.z-b.z)
  const dir=yaw+(target?angleDiff(target.heading,yaw)*reach:0)
  // On a hairpin the pelvis cuts inside the bend just as the foot commits.
  // Retain the forward travel but keep the knee within its anatomical reach.
  let x=mix(-86,at.x,join)+4*arc*join*(1-join),z=mix(-341,at.z,join)
  if(target){
    const d=target.station-runner
    const radius=target.side*6.1
    x=mix(x,target.x+target.s*d-target.c*radius,reach)
    z=mix(z,target.z+target.c*d+target.s*radius,reach)
  }
  const h0=Math.atan2(-86-at.x-4*arc*(1-2*join),-341-at.z)
  const turn=state.turn??angleDiff(dir,h0)
  const heading=h0+turn*joinTurn(join)
  const ahead=track.at(runner+50)
  const attention=clamp(angleDiff(Math.atan2(x-ahead.x,z-ahead.z),heading),-.63,.63)
  return {x,z,heading,turn,stride,join,t,reach,lift,weight,side:target?.side||0,
    intro,blend:ease(intro/.78),attention,time,
    lean:clamp(angleDiff(b.heading,a.heading)*.29,-.21,.21)}
}

export function pursuitPose(track,state){
  const pose=bodyPose(track,state)
  // The fixed step supplies the anchors. The analytic fallback is useful
  // for previewing an isolated strike without simulating the preceding lap.
  pose.feet=state.feet??[-1,1].map(side=>state.target?.side===side&&pose.t>=0&&pose.t<=stance?
    stompFoot(state.target):runningFoot(track,state.runner,side))
  return pose
}
