import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cars,a80,a90} from '../src/vehicles.js'
import {Inspection,localView} from '../src/inspection.js'
import {displayCar} from '../src/inspection-light.js'
import {installVehicleLight,ground} from '../src/vehicle-light.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})

async function template(spec){
  const bytes=ext=>Uint8Array.from(readFileSync('public/assets/'+spec.asset+ext)).buffer
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const {scene}=await loader.parseAsync(bytes('.glb'),'')
  const footprint=installVehicleLight(scene,bytes('-light.bin'))
  scene.updateMatrixWorld(true)
  return {scene,footprint}
}

for(const spec of cars){
  test(spec.id+' shares its full chassis and glazing between the grid and the dry inspection',async t=>{
    const {scene,footprint}=await template(spec)
    const probe=new T.Texture()
    const {car,paints,dispose,setSteered,driver}=displayCar(scene,spec,probe)
    car.updateMatrixWorld(true)
    const materials=new Set()
    let glasses=0,body=0,triangles=0
    scene.traverse(source=>{
      if(!source.isMesh)return
      const copy=car.getObjectByName(source.name)
      assert.equal(copy.geometry,source.geometry)
      assert.notEqual(copy.material,source.material)
      assert.ok(copy.scale.equals(source.scale))
      const m=copy.material
      triangles+=copy.geometry.index.count/3
      materials.add(m)
      if(!m.transparent)assert.ok(copy.geometry.attributes.visibilityCone)
      if(['Primary','Secondary','Windows','Carmine'].includes(m.name)&&!/Steering/.test(source.name)){
        assert.ok(copy.matrixWorld.equals(source.matrixWorld),source.name)
        if(m.name==='Primary')body++
        if(m.name==='Windows'){
          glasses++
          assert.equal(m.envMap,probe)
          assert.equal(m.depthWrite,false)
          assert.ok(m.opacity>0&&m.opacity<1)
        }
      }
    })
    assert.ok(body>0&&paints.length>0&&glasses>0&&triangles>300000)
    // Smoke draws between the far and near glass. Neither a second
    // exposure nor a rewind may advance its turbulence independently.
    const {cloud,uniforms:u}=driver,seat=spec.cockpitFrame
    const far=car.getObjectByName('Far cabin window'),near=car.getObjectByName('CarBody_Windows_0')
    assert.ok(far.renderOrder<cloud.renderOrder&&cloud.renderOrder<near.renderOrder)
    assert.equal(far.material.side,T.BackSide)
    assert.equal(near.material.side,T.FrontSide)
    assert.equal(far.geometry,near.geometry)
    assert.ok(u.vortices.value.isData3DTexture)
    assert.deepEqual(cloud.parent.position.toArray(),seat.eye)
    const bounds=new T.Box3().setFromObject(cloud,true)
    assert.ok(bounds.max.y<spec.body.height&&bounds.max.y>seat.eye[1]+.08)
    const camera=new T.PerspectiveCamera()
    camera.position.set(2,1,-4);camera.updateMatrixWorld()
    function pose(time,inside=false){
      driver.update({speed:27,slip:.36,accel:-5,lateralAccel:4},inside,time,.49)
      cloud.onBeforeRender(null,null,camera)
      return [u.age.value,u.fire.value,...u.shift.value.toArray(),...u.gaze.value.toArray()]
    }
    const lit=pose(1.84)
    assert.ok(lit.every(Number.isFinite)&&lit[1]>0)
    assert.notDeepEqual(pose(3.43,true),lit)
    assert.equal(cloud.parent.visible,false)
    assert.deepEqual(pose(1.84),lit)
    assert.equal(cloud.parent.visible,true)
    const angle=T.MathUtils.degToRad(spec===a80?20.6:spec===a90?-2.3:0)
    for(const corner of ['FL','FR','RL','RR'])for(const part of ['Wheel','Caliper']){
      const name=corner+'_'+part,rig=car.getObjectByName(name)
      const source=scene.getObjectByName(name)
      assert.ok(source.position.equals(rig.position))
      const expected=source.quaternion.clone()
      if(corner[0]==='F')expected.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),angle))
      assert.ok(expected.angleTo(rig.quaternion)<1e-6,name)
    }
    const names=['FL_Wheel','FR_Wheel','FL_Caliper','FR_Caliper','SteeringWheel']
    const poses=names.map(name=>car.getObjectByName(name).quaternion.clone())
    for(let i=0;i<5;i++){
      setSteered(false)
      for(const name of names)
        assert.ok(car.getObjectByName(name).quaternion.equals(scene.getObjectByName(name).quaternion),name)
      setSteered(true)
      names.forEach((name,i)=>assert.ok(car.getObjectByName(name).quaternion.equals(poses[i])))
    }
    let disposed=0
    for(const m of materials)m.addEventListener('dispose',()=>disposed++)
    dispose()
    assert.equal(disposed,materials.size)
    t.diagnostic(triangles+' triangles, '+disposed+' private finishes released')
    probe.dispose()
    footprint.dispose()
  })
  test(spec.id+' shadow map reaches the four individual tyre contacts and fades at the edge',async()=>{
    const {footprint}=await template(spec)
    const {width,height,density}=ground,{data}=footprint.image
    const at=(x,z)=>data[Math.floor(height/2+z*density)*width+Math.floor(width/2+x*density)]
    const {halfTrack,front,rear}=spec.axle
    for(const x of [halfTrack,-halfTrack]){
      for(const z of [front,rear])assert.ok(at(x,z)<12)
    }
    assert.ok(at(0,0)>14&&at(0,0)<152)
    for(const x of [-1.93,1.93])for(const z of [-2.91,2.91])assert.ok(at(x,z)>246)
    assert.equal(footprint.generateMipmaps,true)
    footprint.dispose()
  })
}

