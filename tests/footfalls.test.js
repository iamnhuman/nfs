import test from 'node:test'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {Circuit,GRID,angleDiff} from '../src/track.js'
import {makeRoad} from '../src/road.js'
import {buildHighway} from '../src/highway.js'
import {addSkyline} from '../src/skyline.js'
import {distanceFilter} from '../src/visibility.js'
import {footfalls,soleDistance} from '../src/footfalls.js'
import {spall} from '../src/spall.js'
import {Conditions} from '../src/conditions.js'
import {Pursuit,pursuitPose} from '../src/pursuit.js'
import {surfaceAt,strikePoint} from '../src/stride.js'
import {impactSpray,frameHunter} from '../src/intercept.js'
import {splash,wavelets} from '../src/breaker.js'
import {seaLevel} from '../src/tug.js'
import {addLeviathan} from '../src/leviathan.js'
import {readMinus} from '../src/minus-model.js'
import {targets,windUp} from '../src/harbour.js'
import {a90} from '../src/vehicles.js'
import {CarDynamics} from '../src/dynamics.js'

globalThis.document={createElement:()=>createCanvas(1,1)}
const track=new Circuit(),dt=1/120
const maps=Object.fromEntries(['asphalt','normal','roughness','cracks','concrete','bridge','concreteNormal'].map(n=>[n,new T.Texture()]))
function impact(p,time=1,side=1,base=0){
  return {x:p.x,z:p.z,c:Math.cos(p.heading),s:Math.sin(p.heading),base,time,side}
}

test('landings follow real sole vertices, always leave a supporting leg and stay in the rear feed',async t=>{
  const modelData=await readMinus(Uint8Array.from(readFileSync('public/assets/minus.bin')).buffer)
  const scene=new T.Group()
  const move=addLeviathan(scene,new Conditions(),{monster:modelData},targets())
  const model=scene.getObjectByName('Godzilla / Minus'),point=new T.Vector3()
  const {position,skinIndex}=model.geometry.attributes
  const foot=['L','R'].map((letter,j)=>{
    const pad=[]
    for(let i=0;i<position.count;i++){
      const name=model.skeleton.bones[skinIndex.getX(i)].name
      if(position.getY(i)<1.4&&position.getX(i)*(j?-1:1)>0&&/^(ankle|foot|toe)/.test(name))pad.push(i)
    }
    assert.ok(pad.length>100)
    return {ankle:scene.getObjectByName('ankle.'+letter),pad}
  })
  const head=scene.getObjectByName('head'),eye=new T.PerspectiveCamera(34,3.42,.3,1600)
  const car=new CarDynamics(a90),p=track.at(GRID),game=new Pursuit(track)
  car.reset(p.x,p.z,p.heading)
  const levels=new Set()
  let previous,bridgeFov,landed=0,maxGap=-Infinity,frames=0
  for(let i=0;i<2000;i++){
    const time=i*dt
    car.step(dt,{throttle:1,steer:0,brake:0},.23)
    const cursor=track.nearest(car.x,car.z)
    track.contain(car,cursor)
    const frame=game.tick(car,cursor,time,dt)
    if(!frame)continue
    const pose=pursuitPose(track,frame)
    assert.ok(pose.feet.some(f=>!f.swing))
    if(previous){
      assert.ok(Math.abs(angleDiff(pose.heading,previous.heading))<.14,'heading jumped across a wrap')
      for(const [j,f] of pose.feet.entries())if(!f.swing&&!previous.feet[j].swing)assert.deepEqual(f,previous.feet[j])
    }
    previous=pose
    if(!frame.contact&&i%6)continue
    move(windUp+time,pose)
    head.getWorldPosition(point)
    frameHunter(eye,pose,car,point)
    eye.updateMatrixWorld()
    if(pose.join===1){
      bridgeFov??=eye.fov
      assert.equal(eye.fov,bridgeFov,'the rear lens should stay fixed through each stride')
    }
    point.y+=9 // Allow for the crest above the head bone.
    assert.ok(Math.abs(point.project(eye).y)<1)
    for(const [j,f] of pose.feet.entries())if(!f.swing){
      foot[j].ankle.getWorldPosition(point)
      const gap=Math.hypot(point.x-f.x,point.z-f.z,point.y-f.y-(j?12.63775:12.746425))
      assert.ok(gap<.001,'planted ankle moved '+gap)
      frames++
      if(f.side!==frame.contact?.side)continue
      levels.add(f.base)
      const hit=strikePoint(f,frame.contact.time,frame.contact.stomp)
      assert.deepEqual(frame.contact,hit)
      if(frame.landed){
        assert.ok(hit.stomp)
        assert.ok(Math.hypot(hit.x-frame.target.x,hit.z-frame.target.z)<1e-6)
      }
      const toe=point.set(hit.x,hit.base,hit.z).project(eye)
      assert.ok(Math.abs(toe.y)<1&&Math.abs(toe.x)<1,'landing off screen '+toe.y)
      let clearance=Infinity
      for(const vertex of foot[j].pad){
        model.getVertexPosition(vertex,point)
        clearance=Math.min(clearance,point.y-surfaceAt(track,point.x,point.z))
      }
      maxGap=Math.max(clearance,maxGap)
      assert.ok(clearance<=.012,'visible gap at '+time+' of '+clearance)
      landed++
    }
    if(game.defeat)break
  }
  assert.deepEqual(levels,new Set([-4.7,seaLevel,0]))
  assert.ok(game.defeat&&game.contacts.length===landed&&landed>=9)
  for(let time=6;time<game.current.time;time+=.011)assert.ok(game.at(time).feet.some(f=>f.swing===0))
  t.diagnostic([frames+' planted samples',landed+' steps','max clearance '+maxGap.toFixed(4)+' m'].join(', '))
})

