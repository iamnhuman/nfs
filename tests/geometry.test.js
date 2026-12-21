import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createCanvas} from '@napi-rs/canvas'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {installDetail} from '../src/lod.js'
import {installVehicleLight} from '../src/vehicle-light.js'
import {body as envelope,axle,cockpitFrame} from '../src/gt500.js'
import {glassPoint,wipe} from '../src/cockpit.js'
import {blade,racePoint,raceKit} from '../src/race-kit.js'
import {pane} from '../tools/supra/profile.mjs'
import {tuneCar} from '../src/supra.js'
import {Chase} from '../src/camera.js'
import {CarDynamics} from '../src/dynamics.js'
import {addDepot} from '../src/depot.js'
import {addWaterside} from '../src/waterside.js'
import {distanceFilter} from '../src/visibility.js'
import {Circuit,HALF_WIDTH} from '../src/track.js'
import {buildHighway} from '../src/highway.js'
import {addDocks} from '../src/docks.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
globalThis.document={createElement:()=>createCanvas(1,1)}
globalThis.matchMedia=()=>({matches:false})
const load=name=>Uint8Array.from(readFileSync(new URL('../public/assets/'+name,import.meta.url))).buffer
const model=async()=> (await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(load('supra.glb'),'')).scene
const track=new Circuit()

test('GT body dimensions, track and wheelbase match the driving envelope in metres',async()=>{
  const car=await model()
  car.updateMatrixWorld(true)
  const size=new T.Box3().setFromObject(car,true).getSize(new T.Vector3())
  const shell=new T.Box3().setFromObject(car.getObjectByName('CarBody_Primary_0'),true)
  assert.ok(Math.abs(size.z-envelope.length)<.001)
  assert.ok(Math.abs(size.y-envelope.height)<.001)
  assert.ok(Math.abs(shell.max.x-shell.min.x-envelope.width)<.001)
  for(const side of ['L','R']){
    const centre=e=>car.getObjectByName(e+side+'_Wheel').getWorldPosition(new T.Vector3())
    assert.ok(Math.abs(centre('R').distanceTo(centre('F'))-envelope.wheelbase)<.001)
    assert.ok(Math.abs(Math.abs(centre('F').x)-axle.halfTrack)<.001)
    assert.ok(Math.abs(centre('F').y-axle.radius)<.001)
  }
})

test('wiper contact follows the curved windshield to within two millimetres',()=>{
  const fit=new T.Vector3(),point=new T.Vector3()
  for(let i=0;i<=50;i++)for(let j=0;j<=40;j++){
    const p=pane(false,1.904*i/50-.952,.041+.911*j/40)
    const s=.5*(p.y-.675)+Math.sqrt(.75)*(p.z+.893)
    assert.ok(glassPoint(fit,p.x,s).distanceTo(p)<.002)
  }
  for(const [x,s] of wipe.axes)for(let i=0;i<=60;i++){
    const angle=wipe.low+wipe.range*i/60
    glassPoint(point,x-wipe.end*Math.cos(angle),s+wipe.end*Math.sin(angle))
    assert.ok(point.y>.69&&point.y<1.06&&Math.abs(point.x)<.68)
  }
})

