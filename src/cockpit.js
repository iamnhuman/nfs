import * as T from 'three'
import {driverArms} from './driver.js'
import {smokePilot} from './smoke-pilot.js'
import {cabinLight,splitWindows} from './cabin-light.js'
import {pt} from './structure.js'
import {raceKit,blade} from './race-kit.js'

import {windscreens,glassPoint,wipe,glassProfile} from './windscreen.js'
export {glassPoint,wipe} from './windscreen.js'
import {gt500} from './vehicles.js'

// The two large circular scales and binnacle are part of the original
// left-hand dashboard. Their zero marks sit below the horizontal axis.
function analog(root,model){
  const face=model.getObjectByName('Interior_Dials')
  face.material.emissiveMap=face.material.map
  face.material.emissive.setScalar(.75)
  const ink=new T.MeshBasicMaterial({color:0xff4013})
  const hub=new T.MeshStandardMaterial({color:0x1b1a19,roughness:.59})
  function needle(x,y,z){
    const axis=new T.Group()
    axis.position.set(x,y,z)
    axis.rotation.x=-.205
    const hand=new T.Mesh(new T.ConeGeometry(.0027,.053,5),ink)
    hand.position.y=.0155
    const center=new T.Mesh(new T.CylinderGeometry(.006,.0065,.004,14),hub)
    center.rotation.x=Math.PI/2
    center.position.z=.002
    const pivot=new T.Group()
    pivot.add(hand,center);axis.add(pivot)
    root.add(axis)
    return pivot
  }
  const tach=needle(-.3414,.824,-.332),speed=needle(-.2211,.792,-.327)
  return car=>{
    tach.rotation.z=2.162-4.32*Math.min(1,car.rpm/8000)
    speed.rotation.z=2.145-4.29*Math.min(1,car.speed*3.6/180)
  }
}

// Map the live A90 instruments onto the authored panel inside its surround.
function screen(model,texture){
  const display=model.getObjectByName('Interior_Housing')
  const g=display.geometry,p=g.attributes.position
  g.computeBoundingBox()
  const box=g.boundingBox,size=box.getSize(new T.Vector3())
  const uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    uv[2*i]=(p.getX(i)-box.min.x)/size.x
    uv[2*i+1]=(p.getY(i)-box.min.y)/size.y
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
  display.material=new T.MeshBasicMaterial({name:'GR digital cluster',map:texture,side:T.DoubleSide})
  return display
}
function instruments(root,spec,model){
  if(spec.id==='a80')return analog(root,model)
  const {cockpitFrame}=spec
  const canvas=document.createElement('canvas')
  canvas.width=960;canvas.height=360
  const g=canvas.getContext('2d')
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  const digital=spec.id==='a90'
  const display=digital?screen(model,texture):
    new T.Mesh(new T.PlaneGeometry(.300,.1125),
      new T.MeshBasicMaterial({name:'GT telemetry',map:texture,color:new T.Color(1.34,1.43,1.46)}))
  if(digital)g.setTransform(1,0,0,.709,0,52)
  else{
    display.position.fromArray(cockpitFrame.cluster)
    display.rotation.x=-.215
    root.add(display)
  }
  const mint='#52eadb',ice='#eefaff',shade='#183138',hot='#ff462b',amber='#ffc242'
  function label(x,y,size,color,text){
    g.fillStyle=color;g.font='bold '+size+'px Arial'
    g.fillText(text,x,y)
  }
  function rect(x,y,w,h,color){
    g.fillStyle=color;g.fillRect(x,y,w,h)
  }
  function gauge(cx,cy,r,fraction,divisions,interval,unit){
    const start=.74*Math.PI,span=Math.PI*1.52
    const hot=spec.id==='a80'?'#ff622d':'#ed4823'
    const stroke=(from,to,radius,width,ink)=>{
      g.strokeStyle=ink
      g.lineWidth=width
      g.beginPath();g.arc(cx,cy,radius,from,to);g.stroke()
    }
    const point=(a,d)=>[cx+Math.cos(a)*d,cy+Math.sin(a)*d]
    const angle=start+span*Math.max(0,Math.min(fraction,1))
    stroke(0,2*Math.PI,r,6,'#46484b')
    stroke(start,start+span,r*.92,10,'#34383b')
    stroke(start+span*.84,start+span,r*.92,11,hot)
    stroke(start,angle,r*.92,15,fraction>.84?hot:'#eaf5fc')
    for(let i=0;i<=divisions*4;i++){
      const a=start+span*i/(divisions*4),major=i%4===0
      g.beginPath()
      g.moveTo(...point(a,r*.938));g.lineTo(...point(a,r*(major?.796:.878)))
      g.lineWidth=major?4:1.4
      g.strokeStyle=i>divisions*3.4?hot:ice;g.stroke()
      if(major){
        const p=point(a,r*.657)
        label(p[0],p[1]+9,Math.round(r*.156),ice,String(i/4*interval))
      }
    }
    label(cx,cy+r*.723,19,ice,unit)
  }
  let last=''
  return (car,show)=>{
    display.visible=digital||show
    if(!show&&!digital)return
    const v=Math.round(car.speed*3.6),rpm=Math.round(car.rpm/100),charge=Math.round(car.boost*100)
    if(!show&&last==='standby')return
    const stamp=show?[v,rpm,car.gear,charge,car.boosting].join('/'):'standby'
    if(last===stamp)return
    last=stamp
    g.textAlign='center'
    rect(0,-80,960,520,'#040809')
    if(digital){
      gauge(480,179,179,rpm/80,8,1,'×1000')
      label(480,214,102,ice,car.gear<0?'R':car.gear)
      label(159,217,125,ice,v)
      label(159,267,38,ice,'km/h')
      label(812,131,40,ice,'N₂O')
      label(812,212,77,car.boosting?amber:mint,charge+'%')
      for(let i=0;i<10;i++)rect(710+i*21,254,17,10,i*10<charge?mint:shade)
      texture.needsUpdate=true
      return
    }
    for(let i=0;i<40;i++){
      const light=i>=36?hot:i>=31?amber:mint
      const h=22+i*.7
      rect(21+23*i,64-h,19,h,2*i<rpm?light:shade)
    }
    for(let i=0;i<=8;i++){
      const x=22+i*114.6
      rect(x-1,70,3,10,ice)
      label(x,105,24,i<7?ice:hot,i)
    }
    rect(22,118,916,3,shade)
    rect(261,140,3,166,shade)
    rect(694,140,3,166,shade)
    label(476,273,173,ice,v)
    label(477,325,33,mint,'km/h')
    rect(727,138,191,187,rpm>73?hot:'#10232c')
    label(821,296,164,ice,car.gear<0?'R':car.gear)
    label(134,180,39,car.boosting?amber:mint,'N₂O')
    label(134,260,75,ice,charge+'%')
    for(let i=0;i<10;i++)rect(31+i*21,286,17,31,i*10<charge?car.boosting?amber:mint:shade)
    texture.needsUpdate=true
  }
}

