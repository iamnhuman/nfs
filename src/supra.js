import {lights} from './gt500.js'
import {sideExhaust} from './exhaust.js'
import {finish} from './paint.js'
import * as T from 'three'
import {clamp} from './track.js'
import {cockpit} from './cockpit.js'
import {Conditions} from './conditions.js'
import {beamPower,headlampCone,headlampIntensity} from './bounce.js'
import {hallWeight} from './depot.js'
import {frontRate,stopLamp} from './rolling.js'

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

export function tuneCar(scene,model,probe,weather=new Conditions(),partner=false) {
  const rig=new T.Group(),suspension=new T.Group()
  scene.add(rig);rig.add(suspension);suspension.add(model)
  model.updateWorldMatrix(true,true)
  const [fx,fy,fz]=lights.front,[tx,ty,tz]=lights.rear
  const finishCoat=finish(probe,weather)
  const {paint,skirt,glass}=finishCoat
  if(partner)paint.color.setHex(0xc6170b)
  paint.shadowSide=skirt.shadowSide=T.BackSide
  const brake=[],reverse=[]
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    mesh.receiveShadow=true
    mesh.castShadow=!/Interior|Steering|Caliper|_Wheel_(?!TireMaterial)|Lenses|Light|Print|Optics/.test(mesh.name)
    const m=mesh.material
    if(m.map)m.map.anisotropy=8
    if(m.name==='Primary'){
      paint.map=m.map
      mesh.material=paint
    }else if(m.name==='Secondary')mesh.material=skirt
    else if(m.name==='Windows'){mesh.material=glass;mesh.castShadow=false}
    else if(m.name==='TireMaterial'||m.name==='RimMaterial')finishCoat.wheel(m,m.name==='TireMaterial')
    else if(m.name==='ProjectorLED')m.emissive.setRGB(5.95,7.12,8.54)
    else if(m.name==='TailLED')m.emissive.setRGB(2.84,.014,.006)
    else if(m.name==='FogLED')m.emissive.setRGB(1.75,.008,.001)
    else if(m.name==='BrakeLED')brake.push(m)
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
  for(const s of [-1,1]){
    tails.push(glow(0xff1308,s*tx,ty,tz+.049,.64,.32),
      glow(0xff1508,s*.78,.648,tz-.009,.38,.24))
    glow(0xddefff,s*fx,fy,fz-.057,.81,.57).material.opacity=.59
    glow(0xd7ebff,s*fx,fy,fz-.057,1.07,.05).material.opacity=.31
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
  const driver=cockpit(suspension,model,glass)
  const exhaust=sideExhaust(suspension)
  return {
    rig,paint,suspension,cabinPose:suspension.matrixWorld,
    record(to){
      to.pitch=suspension.rotation.x;to.roll=suspension.rotation.z
      to.frontRotation=wheels[0].axle.rotation.x
      to.rearRotation=wheels[2].axle.rotation.x
    },
    update(car,input,dt,inside=false){
      rig.position.set(car.x,0,car.z)
      rig.rotation.y=car.heading
      const playback=car.frontRotation!==undefined
      suspension.rotation.z=car.roll??T.MathUtils.damp(suspension.rotation.z,clamp(-car.lateralAccel*.0018,-.044,.044),10,dt)
      suspension.rotation.x=car.pitch??T.MathUtils.damp(suspension.rotation.x,clamp(car.accel*.00145,-.022,.014),12,dt)
      suspension.updateWorldMatrix(true,false)
      driver?.(car,dt,inside,weather)
      finishCoat.update(suspension.matrixWorld,dt,car)
      const power=headlampIntensity({night:weather.night,shelter:hallWeight(car.x,car.z)})
      for(const light of headlights)light.intensity=power
      for(let i=0;i<4;i++){
        const {axle,pivot}=wheels[i]
        if(i<2)pivot.rotation.y=car.steerAngle
        if(playback)axle.rotation.x=i>1?car.rearRotation:car.frontRotation
        else axle.rotation.x-=dt*(i>1?car.wheelSpin:frontRate(car))
      }
      const stop=stopLamp(car,input)
      for(const m of brake)m.emissive.setRGB(.16+4.88*stop,.003+.028*stop,.005+.008*stop)
      for(const m of reverse)m.emissive.setScalar(car.gear<0?3.65:.014)
      for(const tail of tails)tail.material.opacity=.37+stop*.56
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
