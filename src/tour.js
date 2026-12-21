import {MathUtils,Vector2,Vector3} from 'three'
import {wheelLocation} from './observatory.js'
import {towerLocation} from './broadcast.js'
import {confineCamera} from './camera.js'
import {angleDiff,clamp,GRID} from './track.js'

// A continuous, live lap. Markers are road distances, not timecodes. No
// poses or driver inputs are stored here. Moving cameras ride a rail relative
// to the road, so the car can rotate freely in a drift without swinging the
// lens with it. Two cameras stay on the verge as the car passes their tripod.
// Moving lenses: [azimuth, distance, height, vertical FOV, lead, aim Y, bias, roll].
const moves=[
  {at:0,name:'depot',from:[-1.01,5.48,.65,39.4,.12,.77,-.05,0],
    to:[-.45,5.3,1.06,41,.2,.89,0,0],iris:.0045,focus:-1.08},
  {at:18,name:'bonnet',from:[2.48,5.31,.78,36.7,-.07,.74,-.05,.01],
    to:[2.98,4.98,.51,38.4,-.25,.64,-.11,-.012],iris:.0034,focus:-1.58},
  {at:64,name:'daylight',from:[.55,5.37,1.22,45.3,.67,.99,.12,.022],
    to:[.09,6.14,1.94,53,1.13,1.42,-.39,0]},
  {at:GRID,name:'suspension',from:[.12,6.04,1.84,53,1.15,1.33,-.56,0],
    to:[-.035,5.58,1.16,50.8,1.26,1.59,-.78,-.011]},
  {at:300,name:'landfall',from:[.051,6.91,1.33,49,1.32,2.08,-.78,-.017],
    to:[-.43,5.46,.68,55,.67,1.99,-.36,-.037]},
  {at:411,name:'quay',from:[-2.87,5.65,.67,34,.16,.79,-.14,.016],
    to:[-1.79,5.98,1.12,36,.13,.78,0,-.018],iris:.0026,focus:-1.08},
  {at:540,name:'crane',from:[-.79,7.1,2.01,44,.85,.82,.19,-.018],
    to:[.22,8.82,5.02,54,2.29,1.06,0,.022]},
  {at:653,name:'switchback',fixed:[693,-7.95,1.31,18.91]},
  {at:732,name:'shops',from:[.22,6.26,2.3,53,1.29,1.21,-.28,-.015],
    to:[-.21,6.51,1.34,46,1.04,1.13,-.14,.012]},
  {at:881,name:'market',from:[1.72,6.1,.88,35,-.08,.83,.11,-.021],
    to:[2.76,5.08,.62,39,-.16,.7,.05,-.009],iris:.0025,focus:-1.23},
  {at:1002,name:'promenade',from:[.95,5.48,.61,40.5,.11,.9,.15,.021],
    to:[.061,5.92,1.91,47.5,.94,1.12,0,.006]},
  {at:1132,name:'bay',from:[-2.93,6.81,3.23,40,-.21,.67,.32,0],
    to:[-2.29,5.09,.71,37,-.08,.73,.04,-.024],iris:.002,focus:-.89},
  {at:1241,name:'arches',from:[-.43,6.71,1.81,52,1.11,1.18,0,.016],
    to:[.32,5.75,.96,47,.82,1.29,.23,-.011]},
  {at:1426,name:'flyby',fixed:[1460,8.17,1.85,19.9]},
  {at:1493,name:'marina',from:[-1.63,5.81,.71,37,0,.72,.13,-.013],
    to:[-2.84,5.17,1.07,38.8,-.23,.77,0,.01],iris:.0032,focus:-.97},
  {at:1604,name:'hairpin',from:[.14,8,4.96,48,1.38,.6,.16,.019],
    to:[.86,6.15,1.61,42,.56,.83,.32,-.006]},
  {at:1720,name:'home',from:[-.42,6.42,2.14,51,1.48,1.03,.15,-.024],
    to:[0,5.47,1.12,44,.83,.92,0,0]}
]

