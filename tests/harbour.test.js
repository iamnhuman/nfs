import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {ProbeQueue} from '../src/light.js'
import {HarbourClock,addHarbour,lookout,targets} from '../src/harbour.js'
import {joint,tread,steps,addLeviathan} from '../src/leviathan.js'
import {Chase} from '../src/camera.js'
import {TourCamera} from '../src/tour.js'
import {clawEnd} from '../src/saurian.js'
import {Conditions} from '../src/conditions.js'
import {Circuit} from '../src/track.js'
import {drive} from '../tools/cinema/driver.mjs'
import {picture,edit} from '../tools/cinema/picture.mjs'

const point=(...coords)=>new T.Vector3(...coords)
test('a cube under construction never aliases a published map, even through rate changes',()=>{
  const queue=new ProbeQueue([0,1,2].map(k=>({id:k,center:point()})))
  const eye=point(.5,.8,0)
  queue.reset(eye)
  let stage,published=0,faceIndex=0,origin
  const draw=(map,face)=>{
    assert.notEqual(queue.previous,map)
    assert.notEqual(queue.current,map)
    assert.equal(face,faceIndex++%6)
    if(face===0){stage=map;origin=eye.clone()}
    assert.equal(stage,map)
    assert.deepEqual(map.center,origin)
  }
  for(let i=0;i<201;i++){
    const front=queue.current
    const oldOrigin=front.center.clone()
    eye.z-=.75
    assert.ok(queue.advance(eye,i%7<3?1:2,false,draw))
    assert.deepEqual(front.center,oldOrigin)
    assert.ok(queue.mix>=0&&queue.mix<=1)
    if(front!==queue.current){
      assert.equal(queue.previous,front)
      assert.equal(queue.current,stage)
      assert.equal(queue.mix,0)
      assert.equal(faceIndex%6,0)
      published++
    }
  }
  assert.ok(published>45)
  for(let i=0;i<20;i++)queue.advance(eye,1,false,draw)
  assert.equal(queue.mix,1)
  assert.equal(queue.advance(eye,1,false,draw),false)
  assert.equal(queue.advance(eye,1,true,draw),true)
  queue.reset(point(44,.2,-40))
  assert.equal(queue.face,0)
  assert.equal(queue.previous,queue.current)
})

test('a parked car completes one homogeneous capture after the weather or harbour settles',()=>{
  const queue=new ProbeQueue([0,1,2].map(id=>({id,center:point(),faces:[]})))
  const eye=point(0,1,0)
  queue.reset(eye)
  let draws=0
  const update=changing=>queue.advance(eye,1,changing,(map,face)=>{
    map.faces[face]=changing?'transition':'settled'
    draws++
  })
  for(let i=0;i<8;i++)update(true)
  for(let i=0;i<30;i++)update(false)
  assert.deepEqual(queue.current.faces,Array(6).fill('settled'))
  assert.equal(draws,18)
  assert.equal(queue.mix,1)
  assert.equal(update(false),false)
})

test('the harbour is armed by driving, supports historical reads and re-arms out of sight',()=>{
  const c=new HarbourClock()
  assert.equal(c.at(0),null)
  c.tick(74,50,false)
  c.tick(10,55,true)
  assert.equal(c.at(56),null)
  c.tick(75,59,true)
  c.tick(287,64,true)
  assert.equal(c.at(58),null)
  assert.equal(c.at(69),10)
  c.tick(995,82,true)
  assert.equal(c.at(84),null)
  assert.equal(c.at(69),10)
  c.tick(82,105,true)
  assert.equal(c.at(106),1)
  c.toggle(206,106)
  assert.equal(c.at(106),-Infinity)
  c.toggle(206,107)
  assert.equal(c.at(108),1)
  c.reset()
  assert.equal(c.at(108),null)
  assert.equal(lookout(0),0)
  assert.equal(lookout(212),1)
  assert.equal(lookout(500),0)
})

