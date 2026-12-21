import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Matrix4,PerspectiveCamera,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {Chase} from '../src/camera.js'
import {displayCar} from '../src/inspection-light.js'
import {CarDynamics} from '../src/dynamics.js'
import {Circuit,GRID} from '../src/track.js'
import {a80,a90,gt500} from '../src/vehicles.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
globalThis.matchMedia=()=>({matches:false})
const circuit=new Circuit(),grid=circuit.at(GRID)
const aspects=[390/844,4/3,3/2,16/9,21/9]

function setup(spec){
  const camera=new PerspectiveCamera(45,1,.065,1220)
  const car=new CarDynamics(spec)
  car.reset(grid.x,grid.z,grid.heading)
  const chase=new Chase(camera,{addEventListener(){}},circuit)
  chase.reset(car)
  chase.front=chase.showcase=true
  return {camera,car,chase}
}

async function vertices(spec,display=false){
  const file=Uint8Array.from(readFileSync('public/assets/'+spec.asset+'.glb')).buffer
  const {scene:model}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(file,'')
  const studio=display?displayCar(model,spec):null
  const scene=studio?.car??model
  scene.position.set(grid.x,0,grid.z)
  scene.rotation.y=grid.heading
  scene.updateMatrixWorld(true)
  const points=[]
  scene.traverse(o=>{
    if(!o.isMesh)return
    const p=o.geometry.attributes.position
    for(let i=0;i<p.count;i++)points.push(new Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))
  })
  studio?.dispose()
  return points
}

// The same circular rim must have the same image scale on both axes.
// Test the entire parked model from the chosen angle, then sample all
// submeshes during an orbit including both pitch stops and a phone crop.
for(const [spec,heading,distance,coverage] of [
  [a90,-159,14.72,.616],[a80,140,8.63,.80],[gt500,-143,9.23,.746]
]){
  for(const display of [false,true])test(spec.name+(display?' inspection':' grid')+' uses a single perspective lens and a clear orbit',async t=>{
    const {camera,car,chase}=setup(spec)
    const points=await vertices(spec,display)
    chase.inspection=display
    const bounds=new Box3(),q=new Vector3(),matrix=new Matrix4()
    function frame(step){
      chase.update(car,1/60,0,false,false,null)
      camera.updateMatrixWorld()
      const p=camera.projectionMatrix.elements
      assert.ok(Math.abs(p[0]*camera.aspect-p[5])<1e-8)
      matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      bounds.makeEmpty()
      for(let i=0;i<points.length;i+=step)bounds.expandByPoint(q.copy(points[i]).applyMatrix4(matrix))
      const {min,max}=bounds
      assert.ok(min.z>0&&max.z<1)
      return {margin:.5-.5*Math.max(-min.x,max.x,-min.y,max.y),width:(max.x-min.x)/2}
    }
    let least=1
    for(const a of aspects){
      camera.aspect=a
      chase.reset(car)
      const {margin,width}=frame(1)
      const x=camera.position.x-car.x,z=camera.position.z-car.z
      const pits=display&&spec===gt500
      assert.ok(Math.abs(Math.atan2(x,z)*180/Math.PI-(pits?-145:heading))<1)
      assert.ok(Math.abs(Math.hypot(x,z)-(pits?17.8:distance))<.01)
      assert.ok(margin>.055,'Too little margin at aspect '+a+': '+margin)
      const target=display?(spec===a80?.866:spec===a90?.624:.786):coverage
      if(a<=16/9)assert.ok(Math.abs(width-target)<.015,'Width '+width+' at '+a)
      for(const front of display?[true]:[false,true])for(const tilt of [chase.minLift,-.76,0,1,3.5])for(let deg=-180;deg<180;deg+=12){
        chase.front=front
        chase.orbit=deg*Math.PI/180
        chase.height=tilt
        least=Math.min(least,frame(17).margin)
      }
    }
    t.diagnostic('Minimum sampled margin '+(least*100).toFixed(2)+'%')
    assert.ok(least>.028)
  })
}

test('launching after a front inspection goes directly to the driving camera',()=>{
  for(const spec of [a80,a90,gt500]){
    const {camera,car,chase}=setup(spec)
    chase.height=2.9
    chase.orbit=-1.8
    chase.update(car,1/60,0,false,false,null)
    chase.update(car,1/60,1,true,false,null)
    const normal=setup(spec)
    normal.chase.front=false
    normal.chase.reset(normal.car,true)
    normal.chase.update(normal.car,1/60,1,true,false,null)
    assert.ok(camera.position.distanceTo(normal.camera.position)<1e-7)
    assert.ok(camera.quaternion.angleTo(normal.camera.quaternion)<1e-7)
    assert.equal(camera.fov,normal.camera.fov)
  }
})