const {lerp,smoothstep,degToRad,radToDeg}=MathUtils
// These entrances stay on the normal simulation clock and use the live
// driver. The landmark stays in frame until the next regular tour cut.
export const vistas=new Map([
  ['wheel',{origin:514,end:732,sky:1,point:wheelLocation,height:wheelLocation.y+wheelLocation.radius}],
  ['tower',{origin:GRID,end:411,sky:0,point:towerLocation,height:towerLocation.top}]
])
export class TourCamera{
  constructor(track,entry){
    this.entry=entry
    this.track=track
    this.glass=new Vector2()
    this.aim=new Vector3()
    this.bokeh=null
  }
  place(camera,car,point,dt,fine){
    const {track,aim}=this,m=point.m,eye=camera.position
    if(this.entry&&m>=this.entry.origin-.3&&m<this.entry.end){
      const {point:target,height,origin,end}=this.entry
      const stage=smoothstep(m,origin,end)
      const wheel=target===wheelLocation
      const narrow=clamp(1.61/camera.aspect,1,4.72)
      const range=(wheel?6.19-.59*stage:5.16-.35*stage)*Math.min(1.51,Math.sqrt(narrow))
      const yaw=Math.atan2(car.x-target.x,car.z-target.z)+
        (wheel?.285-.128*stage:-.32+.183*stage)/narrow
      eye.set(car.x+range*Math.sin(yaw),.91+.118*stage,car.z+range*Math.cos(yaw))
      confineCamera(track,eye,car)
      // Solve for the whole wheel (or tip of the mast) and the tyre contact
      // patch nearest the lens. Do this before computing a new focal length.
      const far=Math.hypot(target.x-eye.x,target.z-eye.z)
      const near=Math.hypot(car.x-eye.x,car.z-eye.z)
      const top=Math.atan2(height-eye.y,far-(wheel?12:0))+.037
      const bottom=-Math.atan2(eye.y+.064,Math.max(1,near-2.68))-.043
      const half=(top-bottom)*.5
      const horizontal=(wheel?.404:.453)/camera.aspect
      const lens=Math.max(Math.tan(half),horizontal,3.26/(camera.aspect*Math.max(1.,near-1.61)))
      const pitch=(top+bottom)*.5
      aim.set(car.x,eye.y+Math.tan(pitch)*near,car.z)
      camera.lookAt(aim)
      camera.near=.29;camera.fov=radToDeg(2*Math.atan(lens));camera.updateProjectionMatrix()
      this.fixed=false;this.bokeh=null
      this.shutter=dt>0?Math.min(.38,.006/dt):0
      return wheel?'pier-wheel':'broadcast-tower'
    }
    const index=moves.findLastIndex(move=>m>=move.at)
    const move=moves[index]
    const next=moves[index+1]?.at??track.length
    const progress=clamp((m-move.at)/(next-move.at),0,1)
    const t=index===0?(Math.sqrt(progress+.02)-Math.sqrt(.02))/(Math.sqrt(1.02)-Math.sqrt(.02)):progress
    const k=.46*t+.54*smoothstep(t,0,1)
    const narrow=clamp(1.66/camera.aspect,1,5)
    const back=Math.min(1.49,Math.sqrt(narrow))
    const width=narrow**.98
    this.fixed=!!move.fixed
    let fov,roll=0
    if(this.fixed){
      const [mark,offset,height,lens]=move.fixed
      const anchor=track.at(mark,offset)
      eye.set(anchor.x,height,anchor.z)
      aim.set(car.x,.74,car.z)
      fov=radToDeg(2*Math.atan(Math.tan(degToRad(lens*.5))*width))
    }else{
      const a=track.at(m-12),b=track.at(m+12)
      const heading=Math.atan2(a.x-b.x,a.z-b.z)
      // Smooth the precise line of travel against the survey curve. The
      // heading wraps at the north and west bends. Interpolate on the circle.
      const path=heading+.35*angleDiff(car.heading-car.slip,heading)
      const value=i=>lerp(move.from[i],move.to[i],k)
      const theta=path+value(0),radius=value(1)*back
      const lead=value(4),bias=value(6)
      eye.set(car.x+Math.sin(theta)*radius,value(2),car.z+Math.cos(theta)*radius)
      aim.set(car.x-lead*Math.sin(path)+bias*Math.cos(path),value(5),
        car.z-lead*Math.cos(path)-bias*Math.sin(path))
      fov=radToDeg(2*Math.atan(Math.tan(degToRad(.5*value(3)))*width/back))
      roll=value(7)-.00051*car.lateralAccel
    }
    confineCamera(track,eye,car)
    camera.lookAt(aim)
    camera.rotateZ(roll)
    camera.near=.29
    camera.fov=fov
    camera.updateProjectionMatrix()
    this.bokeh=null
    if(fine&&move.iris){
      const depth=Math.hypot(eye.x-car.x,eye.y-.72,eye.z-car.z)
      this.bokeh=this.glass.set(depth+move.focus,move.iris/back)
    }
    this.shutter=dt>0?Math.min(.54,.0086/dt):0
    return move.name
  }
}