test('all joints preserve their two lengths and the claws strike the roof footprints',()=>{
  const out=joint(point(0,0,0),point(6,0,0),point(0,1,0),5,5,point())
  assert.ok(out.distanceTo(point(3,4,0))<1e-6)
  const events=targets(),root=new T.Scene()
  const update=addHarbour(root,new Conditions(),{hide:new T.Texture()},events,new T.MeshBasicMaterial(),false)
  const owner=root.getObjectByName('Undertow')
  const car={x:0,z:-40}
  const sound={bellow(){},collapse(){}}
  const check=t=>{
    update(t,t,car,sound,0)
    root.updateMatrixWorld()
  }
  assert.equal(owner.children.filter(m=>m.name.startsWith('Planted foot ')).length,2)
  assert.ok(owner.getObjectByName('Mandible').parent===owner.getObjectByName('Estuarine skull'))
  assert.equal(owner.getObjectByName('Swimming tail').material.uniforms.spine.value.length,24)
  for(let i=0;i<=540;i++){
    check(i/30)
    for(const s of [-1,1]){
      const ankle=owner.getObjectByName('Planted foot '+s),shin=owner.getObjectByName('Shin '+s)
      const knee=shin.position,hip=owner.getObjectByName('Thigh '+s).position
      const hand=owner.getObjectByName('Grasping hand '+s),elbow=owner.getObjectByName('Forearm '+s).position
      const shoulder=owner.getObjectByName('Upper arm '+s).position
      const expected=point()
      tread(s,i/30,expected)
      assert.ok(expected.distanceTo(ankle.position)<.0001,'foot sliding')
      for(const [a,b,d] of [[hip,knee,25],[knee,ankle.position,24],[shoulder,elbow,25.8],[elbow,hand.position,23.3]])
        assert.ok(Math.abs(a.distanceTo(b)-d)<1e-4,'bone length changed')
    }
    for(const o of owner.children){
      assert.ok(o.matrixWorld.elements.every(Number.isFinite))
      assert.ok(Math.abs(o.scale.y-1)<1e-3,'articulation stretched '+o.name)
    }
  }
  const tail=owner.getObjectByName('Swimming tail')
  const bones=tail.material.uniforms.spine.value
  const {position,hinge}=tail.geometry.attributes
  const a=point(),b=point()
  for(let n=0;n<=180;n++){
    check(n/10)
    // Evaluate the same weighted rest positions as the vertex shader.
    for(let i=0;i<position.count;i+=7){
      const u=hinge.getX(i),k=Math.floor(u)
      a.fromBufferAttribute(position,i)
      b.copy(a).applyMatrix4(bones[k+1])
      a.applyMatrix4(bones[k]).lerp(b,u-k).applyMatrix4(tail.matrixWorld)
      assert.ok(a.y>-4.7&&a.z>-425&&a.x>-178,'tail left the empty apron at '+n/10)
    }
  }
  for(const step of steps){
    check(step.land)
    const foot=owner.getObjectByName('Planted foot '+step.side)
    const box=new T.Box3().setFromObject(foot,true)
    assert.ok(Math.abs(box.min.y+4.7)<.01,'sole above the quay')
    assert.ok(box.max.z< -314,'foot intersected a warehouse')
    check(step.land+.24)
    const dust=root.children.find(o=>o.position.x===step.x)?.getObjectByName('Quay footfall')
    assert.ok(dust.visible&&dust.count>0)
  }
  for(const ev of events){
    check(ev.at)
    const palm=owner.getObjectByName('Grasping hand '+ev.side)
    const tip=point(...clawEnd).applyMatrix4(palm.matrixWorld)
    assert.ok(Math.abs(tip.x-ev.x)<.1&&Math.abs(tip.z-ev.z)<.1&&tip.y>ev.h-3&&tip.y<ev.h)
  }
})

test('seeking a collapse reconstructs debris, ceiling, pose and light without advancing physics',()=>{
  for(const compact of [false,true]){
    const root=new T.Scene(),events=targets()
    const update=addHarbour(root,new Conditions(),{hide:new T.Texture()},events,new T.MeshBasicMaterial(),compact)
    const car={x:0,z:-56},audio={shouts:0,hits:0,steps:0,footfall(){this.steps++},bellow(){this.shouts++},collapse(){this.hits++}}
    function state(t){
      update(t,t,car,audio,0)
      root.updateMatrixWorld()
      const result=[...events[0].flash.toArray(),...events[1].flash.toArray()]
      root.traverseVisible(o=>{
        if(!o.isMesh)return
        result.push(...o.matrixWorld.elements)
        if(o.isInstancedMesh)result.push(...o.instanceMatrix.array.slice(0,o.count*16))
      })
      assert.ok(result.every(Number.isFinite))
      return result
    }
    const age=events[0].at+.33
    const standing=state(0),shards=state(age),second=state(events[1].at+.3)
    assert.ok(shards[3]>0&&second[7]>0)
    assert.notDeepEqual(standing,shards)
    assert.deepEqual(state(age),shards)
    assert.deepEqual(state(0),standing)
    for(let i=1;i<810;i++)update(i/60,i/60,car,audio,1/60)
    assert.equal(audio.shouts,2)
    assert.equal(audio.hits,2)
    assert.equal(audio.steps,steps.length)
    update(-Infinity,23,car,audio,0)
    assert.equal(root.getObjectByName('Undertow').visible,false)
    assert.equal(events[0].flash.w,0)
    assert.equal(root.getObjectByName('Rolling dust').visible,false)
  }
})

