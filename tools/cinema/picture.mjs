import * as T from 'three'
import {GRID} from '../../src/track.js'
import {drive,step} from './driver.mjs'
import {confineCamera} from '../../src/camera.js'
import {landfall} from '../../src/harbour.js'

const smooth=T.MathUtils.smoothstep,lerp=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// in, out, source time, playback rate, climate, lens
export const edit=[
  [0,2.5,-1.6,1,0,'ignition'],
  [2.5,4.5,.9,1,0,'grille'],
  [4.5,7.5,2.9,1,0,'shaft'],
  [7.5,11.75,5.9,1,0,'strait'],
  [11.75,15.75,10.15,.78,0,'impact'],
  [15.75,18.5,15.82,.68,0,'smoke'],
  [18.5,22.5,25.79,1,2,'market'],
  [22.5,25.5,29.79,.77,2,'arcade'],
  [25.5,28,35.7,1,1,'cabin'],
  [28,32,38.2,.74,1,'lanterns']
]
function sample(states,time){
  const index=clamp(time/step,0,states.length-1)
  const a=states[Math.floor(index)],b=states[Math.min(states.length-1,Math.floor(index)+1)]
  const mix=index%1
  const car={...a.car}
  for(const key of Object.keys(car)){
    if(typeof car[key]==='number'&&key!=='gear')car[key]=lerp(a.car[key],b.car[key],mix)
  }
  const age=(a.age!=null&&b.age!=null)?lerp(a.age,b.age,mix):a.age
  return {car,m:lerp(a.m,b.m,mix),input:a.input,age}
}
function averageHeading(states,t,radius=.24){
  let sum=0,n=0
  for(let i=-5;i<=5;i++){
    const ix=clamp(Math.round((t+radius*i*.2)/step),0,states.length-1)
    const a=states[ix].car
    const w=(6-Math.abs(i))**2
    sum+=w*(a.heading-a.slip);n+=w
  }
  return sum/n
}

