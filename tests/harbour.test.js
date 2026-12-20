import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {ProbeQueue} from '../src/light.js'
import {HarbourClock,addHarbour,lookout,targets,windUp} from '../src/harbour.js'
import {joint,tread,steps,addLeviathan} from '../src/leviathan.js'
import {harbourMotion} from '../src/harbour-motion.js'
import {CarDynamics} from '../src/dynamics.js'
import {body} from '../src/gt500.js'
import {Chase} from '../src/camera.js'
import {TourCamera} from '../src/tour.js'
import {readFileSync} from 'node:fs'
import {readMinus} from '../src/minus-model.js'
import {Conditions} from '../src/conditions.js'
import {Circuit,GRID} from '../src/track.js'
import {drive} from '../tools/cinema/driver.mjs'
import {picture,edit} from '../tools/cinema/picture.mjs'

const point=(...coords)=>new T.Vector3(...coords)
const modelBytes=Uint8Array.from(readFileSync('public/assets/minus.bin'))
const monster=await readMinus(modelBytes.buffer)
const collapse=Uint8Array.from(readFileSync('public/assets/collapse.bin')).buffer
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
  c.tick(GRID,50,false)
  c.tick(GRID-.1,55,true)
  assert.equal(c.at(56),null)
  c.tick(GRID,59,true)
  c.tick(287,64,true)
  assert.equal(c.at(58),null)
  assert.equal(c.at(59),windUp)
  assert.equal(c.at(69),windUp+10)
  c.tick(995,82,true)
  assert.equal(c.at(84),null)
  assert.equal(c.at(69),windUp+10)
  c.tick(GRID,105,true)
  assert.equal(c.at(106),windUp+1)
  c.toggle(256,106)
  assert.equal(c.at(106),-Infinity)
  c.toggle(256,107)
  assert.equal(c.at(108),windUp+1)
  c.reset()
  assert.equal(c.at(108),null)
  assert.equal(lookout(0),0)
  assert.equal(lookout(212),1)
  assert.equal(lookout(500),0)
})

test('the packed rig retains the seven material regions, UVs, skin and both levels of detail',async()=>{
  const {attributes:a,hierarchy:h,main,compact}=monster
  assert.equal(h.length,143)
  assert.ok(main.count/3>200000&&compact.count/3<70000)
  const kinds=new Set(),n=a.position.count
  for(const list of [main.array,compact.array]){
    assert.ok(list.every(x=>x<n))
    assert.equal(new Set(Array.from(list,i=>a.surface.getX(i))).size,7)
  }
  for(let i=0;i<n;i++){
    const j=4*i
    let sum=0
    for(let k=0;k<4;k++){
      sum+=a.skinWeight.array[j+k]
      assert.ok(a.skinIndex.array[j+k]<h.length)
    }
    assert.equal(sum,255)
    for(const normal of [a.normal,a.comb,a.openAxis])
      assert.ok(Math.abs(point().fromBufferAttribute(normal,i).length()-1)<1e-5)
    kinds.add(a.surface.getX(i))
  }
  assert.equal(kinds.size,7)
  await assert.rejects(readMinus(modelBytes.slice(0,-1).buffer),/сетк/)
})

