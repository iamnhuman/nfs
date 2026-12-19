import test from 'node:test'
import assert from 'node:assert/strict'
import {CarDynamics} from '../src/dynamics.js'
import {Conditions} from '../src/conditions.js'
import {thumbstick} from '../src/input.js'
import {shedResponse} from '../src/audio.js'

test('wet asphalt lengthens braking, the rear axle breaks away earlier',()=>{
  function run(wet){
    const car=new CarDynamics()
    const drive=(seconds,input)=>{for(let i=0;i<120*seconds;i++)car.step(1/120,input,wet)}
    drive(4,{throttle:1})
    const start=car.z
    drive(2.75,{brake:1})
    const stopping=start-car.z
    car.reset()
    drive(4,{throttle:1})
    drive(.65,{throttle:1,steer:.64})
    return {stopping,slip:car.slip}
  }
  const dry=run(0),rain=run(1)
  assert.ok(rain.stopping>dry.stopping+3)
  assert.ok(rain.slip>dry.slip+.07)
})
test('climate transitions are continuous, shelter dries the glass, pause freezes the wipers',()=>{
  const weather=new Conditions()
  const shed={x:1,z:142},bridge={x:0,z:36}
  weather.next();weather.update(bridge,.08)
  assert.ok(weather.rain>0&&weather.rain<.5)
  for(let i=0;i<240;i++)weather.update(bridge,1/60)
  assert.ok(weather.glassWet>.98)
  assert.equal(weather.shelter,0)
  const state=[weather.wipePhase,weather.glassWet]
  weather.update(bridge,0)
  assert.deepEqual([weather.wipePhase,weather.glassWet],state)
  weather.update(shed,4)
  assert.ok(weather.glassWet<.01)
  assert.equal(weather.shelter,1)
  weather.next();weather.change=0;weather.update(shed,0)
  assert.equal(weather.name,'Синие сумерки')
  assert.equal(weather.wipePhase,0)
})
test('analogue steering ignores neutral noise and preserves full lock',()=>{
  assert.equal(thumbstick(.08),0)
  assert.equal(thumbstick(-1),1)
  assert.equal(thumbstick(1),-1)
  assert.ok(thumbstick(-.5)<.5&&thumbstick(-.5)>.15)
  assert.equal(thumbstick(.77),-thumbstick(-.77))
})
test('stereo impulse is causal, bounded, decorrelated and decays',()=>{
  for(const sampleRate of [44100,48000,96000]){
    let channels
    shedResponse({sampleRate,createBuffer(n,len){
      channels=Array.from({length:n},()=>new Float32Array(len))
      return {getChannelData:i=>channels[i]}
    }})
    assert.equal(channels.length,2)
    const first=ch=>ch.findIndex(x=>x!==0)
    const energy=ch=>ch.reduce((n,x)=>n+x*x,0)
    assert.ok(first(channels[0])<first(channels[1]))
    for(const channel of channels){
      assert.ok(first(channel)>sampleRate*.016)
      assert.ok(energy(channel)>.5&&energy(channel)<.95)
      assert.ok(energy(channel.subarray(sampleRate))<.0003)
    }
  }
})
