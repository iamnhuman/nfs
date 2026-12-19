import * as T from 'three'
import {lookout} from '../../src/harbour.js'
const inspections=[
  [0,-.41,1.19,5.32,42,.98,0],
  [0,1.57,.87,4.96,32,.74,0],
  [0,Math.PI,1.01,5.06,43,.94,0],
  [0,0,2.03,5.76,49,.87,1.2],
  [82,0,2.03,5.76,49,.87,1.2],
  [190,0,2.03,5.76,49,.87,1.2],
  [310,0,2.03,5.76,49,.87,1.2],
  [403,0,2.03,5.76,49,.87,1.2],
  [782,0,2.03,5.76,49,.87,1.2],
  [884,0,2.03,5.76,49,.87,1.2],
  [1581,0,2.03,5.76,49,.87,1.2],
  [1792,0,2.03,5.76,49,.87,1.2]
]
export function sequence(mode,arg,fps){
  const input={throttle:0,brake:0,boost:0,back:0,handbrake:0,steer:0}
  let prev=-1,view,t
  const span=+arg('span',10)
  return {index:0,
    frame({track,car,weather,scene,toyota}){
      const i=this.index
      const shot=Math.min(inspections.length-1,+arg('shot',0)+Math.floor(i/span))
      const cut=i===0||prev!==shot
      t=i/fps
      prev=shot
      view=inspections[shot].slice()
      this.eventTime=+arg('age',mode==='run'?0:-1)+t
      let [m]=view
      if(mode==='run'){
        m=+arg('m',0)+t*(+arg('speed',20))
        view=[m,+arg('orbit',0),+arg('height',2.22),+arg('radius',6.16),+arg('fov',54+4.1*lookout(m)),+arg('aim',.87+.72*lookout(m)),1.27]
      }
      if(mode==='inspection'&&arg('age',null)===null)this.eventTime=-1
      if(mode==='orbit')view[1]+=t*.31
      const p=track.at(m)
      car.x=p.x;car.z=p.z;car.heading=p.heading
      car.speed=mode==='run'?+arg('speed',20):0
      car.vx=-Math.sin(p.heading)*car.speed;car.vz=-Math.cos(p.heading)*car.speed
      car.wheelSpin=car.speed/.315
      return {cut,time:t,dt:1/fps,input}
    },
    place(camera,car){
      const [,yaw,h,d,fov,aim,precede]=view,angle=yaw+car.heading
      camera.position.set(car.x+Math.sin(angle)*d,h,car.z+Math.cos(angle)*d)
      camera.lookAt(car.x-precede*Math.sin(car.heading),aim,car.z-precede*Math.cos(car.heading))
      camera.fov=fov
      camera.updateProjectionMatrix()
    }}
}