test('the GT500 centre wiper follows the packed screen across a full stroke and parks upright',async t=>{
  const car=await model()
  car.updateMatrixWorld(true)
  const window=car.getObjectByName('CarBody_Windows_0')
  const ray=new T.Raycaster(),p=new T.Vector3()
  const n=new T.Vector3(0,Math.sqrt(.75),-.5)
  ray.ray.direction.copy(n).negate()
  let worst=0
  for(let i=-30;i<=30;i++)for(let j=0;j<=16;j++){
    racePoint(p,T.MathUtils.lerp(blade.from,blade.to,j/16),blade.arc*i/30)
    // At dead centre the ray lies exactly on a shared triangle edge.
    // A 1 µm lateral offset keeps the surface test inside a face.
    if(!i)p.x+=.000001
    ray.ray.origin.copy(p).addScaledVector(n,.033)
    const hit=ray.intersectObject(window,false)[0]
    assert.ok(hit,'Tip left glazing at step '+i+' / '+j)
    worst=Math.max(worst,hit.point.distanceTo(p))
  }
  assert.ok(worst<.002,'Blade offset '+worst)
  t.diagnostic('Largest measured offset '+(1000*worst).toFixed(3)+' mm')
  const rack=raceKit(car)
  const mesh=car.getObjectByName('Race radio and centre wiper')
  const coords=mesh.geometry.attributes.position
  const rest=coords.array.slice()
  for(const phase of [Math.PI/2,Math.PI*1.5]){
    rack.sweep(phase,true)
    assert.ok(coords.array.every(Number.isFinite))
    const x=[]
    for(let i=0;i<coords.count;i++){
      if(coords.getY(i)>1.1)assert.equal(coords.getX(i),rest[3*i])
      else x.push(coords.getX(i))
    }
    assert.ok(Math.max(...x.map(u=>Math.sin(phase)*u))>.58)
  }
  rack.sweep(1,false)
  assert.deepEqual(coords.array,rest)
  rack.dispose()
  assert.equal(mesh.parent,null)
})

test('local visibility fits the Toyota, rotates with the rims and is shared across detail levels',async t=>{
  const car=await model(),data=load('supra-light.bin')
  assert.throws(()=>installVehicleLight(car,data.slice(0,-4)),/Toyota/)
  assert.throws(()=>installVehicleLight(car,load('supra-lod.bin')),/Toyota/)
  const paint=car.getObjectByName('CarBody_Primary_0')
  assert.ok(!paint.geometry.hasAttribute('visibilityCone'),'partial map installed')
  installVehicleLight(car,data)
  let vertices=0,parts=0
  const means={},axis=new T.Vector3()
  car.traverse(o=>{
    if(!o.isMesh)return
    const cone=o.geometry.attributes.visibilityCone
    if(o.material.transparent){assert.ok(!cone);return}
    assert.ok(cone.normalized&&cone.itemSize===4)
    assert.equal(cone.count,o.geometry.attributes.position.count)
    let access=0
    for(let i=0;i<cone.count;i++){
      axis.fromBufferAttribute(cone,i).multiplyScalar(2).subScalar(1)
      assert.ok(Math.abs(1-axis.length())<.007)
      access+=cone.getW(i)
    }
    vertices+=cone.count
    means[o.name]=access/cone.count
    parts++
  })
  t.diagnostic(vertices+' accessible vertices across '+parts+' opaque sections')
  assert.ok(parts>=30&&vertices>220000)
  assert.ok(means.CarBody_Primary_0>means.Interior_Interior_0+.2)
  for(const id of ['FL','FR','RL','RR']){
    const a=means[id+'_Wheel_TireMaterial_0'],b=means[id+'_Wheel_RimMaterial_0']
    assert.ok(a>.68&&b>.16&&a>b+.45,'occlusion of spokes relative to tyre')
  }
  const partner=car.clone(true)
  const simple=installDetail(car,load('supra-lod.bin'),new T.Camera())
  simple(true)
  assert.equal(paint.geometry.attributes.visibilityCone,
    partner.getObjectByName(paint.name).geometry.attributes.visibilityCone)
  const scene=new T.Scene()
  const toy=tuneCar(scene,car,new T.Texture())
  const state=new CarDynamics()
  state.speed=31.1;state.steerAngle=.31;state.wheelSpin=0
  toy.update(state,{brake:0,handbrake:1},.016)
  const axisFor=id=>{
    const wheel=scene.getObjectByName(id+'_Wheel')
    const position=wheel.getWorldPosition(new T.Vector3())
    assert.ok(Math.abs(position.x-(id.endsWith('L')?-1:1)*axle.halfTrack)<.0001)
    assert.ok(Math.abs(position.y-axle.height)<.0001)
    assert.ok(Math.abs(position.z-(id.startsWith('F')?axle.front:axle.rear))<.0001)
    const rim=wheel.getObjectByName(id+'_Wheel_RimMaterial_0')
    const attribute=rim.geometry.attributes.visibilityCone
    return new T.Vector3().fromBufferAttribute(attribute,17).multiplyScalar(2).subScalar(1)
      .applyNormalMatrix(new T.Matrix3().getNormalMatrix(rim.matrixWorld))
  }
  scene.updateMatrixWorld(true)
  const first=['FL','FR','RL','RR'].map(axisFor)
  toy.update(state,{brake:0,handbrake:1},.016)
  scene.updateMatrixWorld(true)
  assert.ok(axisFor('FL').distanceTo(first[0])>.05)
  assert.ok(axisFor('FR').distanceTo(first[1])>.05)
  assert.ok(axisFor('RL').distanceTo(first[2])<1e-6)
  assert.ok(axisFor('RR').distanceTo(first[3])<1e-6)
})

