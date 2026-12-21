import {angleDiff,clamp,HALF_WIDTH} from './track.js'
import {seaLevel} from './tug.js'

const {sin,cos,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const ease=v=>{const f=clamp(v,0,1);return f*f*(3-2*f)}
const width=8.16
export const strideLength=23
export const toeReach=10.5
export const stance=.28
// From ankle to the tip of the longest claw is 26.1 m. Reserve another
// 14 m for the far chase lens in portrait, even on a sudden brake.
const trailingRoom=42

// Heel and toe support points on the imported sole. The outer nails can
// hang off a parapet while the inner pads are still bearing on the deck.
export function surfaceAt(track,x,z){
  const p=track.nearest(x,z)
  if(p.distance<=HALF_WIDTH+.08)return 0
  if(z<=-290||z>=342||x<=-475||x>=516)return -4.7
  if(x>=-254&&x<=-64&&z>=-68&&z<=148||
     x>=66&&x<=438&&z>=-122&&z<=339)return -4.5
  return seaLevel
}
function plant(x,z,heading,side,base){
  // The mesh's deepest point is the outboard claw. Settle the pad itself
  // on the road, and let kelp and spray cover both toes when wading.
  const y=base===seaLevel?base-2.62:base-(base===0?.72:.48)
  return {x,z,heading,side,y,base,sole:y,swing:0,pitch:0}
}
// Extremal vertices of each pad in ankle space (lateral, forward,
// clearance). In particular the lowest toe is off the edge of the deck
// more often than it is above it. Test the other toes before wading.
const pads=[
  [[8.89,13.47,0],[10.1,14.02,.21],[3.51,14.8,.22],[-1.84,18.49,.36],
   [-1.51,11.34,.57],[11.66,19.5,.6],[-3.54,3.46,.61],[5.17,22.76,.65],
   [-5.7,4.4,.69],[-1.46,25.39,.88],[-7.28,7.46,.9],[-9.16,12.13,1.01]],
  [[9.26,11.99,0],[11.06,14.44,.05],[4.65,13.41,.16],[-.62,19.3,.26],
   [12.32,19.63,.46],[-1.15,11.83,.47],[-2.2,3.46,.49],[6,22.52,.51],
   [-8.46,11.54,.64],[-5.43,5.24,.72],[-.72,25.64,.74],[8.03,4.6,.96]]
]
function support(track,x,z,heading,side){
  const s=sin(heading),c=cos(heading)
  let level=seaLevel,top=seaLevel
  for(const [u,v,h] of pads[+(side>0)]){
    const floor=surfaceAt(track,x+u*side*c-v*s,z-u*side*s-v*c)
    if(floor-h>top){top=floor-h;level=floor}
    if(top===0)break
  }
  const foot=plant(x,z,heading,side,level)
  if(level!==seaLevel)foot.y=foot.sole=top-.2
  return foot
}
function lane(track,station,side){
  const p=track.at(station,side*width),to=track.at(station+19,side*width)
  return plant(p.x,p.z,Math.atan2(p.x-to.x,p.z-to.z),side,0)
}
function raise(a,b,f,stomp=false){
  const u=ease((f-.035)/.965)
  if(u<=0)return a
  if(u>=1)return b
  const swing=4*u*(1-u)
  const sweep=a.side*(stomp?2.4:1.4)*swing
  const heading=a.heading+angleDiff(b.heading,a.heading)*u
  return {
    x:mix(a.x,b.x,u)+cos(heading)*sweep,
    z:mix(a.z,b.z,u)-sin(heading)*sweep,
    sole:mix(a.y,b.y,u),y:mix(a.y,b.y,u)+(stomp?25.7:14.2)*swing,
    pitch:(stomp?-.24:.30*sin(2*PI*f))*swing,
    heading,swing,side:a.side,base:b.base
  }
}

// Evaluate one regular step without history for route probes and static
// previews. In the game the two anchors are held explicitly at 120 Hz.
export function runningFoot(track,distance,side){
  const n=(distance+6)/strideLength+(side===1?0:1)
  const k=Math.floor((n+.53)/2)*2,phase=n-k
  const m=distance-phase*strideLength+4
  return {...raise(lane(track,m,side),lane(track,m+2*strideLength,side),phase-.53),phase}
}

export function mixFoot(a,b,u){
  if(a===b)return a
  return {...a,x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,u),
    sole:mix(a.sole,b.sole,u),pitch:mix(a.pitch,b.pitch,u),swing:mix(a.swing,b.swing,u),
    heading:a.heading+angleDiff(b.heading,a.heading)*u}
}