export function picture(mode,arg,fps){
  const lap=mode==='lap'
  const start=+arg('start',0)
  const cache={}
  const sequence=lap?[[0,1000,0,1,+arg('climate',0),'lap']]:edit
  let p,t,view,course,shotTime,age,previous
  const telemetry=[]
  return {index:0,phase:0,samples:1,telemetry,fullSize:true,scripted:!lap,
    frame({track,car,weather}){
      const exposure=.58,samples=this.samples
      t=start+(this.index+exposure*this.phase/samples)/fps
      const i=sequence.findIndex(row=>t<row[1])
      const [from,to,source,rate,sky,lens]=sequence[i<0?sequence.length-1:i]
      const realStart=this.index===0&&this.phase===0
      const cut=realStart||previous!==lens&&!(previous==='shaft'&&lens==='strait')
      previous=view=lens
      const wet=Number(sky===1)
      const states=cache[wet]??=drive(track,wet,0,lap?2:0,lap?GRID:0,this.fixedPath?undefined:this.vehicle).states
      shotTime=source+(t-from)*rate
      const sampled=sample(states,shotTime)
      Object.assign(car,sampled.car)
      if(this.vehicle)car.spec=this.vehicle
      const {input}=sampled
      if(shotTime<0){
        car.rpm=1000+560*Math.exp(-((shotTime+1.33)**2)/.019)+2240*Math.exp(-((shotTime+.48)**2)/.051)
      }
      course=averageHeading(states,shotTime)
      p=clamp((t-from)/(to-from),0,1)
      age=this.eventTime=sampled.age
      if(cut&&weather.index!==sky||realStart){
        weather.index=sky
        weather.change=0
        weather.glassWet=wet*.76
        weather.wipePhase=.18
      }
      const inside=lens==='cabin'
      const dt=rate/fps*(this.phase>0?exposure/samples:1.-exposure+exposure/samples)
      const time=shotTime+4
      if(cut)this.bokeh=null
      this.shutter=lap?null:(samples>1?.5*rate/(dt*fps*samples):Math.min(.54,.0089/dt))*smooth(car.speed,7,26)
      telemetry[this.index]={
        t,m:sampled.m,time,rate,view,sky,age,cut:this.phase?telemetry[this.index].cut:cut,inside,
        speed:car.speed,gear:car.gear,rpm:car.rpm,drift:car.drift,
        slip:car.slip,ax:car.lateralAccel,throttle:input.throttle,brake:input.brake,boost:car.boosting,
        x:car.x,z:car.z,heading:car.heading
      }
      return {cut,time,dt,input,inside}
    },
    place(camera,car,track){
      const here=(x,y,z,h=course)=>new T.Vector3(car.x+x*Math.cos(h)+z*Math.sin(h),y,
        car.z+z*Math.cos(h)-x*Math.sin(h))
      const k=smooth(p,0,1)
      const e=.62*p+.38*k
      let eye,aim,fov,roll=0,focusOffset=0,aperture=0
      const rig=(yaw,radius,height,lens,forward,level,lateral=0)=>{
        eye=here(radius*Math.sin(yaw),height,radius*Math.cos(yaw))
        aim=here(lateral,level,-forward)
        fov=lens
      }
      if(view==='ignition'){
        rig(lerp(-1.08,-.47,e),4.86+.23*k,.694+.43*e,34.8+3.4*k,.12,.79+.16*e)
        aperture=.0062;focusOffset=-.96
      }else if(view==='grille'){
        rig(2.44+.59*e,4.91-.38*e,.69-.15*e,36+.91*e,-.24,.719-.08*e,-.11)
        aperture=.0041;focusOffset=-1.61
      }else if(view==='shaft'){
        rig(.47*(1-k),5.02+1.06*k,1.22+.94*k,44+8*k,.8+.26*k,1.01+.14*k)
      }else if(view==='strait'){
        rig(.04*k,6.08-.16*k,2.16-.57*k,52+1.6*k,1.06+.28*k,1.15+.27*k,-.64*k)
      }else if(view==='impact'){
        const arc=smooth(p,.49,1)
        rig(.04-.57*arc,6.78-.42*k,1.17-.47*k,45+8*k,1.32,1.55+.03*arc,-.7+.42*arc)
        roll=-.017-.028*arc
      }else if(view==='smoke'){
        rig(-2.84+1.06*e,5.62+.46*e,.68+.52*e,33.77+3*e,.16,.788,-.14)
        roll=.016-.03*e
        aperture=.0026;focusOffset=-1.12
      }else if(view==='market'){
        rig(.13-.32*e,6.27+.4*e,2.49-.58*e,53.1-6*e,1.29,1.21,-.28)
        roll=-.015
      }else if(view==='arcade'){
        rig(1.86+.94*e,5.81-.76*e,.886-.23*e,34.6+5*e,-.082,.832,.11)
        roll=-.021
        aperture=.0028;focusOffset=-.91
      }else if(view==='lanterns'){
        rig(.93-.78*e,5.17+.49*e,.74+1.06*k,39+6*k,.32+.57*k,1.03+.029*e,.11)
        roll=.023*(1-e)
      }else return
      confineCamera(track,eye,car)
      const speed=clamp(car.speed/44,0,1)
      const rumble=age==null?0:landfall.reduce((v,stamp)=>{
        const t=age-stamp-.32
        return v+smooth(t,0,.23)*(1-smooth(t,.26,1.37))
      },0)
      camera.position.copy(eye)
      camera.position.y+=speed*(.005*Math.sin(t*11.68)+.003*Math.sin(t*22.47))
      camera.lookAt(aim)
      camera.rotateX(.0028*rumble*Math.sin(t*28.94))
      camera.rotateZ(roll-.0006*car.lateralAccel+.003*rumble*Math.sin(t*18.83))
      camera.fov=fov
      camera.near=.29
      camera.updateProjectionMatrix()
      this.bokeh=aperture?new T.Vector2(eye.distanceTo(here(0,.7,0))+focusOffset,aperture):null
      const row=this.telemetry[this.index]
      const diff=camera.position.clone().sub(here(0,.71,0))
      row.distance=diff.length()
      row.azimuth=Math.atan2(diff.x,diff.z)-car.heading
    }}
}