function wipers(root,pane){
  const group=new T.Group()
  group.name='Windshield linkage'
  const material=new T.MeshStandardMaterial({name:'Wiper blade',color:0x151920,roughness:.56,metalness:.27})
  const geom=new T.BoxGeometry(1,1,1)
  const pieces=[]
  for(const pivot of wipe.axes){
    const segments=[[0,.183,.012,.018],[.183,.361,.009,.017]]
    for(let k=0;k<5;k++)segments.push([T.MathUtils.lerp(wipe.start,wipe.end,k/5),
      T.MathUtils.lerp(wipe.start,wipe.end,(k+1)/5),.008,.006])
    for(const [from,to,width,offset] of segments){
      const blade=new T.Mesh(geom,material)
      group.add(blade)
      pieces.push({pivot,from,to,width,offset,blade})
    }
  }
  root.add(group)
  const a=pt(0,0,0),b=pt(0,0,0),dir=pt(0,0,0),base=pt(1,0,0)
  function point(to,[x0,s0],f,angle,h){
    return glassPoint(to,(x0-Math.cos(angle)*f)*pane.hand,s0+f*Math.sin(angle),h,pane)
  }
  return (phase,show)=>{
    group.visible=show
    if(!show)return
    const angle=wipe.low+.5*wipe.range*(1-Math.cos(phase))
    for(const {pivot,from,to,width,offset,blade} of pieces){
      point(a,pivot,from,angle,offset)
      point(b,pivot,to,angle,offset)
      dir.subVectors(b,a)
      blade.position.lerpVectors(a,b,.5)
      blade.scale.set(dir.length()+.005,width,width)
      blade.quaternion.setFromUnitVectors(base,dir.normalize())
    }
  }
}

export function cockpit(suspension,model,glass,spec=gt500){
  const {cockpitFrame}=spec
  const node=model.getObjectByName('SteeringWheel')
  const wheel=new T.Group()
  wheel.name='Steering hub'
  node.getWorldPosition(wheel.position)
  node.getWorldQuaternion(wheel.quaternion)
  suspension.add(wheel)
  wheel.attach(node)
  const rest=wheel.quaternion.clone()
  const occupant=smokePilot(suspension,cockpitFrame)
  const far=splitWindows(model)
  const arms=driverArms(wheel,suspension,occupant.uniforms,cockpitFrame)
  const transmit=cabinLight(suspension,model,cockpitFrame,glass.uniforms.coatTravel,arms.material)
  const cluster=instruments(suspension,spec,model)
  const sweep=spec===gt500?raceKit(suspension).sweep:wipers(suspension,windscreens[spec.id])
  if(spec===gt500){
    const band=new T.Mesh(new T.BoxGeometry(.016,.029,.027),new T.MeshStandardMaterial({
      name:'Centre marker',color:0xf8a934,roughness:.69,emissive:0x422404}))
    band.position.set(0,.124,.001)
    wheel.add(band)
  }
  const axis=pt(0,0,1),rotation=new T.Quaternion()
  let turn=0,time=0
  return (car,dt,active,weather,elapsed)=>{
    time=elapsed??time+dt
    turn=T.MathUtils.damp(turn,1.16*Math.tanh(car.steerAngle*3.8),19,dt)
    wheel.quaternion.copy(rest).multiply(rotation.setFromAxisAngle(axis,turn))
    far.visible=glass.visible=!active
    arms.pose()
    occupant.update(car,active,time,weather.night,transmit())
    cluster(car,active)
    sweep(weather.wipePhase,weather.rain>.025)
  }
}

