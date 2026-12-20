import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {BodyHistory,aaOptions,filterFor,jitterCamera,temporalResolve} from '../src/temporal.js'
import {wheelExposure} from '../src/rolling.js'

test('rotational shutter distinguishes driven, braked and reversing axles and is off for stills',()=>{
  const rates=new T.Vector4()
  const car={gear:1,speed:17.5,steerAngle:-.48,wheelSpin:64.5}
  wheelExposure(rates,car,.008)
  assert.ok(Math.abs(rates.z-.4)<1e-8&&Math.abs(rates.w-.516)<1e-8)
  assert.ok(Math.abs(Math.atan2(rates.y,rates.x)-car.steerAngle)<1e-8)
  car.wheelSpin=0
  wheelExposure(rates,car,.008)
  assert.ok(rates.w===0&&rates.z>0)
  car.gear=-1;car.wheelSpin=-28
  wheelExposure(rates,car,.008)
  assert.ok(rates.w<0&&rates.z<0)
  car.speed=73
  wheelExposure(rates,car,.09)
  assert.equal(rates.z,-Math.PI/5)
  for(const [c,time] of [[null,.008],[car,0]])assert.deepEqual(wheelExposure(rates,c,time).toArray(),[1,0,0,0])
})

test('automatic AA honours HDR support, quality, explicit choices and the independent photo path',()=>{
  for(const type of [T.UnsignedByteType,T.HalfFloatType])for(const msaa of [0,2]){
    const options=aaOptions(type,msaa)
    const expected=msaa?'MSAA':'FXAA'
    assert.equal(filterFor('Авто',true,false,options),expected)
    assert.equal(filterFor('Авто',false,false,options),'FXAA')
    assert.equal(filterFor('TAA',true,false,options),type===T.HalfFloatType?'TAA':expected)
    assert.equal(filterFor('FXAA',true,false,options),'FXAA')
    assert.equal(filterFor('Выкл',true,false,options),'Выкл')
    assert.equal(filterFor('TAA',true,true,options),msaa?'MSAA':'Выкл')
    assert.equal(filterFor('Авто',false,true,options),'Выкл')
  }
})

test('live subpixel cycle repeats every eight frames without cumulative offset',()=>{
  const cam=new T.PerspectiveCamera(56,1920/1080,.065,1220)
  const p=new T.Vector3(2,-1,-7),reference=p.clone().project(cam)
  const shifts=[]
  for(let i=0;i<24;i++){
    cam.updateProjectionMatrix()
    jitterCamera(cam,1920,1080,i)
    const t=p.clone().project(cam)
    assert.ok(t.clone().unproject(cam).distanceTo(p)<1e-10)
    const px=t.sub(reference).multiply(new T.Vector3(960,540,1))
    assert.ok(Math.abs(px.x)<.5&&Math.abs(px.y)<.5)
    if(i>=8)assert.ok(px.distanceTo(shifts[i-8])<1e-10)
    shifts.push(px)
  }
  assert.ok(shifts.reduce((sum,v)=>sum.add(v),new T.Vector3()).length()<1e-10)
})

test('both cars reproject into the previous camera through independent pitch, yaw, roll and translation',()=>{
  const cam=new T.PerspectiveCamera(56,16/9,.065,1220)
  const history=[new BodyHistory(),new BodyHistory()]
  const vp=new T.Matrix4()
  const pose=(i,side)=>new T.Matrix4().makeRotationFromEuler(
    new T.Euler(.02*Math.sin(i),i*.09+side,.06*Math.cos(i),'YXZ'))
    .setPosition(2+side*4+Math.cos(i),0,186-i*.32-side*10)
  for(let i=0;i<128;i++){
    cam.position.set(0,1.3,194-i*.32)
    cam.lookAt(1,0,186-i*.32)
    cam.updateMatrixWorld()
    const currentVP=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
    for(const side of [0,1]){
      const current=pose(i,side)
      const body=history[side]
      body.update(current,vp)
      assert.ok(Math.abs(Math.hypot(body.frame.z,body.frame.w)-1)<1e-9)
      if(i===0)continue
      for(const x of [-.81,.81])for(const z of [-1.94,1.94]){
        const local=new T.Vector3(x,.47,z)
        const ndc=local.clone().applyMatrix4(current).applyMatrix4(currentVP)
        const reconstructed=ndc.applyMatrix4(currentVP.clone().invert()).applyMatrix4(body.project)
        const previous=local.applyMatrix4(pose(i-1,side)).applyMatrix4(vp)
        assert.ok(reconstructed.distanceTo(previous)<1e-8)
      }
    }
    vp.copy(currentVP)
  }
  history[1].update(null,vp)
  assert.ok(!history[1].valid&&history[1].frame.length()===0)
  history[1].update(pose(7,1),vp)
  assert.deepEqual(history[1].project,vp)
})

test('temporal history has two alternating HDR buffers, drops stale data after cuts and frees memory when disabled',()=>{
  let target,got,freed=0
  const raw=new T.Texture()
  const pass=temporalResolve((name,u)=>({name,u}),{},raw)
  const renderer={
    setRenderTarget(t){target=t},
    render({u}){got=u.lastColor.value;assert.notEqual(got,target.texture)}
  }
  pass.resize(190,121,true)
  const a=pass.apply(renderer,null,false)
  target.addEventListener('dispose',()=>freed++)
  assert.equal(got,null)
  assert.equal(target.width,190)
  const b=pass.apply(renderer,null,true)
  target.addEventListener('dispose',()=>freed++)
  assert.equal(got,a)
  assert.notEqual(a,b)
  assert.equal(pass.apply(renderer,null,true),a)
  assert.equal(got,b)
  assert.equal(pass.apply(renderer,null,false),b)
  assert.equal(got,null)
  pass.resize(190,121,false)
  assert.equal(freed,2)
  assert.equal(pass.apply(renderer,null,true),raw)
})

test('the byte fallback keeps only the road history and never allocates an HDR attachment',()=>{
  const raw=new T.Texture()
  let calls=0,previous
  const pass=temporalResolve((name,u,shader)=>({name,u,shader}),{},raw,T.UnsignedByteType)
  const renderer={
    setRenderTarget(t){assert.equal(t.texture.type,T.UnsignedByteType)},
    render({u,shader}){
      assert.ok(u.wetOnly.value)
      assert.match(shader,/^#define ROAD_DEPTH_8/)
      assert.equal(u.lastColor.value,previous??null)
      calls++
    }
  }
  pass.resize(960,540,true,true)
  previous=pass.apply(renderer,null,false,1/30)
  assert.notEqual(previous,pass.apply(renderer,null,true,1/30))
  assert.equal(calls,2)
  pass.resize(960,540,false)
  assert.equal(pass.apply(renderer,null,false),raw)
})
