import {gt500} from './vehicles.js'
import {sideExhaust} from './exhaust.js'
import {finish} from './paint.js'
import * as T from 'three'
import {clamp} from './track.js'
import {cockpit} from './cockpit.js'
import {Conditions} from './conditions.js'
import {beamPower,headlampCone,headlampIntensity} from './bounce.js'
import {hallWeight} from './depot.js'
import {frontRate,stopLamp} from './rolling.js'

// The wheel centres stay on the road. A bump stop limits combined pitch
// and roll at the most heavily loaded corner, without touching the body
// scale or the suspension motion stored in a replay.
export function suspensionTravel(rotation,car,spec,dt){
  if(car.roll!=null&&car.pitch!=null){
    rotation.z=car.roll
    rotation.x=car.pitch
    return
  }
  const {body,axle}=spec
  const roll=T.MathUtils.damp(rotation.z,clamp(-car.lateralAccel*.0018,-.044,.044),10,dt)
  const pitch=T.MathUtils.damp(rotation.x,clamp(car.accel*.00145,-.022,.014),12,dt)
  const travel=Math.abs(pitch)*(-axle.front+.115)+Math.abs(roll)*body.halfWidth
  const stop=spec.id==='a90'?.021:spec.id==='a80'?.026:.019
  const start=stop*.67
  const fraction=travel<=start?1:(start+(stop-start)*Math.tanh((travel-start)/(stop-start)))/travel
  rotation.z=roll*fraction
  rotation.x=pitch*fraction
}

