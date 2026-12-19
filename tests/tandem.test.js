import test from 'node:test'
import assert from 'node:assert/strict'
import {Tandem,collide,gap} from '../src/tandem.js'
import {CarDynamics} from '../src/dynamics.js'
import {Circuit,clamp,angleDiff} from '../src/track.js'

const dt=1/120,track=new Circuit()
test('separation wraps at start and the partner obeys the same track and physics',t=>{
  assert.equal(gap(8,98,100),10)
  assert.equal(gap(97,8,100),-11)
  for(const rain of [0,1]){
    const car=new CarDynamics(),pair=new Tandem(track)
    car.reset(1.36,186,0)
    pair.active=true;pair.reset(car,track.nearest(car.x,car.z))
    let contacts=0,drift=0,lead=0,progress=0,last=0,maximum=0
    for(let i=0;i<100/dt;i++){
      const p=track.nearest(car.x,car.z),look=track.at(p.m+Math.max(9,car.speed*.64),1.36)
      const angle=Math.abs(angleDiff(track.at(p.m+30).heading,p.heading))
      const target=Math.atan2(car.x-look.x,car.z-look.z)
      const steer=clamp(2.35*angleDiff(target,car.heading-car.slip),-1,1)
      const speed=22+14*(1-clamp(angle*1.9,0,1))
      car.step(dt,{steer,throttle:Number(car.speed<speed),brake:Number(car.speed>speed+2)},rain)
      const after=track.nearest(car.x,car.z)
      if(pair.step(car,after,rain,dt)>2)contacts++
      track.contain(car,after)
      if(pair.car.drift>.12)drift+=dt
      maximum=Math.max(maximum,track.nearest(pair.car.x,pair.car.z).distance)
      lead+=pair.distance*dt
      progress+=gap(after.m,last,track.length);last=after.m
      if(progress>track.length)break
    }
    assert.ok(progress>=track.length)
    assert.equal(contacts,0)
    assert.ok(drift>8&&pair.best>.3)
    assert.ok(lead/pair.time<21&&maximum<8.35)
    pair.reset(car,track.nearest(car.x,car.z))
    assert.equal(pair.link,0)
    assert.ok(pair.best>.3)
    t.diagnostic((rain?'Wet':'Clear')+' • leader drift '+drift.toFixed(2)+' s, best tandem '+pair.best.toFixed(2)+' s')
  }
})
test('two-car impacts separate both footprints, conserve momentum and only dissipate closing speed',()=>{
  const a=new CarDynamics(),b=new CarDynamics()
  b.reset(1.46,0,0)
  a.vx=8;a.vz=-23
  b.vx=1;b.vz=-20
  assert.equal(collide(a,b),7)
  assert.ok(b.x-a.x>1.68)
  assert.ok(Math.abs(a.vx+b.vx-9)<1e-10)
  assert.ok(a.vx<b.vx&&a.vz===-23&&b.vz===-20)
  assert.equal(collide(a,b),0)
  a.reset(0,0);b.reset(0,4.6,Math.PI*.31)
  assert.equal(collide(a,b),0)
})
