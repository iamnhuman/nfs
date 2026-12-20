import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {CarDynamics} from '../src/dynamics.js'
import {axle} from '../src/rolling.js'
import {TireEffects} from '../src/effects.js'
import {PlumeShadow,TireVolume} from '../src/smoke.js'
import {LIGHT} from '../src/bake-layout.js'
import {WakeGrid} from '../src/plume.js'
import {Conditions} from '../src/conditions.js'
import {HALF_WIDTH} from '../src/track.js'

const create=()=>new TireEffects(new T.Scene())
const dry=()=>Object.assign(new Conditions(),{wetness:0,shelter:0})
const driven=()=>Object.assign(new CarDynamics(),{speed:26,vz:-26,wheelSpin:26/axle.radius})
const slide=()=>Object.assign(driven(),{vx:12,vz:-23,slip:.48,drift:.94,yawRate:.78,wheelSpin:104,lateralAccel:12})
function advance(car,fx,weather,dt,cursor){
  car.x+=car.vx*dt;car.z+=car.vz*dt
  fx.update(car,{throttle:1},dt,weather,cursor)
}

test('a freely rolling axle leaves no hot smoke, load and surface water affect emissions independently',()=>{
  const a=create(),b=create(),c=create(),dryDay=dry(),rain=Object.assign(new Conditions(1),{shelter:0})
  const car=driven(),turn=slide()
  for(let i=0;i<60;i++){
    advance(car,a,dryDay,1/60)
    advance(turn,b,dryDay,1/60)
    c.update(turn,{},1/60,rain)
  }
  assert.equal(a.clouds.mesh.visible,false)
  assert.equal(a.flow.count,0)
  for(const wheel of a.wheels){
    assert.equal(wheel.temperature,24)
    assert.ok(wheel.slip<1.e-5)
  }
  assert.ok(b.flow.count>60)
  assert.ok(c.flow.count>0&&c.flow.count<b.flow.count)
  assert.ok(b.wheels[1].temperature>b.wheels[0].temperature)
  assert.ok(b.wheels.every((w,i)=>w.temperature>c.wheels[i].temperature))
  assert.ok(c.clouds.buffer.array.some((v,i)=>i%12===3&&v<0),'wet spray is separate')
  car.wheelSpin=0
  for(let i=0;i<20;i++)advance(car,a,dryDay,1/60)
  assert.ok(a.flow.count>0,'locking a rolling tyre dissipates energy even without a yaw angle')
})

test('sparse 3D pressure projection suppresses divergence and never leaves a grid ghost',()=>{
  for(const compact of [false,true]){
    const grid=new WakeGrid(compact)
    grid.clear(0,0)
    const samples=[]
    for(let y=0;y<3;y++)for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){
      const a={x:x*.82,y:y*.74+1.39,z:z*.76,vx:x*.68,vy:.41*y,vz:z,weights:new Float32Array(8)}
      grid.scatter(a,0,0);samples.push(a)
    }
    grid.project()
    let before=0,after=0
    const {u,v,w,n,up,active,div}=grid
    assert.ok(grid.count>90)
    for(let i=0;i<grid.count;i++){
      const k=active[i]
      before+=div[k]**2
      after+=(u[k]-u[k-1]+v[k]-v[k-up]+w[k]-w[k-n])**2
    }
    assert.ok(before>5&&after<before*.43,'unresolved divergence '+after/before)
    const edge=samples.at(-1)
    grid.gather(edge,0,0,1)
    assert.ok(Math.abs(edge.vz)<3)
    grid.clear(115,-22)
    assert.equal(grid.count,0)
    for(const f of [u,v,w,grid.div,grid.p,grid.scratch,grid.mass])assert.ok(f.every(x=>x===0))
  }
})

test('the live solution advects, rises, respects a barrier and ages after release',()=>{
  const a=create(),b=create(),weather=dry(),car=new CarDynamics()
  const p=HALF_WIDTH-.11
  for(const fx of [a,b]){
    fx.clouds.emit(2.9,p,.13,.21,1.1,3,.48,0,2.9,.5,1,1)
    fx.clouds.emit(2.9,0,.16,5,1,0,.21,0,2.9,.52,.3,0)
  }
  a.flow.windX=2.7;b.flow.windX=-2.7
  for(let i=0;i<66;i++)for(const fx of [a,b]){
    fx.update(car,{},1/60,weather,{x:0,z:0,heading:0})
    const packet=fx.flow.packets[0]
    if(packet.y<.84)assert.ok(packet.x<HALF_WIDTH)
    assert.ok(packet.y>.08)
  }
  assert.ok(a.flow.packets[1].x-b.flow.packets[1].x>2.1)
  assert.ok(a.flow.packets[1].y>1.1)
  assert.ok(a.flow.packets[1].heat<.31)
  a.update(car,{},2,weather)
  assert.equal(a.flow.count,0)
  assert.equal(a.clouds.mesh.visible,false)
})