export function committedStation(target,t){
  const end=target.station-30
  const f=clamp(1+t/target.lead,0,1)
  const endRate=clamp((end-target.origin)/target.lead,0,32)
  return mix(target.origin,end,f)+f*f*(1-f)*(end-target.origin-endRate*target.lead)+Math.max(0,t)*endRate
}
const signAt=i=>i%2?-1:1
export function stompFoot(target){
  return {...plant(target.ankleX,target.ankleZ,target.heading,target.side,0),y:-.33,sole:-.33}
}

export function strikePoint(foot,now,stomp=false){
  const {x,z,heading,side,base}=foot
  const c=cos(heading),s=sin(heading)
  return {x:x-toeReach*s,z:z-toeReach*c,c,s,side,base,time:now,stomp}
}

// At the instant the harbour animation gives way to the pursuit, the
// existing stance is the second quay landing, just before toe-off.
export class Footwork{
  constructor(track){
    this.track=track
    this.phase=0
    this.anchors=[plant(-57,-342,Math.PI+.079,-1,-4.7),plant(-104.3,-341.6,Math.PI-.079,1,-4.7)]
    for(const f of this.anchors)f.y=f.sole=-4.7
    this.previous=null
    this.station=null
    this.landing=null
    this.swingTarget=null
    this.plan=null
  }