test('secondary passes share vertex buffers, change index lists and restore full detail',async t=>{
  const car=await model()
  const main=new T.Camera(),probe=new T.Camera()
  const quality=installDetail(car,load('supra-lod.bin'),main)
  const count=(camera,shadow=false)=>{
    let n=0
    car.traverse(o=>{
      if(!o.isMesh)return
      const original=o.geometry.index
      if(shadow)o.onBeforeShadow()
      else o.onBeforeRender(null,null,camera)
      n+=o.geometry.index.count/3
      if(shadow)o.onAfterShadow()
      else o.onAfterRender()
      assert.equal(o.geometry.index,original)
    })
    return n
  }
  const all=count(main),reflection=count(probe)
  assert.equal(all,502132)
  assert.ok(reflection<all*.25&&reflection>all*.12)
  assert.equal(count(main,true),reflection)
  assert.equal(count(main),all)
  quality(true)
  assert.equal(count(main),reflection)
  t.diagnostic(all+' main triangles, '+reflection+' secondary triangles')
})

test('cockpit speed readout clears the steering rim and gloves over the steering range',async()=>{
  const scene=new T.Scene(),car=new CarDynamics()
  const toy=tuneCar(scene,await model(),new T.CubeTexture())
  const camera=new T.PerspectiveCamera(45,1.7777,.065,1220)
  const chase=new Chase(camera,{addEventListener(){}},track)
  chase.mode=3
  const ray=new T.Raycaster(),target=new T.Vector3(),dir=new T.Vector3()
  let display
  const objects=[]
  toy.rig.traverse(o=>{
    if(!o.isMesh)return
    if(o.material.name==='GT telemetry')display=o
    if(!o.material.transparent){
      o.geometry.computeBoundingBox()
      objects.push(o)
    }
  })
  for(const turn of [0,.17,-.17,.32,.62,-.32,-.62]){
    car.steerAngle=turn;car.slip=-.8*turn
    toy.update(car,{brake:0,handbrake:0},1,true)
    chase.update(car,.1,0,true,false,toy.cabinPose)
    camera.updateMatrixWorld()
    scene.updateMatrixWorld(true)
    for(let i=0;i<11;i++)for(let j=0;j<6;j++){
      target.set(-.042+(i+.5)/11*.084,-.029+.041*(j+.5)/6,0).applyMatrix4(display.matrixWorld)
      ray.far=camera.position.distanceTo(target)+.001
      ray.set(camera.position,dir.copy(target).sub(camera.position).normalize())
      const hit=ray.intersectObjects(objects,false)[0]
      assert.ok(hit?.object===display,'obstruction at '+turn+' / '+(hit?.object?.material.name||'missing target'))
    }
  }
})
test('building and shed geometry clears the deck, distant props are culled and return intact',t=>{
  const scene=new T.Scene()
  const maps=Object.fromEntries(['concrete','concreteNormal','shops','quay','shutter','freight','bridge']
    .map(k=>[k,new T.Texture()]))
  const shore=addWaterside(scene,track,maps)
  const shed=addDepot(scene,maps)
  assert.equal(shore.userData.plots,44)
  buildHighway(scene,track,maps)
  addDocks(scene,track,maps)
  scene.updateMatrixWorld(true)
  // 373 original emitters plus 105 on the vessel and working terminals.
  assert.equal(scene.userData.sources.length,478)
  for(const source of scene.userData.sources){
    assert.equal(source.length,10)
    assert.ok(source.every(Number.isFinite)&&source[6]>0)
  }
  assert.ok(shed.getObjectByName('Service / spare tyres').count>70)
  let samples=0,nearest=Infinity
  for(const group of [shore,shed]){
    const p=new T.Vector3(),m=new T.Matrix4()
    group.traverse(o=>{
      if(!o.isInstancedMesh)return
      for(let k=0;k<o.count;k++){
        o.getMatrixAt(k,m);m.premultiply(o.matrixWorld)
        for(const x of [-.5,.5])for(const z of [-.5,.5])for(const y of [-.5,.5]){
          p.set(x,y,z).applyMatrix4(m)
          if(p.y<-.02||p.y>3)continue
          samples++
          nearest=Math.min(nearest,track.nearest(p.x,p.z).distance)
        }
      }
    })
  }
  assert.ok(nearest>HALF_WIDTH)
  const filter=distanceFilter(scene)
  const counts=[]
  for(const m of [0,440,840,1020,1470]){
    counts.push(filter(track.at(m),0))
    assert.ok(counts.at(-1)>15000)
  }
  const reference=filter(track.at(0),1)
  assert.ok(reference<=counts[0])
  assert.ok(filter(track.at(0),2)>reference)
  t.diagnostic(samples+' vertices, smallest lateral offset '+nearest.toFixed(3)+' m, filtered triangles '+counts.join(' / '))
  // Check the compaction path independently with alternating visible indices.
  const o=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),100)
  for(let i=0;i<100;i++){
    o.setMatrixAt(i,new T.Matrix4().makeScale(.015,.06,.046).setPosition(i%2*300,i,0))
    o.setColorAt(i,new T.Color(i,i,i))
  }
  const cut=distanceFilter(o)
  for(const x of [0,300,0]){
    cut({x,z:0},2);assert.equal(o.count,50)
    for(let i=0;i<50;i++){
      assert.equal(o.instanceColor.array[i*3],i*2+x/300)
      assert.equal(o.instanceMatrix.array[i*16+13],i*2+x/300)
    }
  }
})