test('side, front and rear elevations use a square pixel and an upright, centred lens',()=>{
  const up=new Vector3(0,1,0)
  for(const spec of [a80,a90,gt500])for(const a of aspects){
    const {camera,car,chase}=setup(spec)
    chase.inspection=true
    camera.aspect=a
    car.heading=2.154
    car.x+=122.6;car.z-=36.1
    chase.reset(car)
    const pose=new Matrix4().makeRotationY(car.heading).setPosition(car.x,0,car.z)
    const pixel=(x,y,z)=>{
      const p=new Vector3(x,y,z).applyMatrix4(pose).project(camera)
      return [p.x*a,p.y]
    }
    const {axle,body}=spec
    for(const index of [1,2,3]){
      chase.align(index)
      chase.update(car,1/60,0,false,false,null)
      camera.updateMatrixWorld()
      const pos=camera.position.clone().applyMatrix4(pose.clone().invert())
      assert.ok(Math.abs(pos.y-body.height*.5)<1e-10)
      assert.ok(Math.hypot(...pixel(0,body.height*.5,0))<1e-10)
      assert.ok(up.clone().applyQuaternion(camera.quaternion).distanceTo(up)<1e-10)
      if(index===1){
        assert.ok(Math.abs(pos.z)<1e-9)
        const face=Math.sign(pos.x)*axle.halfTrack
        const [u,v]=pixel(face,axle.radius,axle.front)
        const [x,y]=pixel(face,axle.radius,axle.rear)
        assert.ok(Math.abs(v-y)<1e-10)
        const scale=Math.abs(u-x)/(axle.rear-axle.front)
        for(const z of [axle.front,axle.rear]){
          const radius=z===axle.front?(axle.frontRadius??axle.radius):axle.radius
          const [cx,cy]=pixel(face,radius,z)
          for(let i=0;i<32;i++){
            const angle=i*Math.PI/16
            const [rx,ry]=pixel(face,radius+radius*Math.cos(angle),z+radius*Math.sin(angle))
            assert.ok(Math.abs(Math.hypot(rx-cx,ry-cy)/scale-radius)<1e-10)
          }
        }
      }else{
        assert.equal(Math.sign(pos.z),index===2?-1:1)
        for(const z of [axle.front,axle.rear]){
          const left=pixel(-axle.halfTrack,axle.radius,z)
          const right=pixel(axle.halfTrack,axle.radius,z)
          assert.ok(Math.hypot(left[0]+right[0],left[1]-right[1])<1e-10)
        }
      }
    }
    chase.align(0)
    chase.update(car,1/60,0,false,false,null)
    assert.ok(camera.position.y>body.height)
  }
})

test('pinching and lifting either finger keeps a continuous single-finger orbit',()=>{
  const handlers={}
  const canvas={
    addEventListener(type,fn){handlers[type]=fn},
    setPointerCapture(){},
    getBoundingClientRect:()=>({left:10,top:20,width:1000,height:500})
  }
  const chase=new Chase(new PerspectiveCamera(),canvas,circuit)
  chase.inspection=true
  const touch=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY,button:0,pointerType:'touch'})
  const pinch=[]
  chase.onPinch=(...args)=>pinch.push(args)
  handlers.pointerdown(touch(1,210,220))
  handlers.pointerdown(touch(2,410,220))
  handlers.pointermove(touch(2,510,220))
  assert.deepEqual(pinch,[[1.5,.3,.4,.35,.4]])
  assert.equal(chase.orbit,0)
  handlers.pointerup(touch(1))
  handlers.lostpointercapture(touch(1))
  handlers.pointermove(touch(2,520,220))
  assert.ok(Math.abs(chase.orbit+.07)<1e-10)
  handlers.pointerdown(touch(3,300,190))
  handlers.pointercancel(touch(3))
  handlers.pointermove(touch(2,510,220))
  assert.ok(Math.abs(chase.orbit)<1e-10)
  handlers.lostpointercapture(touch(2))
  assert.equal(chase.drag,null)
  assert.equal(chase.partner,null)
})
