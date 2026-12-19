import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Color} from 'three'
import {HeadlampBounce,beamPower,maxBounces} from '../src/bounce.js'
import {Circuit} from '../src/track.js'
import {Conditions} from '../src/conditions.js'

const track=new Circuit()
const night=new Conditions(1)
const white=new Color(1,1,1),red=new Color(.62,.011,.007)
const flux=(a,k)=>a[12*k+7]

test('headlamp cookie has a hot core, a cutoff and a softer lower beam',()=>{
  assert.equal(beamPower(0,0),1)
  assert.equal(beamPower(0,.18),0)
  assert.ok(beamPower(0,-.18)>.7)
  assert.ok(beamPower(-.8,.12)>beamPower(.8,.12))
})

for(const small of [false,true]){
  const tracer=new HeadlampBounce(track,small),cursor={m:0}
  const mode=small?'compact':'full'
  test(mode+' beam redirects flux from the asphalt onto the correct guardrail',()=>{
    const left=tracer.update({...track.at(0,-8),heading:.43},cursor,night).slice()
    const right=tracer.update({...track.at(0,8),heading:-.43},cursor,night)
    assert.ok(flux(left,2)>85&&flux(right,3)>85)
    assert.ok(flux(left,3)===0&&flux(right,2)===0)
    assert.ok(left[28]>.99&&right[40]<-.99)
    assert.ok(Math.abs(flux(left,2)/flux(right,3)-1)<.03)
    assert.ok(left[24]<-10.4&&right[36]>10.4)
  })
  test(mode+' beam conserves the material tint of a moving secondary emitter',()=>{
    const car=track.at(0),other=track.at(8)
    const solo=tracer.update(car,cursor,night).slice()
    const pair=tracer.update(car,cursor,night,other,white,red).slice()
    assert.equal(flux(solo,4),0)
    assert.ok(flux(pair,4)>30)
    assert.ok(pair[56]>pair[57]*40)
    assert.ok(flux(pair,1)<flux(solo,1))
    assert.ok(flux(pair,5)>20)
    const neutral=tracer.update(car,cursor,night,other,white,white)
    assert.equal(flux(neutral,4),flux(pair,4))
    assert.ok(neutral[57]>pair[57]*60)
    const empty=tracer.update(car,cursor,night)
    assert.deepEqual(empty,solo)
    assert.ok(solo.slice(maxBounces*6).every(x=>x===0))
  })
}

test('drift and track-seam positions yield finite, bounded, one-sided area lights',()=>{
  const tracer=new HeadlampBounce(track)
  for(let m=-.5;m<=track.length+2;m+=4.31){
    const car=track.at(m,7*Math.sin(m*.1))
    car.heading+=Math.sin(m)*1.2
    const a=tracer.update(car,{m},night,track.at(m+9,2),white,red)
    assert.ok(a.every(Number.isFinite))
    for(let k=0;k<maxBounces;k++){
      const i=k*12
      if(!flux(a,k))continue
      assert.ok(a[i+3]>.26)
      assert.ok(Math.abs(Math.hypot(a[i+4],a[i+5],a[i+6])-1)<1e-6)
      for(let c=i+8;c<i+11;c++)assert.ok(a[c]>=0&&a[c]<24)
    }
  }
})