test('foot impacts crush only touched asphalt, concrete and attachments, even after compaction and rewind',()=>{
  const scene=new T.Scene()
  const {road}=makeRoad(scene,track,maps)
  const units=buildHighway(scene,track,maps)
  const cull=distanceFilter(scene)
  const show=footfalls(scene,track,road,units)
  const wall=scene.children.find(o=>o.userData.parapet)
  const lamps=units.filter(u=>u.kind==='lamp')
  const post=lamps.find(u=>u.side>0&&track.nearest(u.x,u.z).m>365)
  const hit=impact(post),next=impact(track.at(562,-8),3,-1)
  const hits=[hit,next]
  const {position:p,pressure}=road.geometry.attributes
  const edge=wall.geometry.attributes.position
  const before=edge.array.slice(),matrix=new T.Matrix4()
  const standing=part=>{
    const m=part.mesh,a=part.rest.elements
    for(let i=0;i<m.count;i++){
      m.getMatrixAt(i,matrix)
      if(matrix.elements.every((v,j)=>Math.abs(v-a[j])<.0001))return true
    }
    return false
  }
  cull(post,1)
  assert.ok(post.pieces.every(standing))
  assert.equal(show(hits,.99),0)
  assert.ok(!pressure.array.some(Boolean))
  assert.equal(show(hits,1.19),1)
  cull(post,1)
  assert.equal(post.pieces.filter(standing).length,0)
  assert.ok(pressure.array.some(x=>x>210))
  const scar=pressure.array.slice(),dent=edge.array.slice()
  assert.notDeepEqual(before,dent)
  let pitted=0
  for(let i=0;i<p.count;i++)if(pressure.getX(i)){
    assert.ok(soleDistance(hit,p.getX(i),-p.getY(i))<1.4)
    if(p.getZ(i)<-.02)pitted++
    assert.ok(p.getZ(i)>-.063)
  }
  assert.ok(pitted>16)
  assert.equal(show(hits,3.47),2)
  cull(next,1)
  assert.notDeepEqual(scar,pressure.array)
  assert.equal(show(hits,1.19),1)
  cull(post,1)
  assert.deepEqual(scar,pressure.array)
  assert.deepEqual(dent,edge.array)
  assert.equal(show(null,0),0)
  cull(post,1)
  assert.deepEqual(before,edge.array)
  assert.ok(!pressure.array.some(Boolean))
  assert.ok(post.pieces.every(standing))
})

test('a step on a warehouse drops its own roof, with reproducible fragments, then restores the quay',()=>{
  const scene=new T.Scene(),weather=new Conditions()
  const {road}=makeRoad(scene,track,maps)
  const dock=addSkyline(scene,weather).getObjectByName('Quay buildings')
  const hits=[impact({...dock.userData.sheds[1],heading:Math.PI},2,-1,-4.7)]
  const show=footfalls(scene,track,road,[]),rocks=spall(scene,track,false)
  const {position,segment}=dock.geometry.attributes,old=position.array.slice()
  const frame=time=>rocks(hits,show(hits,time),time,null)
  frame(2.39)
  const mesh=scene.getObjectByName('Footfalls / aggregate')
  assert.ok(mesh.visible&&mesh.count>3)
  const debris=mesh.instanceMatrix.array.slice(0,mesh.count*16)
  assert.ok(debris.every(Number.isFinite))
  frame(3.85)
  let high=-Infinity
  for(let i=0;i<position.count;i++){
    if(segment.getX(i)===1)high=Math.max(high,position.getY(i))
    if(segment.getX(i)===4)assert.equal(position.getY(i),old[i*3+1])
  }
  assert.ok(high<0)
  frame(2.39)
  assert.deepEqual(debris,mesh.instanceMatrix.array.slice(0,mesh.count*16))
  frame(1.99)
  assert.ok(!mesh.visible)
  assert.deepEqual(position.array,old)
})