function glowMap(){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const g=c.getContext('2d')
  const glow=g.createRadialGradient(64,64,0,64,64,64)
  for(const [u,a] of [[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])
    glow.addColorStop(u,'rgba(255,255,255,'+a+')')
  g.fillStyle=glow;g.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}

export function tuneCar(scene,model,probe,weather=new Conditions(),partner=false,spec=gt500) {
  const rig=new T.Group(),suspension=new T.Group()
  rig.name=spec.name+(partner?' / tandem':'')
  scene?.add(rig);rig.add(suspension);suspension.add(model)
  model.updateWorldMatrix(true,true)
  const {lights}=spec
  const [fx,fy,fz]=lights.front,[tx,ty,tz]=lights.rear
  const finishCoat=finish(probe,weather,spec)
  const {paint,skirt,glass}=finishCoat
  if(partner)paint.color.setHex(0xc6170b)
  paint.shadowSide=skirt.shadowSide=T.BackSide
  const brake=[],reverse=[],lamps=new Set(),guides=new Set()
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    mesh.receiveShadow=true
    mesh.castShadow=!/Interior|Steering|Caliper|_Wheel_(?!TireMaterial)|Lenses|Light|Print|GR_Rocker|Optics|Head_|Lens_/.test(mesh.name)
    const m=mesh.material
    if(m.map)m.map.anisotropy=8
    if(m.name==='Primary'){
      paint.map=m.map
      mesh.material=paint
    }else if(m.name==='Secondary')mesh.material=skirt
    else if(m.name==='Windows'){mesh.material=glass;mesh.castShadow=false}
    else if(m.name==='TireMaterial'||m.name==='RimMaterial')finishCoat.wheel(m,m.name==='TireMaterial')
    else if(m.name==='LampGlass'){
      mesh.castShadow=false
      m.opacity=.211;m.depthWrite=false;m.side=T.FrontSide
      m.metalness=.21;m.roughness=.122;m.envMapIntensity=.65
    }
    else if(m.name==='ProjectorLED')lamps.add(m)
    else if(m.name==='DaylightLED')guides.add(m)
    else if(m.name==='TailLED')m.emissive.setRGB(2.84,.014,.006)
    else if(m.name==='FogLED')m.emissive.setRGB(1.75,.008,.001)
    else if(m.name==='BrakeLED'||m.name==='TwinStop')brake.push(m)
    else if(m.name==='ReverseLED')reverse.push(m)
    else if(m.name==='Carbon'||m.name==='Underbody')finishCoat.weave(m)
    else if(m.name==='Printing'){
      m.emissiveMap=m.map
      m.emissive.setScalar(.14)
    }
    if(mesh.castShadow&&mesh.material.side===T.DoubleSide)mesh.material.shadowSide=T.BackSide
  })

  // Detach the wheel assemblies so body roll moves the sprung mass only.
  const wheels=['FL','FR','RL','RR'].map(name=>{
    const wheel=model.getObjectByName(name+'_Wheel')
    const caliper=model.getObjectByName(name+'_Caliper')
    const pivot=new T.Group()
    pivot.position.copy(wheel.getWorldPosition(new T.Vector3()))
    rig.add(pivot);pivot.attach(wheel);pivot.attach(caliper)
    const axle=new T.Group()
    pivot.add(axle);axle.attach(wheel)
    return {pivot,axle}
  })
  const map=glowMap()
  function glow(color,x,y,z,w,h){
    const mat=new T.SpriteMaterial({map,color,blending:T.AdditiveBlending,depthWrite:false,
      transparent:true,fog:false})
    const sprite=new T.Sprite(mat)
    sprite.position.set(x,y,z)
    sprite.scale.set(w,h,1)
    suspension.add(sprite)
    return sprite
  }
  const tails=[]
  const late=spec.id==='a90',early=spec.id==='a80'
  // The glint depends on the camera-to-lamp angle. Evaluate it separately
  // for the driver, the road reflection and the rear-view mirror.
  const aim=new T.Vector3(),toEye=new T.Vector3(),eye=new T.Vector3()
  function flare(color,x,y,z,w,h,gain){
    const sprite=glow(color,x,y,z,w,h)
    sprite.onBeforeRender=(_renderer,_scene,camera)=>{
      aim.setFromMatrixColumn(suspension.matrixWorld,2).normalize()
      eye.setFromMatrixPosition(camera.matrixWorld)
      toEye.setFromMatrixPosition(sprite.matrixWorld).sub(eye).normalize()
      const incidence=T.MathUtils.smoothstep(aim.dot(toEye),.09,.994)
      sprite.material.opacity=gain*incidence*(.23+.66*weather.night+.11*weather.shelter)
    }
  }
  for(const s of [-1,1]){
    tails.push(glow(0xff1308,s*tx,ty,tz+.032,early?.248:.428,early?.147:.197),
      glow(0xff1508,s*(early?.373:late?.679:.78),late?.72:ty,tz+(early?.056:late?-.032:-.009),early?.221:.322,.157))
    flare(0xddefff,s*fx,fy,fz-.044,.568,.376,.387)
    flare(0xd7ebff,s*fx,fy,fz-.044,.83,.038,.195)
  }
  const profile=headlampProfile()
  const headlights=[-1,1].map(side=>{
    const lamp=new T.SpotLight(0xf0f6ff,345,54,headlampCone,.40,1.77)
    lamp.position.set(fx*side,fy,fz)
    lamp.target.position.set(1.108*side,-.181,-16.)
    lamp.map=profile
    suspension.add(lamp,lamp.target)
    return lamp
  })
  const driver=cockpit(suspension,model,glass,spec)
  const exhaust=sideExhaust(suspension,spec)
  return {
    rig,paint,suspension,cabinPose:suspension.matrixWorld,
    // The impact camera can take over after the cabin pose was evaluated.
    // Restore the glazing and driver without updating the entire rig twice.
    showExterior(car,elapsed){driver(car,0,false,weather,elapsed)},
    record(to){
      to.pitch=suspension.rotation.x;to.roll=suspension.rotation.z
      to.frontRotation=wheels[0].axle.rotation.x
      to.rearRotation=wheels[2].axle.rotation.x
    },
    update(car,input,dt,inside=false,elapsed){
      rig.position.set(car.x,0,car.z)
      rig.rotation.y=car.heading
      const playback=car.frontRotation!==undefined
      suspensionTravel(suspension.rotation,car,spec,dt)
      suspension.updateWorldMatrix(true,false)
      driver(car,dt,inside,weather,elapsed)
      finishCoat.update(suspension.matrixWorld,dt,car)
      const power=headlampIntensity({night:weather.night,shelter:hallWeight(car.x,car.z)})
      for(const light of headlights)light.intensity=power
      const electric=.48+.52*weather.night+.24*weather.shelter
      for(const m of lamps)m.emissive.setRGB(2.84,3.4,4.18).multiplyScalar(electric)
      for(const m of guides)m.emissive.setRGB(1.76,1.96,2.27).multiplyScalar(.86+.23*weather.night)
      for(let i=0;i<4;i++){
        const {axle,pivot}=wheels[i]
        if(i<2)pivot.rotation.y=car.steerAngle
        if(playback)axle.rotation.x=i>1?car.rearRotation:car.frontRotation
        else axle.rotation.x-=dt*(i>1?car.wheelSpin:frontRate(car))
      }
      const stop=stopLamp(car,input)
      for(const m of brake){
        const idle=m.name==='TwinStop'?1.32:.16
        m.emissive.setRGB(idle+(5.04-idle)*stop,.003+.028*stop,.005+.008*stop)
      }
      for(const m of reverse)m.emissive.setScalar(car.gear<0?3.65:early?.123:.014)
      for(const tail of tails)tail.material.opacity=.119+.183*weather.night+stop*.42
      exhaust(car)
    }
  }
}

// Smooth asymmetric low beam with a cutoff, broad fill and a hot centre.
function headlampProfile(){
  const n=128,data=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=(x+.5)/n*2-1,v=(y+.5)/n*2-1
    const power=Math.round(255*beamPower(u,v))
    data.set([power,power,power,255],(y*n+x)*4)
  }
  const map=new T.DataTexture(data,n,n)
  map.minFilter=map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
