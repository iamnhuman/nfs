// Numerical strobing test. The car is on a virtual rolling road with the
// camera and lights held fixed. Accumulate luminance differences in memory.
import assert from 'node:assert/strict'
import {Vector3,MathUtils} from 'three'
import {flank} from '../supra/profile.mjs'
import {offscreen} from './offscreen.mjs'
import {axle} from '../../src/rolling.js'

const width=1200,height=624,dt=1/60,speed=33,rate=107,turn=.28
const pixels=Buffer.alloc(width*height*4)
let camera,body,frame=0,locked=false
let dry=false
const director={
  shutter:0,
  frame(state){
    const {track,car,weather}=state
    // A stationary test rig should not throw the same simulated puddle at
    // the rear axle for several seconds. Isolate the rim from spray.
    if(!dry){
      const update=weather.update.bind(weather)
      weather.update=(...args)=>{update(...args);weather.wetness=0}
      dry=true
    }
    camera=state.camera;body=state.toyota.rig
    const {x,z,heading}=track.at(164)
    car.reset(x,z,heading)
    car.speed=speed;car.steerAngle=turn
    car.wheelSpin=locked?0:rate
    // Match the speed of the rear roller to the tyre surface. The front
    // roller keeps turning when the rear one stops. A stationary pavement
    // here would simulate a burnout and hide the very spokes we measure.
    const belt=car.wheelSpin*axle.radius
    car.vx=-Math.sin(heading)*belt
    car.vz=-Math.cos(heading)*belt
    car.frontRotation=-frame*dt*speed/axle.radius
    car.rearRotation=-frame*dt*car.wheelSpin
    return {time:5,cut:frame===0,dt,inside:false,input:{throttle:0,brake:0,steer:0,handbrake:0}}
  },
  place(camera){
    body.updateMatrixWorld()
    const at=(...p)=>new Vector3(...p).applyMatrix4(body.matrixWorld)
    camera.position.copy(at(-4,.56,.04))
    camera.lookAt(at(0,.43,0))
    camera.near=.32
    camera.fov=32
    camera.updateProjectionMatrix()
  }
}
const {gl,step}=await offscreen(width,height,director)
const indices=group=>{
  const q=[]
  for(let i=0;i<120;i++)for(let j=0;j<10;j++){
    // Follow the concave casting rather than a plane through the tyre.
    const angle=i*Math.PI/60,r=.065+j*.015
    const half=.5*(group?axle.rearWidth:axle.frontWidth)
    const depth=.04+(half-.056)*MathUtils.smoothstep(r,.051,.221)
    const p=new Vector3(-depth,r*Math.cos(angle),r*Math.sin(angle))
    if(group===0)p.applyAxisAngle(new Vector3(0,1,0),turn)
    p.x-=axle.halfTrack;p.y+=axle.height;p.z+=group?axle.rear:axle.front
    if(group===2)p.copy(flank(-1,(i-60)*.005,.52+j*.009))
    p.applyMatrix4(body.matrixWorld).project(camera)
    assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1)
    q.push(4*(Math.floor((p.y*.5+.5)*height)*width+Math.floor((p.x*.5+.5)*width)))
  }
  return q
}
function sweep(label,shutter,brake){
  director.shutter=shutter
  locked=brake
  let groups,last
  const totals=[0,0,0],start=15,n=48
  for(frame=0;frame<start+n;frame++){
    step(1000+frame*dt*1000)
    assert.equal(gl.frame(pixels,0,1),0)
    if(frame<start-1)continue
    groups??=[0,1,2].map(indices)
    const readings=groups.map(group=>group.map(k=>.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]))
    if(last)readings.forEach((values,j)=>{
      for(let i=0;i<values.length;i++)totals[j]+=Math.abs(values[i]-last[j][i])/(values.length*n)
    })
    last=readings
  }
  console.log(label,'front / rear / door',totals.map(v=>v.toFixed(3)).join(' / '))
  return totals
}
const sharp=sweep('Instantaneous',0,false)
const rolling=sweep('8.6 ms shutter',.0086/dt,false)
const braked=sweep('Rear locked',.0086/dt,true)
for(const k of [0,1]){
  assert.ok(sharp[k]>.5,'spokes must cross the tested area')
  assert.ok(rolling[k]<sharp[k]*.72,'wheel aliasing')
}
assert.ok(braked[1]<rolling[1]*.25&&braked[0]>braked[1]*2,'brake on both axles')
assert.ok(rolling[2]<sharp[2]+.2,'wheel blur leaked onto the door')
