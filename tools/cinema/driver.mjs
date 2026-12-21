// A reproducible stunt driver. The film and the continuous lap are driven
// through the same five inputs, fixed timestep and wall checks as the game.
import {CarDynamics} from '../../src/dynamics.js'
import {Circuit,GRID} from '../../src/track.js'
import {Pilot} from '../../src/pilot.js'
import {hallWeight} from '../../src/depot.js'
import {HarbourClock} from '../../src/harbour.js'
import {pathToFileURL} from 'node:url'

export const step=1/120
export class Driver extends Pilot {
  constructor(track,rain=0,launch=0,origin=GRID,spec){
    super(track)
    this.car=new CarDynamics(spec)
    const spawn=track.at(origin)
    this.car.reset(spawn.x,spawn.z,spawn.heading)
    this.rain=rain
    this.harbour=new HarbourClock()
    this.time=0
    this.launch=launch
    this.maxOffset=this.collisions=0
    this.driftSeconds=0
    this.steerPeak=0
    this.cursor=this.track.nearest(this.car.x,this.car.z)
  }
  drive(){
    const {track,car,input,cursor:p,rain}=this
    this.plan(car,p,rain,step)
    if(this.time<this.launch){
      input.steer=0;input.throttle=0
      input.brake=0;input.handbrake=0;input.boost=0
    }
    car.step(step,input,rain*(1-.72*hallWeight(car.x,car.z)))
    this.cursor=track.nearest(car.x,car.z)
    this.maxOffset=Math.max(this.maxOffset,this.cursor.distance)
    this.steerPeak=Math.max(this.steerPeak,Math.abs(car.slip))
    if(car.drift>.4)this.driftSeconds+=step
    const hit=track.contain(car,this.cursor)
    if(hit>.001)this.collisions++
    this.time+=step
    this.harbour.tick(this.cursor.m,this.time,input.throttle>0||car.speed>.1)
  }
}
export function drive(track,rain=0,launch=0,tail=0,origin=GRID,spec){
  const driver=new Driver(track,rain,launch,origin,spec)
  const states=[]
  let finish=null
  do{
    const {time,car,cursor,input,harbour}=driver
    states.push({time,car:{...car},m:cursor.m,offset:cursor.lateral,input:{...input},age:harbour.at(time)})
    driver.drive()
    if(finish===null&&track.raceDistance(driver.cursor.m,origin)<1&&
        track.raceDistance(cursor.m,origin)>track.length-5)finish=driver.time
    if(finish!==null&&driver.time>=finish+tail)break
  }while(driver.time<103)
  return {driver,states,finish}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const wet of [0,1]){
    const {driver,states}=drive(new Circuit(),wet)
    console.log('Wet',wet,'Duration',driver.time.toFixed(2),'Max offset',driver.maxOffset.toFixed(2),'Hits',driver.collisions,'Drift >40%',driver.driftSeconds.toFixed(2),'Peak angle',Math.round(driver.steerPeak*180/Math.PI))
    if(process.argv.includes('--log')){
      console.log('t  m  offset speed slip° throttle brake handbrake phase')
      for(let i=0;i<states.length;i+=60){
        const {time,m,offset,car:{speed,slip},input,age}=states[i]
        const fmt=n=>n.toFixed(1)
        console.log(...[time,m,offset,speed,slip*57.296,input.throttle,input.brake,input.handbrake,age||0].map(fmt))
      }
    }
  }
}
