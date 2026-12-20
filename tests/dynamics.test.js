import test from 'node:test'
import assert from 'node:assert/strict'
import { CarDynamics, DisplayPose } from '../src/dynamics.js'

const gas = { throttle: 1 }
const left = { ...gas, steer: 1 }
const right = { ...gas, steer: -1 }
const nitro = { ...gas, boost: 1 }

test('the live camera moves uniformly across physics ticks without writing back to either vehicle',()=>{
  for(const hz of [50,60,75,90,120,144,165]){
    const car=new CarDynamics(),pose=new DisplayPose(car)
    const step=1/120,rate=1/hz
    let carry=0,last=null
    for(let i=0;i<2*hz;i++){
      carry+=rate
      while(carry>=step){
        if(carry<2*step)pose.beforeStep()
        car.z-=37*step
        car.heading+=2.3*step
        carry-=step
      }
      const z=car.z
      const view=pose.at(carry/step)
      if(last!==null&&i>2)assert.ok(Math.abs(view.z-last+37*rate)<1e-10)
      assert.ok(Math.abs(view.heading+view.z*2.3/37)<1e-10)
      assert.equal(car.z,z)
      last=view.z
    }
    car.reset(1,5,2)
    pose.reset()
    assert.equal(pose.at(.4).z,5)
    assert.equal(pose.visible.heading,2)
  }
})

function run(car, seconds, input = {}) {
  for (let i = 0; i < Math.round(seconds * 120); i++) car.step(1 / 120, input)
}

test('accelerates down -Z, shifts and can reset onto another heading', () => {
  const car = new CarDynamics()
  run(car, 4, gas)
  assert.ok(car.z < -55 && car.x === 0)
  assert.ok(car.speed > 25 && car.gear >= 3)
  run(car, 1, left)
  car.reset(8, 12, Math.PI / 2)
  run(car, 1, gas)
  assert.ok(car.x < 4 && car.z === 12)
  assert.equal(car.drift, 0)
  assert.equal(car.gear, 1)
})

test('the GT500 runs through six gears, with one short exhaust pulse per upshift',()=>{
  for(const rain of [0,1]){
    const car=new CarDynamics()
    const changes=[car.gear]
    for(let tick=0;tick<40*120;tick++){
      const before=car.overrun
      car.step(1/120,gas,rain)
      if(car.gear!==changes.at(-1)){
        changes.push(car.gear)
        assert.equal(car.overrun,1)
      }else assert.ok(car.overrun<=before)
      assert.ok(car.rpm>=1320&&car.rpm<=7800)
    }
    assert.deepEqual(changes,[1,2,3,4,5,6])
    assert.equal(car.overrun,0)
    assert.ok(car.speed>67)
    run(car,.5,nitro)
    assert.ok(car.jet>.99)
    run(car,.5,gas)
    assert.ok(car.jet<.001)
    car.reset(0,0,0)
    assert.deepEqual([car.gear,car.pulse,car.jet,car.overrun],[1,0,0,0])
  }
})

test('a small correction stays planted, full lock sustains a controllable slide', () => {
  const car = new CarDynamics()
  run(car, 4, gas)
  run(car, 0.1, left)
  run(car, 0.3, gas)
  assert.equal(car.drift, 0)
  assert.ok(car.heading > 0 && car.heading < 0.1)
  run(car, 6, left)
  assert.ok(car.slip > 0.45 && car.slip < 0.65)
  assert.ok(car.drift > 0.9 && car.steerAngle < 0)
  assert.ok(car.speed > 20 && car.speed < 26)
  assert.ok(car.lateralAccel > 0 && car.yawRate > 0)
  run(car, 0.8, right)
  assert.ok(car.slip < -0.45 && car.steerAngle > 0)
  assert.ok(car.lateralAccel < 0 && car.yawRate < 0)
  run(car, 1, gas)
  assert.ok(Math.abs(car.slip) < 0.02)
  assert.equal(car.drift, 0)
})

test('a short handbrake pull locks the rear, increases yaw, then restores grip', () => {
  const car = new CarDynamics()
  run(car, 4, gas)
  run(car, 0.2, { ...left, handbrake: 1 })
  assert.equal(car.wheelSpin, 0)
  run(car, 0.35, left)
  assert.ok(car.slip > 0.7 && car.wheelSpin > 0)
  run(car, 1.5)
  assert.ok(Math.abs(car.slip) < 0.01 && car.speed > 0)
})

test('braking pauses at a stop before engaging reverse and throttle drives out', () => {
  const car = new CarDynamics()
  run(car, 2, gas)
  run(car, 1.05, { brake: 1 })
  assert.equal(car.speed, 0)
  run(car, 1, { brake: 1 })
  assert.ok(car.vz > 0 && car.gear === -1 && car.wheelSpin < 0)
  run(car, 1, gas)
  assert.ok(car.vz < 0 && car.gear === 1 && car.wheelSpin > 0)
})

test('boost adds speed, runs out and recharges faster during slides', () => {
  const car = new CarDynamics()
  run(car, 3, nitro)
  assert.ok(car.speed > 36 && car.boosting && car.boost < 0.15)
  run(car, 0.5, nitro)
  assert.ok(!car.boosting && car.boost < 0.01)
  run(car, 1, gas)
  const before = car.boost
  run(car, 1, right)
  assert.ok(car.boost - before > 2 * before)
  run(car, 0.1, nitro)
  assert.ok(car.boosting)
})

test('changes to world velocity after contact persist into the next tick', () => {
  const car = new CarDynamics()
  run(car, 4, gas)
  car.vx = 4
  car.vz = -12
  car.step(1 / 120, {})
  assert.ok(Math.abs(car.vx - 4) < 0.1 && Math.abs(car.vz + 12) < 0.1)
  assert.ok(Math.abs(car.speed - Math.hypot(car.vx, car.vz)) < 1e-9)
  assert.ok(Math.abs(car.heading - car.slip - Math.atan2(-car.vx, -car.vz)) < 1e-9)
})