test('the imported limbs keep both link lengths and actual claws strike the roofs',()=>{
  const out=joint(point(0,0,0),point(6,0,0),point(0,1,0),5,5,point())
  assert.ok(out.distanceTo(point(3,4,0))<1e-6)
  const events=targets(),root=new T.Scene()
  const update=addHarbour(root,new Conditions(),{monster,collapse},events,new T.MeshBasicMaterial(),false)
  const owner=root.getObjectByName('Godzilla'),model=owner.getObjectByName('Godzilla / Minus')
  const car={x:0,z:-40}
  const sfx={bellow(){},collapse(){}}
  const check=t=>{update(t,t,car,sfx,0);root.updateMatrixWorld()}
  const bones=model.skeleton.bones,b=Object.fromEntries(bones.map(o=>[o.name,o]))
  const {position,skinIndex,surface}=model.geometry.attributes
  assert.equal(b.jaw.parent,b.head)
  assert.equal(b.tail16.parent,b.tail15)
  const region={tail:[],foot:[],claw:[]}
  for(let i=0;i<position.count;i++){
    if(position.getZ(i)< -12)region.tail.push(i)
    if(surface.getX(i)===5)region.claw.push(i)
    if(/^(ankle|foot|toe)/.test(bones[skinIndex.getX(i)].name))region.foot.push(i)
  }
  const p=point(),q=point()
  const bounds=(list,side)=>{
    const box=new T.Box3()
    for(const i of list)if(side*position.getX(i)>0)box.expandByPoint(model.getVertexPosition(i,p))
    assert.ok(!box.isEmpty())
    return box
  }
  for(let i=0;i<=720;i++){
    const time=i/40
    check(time)
    for(const s of [-1,1]){
      const suffix=s>0?'.L':'.R'
      tread(s,time,q)
      assert.ok(q.distanceTo(b['ankle'+suffix].getWorldPosition(p))<1e-4,'foot sliding')
      for(const id of ['ankle','knee','elbow','wrist']){
        const part=b[id+suffix]
        assert.ok(Math.abs(part.getWorldPosition(q).distanceTo(part.parent.getWorldPosition(p))
          -part.restOffset.length())<1e-4,'bone length changed')
      }
    }
    for(const o of bones)assert.ok(o.matrixWorld.elements.every(Number.isFinite))
    for(let j=i%17;j<region.tail.length;j+=17){
      model.getVertexPosition(region.tail[j],p)
      assert.ok(p.y>-4.7&&p.z>-425&&p.x>-178,'tail left the empty apron at '+time)
    }
  }
  for(const step of steps){
    check(step.land)
    const box=bounds(region.foot,step.side)
    assert.ok(Math.abs(box.min.y+4.7)<.01,'sole above the quay')
    assert.ok(box.max.z< -314,'foot intersected a warehouse')
    check(step.land+.24)
    const dust=root.getObjectByName('Rolling dust')
    assert.ok(dust.visible)
    const {ashGrid,ashBase,ashSpan}=dust.material.uniforms
    const {width:w,height:h,data}=ashGrid.value.image
    const cell=ashSpan.value.x/w
    let density=0
    for(let j=0;j<data.length;j+=4){
      const x=ashBase.value.x+(j/4%w+.5)*cell
      const y=ashBase.value.y+(Math.floor(j/(4*w))%h+.5)*cell
      const z=ashBase.value.z+(Math.floor(j/(4*w*h))+.5)*cell
      if(y<4&&Math.abs(x-step.x)<18&&Math.abs(z-step.z)<18)density+=data[j]
    }
    assert.ok(density>300,'missing wake near the landed foot')
  }
  for(const ev of events){
    check(ev.at-.44)
    assert.ok(bounds(region.claw,ev.side).min.y>ev.h+9)
    check(ev.at)
    const hit=bounds(region.claw,ev.side)
    assert.ok(hit.min.x>ev.x-14&&hit.max.x<ev.x+14)
    assert.ok(hit.min.z>ev.z-12&&hit.max.z<ev.z+12)
    assert.ok(hit.min.y>ev.h-2&&hit.min.y<ev.h&&hit.max.y>ev.h)
    check(ev.at+.37)
    assert.ok(bounds(region.claw,ev.side).max.y<ev.h-3)
  }
})

