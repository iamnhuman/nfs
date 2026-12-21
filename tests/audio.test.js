import test from 'node:test'
import assert from 'node:assert/strict'
import {DriveAudio} from '../src/audio.js'
import {CarDynamics} from '../src/dynamics.js'
import {Conditions} from '../src/conditions.js'

// Validate graph construction and time-varying parameters without opening
// an audio device. This deliberately makes no assertions about sound quality.
function monitor(sampleRate){
  const sources=[],buffers=[]
  class Param{
    value=0
    setTargetAtTime(v,t,tau){
      assert.ok([v,t,tau].every(Number.isFinite)&&t>=0&&tau>0)
      this.value=v
    }
    setValueAtTime(v,t){assert.ok(Number.isFinite(v)&&t>=0);this.value=v}
    linearRampToValueAtTime(v,t){this.setValueAtTime(v,t)}
    exponentialRampToValueAtTime(v,t){assert.ok(v>0);this.setValueAtTime(v,t)}
  }
  const node=(...params)=>{
    const n={connect(other){assert.ok(other);return other}}
    for(const id of params)n[id]=new Param()
    return n
  }
  function source(...params){
    const n=node(...params)
    n.start=(t=0,off=0)=>{assert.ok(t>=0&&off>=0);n.started=t;n.offset=off;sources.push(n)}
    n.stop=t=>{assert.ok(t>=n.started);n.stopAt=t}
    return n
  }
  return {
    sampleRate,currentTime:0,state:'running',sources,buffers,
    destination:node(),createGain:()=>node('gain'),createConvolver:()=>node(),
    createDelay:()=>node('delayTime'),createChannelMerger:()=>node(),
    createDynamicsCompressor:()=>node('threshold','knee','ratio','attack','release'),
    createBiquadFilter:()=>node('frequency','Q'),createStereoPanner:()=>node('pan'),
    createOscillator:()=>source('frequency'),createBufferSource:()=>source('playbackRate'),
    createBuffer(count,length,hz){
      const data=Array.from({length:count},()=>new Float32Array(length))
      buffers.push(...data)
      return {duration:length/hz,getChannelData:index=>data[index]}
    }
  }
}

test('full engine, train, partner, cabin and collision graph drives finite audio parameters',()=>{
  for(const hz of [44100,48000]){
    const ctx=monitor(hz),audio=new DriveAudio()
    audio.setup(ctx)
    const car=new CarDynamics(),other=new CarDynamics(),weather=new Conditions(1)
    car.reset(0,186);other.reset(3,181)
    const tandem={active:true,car:other,input:{throttle:1}}
    const train={x:-20,y:12,z:5}
    const input={throttle:1}
    assert.ok(ctx.buffers.every(a=>a.every(Number.isFinite)))
    const loops=ctx.sources.filter(s=>s.loop)
    assert.equal(loops.length,12)
    assert.ok(loops.every(n=>n.offset<n.buffer.duration))
    for(const s of loops.slice(0,3)){
      const source=s.buffer.getChannelData(0)
      assert.ok(source.every(x=>x>=-1&&x<=1))
      assert.ok(source.reduce((sum,x)=>sum+x*x,0)>source.length*.01)
    }
    for(let i=0;i<540;i++){
      ctx.currentTime+=1/60
      if(i===290)input.throttle=0
      if(i===301)input.throttle=1
      if(i===390)input.steer=1
      car.step(1/60,input)
      other.step(1/60,tandem.input)
      train.x+=.18
      weather.update(car,1/60)
      audio.update(car,input,1/60,weather,i>380,train,tandem)
      assert.ok(Math.abs(audio.trainPan.pan.value)<=1&&Math.abs(audio.partnerPan.pan.value)<=1)
      assert.ok(audio.spool>=0&&audio.spool<=1)
      if(i===0)assert.ok(audio.room.gain.value>.35)
    }
    assert.equal(audio.cabin.frequency.value,3550)
    assert.ok(ctx.sources.length>loops.length+1)
    const before=ctx.sources.length
    audio.crash(21);audio.crash(21)
    assert.equal(ctx.sources.length,before+3)
    audio.setPaused(true)
    ctx.currentTime+=1
    audio.crash(21)
    assert.equal(ctx.sources.length,before+3)
    assert.equal(audio.master.gain.value,0)
    audio.setMuted(true);audio.setPaused(false)
    assert.equal(audio.master.gain.value,0)
    audio.setMuted(false)
    assert.ok(audio.master.gain.value>0)
    const beforeEvent=ctx.sources.length
    audio.bellow(.84);audio.collapse(.87)
    assert.equal(ctx.sources.length,beforeEvent+17)
    audio.footfall(.86)
    assert.equal(ctx.sources.length,beforeEvent+20)
    audio.footfall(.12,true)
    assert.equal(ctx.sources.length,beforeEvent+23)
    assert.ok(ctx.sources.at(-1).started>ctx.sources.at(-4).started)
    audio.setMuted(true)
    audio.bellow(.77);audio.collapse(.74);audio.footfall(.86);audio.footfall(.12,true)
    assert.equal(ctx.sources.length,beforeEvent+23)
  }
})

test('trackside playback attenuates and shifts the engine as it passes the camera',()=>{
  const ctx=monitor(48000),audio=new DriveAudio(),car=new CarDynamics()
  audio.setup(ctx)
  const engine=ctx.sources.find(n=>n.loop)
  const listener={position:{x:0,z:0},fixed:true,rate:1,heading:0}
  car.reset(24,0);car.vx=-22;car.rpm=3600
  audio.update(car,{},1/60,null,false,null,null,listener)
  const approaching=engine.playbackRate.value
  assert.ok(approaching>1&&audio.ownGain.gain.value<.4&&audio.ownPan.pan.value>.9)
  car.x=-24
  audio.update(car,{},1/60,null,false,null,null,listener)
  assert.ok(engine.playbackRate.value<1&&audio.ownPan.pan.value<-.9)
  audio.update(car,{},1/60)
  assert.equal(audio.ownPan.pan.value,0)
  assert.equal(audio.ownGain.gain.value,1)
})

test('changing cylinder count replaces only the three drivetrain loops, even after repeated swaps',async()=>{
  const {gt500,a90,a80}=await import('../src/vehicles.js')
  const ctx=monitor(44100),audio=new DriveAudio()
  audio.setup(ctx)
  for(const spec of [a90,a80,a80,gt500,a80,a90,gt500]){
    const prior=audio.cylinders
    const n=ctx.sources.length
    audio.selectEngine(spec)
    ctx.currentTime+=.16
    assert.equal(ctx.sources.length-n,prior===spec.cylinders?0:3)
    assert.equal(audio.classic,spec===a80)
    assert.equal(audio.cylinders,spec.cylinders)
    assert.equal(ctx.sources.filter(s=>s.loop&&s.stopAt==null).length,12)
    audio.update(new CarDynamics(spec),{},.016,new Conditions(),false,{x:10,y:12,z:10},{active:false})
  }
})