test('smoke replay survives multiple slot wraps, including in-between pressure ticks and return to driving',()=>{
  const a=create(),car=slide(),weather=new Conditions(),mist=new TireVolume()
  let bytes,shadow,pose,time
  for(let i=0;i<17*60;i++){
    advance(car,a,weather,1/60)
    if(i===348){
      time=a.clock.value
      pose={...car}
      mist.update(car,a)
      bytes=mist.bytes.slice()
      shadow=mist.shadow.bytes.slice()
    }
  }
  assert.ok(a.clouds.count>a.clouds.capacity*2)
  const original=a.clouds.buffer.array.slice(),live=a.clock.value
  const temperatures=a.wheels.map(w=>w.temperature)
  const tick=a.flow.tick
  for(const offset of [live-time,.075,11.62,3.5,live-time]){
    a.rewind(offset)
    if(offset===live-time){
      mist.update(pose,a)
      assert.ok(bytes.some(x=>x>40))
      assert.ok(shadow.some(x=>x>10))
      assert.deepEqual(shadow,mist.shadow.bytes)
      assert.ok(bytes.every((x,i)=>x===mist.bytes[i]),'history was re-simulated using the current wind')
    }
  }
  a.resume()
  assert.equal(a.flow.tick,tick)
  assert.deepEqual(a.clouds.buffer.array,original)
  assert.deepEqual(a.wheels.map(w=>w.temperature),temperatures)
  a.reset()
  assert.ok(a.wheels.every(w=>w.temperature===24))
  assert.equal(a.flow.count,0)
  assert.equal(a.flow.grid.count,0)
})

test('the optical depth projected onto the road matches integration from ground to sun',()=>{
  const dir=new T.Vector3(...LIGHT.sun).normalize()
  for(const scale of [2,3])for(const y of [.12,1.17]){
    const {x,z,r,h,sigma}={x:16,z:15,r:1.17,h:.77,sigma:.68}
    const field=new PlumeShadow(scale)
    field.project(x,y,z,r,h,sigma)
    let tested=0
    for(let i=0;i<field.bytes.length;i++){
      const dx=(i%field.n+.5)/scale-16-x
      const dz=(Math.floor(i/field.n)+.5)/scale-z
      if(Math.abs(dx)>10||Math.abs(dz)>13){assert.equal(field.bytes[i],0);continue}
      let expected=0
      for(let k=.0125;k<14;k+=.025){
        const u=1-((dx+dir.x*k)**2+(dz+dir.z*k)**2)/(r*r)-((dir.y*k-y)/h)**2
        if(u>0)expected+=sigma*u*u*.025
      }
      if(expected>.05)tested++
      assert.ok(Math.abs(field.bytes[i]/48-expected)<.011)
    }
    assert.ok(tested>18)
  }
})

test('the brake lamps illuminate each plume independently, including the handbrake and reverse',()=>{
  const a=create(),b=create(),one=driven(),two=driven(),mist=new TireVolume()
  const power=mist.uniforms.rearPower.value
  mist.update(one,a,b,two,{handbrake:1},{})
  assert.deepEqual(power.toArray(),[1,.32])
  one.gear=-1
  mist.update(one,a,b,two,{brake:1},{brake:1})
  assert.deepEqual(power.toArray(),[.32,1])
})

test('emission and plume transport are stable at 30, 60 and 120 Hz',()=>{
  const readings=[]
  for(const hz of [30,60,120]){
    const fx=create(),car=slide(),weather=dry(),grid=new TireVolume()
    for(let i=0;i<hz*2;i++)advance(car,fx,weather,1/hz)
    grid.update(car,fx)
    readings.push([fx.flow.count,grid.bytes.reduce((a,b)=>a+b,0),fx.wheels[1].temperature])
  }
  for(let i=0;i<3;i++){
    const x=readings.map(a=>a[i])
    assert.ok(Math.min(...x)>.9*Math.max(...x))
  }
})