test('seeking a collapse reconstructs debris, ceiling, pose and light without advancing physics',()=>{
  for(const compact of [false,true]){
    const root=new T.Scene(),events=targets()
    const update=addHarbour(root,new Conditions(),{monster,collapse},events,new T.MeshBasicMaterial(),compact)
    const car={x:0,z:-56},audio={shouts:0,hits:0,steps:0,footfall(){this.steps++},bellow(){this.shouts++},collapse(){this.hits++}}
    function state(t){
      update(t,t,car,audio,0)
      root.updateMatrixWorld()
      const result=[...events[0].flash.toArray(),...events[1].flash.toArray()]
      root.traverseVisible(o=>{
        if(!o.isMesh&&!o.isBone)return
        result.push(...o.matrixWorld.elements)
        if(o.userData.palette)result.push(...o.userData.palette.image.data)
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
    assert.equal(audio.shouts,3)
    assert.equal(audio.hits,2)
    assert.equal(audio.steps,steps.length)
    assert.equal(update(20,20,car,audio,0),true,'probe must follow the falling dust and waves')
    assert.equal(update(28,28,car,audio,0),false,'probe can settle after the last plume')
    assert.equal(update(-Infinity,23,car,audio,0),false)
    assert.equal(root.getObjectByName('Godzilla').visible,false)
    assert.equal(events[0].flash.w,0)
    assert.equal(root.getObjectByName('Rolling dust').visible,false)
  }
})

test('both stunt runs cross the timing line on the game integrator without a wall hit',()=>{
  for(const wet of [0,1]){
    const track=new Circuit()
    const {driver,finish,states}=drive(track,wet,0,.5)
    assert.ok(finish>50&&finish<90)
    const over=track.raceDistance(states.at(-1).m)
    assert.ok(over>5&&over<40)
    assert.equal(track.raceDistance(states[0].m),0)
    assert.equal(driver.collisions,0)
    assert.ok(driver.driftSeconds>12)
    assert.ok(driver.maxOffset<6)
    for(const event of targets()){
      const hit=states.find(s=>s.age>=event.at)
      assert.ok(hit.m>=GRID&&hit.m<400)
      assert.ok(hit.time<=(event.side===1?1.43:4.69))
    }
  }
})

test('the head and both impacts stay in frame for the chase and live tour',t=>{
  const original=globalThis.matchMedia
  globalThis.matchMedia=()=>({matches:false})
  t.after(()=>{if(original)globalThis.matchMedia=original;else delete globalThis.matchMedia})
  const track=new Circuit(),root=new T.Group(),events=targets()
  const pose=addLeviathan(root,new Conditions(),{monster,collapse},events)
  const head=root.getObjectByName('head')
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
        p.set(0,0,7.97).applyMatrix4(head.matrixWorld).project(eye)
        assert.ok(Math.abs(p.x)<.84&&Math.abs(p.y)<.84&&p.z<1&&p.z>-1)
        p.set(0,6,0).applyMatrix4(head.matrixWorld).project(eye)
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

test('a straight throttle launch shows both hits and keeps the whole car on a phone',t=>{
  const original=globalThis.matchMedia
  globalThis.matchMedia=()=>({matches:false})
  t.after(()=>{if(original)globalThis.matchMedia=original;else delete globalThis.matchMedia})
  const track=new Circuit(),spawn=track.at(GRID),up=point(0,1,0),p=point()
  for(const aspect of [16/9,390/844])for(const boost of [0,1]){
    const camera=new T.PerspectiveCamera(50,aspect,.1,1220)
    const chase=new Chase(camera,{addEventListener(){}},track)
    const clock=new HarbourClock(),car=new CarDynamics(),impacts=targets()
    car.reset(spawn.x,spawn.z,spawn.heading)
    for(let i=0;i<=570;i++){
      car.step(1/120,{throttle:1,boost})
      const cursor=track.nearest(car.x,car.z)
      track.contain(car,cursor)
      if(i%2)continue
      clock.tick(cursor.m,i/120,true)
      chase.update(car,1/60,i/120,true,false,null,lookout(cursor.m))
      camera.updateMatrixWorld()
      if(impacts.length&&clock.at(i/120)>=impacts[0].at){
        const e=impacts.shift()
        p.set(e.x,e.h,e.z).project(camera)
        assert.ok(Math.abs(p.x)<.91&&Math.abs(p.y)<.88)
      }
      if(aspect<1)for(const x of [-body.halfWidth,body.halfWidth])for(const z of [-body.halfLength,body.halfLength]){
        p.set(x,0,z).applyAxisAngle(up,car.heading)
        p.x+=car.x;p.z+=car.z;p.project(camera)
        assert.ok(Math.abs(p.x)<.95&&Math.abs(p.y)<1)
      }
    }
    assert.equal(impacts.length,0)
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

test('the harbour sun uses the same skeleton and two live palettes, including seeks and an empty pier',()=>{
  const scene=new T.Scene(),weather=new Conditions(),events=targets(),saved={}
  let calls=0
  const renderer={
    current:saved,shadowMap:{enabled:true},
    getRenderTarget(){return this.current},
    setRenderTarget(target){this.current=target},
    render(pass,camera){
      calls++
      assert.equal(this.shadowMap.enabled,false)
      assert.equal(camera.isOrthographicCamera,true)
      assert.equal(this.current.depthTexture,rig.material.uniforms.castMap.value)
      const [cast,...solid]=pass.children
      assert.equal(cast.visible,scene.getObjectByName('Godzilla').visible)
      assert.equal(cast.skeleton,rig.skeleton)
      assert.equal(solid.length,4)
      const walls=solid.filter(o=>o.material.uniforms?.bodyTransforms)
      assert.equal(walls.length,2)
      scene.updateMatrixWorld()
      for(const wall of walls){
        const surface=scene.getObjectByProperty('geometry',wall.geometry)
        assert.ok(surface.matrixWorld.equals(wall.matrix))
        assert.equal(surface.userData.palette,wall.material.uniforms.bodyTransforms.value)
      }
    }
  }
  const motion=addHarbour(scene,weather,{monster,collapse},events,new T.MeshBasicMaterial(),true,renderer)
  const rig=scene.getObjectByName('Godzilla / Minus')
  const u=rig.material.uniforms
  const t=events[0].at+.83
  const step=(age,z=-100)=>motion(age,age,{x:-96,z},null,0)
  step(t)
  assert.equal(calls,1)
  assert.equal(renderer.current,saved)
  assert.equal(renderer.shadowMap.enabled,true)
  assert.equal(u.castReady.value,1)
  assert.equal(u.ashLive.value,true)
  const ash=scene.getObjectByName('Rolling dust').material.uniforms
  assert.equal(ash.castMap.value,u.castMap.value)
  assert.equal(ash.ashGrid.value,u.ashGrid.value)
  step(t)
  assert.equal(calls,1)
  step(t+.05,156)
  assert.ok(u.castReady.value>0&&u.castReady.value<1)
  step(t+.08,248)
  assert.equal(calls,2)
  assert.equal(u.castReady.value,0)
  step(-Infinity)
  assert.equal(u.ashLive.value,false)
  assert.equal(calls,3)
  step(t)
  assert.equal(calls,4)
  weather.sun=0
  step(t+.3)
  assert.equal(calls,4)
  assert.equal(u.castReady.value,0)
})

test('motion uses a snapshot of the previous skin and two rigid palettes, drops history on seeks and cuts',()=>{
  const scene=new T.Scene(),motions=[],target={width:777,height:411}
  const pose=addHarbour(scene,new Conditions(),{monster,collapse},targets(),new T.MeshBasicMaterial(),false,null,{motions})
  assert.equal(motions.length,3)
  const [skin,...shells]=motions
  const camera=new T.PerspectiveCamera(57,1.8,.42,1220)
  camera.position.set(-69,30,-155)
  camera.lookAt(-70,43,-350)
  camera.updateMatrixWorld()
  const flow=harbourMotion(motions)
  const snapshot=()=>[skin.skeleton.boneMatrices.slice(0,143*16),...shells.map(m=>m.userData.palette.image.data.slice())]
  let prior,draws=0
  const renderer={
    shadowMap:{enabled:true},current:target,
    getRenderTarget(){return this.current},
    setRenderTarget(t){this.current=t},
    render(pass){
      draws++
      assert.equal(this.shadowMap.enabled,false)
      assert.equal(this.current.width,target.width)
      assert.equal(this.current.height,target.height)
      assert.equal(this.current.texture.type,T.HalfFloatType)
      pass.children.forEach((m,i)=>{
        assert.ok(m.visible)
        assert.equal(m.geometry,motions[i].geometry)
        const saved=m.material.uniforms.oldPose.value.image.data
        assert.notEqual(saved,prior[i])
        assert.deepEqual(saved,prior[i])
        assert.notDeepEqual(saved,snapshot()[i])
      })
    }
  }
  function tick(t,enabled=true,valid=true){
    pose(t,t,{x:-69,z:-155},null,0)
    scene.updateMatrixWorld()
    skin.skeleton.update()
    flow.update(renderer,camera,target,t,enabled,valid)
    assert.equal(renderer.current,target)
    assert.equal(renderer.shadowMap.enabled,true)
    prior=snapshot()
    return flow.uniforms.quayMoving.value
  }
  assert.equal(tick(8,false),false)
  assert.equal(tick(8.01),false)
  assert.equal(tick(8.03),true)
  assert.equal(tick(8.03),false)
  assert.equal(tick(7.75),false)
  assert.equal(tick(7.77,true,false),false)
  target.width=991
  assert.equal(tick(7.794),true)
  assert.equal(tick(-Infinity,false),false)
  assert.equal(tick(7.824),false)
  camera.lookAt(-69,30,100)
  camera.updateMatrixWorld()
  assert.equal(tick(7.84),false)
  assert.equal(draws,2)
})