import {rearMirror} from '../src/mirror.js'
test('all 91 points on the live rear view clear the mirror housing and cage',async()=>{
  const car=new CarDynamics(),scene=new T.Scene()
  const toy=tuneCar(scene,await model(),new T.CubeTexture())
  const camera=new T.PerspectiveCamera(45,16/9,.065,1220)
  camera.layers.enable(1)
  const chase=new Chase(camera,{addEventListener(){}},track)
  const update=rearMirror(toy,{behind(){}},false,T.HalfFloatType)
  chase.mode=3
  toy.update(car,{brake:0,handbrake:0},.1,true)
  chase.update(car,.1,0,true,false,toy.cabinPose)
  update(car,true,0,false,true)
  scene.updateMatrixWorld(true);camera.updateMatrixWorld()
  const objects=[]
  toy.rig.traverseVisible(o=>{if(o.isMesh&&!o.material.transparent)objects.push(o)})
  const mirror=objects.find(o=>o.material.name==='Rear view')
  const ray=new T.Raycaster(),p=new T.Vector3(),dir=new T.Vector3()
  ray.layers.enable(1)
  assert.ok(mirror.layers.test(camera.layers))
  for(let y=-3;y<=3;y++)for(let x=-6;x<=6;x++){
    p.set(x*.014,y*.007,0).applyMatrix4(mirror.matrixWorld)
    const uv=p.clone().project(camera)
    assert.ok(Math.abs(uv.x)<1&&Math.abs(uv.y)<1)
    ray.set(camera.position,dir.copy(p).sub(camera.position).normalize())
    const hit=ray.intersectObjects(objects,false)[0]
    assert.ok(hit?.object===mirror,'mirror blocked by '+hit?.object.name+' at '+x+' / '+y)
  }
  update(car,false,1,false,false)
  assert.equal(mirror.visible,false)
})

