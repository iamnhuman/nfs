import * as T from 'three'
import {hallWeight} from './depot.js'
import {wipe} from './cockpit.js'

export const climates=['Золотой час','Ночной ливень','Синие сумерки']
export class Conditions{
  constructor(index=0){
    this.index=index%climates.length
    this.rain=Number(this.index===1)
    this.night=this.index===1?1:this.index===2?.8:0
    this.day=this.index===1?.046:this.index===2?.22:1
    this.sun=this.index===0?1:0
    this.electric=this.index===1?1.23:this.index===2?1:.32
    this.shelter=0
    this.wetness=.81
    this.uniform={value:new T.Vector4()}
    this.change=0
    this.wipePhase=0
    this.glassWet=0
    this.update({x:0,z:186},0)
  }
  get name(){return climates[this.index]}
  next(){this.index=(this.index+1)%climates.length;this.change=2.5}
  update(car,dt){
    const i=this.index
    const rate=this.change?1-Math.exp(-dt*3.35):1
    const approach=(val,goal)=>val+(goal-val)*rate
    this.night=approach(this.night,i===1?1:i===2?.80:0)
    this.rain=approach(this.rain,i===1?1:0)
    this.sun=approach(this.sun,i===0?1:0)
    this.electric=approach(this.electric,i===1?1.23:i===2?1:.32)
    this.day=approach(this.day,i===1?.046:i===2?.22:1)
    this.wetness=approach(this.wetness,i===1?1:i===2?.64:.81)
    this.shelter=hallWeight(car.x,car.z)
    this.glassWet=T.MathUtils.damp(this.glassWet,this.rain*(1-this.shelter),1.3,dt)
    if(this.rain>.025)this.wipePhase=(this.wipePhase+dt*wipe.rate)%(2*Math.PI)
    else this.wipePhase=0
    this.change=Math.max(0,this.change-dt)
    this.uniform.value.set(this.night,this.rain,this.wetness,this.sun)
  }
}