test('parking with an arbitrary yaw and translation preserves the image of a rigid car',()=>{
  const view=new T.PerspectiveCamera(),camera=new T.PerspectiveCamera(19.5,1.5,.42,1120)
  const up=new T.Vector3(0,1,0)
  for(const heading of [0,1.23,Math.PI,-2.65]){
    const car={x:75.2,z:-118.7,heading}
    const pose=new T.Matrix4().makeRotationY(heading).setPosition(car.x,0,car.z)
    camera.position.set(-4.8,1.52,-11.6).applyMatrix4(pose)
    camera.lookAt(new T.Vector3(.12,.68,.28).applyMatrix4(pose))
    camera.updateMatrixWorld()
    const before=camera.matrixWorld.clone(),proj=camera.projectionMatrix.clone()
    localView(view,camera,car)
    assert.ok(camera.matrixWorld.equals(before)&&camera.projectionMatrix.equals(proj))
    assert.ok(view.up.equals(up))
    for(const x of [-.84,.84])for(const z of [-2.183,-1.23,1.23,2.183]){
      const p=new T.Vector3(x,.334,z)
      const a=p.clone().applyMatrix4(pose).project(camera),b=p.project(view)
      assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-12)
    }
  }
})

test('zoom retains the point under the pointer without squeezing either axis',()=>{
  const lens=new Inspection(null,null,T.HalfFloatType,true)
  const camera=new T.PerspectiveCamera(26,16/9,.1,523)
  const eye=new T.Vector2(.388,.713)
  const point=new T.Vector3(eye.x*2-1,1-eye.y*2,.5).unproject(camera)
  for(const delta of [-80,-230,-270,-2000,90,640,2000]){
    lens.magnify(delta,eye.x,eye.y)
    localView(lens.view,camera,{x:0,z:0,heading:0},lens.zoom)
    const projection=lens.view.projectionMatrix.elements
    projection[8]+=lens.shift.x
    projection[9]+=lens.shift.y
    assert.ok(lens.zoom>=1&&lens.zoom<=3.75)
    assert.ok(Math.abs(projection[0]*camera.aspect-projection[5])<1e-12)
    const p=point.clone().project(lens.view)
    assert.ok(Math.hypot(p.x*.5+.5-eye.x,.5-p.y*.5-eye.y)<1e-12)
  }
  assert.equal(lens.zoom,1)
  lens.magnify(-795,.2,.9)
  lens.resetLens()
  assert.equal(lens.zoom,1)
  assert.equal(lens.shift.length(),0)
  lens.dispose()
})

test('two-finger translation keeps the chosen detail under the moving pinch centre',()=>{
  const lens=new Inspection(null,null,T.HalfFloatType,true)
  const camera=new T.PerspectiveCamera(24,1.5,.42,1000)
  const anchor=new T.Vector3(.2,.14,.5).unproject(camera)
  const follow=(x,y)=>{
    localView(lens.view,camera,{x:0,z:0,heading:0},lens.zoom)
    const m=lens.view.projectionMatrix.elements
    m[8]+=lens.shift.x;m[9]+=lens.shift.y
    const p=anchor.clone().project(lens.view)
    assert.ok(Math.hypot(p.x*.5+.5-x,.5-p.y*.5-y)<1e-10)
  }
  lens.pinch(1.95,.6,.43,.53,.39)
  follow(.53,.39)
  lens.frame=9
  lens.pinch(1,.53,.39,.46,.44)
  follow(.46,.44)
  assert.equal(lens.frame,0)
  lens.dispose()
})