test('the six exterior panes use continuous fitted normals, with no inward duplicates',async()=>{
  const raw=await model()
  const toy=tuneCar(new T.Scene(),raw,new T.CubeTexture())
  const body=raw.getObjectByName('CarBody_Primary_0')
  const glass=raw.getObjectByName('CarBody_Windows_0')
  raw.updateWorldMatrix(true,true)
  assert.equal(body.material.shadowSide,T.BackSide)
  assert.equal(glass.material.name,'Laminated glass')
  assert.equal(glass.castShadow,false)
  // Both passes share a single exterior sheet. Only the near side reflects.
  assert.equal(glass.material.side,T.FrontSide)
  const far=raw.getObjectByName('Far cabin window')
  assert.equal(far.material.side,T.BackSide)
  assert.equal(far.geometry,glass.geometry)
  assert.equal(far.material.uniforms,glass.material.uniforms)
  assert.equal(glass.material.forceSinglePass,false)
  assert.match(glass.material.fragmentShader,/#ifdef FLIP_SIDED[^]*?return;[^]*?#endif[^]*?vec3 shine=localReflection/)
  assert.equal(glass.material.depthWrite,false)
  const g=glass.geometry
  const normals=g.attributes.normal,positions=g.attributes.position
  // Each polygon should face the exterior. Test the actual indexed mesh
  // for separate connected panes rather than relying on an authored count.
  const groups=Array.from({length:positions.count},(_,i)=>i)
  const group=i=>groups[i]===i?i:groups[i]=group(groups[i])
  const a=new T.Vector3(),b=new T.Vector3(),face=new T.Vector3()
  const corners=[a.clone(),b.clone(),a.clone()]
  let worst=0,minDot=1,maxError=0
  for(let j=0;j<g.index.count;j+=3){
    const ids=corners.map((p,k)=>{
      const id=g.index.getX(j+k)
      p.fromBufferAttribute(positions,id)
      return id
    })
    T.Triangle.getNormal(...corners,face)
    for(let k=0;k<3;k++){
      const i=ids[k],next=ids[(k+1)%3]
      groups[group(i)]=group(next)
      a.fromBufferAttribute(normals,i)
      b.fromBufferAttribute(normals,next)
      maxError=Math.max(maxError,Math.abs(a.length()-1))
      minDot=Math.min(minDot,a.dot(face))
      worst=Math.max(worst,a.angleTo(b))
    }
  }
  const connected=new Set(groups.map((_,i)=>group(i))).size
  assert.equal(connected,6)
  assert.ok(g.index.count/3>8500)
  assert.ok(maxError<.0002&&minDot>.998)
  assert.ok(worst<.08,'largest pane-normal deviation '+worst)
  const driver=toy.rig.getObjectByName('Pilot')
  const car=new CarDynamics()
  car.reset()
  toy.update(car,{handbrake:0,brake:0},1/60,false)
  assert.ok(driver.visible)
  const cloud=driver.getObjectByName('Smoke and fire')
  assert.ok(far.renderOrder<cloud.renderOrder&&cloud.renderOrder<glass.renderOrder)
  cloud.updateWorldMatrix(true,false)
  const head=new T.Box3().setFromObject(cloud,true)
  assert.ok(head.max.y<1.095&&head.min.y>.32)
  assert.ok(head.containsPoint(new T.Vector3(...cockpitFrame.eye)))
  toy.update(car,{handbrake:0,brake:0},1/60,true)
  assert.equal(driver.visible,false)
  assert.equal(far.visible,false)
  assert.equal(glass.material.visible,false)
})
