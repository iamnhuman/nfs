import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Replay} from '../src/replay.js'
import {CarDynamics} from '../src/dynamics.js'
import {Circuit} from '../src/track.js'
import {TireEffects} from '../src/effects.js'

test('replay spans the last 12 seconds at variable cadence, preserves the simulation and clamps scrubbing',()=>{
  const movie=new Replay(),car=new CarDynamics(),other=new CarDynamics()
  const tandem={active:true,car:other,input:{throttle:1}}
  assert.equal(movie.start(),false)
  let t=0
  for(let i=0;i<6337;i++){
    t+=i%2?1/120:1/90
    car.x=-t*10;car.heading=t*.7;other.x=2+t
    movie.record(t,car,{brake:.72},tandem)
  }
  assert.equal(movie.length,12)
  assert.ok(movie.start())
  assert.equal(movie.current.time,t-12)
  assert.ok(Math.abs(movie.current.tandem.car.x-(2+t-12))<1e-8)
  const halfway=movie.seek(.5)
  assert.ok(Math.abs(halfway.car.x+(t-6)*10)<1e-8)
  assert.equal(halfway.input.brake,.72)
  assert.ok(halfway.tandem.active)
  assert.equal(movie.advance(2).time,t-6)
  movie.toggle()
  assert.equal(movie.advance(2).time,t-5)
  movie.changeSpeed()
  assert.equal(movie.advance(1).time,t-4.75)
  movie.record(1220,car,{},tandem)
  assert.equal(movie.end,t)
  assert.equal(movie.seek(1.25).time,t)
  assert.ok(movie.hold)
  movie.toggle()
  assert.equal(movie.clock,t-12)
  assert.ok(Math.abs(car.x+10*t)<1e-10)
  movie.active=false
  movie.record(t+1,car,{},{active:false})
  assert.equal(movie.available,false)
  movie.reset()
  assert.equal(movie.sample(0),null)
})

test('the three replay cameras keep a cornering driver in frame and clear of the shoulder',()=>{
  const path=new Circuit(),movie=new Replay(),car=new CarDynamics()
  for(let t=0;t<=12.01;t+=1/60){
    Object.assign(car,path.at(710+t*33,5.4*Math.sin(t*.57)))
    car.slip=.46*Math.sin(t*2)
    car.heading+=car.slip
    movie.record(t,car,{},{active:false})
  }
  movie.start()
  const tripod=new T.Vector3()
  for(const a of [1.78,.56]){
    const cam=new T.PerspectiveCamera(52,a,.05,1200)
    for(const mode of [0,1,2,3]){
      movie.mode=mode
      for(let i=0;i<=120;i++){
        const frame=movie.seek(i/120)
        movie.direct(cam,path);cam.updateMatrixWorld()
        const p=new T.Vector3(frame.car.x,.695,frame.car.z)
        const ndc=p.clone().project(cam)
        assert.ok(Math.abs(ndc.x)<.0001&&Math.abs(ndc.y)<.0001&&Math.abs(ndc.z)<1)
        assert.ok(p.distanceTo(cam.position)>3.5)
        assert.ok(path.nearest(cam.position.x,cam.position.z).distance<9.89)
        if(mode===1&&i===0)tripod.copy(cam.position)
        if(mode===1&&i>0&&i<11)assert.ok(tripod.distanceTo(cam.position)<.02)
      }
    }
  }
})

test('scrubbing selects historical tyre packets and restores the original live buffers byte for byte',()=>{
  const fx=new TireEffects(new T.Scene())
  for(let i=0;i<=90;i++){
    fx.clock.value=i*.1
    fx.clouds.emit(1,i,0,0,1,0,0,0,1,.22,i*.21,1)
    fx.tracks.emit(24,0,0,0,0,0,0,0,0,1,1,1)
  }
  const original=fx.clouds.buffer.array.slice()
  fx.rewind(5)
  assert.equal(fx.clock.value,4)
  assert.equal(fx.tracks.mesh.geometry.instanceCount,41)
  assert.equal(fx.clouds.mesh.geometry.instanceCount,10)
  assert.equal(fx.clouds.buffer.array[9*12],40)
  fx.rewind(6.1)
  assert.equal(fx.clouds.buffer.array[9*12],29)
  fx.resume()
  assert.equal(fx.clock.value,9)
  assert.deepEqual(fx.clouds.buffer.array,original)
  assert.equal(fx.clouds.mesh.geometry.instanceCount,91)
})

test('side exhaust follows loaded upshifts, boost and the same clock when rewinding',()=>{
  const car=new CarDynamics(),movie=new Replay(),input={throttle:1,boost:1}
  let cut
  for(let i=0;i<420;i++){
    const gear=car.gear
    if(i===190)input.boost=0
    car.step(1/120,input)
    if(car.gear>gear){
      assert.equal(car.overrun,1)
      cut??=i
    }
    movie.record(i/120,car,input,{active:false})
  }
  assert.ok(cut>0&&cut<190)
  const at=movie.sample((cut+.5)/120)
  assert.ok(at.car.jet>.99&&at.car.overrun>.9&&at.car.overrun<1)
  const saved={...at.car}
  const after=movie.sample(3.4)
  assert.ok(after.car.jet<.001&&after.car.overrun===0)
  assert.deepEqual(movie.sample((cut+.5)/120).car,saved)
  car.reset()
  assert.equal(car.jet+car.overrun+car.pulse,0)
})
