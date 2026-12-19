import {clamp} from './track.js'

export class Run {
  constructor(length,record=0,bestLap=0){
    this.length=length
    this.record=record
    this.bestLap=bestLap
    this.reset()
  }
  reset(){
    this.outlap=false
    this.total=this.lapTime=this.progress=this.last=0
    this.lap=1
    this.cancel()
  }
  join(m){
    this.reset()
    this.progress=this.last=m
    this.outlap=m>0
  }
  cancel(){
    this.streak=this.grace=this.chain=0
    this.multiplier=1
  }
  bank(){
    const points=Math.round(this.chain)
    this.total+=points
    this.record=Math.max(this.record,this.total)
    this.cancel()
    return points
  }
  update(car,m,dt,crash) {
    let delta=m-this.last
    if(delta>this.length/2) delta-=this.length
    if(delta<-this.length/2) delta+=this.length
    this.last=m
    this.progress+=delta
    this.lapTime+=dt
    const event={}
    if(crash>3.3){
      if(this.chain>3) event.lost=true
      this.cancel()
    }else if(car.drift>.10 && car.speed>7){
      this.streak+=dt*car.drift
      this.multiplier=clamp(1+Math.floor(this.streak/1.04),1,5)
      this.grace=1.55
      this.chain+=dt*car.speed*car.drift*this.multiplier*12
    }else if(this.grace>0){
      this.grace-=dt
      if(this.grace<=0) event.points=this.bank()
    }
    if(this.progress>=this.length-.005){
      this.progress-=this.length
      if(this.outlap){
        this.outlap=false
      }else{
        this.lap++
        event.lapTime=this.lapTime
        this.bestLap=this.bestLap?Math.min(this.lapTime,this.bestLap):this.lapTime
      }
      this.lapTime=0
      event.points=this.bank()
    }
    return event
  }
}
