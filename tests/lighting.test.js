import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {IrradianceField,shBasis} from '../src/irradiance.js'
import {Circuit} from '../src/track.js'
import {axle} from '../src/gt500.js'
import {AIR,LIGHT} from '../src/bake-layout.js'
import {Conditions} from '../src/conditions.js'
import {lightVolume} from '../src/air.js'
import {lightWorld} from '../src/light.js'

const track=new Circuit()
const load=file=>Uint8Array.from(fs.readFileSync(new URL('../public/assets/'+file,import.meta.url))).buffer
const file=load('irradiance.bin')
const field=new IrradianceField(file,track.length)
const solar=field.uniforms.solarMap.value.image.data
const lamps=field.uniforms.practicalMap.value.image.data
function read(source,m,lane=28){
  const index=Math.floor(m/track.length*LIGHT.rows)*LIGHT.width+lane
  const [r,g,b,alpha]=source.subarray(4*index,4*index+4)
  return [4*(r/255)**2,4*(g/255)**2,4*(b/255)**2,alpha/255]
}

test('production bake is present and partial or incompatible lighting files are rejected',()=>{
  assert.equal(field.samples,384)
  assert.throws(()=>new IrradianceField(file.slice(0,-4),track.length),/Неполная/)
  const stale=file.slice(0)
  new Uint32Array(stale)[1]=0
  assert.throws(()=>new IrradianceField(stale,track.length),/Устаревший/)
  assert.throws(()=>lightVolume(new ArrayBuffer(512)),/Неполная/)
})
test('sun and practicals are independent, skylight opens out onto the bridge',()=>{
  const interior=read(solar,0),exterior=read(solar,110)
  assert.ok(interior[3]<.19&&exterior[3]>.70)
  assert.ok(exterior[2]>interior[2]*6)
  assert.ok(read(lamps,0)[2]>read(lamps,0)[0])
  assert.ok(read(lamps,890)[0]>read(lamps,890)[2])
  const strip=Array.from({length:65},(_,m)=>read(lamps,m)[3])
  assert.ok(strip.includes(0)&&strip.includes(1))
  for(let chart=0;chart<6;chart++){
    let light=0
    for(let z=0;z<512;z+=17)for(let x=64;x<128;x+=7)light+=solar[4*((512*chart+z)*128+x)]
    assert.ok(light>500,'dark UV chart '+chart)
  }
})
test('the SH basis integrates to one for a constant white environment',()=>{
  const n=2500,sums=new Float64Array(9)
  for(let i=0;i<n;i++){
    const y=(i+.5)*2/n-1,r=Math.sqrt(1-y*y),a=i*2.39996323
    const values=shBasis({x:Math.cos(a)*r,y,z:Math.sin(a)*r})
    for(let j=0;j<9;j++)sums[j]+=values[j]/n
  }
  assert.ok(Math.abs(sums[0]-1)<1e-6)
  for(let i=1;i<9;i++)assert.ok(Math.abs(sums[i])<.0001)
})
test('eight-cell SH interpolation is periodic and clamps all four car corners on both shoulders',()=>{
  const f=new IrradianceField(file,track.length)
  const a=f.sample(.001,0).slice()
  const b=f.sample(track.length+.001,0).slice()
  assert.deepEqual(a,b)
  assert.deepEqual(f.sample(8,-50,-3).slice(),f.sample(8,-LIGHT.probeSpan,LIGHT.probeHeights[0]))
  for(let m=-4;m<track.length+5;m+=2.7){
    const p=track.at(m)
    const car={...p,heading:p.heading+.88*Math.sin(m)}
    const body=f.sampleBody(car,{...p,m,lateral:10*Math.sin(m*3)})
    assert.ok(body.every(Number.isFinite))
    for(let j=0;j<4;j++)assert.ok(body[j*27]>0&&body[j*27]<8)
  }
  const body=f.sampleBody(track.at(110),{...track.at(110),m:110,lateral:0})
  assert.ok(Math.abs(body[0]-body[54])>.02)
})
test('vehicle irradiance probes follow all four GT wheel centres through a powerslide',()=>{
  const f=new IrradianceField(file,track.length)
  for(const delta of [0,.67,-1.12]){
    const cursor={m:319.2,lateral:-2.72,heading:1.46}
    const car={x:0,z:0,heading:cursor.heading+delta}
    const values=f.sampleBody(car,cursor)
    let i=0
    for(const z of [axle.rear,axle.front])for(const x of [-axle.halfTrack,axle.halfTrack]){
      const m=cursor.m+x*Math.sin(delta)-z*Math.cos(delta)
      const lane=cursor.lateral+x*Math.cos(delta)+z*Math.sin(delta)
      const expected=f.sample(m,lane)
      for(let k=0;k<27;k++)assert.ok(Math.abs(values[i++]-expected[k])<1e-6)
    }
  }
})
test('lighting scales linearly and an arbitrary point can be evaluated with all sources off',()=>{
  const f=new IrradianceField(file,track.length)
  const sample=(x,y)=>{f.energy.set(x,y);return f.sample(44,1.74).slice()}
  const daylight=sample(1,0),neon=sample(0,1),sum=sample(1,1)
  sum.forEach((n,k)=>assert.ok(Math.abs(n-daylight[k]-neon[k])<1e-6))
  assert.ok(sample(0,0).every(x=>x===0))
})
test('the volumetric cache spans the track, contains multiple occlusion levels and bright emitters',()=>{
  const t=lightVolume(load('air.bin'))
  const {width,height,depth,data}=t.image
  assert.deepEqual([width,height,depth],AIR.shape)
  const alpha=new Set()
  let bright=0
  for(let i=0;i<data.length;i+=4){
    alpha.add(data[i+3])
    if(data[i]>128||data[i+2]>128)bright++
  }
  assert.equal(alpha.size,5)
  assert.ok(bright>150)
  for(let m=0;m<track.length;m+=8)for(const side of [-10,10]){
    const p=track.at(m,side)
    assert.ok(p.x>AIR.base[0]&&p.x<AIR.base[0]+AIR.span[0])
    assert.ok(p.z>AIR.base[2]&&p.z<AIR.base[2]+AIR.span[2])
  }
})
test('shadow cache holds at rest, moves with the car and switches off at night',()=>{
  const scene=new T.Scene(),weather=new Conditions()
  const light=lightWorld(scene,new T.Texture(),false,weather)
  const shadow=light.sunLight.shadow
  const car={...track.at(0)}
  light(car,0)
  assert.ok(shadow.needsUpdate)
  shadow.map={}
  light(car,.03);assert.equal(shadow.needsUpdate,false)
  car.x+=.35
  light(car,.1);assert.ok(shadow.needsUpdate)
  weather.next();weather.update(car,3);weather.update(car,0)
  car.z-=3
  light(car,3)
  assert.equal(light.sunLight.intensity,0)
  assert.equal(shadow.needsUpdate,false)
})