test('both stunt runs cross the timing line on the game integrator without a wall hit',()=>{
  for(const wet of [0,1]){
    const track=new Circuit()
    const {driver,finish,states}=drive(track,wet,0,.5)
    assert.ok(finish>50&&finish<90)
    assert.ok(states.at(-1).m>5&&states.at(-1).m<40)
    assert.equal(driver.collisions,0)
    assert.ok(driver.driftSeconds>12)
    assert.ok(driver.maxOffset<6)
    for(const event of targets()){
      const hit=states.find(s=>s.age>=event.at)
      assert.ok(hit.m>190&&hit.m<400)
    }
  }
})

test('the head and both impacts stay in frame for the chase and live tour',t=>{
  const original=globalThis.matchMedia
  globalThis.matchMedia=()=>({matches:false})
  t.after(()=>{if(original)globalThis.matchMedia=original;else delete globalThis.matchMedia})
  const track=new Circuit(),root=new T.Group(),events=targets()
  const pose=addLeviathan(root,new Conditions(),{hide:new T.Texture()},events)
  const head=root.getObjectByName('Estuarine skull')
  const p=point()
  for(const wet of [0,1]){
    const {states}=drive(track,wet,0,.52)
    for(const aspect of [16/9,390/844])for(const live of [false,true]){
      const eye=new T.PerspectiveCamera(50,aspect,.1,1220)
      const chase=new Chase(eye,{addEventListener(){}},track),tour=new TourCamera(track)
      const hit=new Set()
      for(let i=0;i<states.length;i+=2){
        const {car,m,age}=states[i]
        if(age>7.65)break
        if(live)tour.place(eye,car,{m},1/60,true)
        else chase.update(car,1/60,i/120,true,false,null,lookout(m))
        if(age==null||age<1.5)continue
        eye.updateMatrixWorld()
        pose(age)
        p.set(0,6,9).applyMatrix4(head.matrixWorld).project(eye)
        assert.ok(Math.abs(p.x)<.84&&Math.abs(p.y)<.84&&p.z<1&&p.z>-1)
        p.set(0,17,-4).applyMatrix4(head.matrixWorld).project(eye)
        assert.ok(p.y<.87)
        for(const e of events)if(Math.abs(age-e.at)<.15){
          hit.add(e)
          p.set(e.x,e.h,e.z).project(eye)
          assert.ok(Math.abs(p.x)<.92&&Math.abs(p.y)<.9)
        }
      }
      assert.equal(hit.size,2)
    }
  }
})

test('the two bridge sections form one camera move and all shutter poses are finite',()=>{
  const director=picture('feature',(_,v)=>v,30),weather=new Conditions(),track=new Circuit()
  const car={},camera=new T.PerspectiveCamera(50,16/9,.1,1220)
  director.samples=2
  const cuts=[]
  let before
  for(let i=0;i<32*30;i++)for(let j=0;j<2;j++){
    director.index=i;director.phase=j
    const {inside,cut,dt}=director.frame({track,car,weather})
    if(cut)cuts.push(i)
    if(inside)continue
    assert.ok(dt>0)
    director.place(camera,car,track)
    camera.updateMatrixWorld()
    assert.ok(camera.matrixWorld.elements.every(Number.isFinite))
    assert.ok(camera.projectionMatrix.elements.every(Number.isFinite))
    const aim=point(car.x,.71,car.z).project(camera)
    assert.ok(Math.abs(aim.x)<.84&&Math.abs(aim.y)<.88)
    if(before&&!cut)assert.ok(camera.position.distanceTo(before)<2.6)
    before=camera.position.clone()
  }
  assert.equal(cuts.length,edit.length-1)
  assert.ok(!cuts.includes(225))
  assert.equal(director.telemetry.length,960)
})