test('water strides start wave packets at the two toe locations without breaking the deck',()=>{
  const scene=new T.Scene(),weather=new Conditions(),entries=wavelets()
  const {road}=makeRoad(scene,track,maps)
  const show=footfalls(scene,track,road,[])
  const jets=impactSpray(scene,true,weather),waves=splash(scene,[],[],weather,true,entries)
  const a=impact({x:-72,z:-270,heading:.43},3,1,seaLevel)
  const b=impact({x:-54,z:-244,heading:.78},3.65,-1,seaLevel)
  const hits=[a,b]
  function frame(time){
    const count=show(hits,time)
    jets(hits,count,time)
    return waves(time,hits,count,time)
  }
  assert.ok(frame(3.75))
  assert.ok(entries[0].w>1.5&&entries[0].x===b.x)
  assert.equal(entries[1].x,a.x)
  assert.ok(!road.geometry.attributes.pressure.array.some(Boolean))
  const plume=scene.getObjectByName('Footfalls / brine and grit')
  const n=plume.geometry.instanceCount
  assert.ok(n>0&&plume.visible)
  frame(3.48)
  assert.equal(plume.geometry.instanceCount,n/2)
  assert.equal(entries[0].x,a.x)
  assert.equal(entries[1].w,0)
  assert.equal(frame(2.6),false)
  assert.ok(!plume.visible)
})

test('lapping the circuit retains old damage when steps leave the rewind window',()=>{
  const scene=new T.Scene()
  const {road}=makeRoad(scene,track,maps)
  const show=footfalls(scene,track,road,[])
  const hits=[impact(track.at(0,8)),impact(track.at(340,-8),3,-1)]
  const {pressure,position}=road.geometry.attributes
  show(hits,4)
  const initial=pressure.array.slice(),height=position.array.slice()
  assert.ok(pressure.getX(16)>0)
  assert.equal(pressure.getX(16),pressure.getX(pressure.count-3))
  hits.shift()
  hits.push({...impact(track.at(339,-7),50,-1),stomp:true})
  assert.equal(show(hits,50.21),2)
  assert.equal(pressure.getX(16),initial[16]/255)
  assert.notDeepEqual(initial,pressure.array)
  assert.equal(show(hits,49.8),1)
  assert.deepEqual(pressure.array,initial)
  assert.deepEqual(position.array,height)
  show([],0)
  assert.ok(!pressure.array.some(Boolean))
})

test('a multi-lap pursuit has one contact per strike through direction changes and both track wraps',t=>{
  const game=new Pursuit(track),car={spec:a90,accel:0}
  let m=GRID,attacks=0,walked=0,retired=0,previous=null
  for(let i=0;i<120*175;i++){
    const time=i*dt
    const speed=33+20*Math.sin(.182*time)+7*Math.sin(time*.467)
    m+=speed*dt
    const lane=game.intent&&game.intent.hit-time<1?-7*game.intent.side:0
    const e=track.at(m,lane)
    Object.assign(car,{...e,vx:-speed*Math.sin(e.heading),vz:-speed*Math.cos(e.heading)})
    const f=game.tick(car,{...e,m:track.raceDistance(m,0),lateral:lane},time,dt)
    if(!f)continue
    const pose=pursuitPose(track,f)
    assert.equal(game.defeat,null)
    if(previous){
      assert.ok(f.stride>=previous.stride)
      assert.ok(f.stride-previous.stride<.41)
    }
    assert.ok(f.feet.every(foot=>Number.isFinite(foot.y+foot.x+foot.z)))
    assert.ok(f.feet.some(foot=>!foot.swing))
    assert.equal(!!f.contact?.stomp,f.landed)
    if(f.contact){
      if(f.landed){
        attacks++
        assert.ok(Math.hypot(f.contact.x-f.target.x,f.contact.z-f.target.z)<1e-6)
      }else walked++
      if(previous?.first&&previous.first!==game.contacts[0])retired++
    }
    if(i%48===0){
      const state=game.at(time-.022)
      if(state)assert.ok(state.feet.some(foot=>foot.swing===0))
    }
    assert.ok(Math.abs(pose.lean)<.22)
    previous={stride:f.stride,first:game.contacts[0]}
  }
  assert.ok(m>3*track.length&&walked>250&&attacks>15&&retired>0&&game.contacts.length<=256)
  t.diagnostic(walked+' steps, '+attacks+' strikes, '+retired+' buffer rotations')
})
