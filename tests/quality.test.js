import test from 'node:test'
import assert from 'node:assert/strict'
import {HalfFloatType,UnsignedByteType} from 'three'
import {sampleCount,FrameBudget,reflectionSize} from '../src/quality.js'

test('planar MSAA follows the supported main mode and scales down at high DPI',()=>{
  const high=reflectionSize(1280,720,0,false,true,'MSAA')
  assert.deepEqual(high,{w:845,h:476,samples:2})
  const large=reflectionSize(2880,1440,1,false,true,'MSAA')
  assert.ok(large.w*large.h<1370000&&large.samples===2)
  assert.equal(reflectionSize(1280,720,2,false,false,'MSAA').samples,0)
  assert.equal(reflectionSize(1280,720,1,true,true,'MSAA').samples,0)
  for(const mode of ['FXAA','TAA','Выкл'])assert.equal(reflectionSize(1280,720,0,false,true,mode).samples,0)
})

test('MSAA requires matching renderable colour and depth sample counts',()=>{
  const formats={colour:[4,2],depth:[2],hdr:[]}
  const gl={RGBA16F:'hdr',RGBA8:'colour',DEPTH_COMPONENT24:'depth',getInternalformatParameter:(_,name)=>formats[name]}
  const r={getContext:()=>gl}
  assert.equal(sampleCount(r,HalfFloatType),0)
  assert.equal(sampleCount(r,UnsignedByteType),2)
  formats.hdr=[4]
  assert.equal(sampleCount(r,HalfFloatType),0)
  formats.depth=[4]
  assert.equal(sampleCount(r,HalfFloatType),2)
})

test('resolution ignores isolated stalls, reacts to sustained overload and recovers gradually',()=>{
  const budget=new FrameBudget()
  let scale=1
  const frames=(count,fps)=>{for(let i=0;i<count;i++)scale=budget.adapt(scale,1/fps)}
  frames(1,7);frames(71,60)
  assert.equal(scale,1)
  frames(72,35)
  assert.equal(scale,.88)
  frames(13,5)
  assert.equal(scale,.88)
  frames(1,5)
  assert.ok(scale<.69)
  frames(42,13)
  assert.equal(scale,.65)
  frames(72,48)
  assert.equal(scale,.65)
  frames(72,60)
  assert.ok(Math.abs(scale-.69)<.0001)
  frames(72*10,120)
  assert.equal(scale,1)
})
