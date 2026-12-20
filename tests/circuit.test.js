import test from 'node:test'
import assert from 'node:assert/strict'
import {CarDynamics} from '../src/dynamics.js'
import {Circuit,angleDiff,clamp,GRID,HALF_WIDTH} from '../src/track.js'
import {Run} from '../src/run.js'
import {makeRoad} from '../src/road.js'
import * as T from 'three'

const track=new Circuit()
const dt=1/120

test('taking the wheel never counts the remaining part of a showcase lap as a record',()=>{
  const run=new Run(100,430,90)
  const car={drift:0,speed:30}
  run.join(96)
  assert.equal(run.outlap,true)
  const first=run.update(car,.15,.14,0)
  assert.equal(first.lapTime,undefined)
  assert.equal(run.lapTime,0)
  assert.equal(run.lap,1)
  assert.equal(run.outlap,false)
  assert.equal(run.bestLap,90)
  for(let i=1;i<=99;i++)run.update(car,i,.69,0)
  const clean=run.update(car,.22,.69,0)
  assert.ok(Math.abs(clean.lapTime-69)<1e-8)
  assert.equal(run.bestLap,clean.lapTime)
  assert.equal(run.lap,2)
  assert.equal(run.record,430)
})

test('continuous road, consistent winding, correct lateral coordinates',()=>{
  const textures=Object.fromEntries(['asphalt','normal','roughness','cracks'].map(k=>[k,new T.Texture()]))
  const {road}=makeRoad(new T.Scene(),track,textures)
  const normal=road.geometry.attributes.normal
  for(let i=0;i<normal.count;i++)assert.ok(normal.getZ(i)>.99)
  for(let i=-7;i<track.length;i+=3){
    const offset=Math.sin(i)*9
    const p=track.at(i,offset), nearest=track.nearest(p.x,p.z)
    assert.ok(Math.abs(nearest.lateral-offset)<.05)
    const repeat=track.at(i+track.length,offset)
    assert.ok(Math.hypot(repeat.x-p.x,repeat.z-p.z)<.001)
  }
})

test('lap counting rejects reversing over start and oscillating across it',()=>{
  const run=new Run(100)
  const car={speed:20,drift:0}
  for(const m of [99,95,99,1,99,1,2,3])run.update(car,m,dt,0)
  assert.equal(run.lap,1)
  for(const m of [42,70,99,2])run.update(car,m,dt,0)
  assert.equal(run.lap,2)
  assert.ok(run.bestLap>0)
  assert.equal(run.progress,2)
})

test('chained drifts score, multiplier builds, hard collisions break a chain',()=>{
  const run=new Run(track.length)
  const car={drift:1,speed:22}
  for(let i=0;i<260;i++)run.update(car,i,dt,0)
  assert.equal(run.multiplier,3)
  assert.ok(run.chain>500)
  assert.ok(run.update(car,261,dt,8).lost)
  assert.equal(run.chain,0)
  assert.equal(run.total,0)
  for(let i=0;i<120;i++)run.update(car,262+i,dt,0)
  for(let i=0;i<190;i++)run.update({...car,drift:0},382+i,dt,0)
  assert.equal(run.total,264)
  assert.equal(run.record,264)
  run.reset()
  assert.equal(run.total,0)
  assert.equal(run.record,264)
})

test('the bridge line times one full circuit through the depot, including a false start in reverse',()=>{
  const run=new Run(track.length)
  const car={drift:0,speed:12}
  const advance=distance=>run.update(car,track.raceDistance(GRID+distance),dt,0)
  for(const distance of [0,-12,-.1,.1,14,575,1220,track.length-GRID-1,track.length-GRID+1,track.length-.05]){
    assert.equal(advance(distance).lapTime,undefined)
    assert.ok(Math.abs(distance-run.progress)<.00001)
  }
  assert.ok(advance(track.length+.03).lapTime>0)
  assert.equal(run.lap,2)
  assert.equal(track.raceDistance(0),track.length-GRID)
})

// Exercise every bend using the same input and fixed timestep as the game.
function lap(guide){
  const car=new CarDynamics(), run=new Run(track.length)
  const start=track.at(GRID)
  car.reset(start.x,start.z,start.heading)
  let hits=0, maxOffset=0
  for(let i=0;i<120*140;i++){
    const p=track.nearest(car.x,car.z)
    const look=track.at(p.m+Math.max(9,car.speed*.64))
    const curve=Math.abs(angleDiff(track.at(p.m+30).heading,p.heading))
    const heading=Math.atan2(car.x-look.x,car.z-look.z)
    const turn=clamp(2.35*angleDiff(heading,car.heading-car.slip),-1,1)
    const speed=22+14*(1-clamp(curve*1.9,0,1))
    car.step(dt,{steer:guide?turn:0,throttle:(!guide||car.speed<speed)?1:0,brake:guide&&car.speed>speed+2?1:0})
    const after=track.nearest(car.x,car.z)
    const impact=track.contain(car,after)
    if(impact>2)hits++
    maxOffset=Math.max(maxOffset,after.distance)
    const event=run.update(car,track.raceDistance(after.m),dt,impact)
    if(event.lapTime)return {time:event.lapTime,score:run.total,hits,maxOffset}
  }
  assert.fail('Could not finish simulated lap')
}

test('whole circuit can be driven cleanly with scored slides, riding barriers is slower',()=>{
  const clean=lap(true)
  assert.equal(clean.hits,0)
  assert.ok(clean.score>400)
  const wall=lap(false)
  assert.ok(wall.hits>5)
  assert.ok(wall.maxOffset<HALF_WIDTH)
  assert.ok(wall.time>clean.time+10)
})