// Camera rays intersect the curved glass in cabin coordinates. The last pass
// of either blade determines water coverage at each point. Foreground hands
// and the cluster are never refracted through the windshield.
export const rainOnGlass=`
  uniform mat4 clipToCabin;
  uniform vec3 driverEye;
  uniform vec2 windshield,paneOrigin;
  uniform int paneModel;
  float paneBow(float s,float q){
    ${glassProfile}
    return 0.;
  }
  vec3 beadNoise(vec2 cell){
    vec3 p=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.xxy+p.yzz)*p.zyx);
  }
  float residual(vec2 p,vec2 pivot){
    vec2 d=p-pivot;
    float rad=length(d);
    if(paneModel==0){
      if(rad>${blade.to}||rad<${blade.from})return 1.;
    }else if(rad>${wipe.end}||rad<${wipe.start})return 1.;
    float angle=atan(d.y,-d.x);
    float fraction=paneModel==0?.5+(angle-1.570796327)/${blade.arc*2}:(angle-${wipe.low})/${wipe.range};
    if(fraction>1.||fraction<0.)return 1.;
    float phase=acos(clamp(1.-2.*fraction,-1.,1.));
    float t=windshield.y+(paneModel==0?1.570796327:0.);
    float elapsed=min(mod(t-phase,6.2831853),mod(t+phase,6.2831853));
    return .032+.968*smoothstep(0.,4.45,elapsed);
  }
  vec3 lenses(vec2 coord,float seconds,float density){
    vec2 id=floor(coord);
    vec3 seed=beadNoise(id);
    float age=fract(seconds*.19+seed.z);
    vec2 offset=fract(coord)-.5-(seed.xy-.5)*.64;
    offset.y+=.085*age*age;
    offset.y*=.81;
    float size=.057+.082*seed.y;
    float d=length(offset)/size;
    float alive=smoothstep(.01,.19,age)*(1.-smoothstep(.77,1.,age));
    float bevel=max(fwidth(d)*.72,.079);
    float coverage=(1.-smoothstep(1.-bevel,1.+bevel,d))*alive;
    coverage*=smoothstep(seed.x-.035,seed.x+.085,density);
    return vec3(coverage*offset/size,coverage);
  }
  vec3 wetWindshield(vec3 color,vec2 uv,float z){
    vec4 v=clipToCabin*vec4(uv*2.-1.,1.,1.);
    vec3 ray=normalize(v.xyz/v.w-driverEye);
    const float slope=.866025404;
    vec3 o=driverEye-vec3(0.,paneOrigin);
    float f=.5*ray.z-slope*ray.y;
    if(f>-.045||z<.39)return color;
    float b=slope*o.y-.5*o.z;
    float t=b/f;
    vec2 p;
    // Solve for the intersection in the inclined tangent frame.
    for(int i=0;i<3;i++){
      vec3 hit=o+t*ray;
      float s=clamp(.5*hit.y+slope*hit.z,0.,.9);
      float q=clamp(hit.x/(.726-.138*s),-1.,1.);
      q*=q;
      float n=paneBow(s,q);
      t=(b-n)/f;
    }
    vec3 hit=o+t*ray;
    p=vec2(hit.x,.5*hit.y+slope*hit.z);
    float r=p.x*p.x;
    if(paneModel==2)p.x=-p.x;
    float lower=paneModel==0?.035+.155*r:.035+.23*r;
    float upper=paneModel==0?.674+.17*r:paneModel==1?.676+.143*r:.697-.09*r;
    float width=paneModel==0?.701-.144*p.y:paneModel==1?.669-.18*p.y:.714-.22*p.y;
    if(p.y<lower||p.y>upper||abs(p.x)>width||t<0.||z<t*.77)return color;
    float density=windshield.x*(paneModel==0?residual(p,vec2(0.,${blade.s})):
      min(residual(p,vec2(${wipe.axes[0]})),residual(p,vec2(${wipe.axes[1]}))));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`
