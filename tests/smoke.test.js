import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {CarDynamics} from '../src/dynamics.js'
import {TireEffects} from '../src/effects.js'
import {TireVolume} from '../src/smoke.js'
import {Conditions} from '../src/conditions.js'

function center(v){
  let sum=0,mx=0,my=0,mz=0
  for(let index=0;index<v.bytes.length;index++){
    const value=v.bytes[index]
    if(!value)continue
    const x=index%v.n,y=Math.floor(index/v.n)%v.h,z=Math.floor(index/(v.n*v.h))
    mx+=(x+.5)*value;my+=(y+.5)*value;mz+=(z+.5)*value
    sum+=value
  }
  const pos=new T.Vector3(mx,my,mz).multiplyScalar(1/(sum*v.scale)).add(v.anchor)
  return {pos,sum}
}
for(const compact of [false,true]){
  test('extinction is world-anchored, additive and clears after both tails expire ('+
    (compact?'compact':'full')+')',()=>{
    const car=new CarDynamics(),other=new CarDynamics(),mist=new TireVolume(compact)
    car.reset(-17,168);other.reset(-18,167)
    const a=new TireEffects(new T.Scene()),b=new TireEffects(new T.Scene())
    const source=new T.Vector3(-17.44,.725,166.35)
    const cloud=tires=>tires.clouds.emit(2,...source.toArray(),1.76,0,1,0,2,.66,0,0)
    mist.update(car,a,b,other)
    assert.equal(mist.active,false)
    assert.ok(mist.uniforms.rearPower.value.y>0)
    cloud(a)
    mist.update(car,a)
    assert.ok(mist.active)
    assert.equal(mist.uniforms.rearPower.value.y,0)
    const first=center(mist)
    assert.ok(first.sum>0)
    assert.ok(first.pos.distanceTo(source)<.08)
    car.x-=2;car.z+=4
    mist.update(car,a)
    const second=center(mist)
    assert.equal(first.sum,second.sum)
    assert.ok(first.pos.distanceTo(second.pos)<1e-5)
    cloud(b)
    mist.update(car,a,b,other)
    assert.equal(center(mist).sum,first.sum*2)
    const weather=new Conditions(1)
    for(const t of [a,b])t.update(car,{},.62,weather)
    mist.update(car,a,b,other)
    assert.ok(center(mist).pos.y>source.y+.3)
    for(const t of [a,b])t.update(car,{},2,weather)
    mist.update(car,a,b,other)
    assert.equal(mist.active,false)
    assert.equal(mist.uniforms.mistActive.value,false)
  })
}
test('an actual power slide creates a finite plume and restart clears it',()=>{
  const car=new CarDynamics(),weather=new Conditions(),effects=new TireEffects(new T.Scene()),grid=new TireVolume()
  const input={throttle:1}
  for(let n=0;n<450;n++){
    if(n===371){input.steer=1;input.handbrake=1}
    if(n===393)input.handbrake=0
    car.step(1/120,input)
    if(n%2)effects.update(car,input,1/60,weather)
  }
  grid.update(car,effects)
  const smoke=center(grid)
  assert.ok(car.drift>.6)
  assert.ok(grid.active&&smoke.sum>0)
  assert.ok(smoke.pos.y>0&&smoke.pos.y<3.5)
  effects.reset()
  grid.update(car,effects)
  assert.equal(grid.active,false)
})
