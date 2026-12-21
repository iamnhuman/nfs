import * as T from 'three'
import {GRID,farTower} from './track.js'
import {addLeviathan,steps} from './leviathan.js'
import {harbourSun} from './quay-shadow.js'
import {QuayDust} from './ash.js'
import {breakwaters} from './demolition.js'

export const landfall=[3.92,7.18]
// Start with the right foot planted and the claw already rising. The hand,
// breakage cache, dust and delayed sound still share the same authored clock.
export const windUp=2.52

export function targets(){
  return [
    {side:1,x:-30,z:-321,h:52,at:landfall[0],flash:new T.Vector4(0,0,0,0)},
    {side:-1,...farTower,at:landfall[1],flash:new T.Vector4(0,0,0,0)}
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
    if(this.enabled&&m>=GRID-.01&&m<=530)this.history.push({time,start:time})
  }
  tick(m,time,moving){
    if(!this.enabled||!moving)return
    const active=this.history.at(-1).start!==null
    const arm=m>=GRID-.01&&m<371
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
      if(time>=entry.time)return entry.start===null?null:windUp+(time-entry.start)
    }
    return null
  }
}

export function addHarbour(scene,weather,maps,strikes,building,small,renderer,{dust=new QuayDust(small),entries,motions}={}){
  const casters=[]
  const wreck=breakwaters(scene,strikes,building,weather,small,steps,maps.collapse,dust,entries,casters)
  const creature=new T.Group()
  creature.name='Godzilla'
  scene.add(creature)
  const move=addLeviathan(creature,weather,{...maps,quay:dust.uniforms},strikes,small)
  const model=creature.getObjectByName('Godzilla / Minus')
  motions?.push(model,...casters.filter(m=>m.userData.palette))
  const shadow=renderer?harbourSun(model,casters,small):null
  let last=-Infinity
  return function update(age,elapsed,car,audio,dt,pose=null,walk=null,count=0,now=elapsed){
    creature.visible=age!==-Infinity
    const t=age??-1
    if(creature.visible){
      // Breathe in the launch pose while parked, without consuming the hit.
      const sway=.019*Math.sin(elapsed*.93)
      const blend=age===null?1:t>=windUp?1-T.MathUtils.smoothstep(t,windUp,windUp+.18):0
      move((age??windUp)+sway*blend,pose)
    }
    const active=wreck(t,walk,count,now)
    if(shadow){
      const range=pose?0:Math.hypot(car.x+96,car.z+358)
      const weight=(1-T.MathUtils.smoothstep(range,491,576))*T.MathUtils.smoothstep(weather.sun,0,.045)
      shadow(renderer,weight,creature.visible,pose)
    }
    if(dt>0&&t>last&&t-last<.16){
      if(creature.visible&&!pose)for(const step of steps){
        const distance=Math.hypot(car.x-step.x,car.z-step.z)
        const soundAt=step.land+Math.min(1.8,distance/343)
        if(last<soundAt&&t>=soundAt)audio.footfall?.(T.MathUtils.clamp(180/Math.max(distance,1),.1,1))
      }
      const release=7.97+Math.min(1.8,Math.hypot(car.x+101,car.z+318)/343)
      if(last<release&&t>=release)audio.bellow(.71,true)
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
    return !!pose||active&&car.z<134&&car.x>-247
  }
}

export function lookout(m){
  // Leave headroom for the second wind-up as the car closes the distance.
  const {smoothstep}=T.MathUtils
  return smoothstep(m,56,156)*(1+.89*smoothstep(m,222,338))*(1-smoothstep(m,371,464))
}