  // Quantize a lunge to an integral number of steps. Hitting the floor
  // on exactly the promised side must not cancel the last supporting step.
  commit(goal){
    const advance=goal.station-30-goal.origin
    const duration=clamp(.64-.0038*(advance-42),.36,.64)
    const launch=committedStation(goal,-duration)
    let last=Math.max(Math.round(this.phase+advance/strideLength),Math.ceil(this.phase+1.51))
    if(signAt(last)!==goal.side)last++
    // A warning changes the pace. Finish the step already in flight at
    // its old destination rather than yanking the leg towards the strike.
    if(this.phase%1>.16&&Math.floor(this.phase)+1<last-1)this.landing=this.swingTarget
    this.plan={goal,last,start:this.phase,launch,duration}
  }
  nextPhase(body,state,dt){
    const {target,runner,warning}=state
    if(warning)this.commit(target)
    if(target&&this.plan){
      const {start,last,launch,duration}=this.plan,t=body.t
      if(t< -duration){
        const path=launch-target.origin
        const u=path>1?(runner-target.origin)/path:(t+target.lead)/(target.lead-duration)
        return mix(start,last-1,clamp(u,0,1))
      }
      if(t<0)return last+t/duration
      // Release the attacking foot at the end of the danger window.
      if(t<stance)return last+t/stance
      if(t<stance+.52)return last+1+(t-stance)/.52
    }
    const old=this.previous
    if(!old)return this.phase
    const d=Math.hypot(body.x-old.x,body.z-old.z)
    const turning=Math.abs(angleDiff(body.heading,old.heading))
    // Finish a started step on deceleration. A stopped animal must not
    // balance on one leg forever or march on the spot.
    const advance=Math.max(d/(this.phase<1?12:strideLength),turning/.81)
    if(advance<dt*.88){
      const next=Math.ceil(this.phase)
      if(next===this.phase&&d<.0001)return this.phase
      return next===this.phase?this.phase+advance:Math.min(next,this.phase+dt*.88)
    }
    return this.phase+advance
  }
  destination(index,u,body,state,rate){
    const side=signAt(index)
    const {target,runner}=state
    if(target&&this.plan){
      const {last,launch}=this.plan
      if(index===last)return stompFoot(target)
      if(index===last-1){
        // Plant the other foot between the hip at toe-off and at impact.
        const at=target.station-30,d=clamp((at-launch)*.5-5.6,-6,17)
        const station=clamp(this.limit,at-25,at-d)
        const foot=lane(this.track,station,side)
        // Brace with the toes pointing out. On a fast bend the inside
        // lane is shorter than the centreline by several metres.
        foot.heading-=side*.39
        return foot
      }
    }
    // Predict mid-stance from the measured displacement per footfall.
    // While backing away after a miss, step behind the hip. Shorten the
    // stride on deceleration and while pivoting in place.
    const lead=1-u+.46
    const pace=clamp((runner-this.station)/rate,-strideLength,strideLength)
    const station=Math.min(runner+5.6+pace*lead,this.limit)
    if(state.join>=1)return lane(this.track,station,side)
    const turn=clamp(angleDiff(body.heading,this.previous.heading)/rate,-.8,.8)
    const a=body.heading+turn*(1-u),c=cos(a),s=sin(a)
    const lateral=mix(13,width,state.join)*side
    const vx=body.x-this.previous.x,vz=body.z-this.previous.z
    const d=Math.max(rate,Math.hypot(vx,vz)/strideLength)
    const x=body.x+lateral*c-5.6*s+vx*lead/d
    const z=body.z-lateral*s-5.6*c+vz*lead/d
    if(state.join>.88){
      const at=lane(this.track,station,side),f=ease((state.join-.88)/.12)
      return support(this.track,mix(x,at.x,f),mix(z,at.z,f),a+angleDiff(at.heading,a)*f,side)
    }
    return support(this.track,x,z,a,side)
  }
  step(body,state,dt,carStation,carSpeed){
    this.limit=carStation-trailingRoom+Math.min(0,carSpeed)*.8
    const phase=Math.max(this.phase,this.nextPhase(body,state,dt))
    const step=Math.floor(phase),rate=Math.max(.0001,phase-this.phase)
    // Only follow through if the car has really cleared the supporting
    // leg. Otherwise transfer weight without inventing a second landing.
    if(state.landed)this.plan.hold=this.limit<state.target.station-47
    const transfer=state.target&&this.plan.hold?this.plan.last+1:-1
    if(step>Math.floor(this.phase)&&step!==transfer){
      const foot=this.landing??this.destination(step,1,body,state,rate)
      this.landing=null
      const stomp=!!state.target&&step===this.plan?.last
      this.anchors[step%2?0:1]=foot
      state.contact=strikePoint(foot,stomp?state.target.hit:state.time,stomp)
    }
    const f=phase-step,j=step%2
    const feet=this.anchors.slice()
    if(f>.035&&!state.contact&&step+1!==transfer){
      // Pick the next contact while the foot is rising. The moving shore
      // line in the local view must not pull it back up during descent.
      const to=this.landing??this.destination(step+1,f,body,state,rate)
      this.swingTarget=to
      if(f>.58)this.landing=to
      feet[j]=raise(feet[j],to,f,!!state.target&&step+1===this.plan?.last)
      const old=this.anchors[j],ankle=feet[j]
      if(ankle!==old){
        const u=ease((f-.58)/.42)
        ankle.y+=(old.y-ankle.sole)*(1-u)
        ankle.sole=mix(old.y,to.y,u)
      }
    }
    this.previous=body
    this.station=state.runner
    this.phase=phase
    state.feet=feet
    state.stride=phase*PI
    state.footstep=!!state.contact&&!state.contact.stomp
  }
}
