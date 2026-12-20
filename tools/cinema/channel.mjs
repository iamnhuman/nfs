// Probe the view along the channel at the first bend. Numerical integration
// only. Never writes a frame or requests a surface from the user's browser.
import * as T from 'three'
import assert from 'node:assert/strict'
import {offscreen} from './offscreen.mjs'
import {seaLevel} from '../../src/tug.js'

const w=1280,h=720,frame=Buffer.alloc(w*h*4),point=new T.Vector3()
let camera,age=14,enabled=true,mirrors=0,first=true,water,cut=true,move=0
const director={
  shutter:0,
  frame(state){
    const {scene,car,track}=state
    camera=state.camera
    const pose=track.at(355+move)
    car.reset(pose.x,pose.z,pose.heading)
    if(first){
      first=false
      water=scene.getObjectByName('Tide / tidal channel')
      const hook=water.onBeforeRender
      water.onBeforeRender=function(renderer,world,eye){
        hook.call(this,renderer,world,eye)
        if(this.material.uniforms.portView.value){
          mirrors++
          assert.equal(eye,camera)
          if(!enabled)this.material.uniforms.portView.value=false
        }
      }
    }
    const info={time:age,cut,dt:1/60,inside:false,input:{}}
    cut=false
    return info
  },
  place(view,car){
    view.position.set(car.x,2.62,car.z+3)
    view.lookAt(car.x+124,3,car.z-13)
    view.fov=40
    view.near=.29
    view.updateProjectionMatrix()
  }
}
const {gl,step}=await offscreen(w,h,director)
const average=values=>values.reduce((a,b)=>a+b,0)/values.length
const deviation=values=>{
  const mu=average(values)
  return Math.sqrt(average(values.map(a=>(a-mu)**2)))
}
const difference=(a,b)=>average(a.map((v,i)=>Math.abs(b[i]-v)))
let index=0
function render(){
  const before=mirrors
  step(1000*(1+index++/60));assert.equal(gl.frame(frame,0,1),0)
  assert.equal(mirrors-before,1,'only one waterfront view per main camera')
}
function measure(){
  const data=[]
  for(let x=90;x<365;x+=1.23)for(let z=-264;z<-138;z+=1.72){
    const v=point.set(x,seaLevel,z).project(camera)
    if(Math.max(Math.abs(v.x),Math.abs(v.y))>.99)continue
    const k=4*(Math.floor(w*(v.x*.5+.5))+w*Math.floor(h*(v.y*.5+.5)))
    data.push(.2126*frame[k]+.7152*frame[k+1]+.0722*frame[k+2])
  }
  return data
}
for(const use of [false,true]){
  enabled=use;cut=true
  for(let i=0;i<19;i++)render()
  const values=measure(),sd=deviation(values)
  assert.ok(values.length>9000)
  console.log(enabled?'Quay mirror':'Sky fallback',average(values).toFixed(2),'std',sd.toFixed(2),'n',values.length)
  if(!enabled){director.sky=values;continue}
  const delta=difference(director.sky,values)
  assert.ok(delta>2&&sd>4,'reflected buildings and bridge must be resolved on the water')
  console.log('Scene reflection contribution',delta.toFixed(2))
  const changes=[],means=[]
  let prev=values
  for(let j=0;j<66;j++){
    age+=1/60
    render()
    const data=measure()
    means.push(average(data))
    changes.push(difference(prev,data))
    prev=data
  }
  const pulse=means.slice(2).map((x,j)=>Math.abs(x-2*means[j+1]+means[j]))
  console.log('Wind motion per frame',average(changes).toFixed(3),'peak',Math.max(...changes).toFixed(3),'isolated change',Math.max(...pulse).toFixed(3))
  assert.ok(average(changes)>.015&&Math.max(...changes)<13&&Math.max(...pulse)<1.5)
  const moving=[]
  for(let j=0;j<90;j++){
    age+=1/60;move+=.35
    render();moving.push(average(measure()))
  }
  const turn=moving.slice(2).map((x,j)=>Math.abs(x-2*moving[j+1]+moving[j]))
  console.log('Moving vehicle on bend / isolated change',Math.max(...turn).toFixed(3))
  assert.ok(Math.max(...turn)<8,'unexpected full-frame pulse in the channel')
  // Repeat with only the sea in the primary camera. The virtual camera
  // continues to see both banks, so a dark sign crossing the measurement
  // area cannot be mistaken for a flash in the reflected radiance.
  camera.layers.set(8)
  water.layers.enable(8)
  move=0;age=14;cut=true
  for(let i=0;i<15;i++)render()
  const isolated=[]
  for(let j=0;j<90;j++){
    age+=1/60;move+=.35
    render();isolated.push(average(measure()))
  }
  const only=isolated.slice(2).map((x,j)=>Math.abs(x-2*isolated[j+1]+isolated[j]))
  console.log('Moving channel alone / isolated change',Math.max(...only).toFixed(3))
  assert.ok(Math.max(...only)<2.5)
}
