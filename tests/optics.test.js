import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {jitterPhoto} from '../src/photo.js'
import {Telemetry} from '../src/telemetry.js'
import {pulse} from '../tools/cinema/stability.mjs'

test('the flicker detector isolates bright and dark pulses without penalizing a ramp',()=>{
  for(const row of [[10,20,31],[30,26,12],[20,20,20],[87,20,20]])assert.equal(pulse(...row),0)
  assert.equal(pulse(30,89,42),47)
  assert.equal(pulse(98,17,120),81)
})

test('photo supersampling stays within one pixel and converges on the chosen lens axis',()=>{
  for(const fine of [true,false])for(const [w,h] of [[2100,1278],[390,844]]){
    const camera=new T.PerspectiveCamera(57,w/h,.05,1200)
    const point=new T.Vector3(.29,.128,-6)
    const samplePos=new Set()
    let x=0,y=0
    for(let i=0;;i++){
      camera.setFocalLength(44)
      const ndc=point.clone().project(camera)
      const again=jitterPhoto(camera,w,h,i,fine)
      const shifted=point.clone().project(camera)
      assert.ok(shifted.clone().unproject(camera).distanceTo(point)<1e-9)
      const u=(ndc.x-shifted.x)*w/2,v=(ndc.y-shifted.y)*h/2
      assert.ok(Math.abs(u)<.5&&Math.abs(v)<.5)
      x+=u;y+=v
      samplePos.add(u.toFixed(4)+' '+v.toFixed(4))
      if(!again)break
    }
    assert.equal(samplePos.size,fine?8:4)
    assert.ok(Math.abs(x)<1e-10&&Math.abs(y)<1e-10)
  }
})

test('frame counter is optional and omits GPU time when the extension is unavailable',()=>{
  let resets=0
  const info={render:{calls:615,triangles:815421},reset(){resets++},autoReset:true}
  const label={hidden:true}
  const stats=new Telemetry({info,getContext:()=>({getExtension(){return null}})},label)
  const step=dt=>{stats.begin();stats.end(dt,{width:1296,height:729})}
  step(.1)
  assert.equal(resets,0)
  stats.toggle()
  assert.equal(info.autoReset,false)
  for(let i=0;i<41;i++)step(1/60)
  assert.match(label.textContent,/60 FPS.*1296 × 729.*615.*815/)
  assert.doesNotMatch(label.textContent,/GPU/)
  stats.toggle()
  assert.ok(info.autoReset&&label.hidden)
})

test('GPU timer never reads pending queries, bounds its queue and rejects disjoint measurements',()=>{
  let available=false,disjoint=false,created=0,deleted=0,reads=0
  const gl={
    getExtension:()=>({TIME_ELAPSED_EXT:1,GPU_DISJOINT_EXT:2}),
    getParameter:()=>disjoint,getQuery:()=>null,
    QUERY_RESULT_AVAILABLE:4,QUERY_RESULT:5,
    getQueryParameter(q,code){
      if(code===4)return available
      assert.ok(available&&!disjoint);reads++
      return 8900000
    },
    createQuery(){created++;return {}},beginQuery(){},endQuery(){},deleteQuery(){deleted++},
  }
  const info={render:{calls:3,triangles:38},reset(){}}
  const stats=new Telemetry({getContext:()=>gl,info},{})
  stats.toggle()
  const frame=()=>{stats.begin();stats.end(1/60,{width:1,height:1})}
  for(let k=0;k<25;k++)frame()
  assert.equal(reads,0);assert.equal(created,5)
  available=true;frame()
  assert.equal(reads,5)
  assert.ok(Math.abs(stats.gpu-8.9)<1e-6)
  disjoint=true;frame()
  assert.equal(reads,5)
  assert.equal(stats.gpu,null)
  stats.toggle()
  assert.equal(deleted,created)
})

import {Circuit} from '../src/track.js'
import {confineCamera} from '../src/camera.js'
test('camera clears shoulders, service bays and timing structure on both sides of every turn',t=>{
  const track=new Circuit()
  const eye=new T.Vector3()
  let n=0,edge=0
  for(let m=0;m<track.length;m+=7.6)for(const side of [-1,1]){
    const car=track.at(m,side*9.34)
    for(let i=0;i<24;i++){
      const a=car.heading+i*Math.PI/12
      const r=i%2?5.76:9.6
      eye.set(car.x+Math.sin(a)*r,i%3===0?6.3:1.89,car.z+Math.cos(a)*r)
      confineCamera(track,eye,car)
      const d=track.nearest(eye.x,eye.z).distance
      edge=Math.max(edge,d)
      assert.ok(d<9.91)
      assert.ok(eye.distanceTo(new T.Vector3(car.x,.74,car.z))>4.02)
      if(Math.abs(eye.x)<14&&Math.abs(eye.z-186.35)<1.8)assert.ok(eye.y<=4.87)
      n++
    }
  }
  t.diagnostic(n+' camera poses, maximum offset '+edge.toFixed(3)+' m')
})
