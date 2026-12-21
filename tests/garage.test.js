import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cars,a90,a80,gt500} from '../src/vehicles.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
const data=name=>Uint8Array.from(readFileSync('public/assets/'+name)).buffer
const load=async spec=>(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data(spec.asset+'.glb'),'')).scene
import {installVehicleLight} from '../src/vehicle-light.js'
import {installDetail} from '../src/lod.js'
import {garageProfile} from '../src/garage.js'
import {windowProfile} from '../src/cabin-light.js'
import {CarDynamics,DisplayPose} from '../src/dynamics.js'
import {Tandem} from '../src/tandem.js'
import {Circuit,GRID} from '../src/track.js'

test('a prior GT lap stays with GT500, independent liveries survive links and invalid records',()=>{
  const saved={paint:2,lap:65,record:2455,pairBest:551}
  const fresh=garageProfile(saved,5,'?car=a90')
  assert.equal(fresh.selected,'a90')
  assert.deepEqual(fresh.gt500,saved)
  assert.deepEqual(fresh.a90,{paint:4,lap:0,record:0,pairBest:0})
  assert.deepEqual(fresh.a80,{paint:0,lap:0,record:0,pairBest:0})
  fresh.a80={paint:1,lap:74,record:122,pairBest:67}
  fresh.a90={paint:9,lap:NaN,record:-11,pairBest:'12'}
  const fromLink=garageProfile({garage:fresh},5,'?car=a80')
  assert.equal(fromLink.selected,'a80')
  assert.deepEqual(fromLink.gt500,saved)
  assert.deepEqual(fromLink.a80,fresh.a80)
  assert.deepEqual(fromLink.a90,{paint:a90.paint,lap:0,record:0,pairBest:0})
  for(const params of ['','?other=a80','?car=constructor','?car=../../']){
    assert.equal(garageProfile({garage:fresh},5,params).selected,'a90')
  }
  assert.equal(garageProfile({garage:{selected:'prototype'}},5).selected,'a90')
})

test('plain links start on the graphite A90 even after a GT500 session, explicit car links win',()=>{
  assert.equal(garageProfile({},5).selected,'a90')
  const prefs={garage:{selected:'gt500',gt500:{lap:77,record:18}}}
  const fresh=garageProfile(prefs,5)
  assert.equal(fresh.selected,'a90')
  assert.equal(fresh.a90.paint,4)
  assert.equal(fresh.gt500.lap,77)
  for(const {id} of cars)assert.equal(garageProfile(prefs,5,'?car='+id).selected,id)
})

for(const spec of [a90,a80]){
  test(spec.name+' has its own production mesh, correct wheel hardpoints and matching lighting and LOD',async t=>{
    const g=await load(spec),{body,axle}=spec
    g.updateMatrixWorld(true)
    const bounds=new T.Box3().setFromObject(g,true)
    const size=bounds.getSize(new T.Vector3())
    assert.ok(Math.abs(size.z-body.length)<.012&&Math.abs(size.y-body.height)<.005)
    assert.ok(Math.abs(bounds.min.y)<.003)
    const foreign=spec===a90?'a80':'a90'
    assert.throws(()=>installVehicleLight(g,data(foreign+'-light.bin')),/Toyota/)
    installVehicleLight(g,data(spec.asset+'-light.bin'))
    const camera=new T.Camera(),mirror=new T.Camera()
    const detail=installDetail(g,data(spec.asset+'-lod.bin'),camera)
    const shade=g.getObjectByName('CarBody_Primary_0').geometry.attributes.visibilityCone
    assert.ok(shade.normalized&&shade.count>10000)
    for(const id of ['FL','FR','RL','RR']){
      const wheel=g.getObjectByName(id+'_Wheel')
      const p=wheel.getWorldPosition(new T.Vector3())
      const radius=id.startsWith('F')?axle.frontRadius:axle.radius
      assert.ok(Math.abs(p.x-axle.halfTrack*(id.endsWith('L')?-1:1))<1e-4)
      assert.ok(Math.abs(p.y-radius)<1e-4)
      assert.ok(Math.abs(p.z-(id.startsWith('F')?axle.front:axle.rear))<1e-4)
    }
    const lamp=g.getObjectByName('Tail_Optics')
    assert.equal(lamp.material.name,'TailLED')
    const panel=g.getObjectByName('Interior_Housing').material
    assert.ok(panel.roughness>.48&&panel.metalness<.05,'anti-glare cluster')
    const glass=new T.Box3().setFromObject(g.getObjectByName('CarBody_Windows_0'),true)
    assert.ok(Math.abs(glass.max.z-(spec===a90?1.877:1.776))<.001)
    assert.ok(Math.abs(glass.min.z-(spec===a90?-.602:-.699))<.001)
    function count(view,reduced){
      let faces=0
      detail(reduced)
      g.traverse(o=>{
        if(!o.isMesh)return
        const geom=o.geometry,original=geom.index
        o.onBeforeRender(null,null,view)
        faces+=geom.index.count/3
        o.onAfterRender()
        assert.equal(geom.index,original)
      })
      return faces
    }
    const high=count(camera,false),low=count(camera,true)
    assert.ok(high>260000&&low>50000&&low<high*.3)
    assert.equal(count(mirror,false),low)
    assert.equal(count(camera,false),high)
    t.diagnostic(high+' triangles, '+low+' in mirrors')
  })
}

test('the selected drivetrain reaches the display pose and the tandem partner',()=>{
  const track=new Circuit(),p=track.at(GRID),tandem=new Tandem(track)
  const car=new CarDynamics(),pose=new DisplayPose(car)
  const speeds=[]
  for(const spec of [gt500,a90,a80]){
    car.spec=spec;car.reset(p.x,p.z,p.heading)
    assert.equal(car.rpm,spec.tune.idle)
    for(let i=0;i<480;i++)car.step(1/120,{throttle:1})
    speeds.push(car.speed)
    tandem.reset(car,track.nearest(car.x,car.z));pose.reset()
    assert.equal(tandem.car.spec,spec)
    assert.equal(pose.at(.5).spec,spec)
    assert.equal(tandem.car.speed,car.speed)
  }
  assert.ok(speeds[0]>speeds[1]&&speeds[1]>speeds[2])
  assert.ok(cars.every(s=>Object.isFrozen(s.tune.gears)))
})

test('sunlight through the three canopies follows the panes and seals without jumps at the azimuth seam',async()=>{
  for(const car of cars){
    const g=await load(car)
    g.updateMatrixWorld(true)
    const mesh=g.getObjectByName('CarBody_Windows_0')
    const through=windowProfile(mesh,car.cockpitFrame)
    assert.equal(through,windowProfile(mesh,car.cockpitFrame))
    const v=new T.Vector3()
    const at=angle=>through(v.set(Math.sin(angle),.16,Math.cos(angle)))
    assert.equal(through(v.set(0,1,0)),0)
    assert.ok(at(Math.PI)>.39&&at(0)>.08&&at(0)<.16)
    let last=at(0)
    for(let i=1;i<=720;i++){
      const gain=at(i*Math.PI/360)
      assert.ok(gain>=0&&gain<.5)
      assert.ok(Math.abs(gain-last)<.014)
      last=gain
    }
    assert.ok(Math.abs(at(0)-last)<1e-6)
  }
})
