import * as T from 'three'
import {addLeviathan} from './leviathan.js'
import {breakwaters} from './demolition.js'

export const landfall=[3.92,7.18]

export function targets(){
  return [
    {side:1,x:-15,z:-319,h:52,at:landfall[0],flash:new T.Vector4(0,0,0,0)},
    {side:-1,x:-145,z:-325,h:61,at:landfall[1],flash:new T.Vector4(0,0,0,0)}
  ]
}

// Only the forward simulation can arm the encounter. Keep past start times
// for the whole replay window. Reset across the island where the quay is hidden.
export class HarbourClock{
  constructor(on=true){this.enabled=on;this.reset()}
  reset(){this.history=[{time:-Infinity,start:null}]}
  toggle(m,time){
    this.enabled=!this.enabled
    this.reset()
    if(this.enabled&&m>=74&&m<=530)this.history.push({time,start:time})
  }
  tick(m,time,moving){
    if(!this.enabled||!moving)return
    const active=this.history.at(-1).start!==null
    const arm=m>=74&&m<371
    const clear=m>925&&m<1190
    if(active&&clear||!active&&arm){
      this.history.push({time,start:arm?time:null})
      if(this.history.length>5)this.history.shift()
    }
  }
  at(time){
    if(!this.enabled)return -Infinity
    for(let i=this.history.length-1;i>=0;i--){
      const entry=this.history[i]
      if(time>=entry.time)return entry.start===null?null:time-entry.start
    }
    return null
  }
}

export function addHarbour(scene,weather,maps,strikes,building,small){
  const wreck=breakwaters(scene,strikes,building,weather,small)
  const creature=new T.Group()
  creature.name='Undertow'
  scene.add(creature)
  const move=addLeviathan(creature,weather,maps,strikes)
  let last=-Infinity
  return function update(age,elapsed,car,audio,dt){
    creature.visible=age!==-Infinity
    const t=age??-1
    if(creature.visible){
      const idle=-.11*Math.sin(elapsed*.8)-.54
      move(T.MathUtils.lerp(idle,t,T.MathUtils.smoothstep(t,0,1.22)))
    }
    wreck(t)
    if(dt>0&&t>last&&t-last<.16){
      for(const ev of strikes){
        const distance=Math.hypot(car.x-ev.x,car.z-ev.z)
        const hit=ev.at+Math.min(1.8,distance/343)
        const cry=hit-2.02
        const volume=T.MathUtils.clamp(219/Math.max(distance,1),.14,1)
        if(last<cry&&t>=cry)audio.bellow(volume)
        if(last<hit&&t>=hit)audio.collapse(volume)
      }
    }
    last=t
    return t>=0&&t<17&&car.z<134&&car.x>-247
  }
}

export function lookout(m){
  return T.MathUtils.smoothstep(m,56,156)*(1-T.MathUtils.smoothstep(m,359,447))
}
