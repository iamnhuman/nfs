import * as T from 'three'
import {demolitionTower} from './fracture.js'
import {rigidFPS,leadIn,runFrames} from './fracture-plan.js'
import {impactData} from './impact.js'
import {splash} from './breaker.js'
import {spray} from './debris.js'

const smooth=T.MathUtils.smoothstep

export function breakwaters(scene,events,material,weather,small,steps,trajectory,dust,entries,casters){
  const plans=impactData(trajectory,events)
  dust.bind(scene,events,plans,steps,weather)
  const updateWater=splash(scene,plans,events,weather,small,entries)
  const lastFrame=Math.max(...events.map(e=>e.at))+(runFrames-1-leadIn)/rigidFPS
  const rebuild=events.map((ev,index)=>{
    const root=new T.Group()
    root.name=ev.side>0?'North Quay offices':'Shipyard elevator'
    root.position.set(ev.x,0,ev.z)
    scene.add(root)
    const updateTower=demolitionTower(root,ev,material,plans[index],dust.uniforms,casters)
    const updateFragments=spray(root,ev,plans[index],weather,small)
    return t=>{
      const a=t-ev.at
      const fall=smooth(a,.36,2.36)
      const power=smooth(a,-.06,.19)*(1-smooth(a,.22,1.67))+.37*smooth(a,1.43,1.8)*(1-smooth(a,1.8,3.45))
      ev.flash.set(ev.x-(7.73-5.68*fall)*ev.side,ev.h-1-34.5*fall,ev.z-5.37+fall*3,power*3.51)
      updateTower(a)
      updateFragments(a)
    }
  })
  return (t,walk,count,now)=>{
    for(const update of rebuild)update(t)
    dust.update(t)
    const waves=updateWater(t,walk,count,now)
    // Reflections on a stopped car must finish the falling dust and ripples.
    return t>=0&&(t<lastFrame||t<dust.end||waves)
  }
}
