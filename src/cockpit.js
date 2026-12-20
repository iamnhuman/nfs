import * as T from 'three'
import {driverArms,pilot} from './driver.js'
import {pt} from './structure.js'

import {cockpitFrame} from './gt500.js'

// The telemetry panel sits inside the recessed carbon binnacle. Keep speed
// centred in the space visible above the rim, also when countersteering.
function instruments(root){
  const canvas=document.createElement('canvas')
  canvas.width=960;canvas.height=360
  const g=canvas.getContext('2d')
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  const display=new T.Mesh(new T.PlaneGeometry(.300,.1125),
    new T.MeshBasicMaterial({name:'GT telemetry',map:texture,color:new T.Color(1.34,1.43,1.46)}))
  display.position.fromArray(cockpitFrame.cluster)
  display.rotation.x=-.215
  root.add(display)
  const mint='#52eadb',ice='#eefaff',shade='#183138',hot='#ff462b',amber='#ffc242'
  function label(x,y,size,color,text){
    g.fillStyle=color;g.font='bold '+size+'px Arial'
    g.fillText(text,x,y)
  }
  function rect(x,y,w,h,color){
    g.fillStyle=color;g.fillRect(x,y,w,h)
  }
  let last=''
  return (car,show)=>{
    display.visible=show
    if(!show)return
    const v=Math.round(car.speed*3.6),rpm=Math.round(car.rpm/100),charge=Math.round(car.boost*100)
    const stamp=[v,rpm,car.gear,charge,car.boosting].join('/')
    if(last===stamp)return
    last=stamp
    g.textAlign='center'
    rect(0,0,960,360,'#040809')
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

// Local windshield coordinates in metres along the rake and its normal.
// Least-squares fit of the curved front pane (tools/supra/profile.mjs).
// Both the actual blades and the shader use the same surface and pivots.
const bow=[
  [-.000312,.077261,-.013906,-.170696,.090085],
  [-.029526,.024929,.056257],
  [.053811,-.212873,-.139187],
  [-.040377,.103164,.084563]
]
function curve(coeff,t){
  return coeff.reduceRight((v,c)=>c+t*v,0)
}
const slope=Math.sqrt(.75)
export function glassPoint(point,x,s,h=0){
  const q=(x/(.726-.138*s))**2
  const n=bow.reduceRight((v,row)=>curve(row,s)+q*v,0)+h
  return point.set(x,.675+.5*s+slope*n,-.893+slope*s-.5*n)
}
const polynomial=(coeff,t)=>coeff.reduceRight((v,c)=>'('+c+'+'+t+'*'+v+')','0.')
const profile=polynomial(bow.map(row=>polynomial(row,'s')),'q')
export const wipe={low:.125,range:1.427,rate:5.62,axes:[[-.048,.052],[.511,.104]],start:.116,end:.606}
function wipers(root){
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
    return glassPoint(to,x0-Math.cos(angle)*f,s0+f*Math.sin(angle),h)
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

export function cockpit(suspension,model,glass){
  const node=model.getObjectByName('SteeringWheel')
  const wheel=new T.Group()
  wheel.name='Steering hub'
  node.getWorldPosition(wheel.position)
  node.getWorldQuaternion(wheel.quaternion)
  suspension.add(wheel)
  wheel.attach(node)
  const rest=wheel.quaternion.clone()
  const arms=driverArms(wheel,suspension),occupant=pilot(suspension)
  const cluster=instruments(suspension),sweep=wipers(suspension)
  const band=new T.Mesh(new T.BoxGeometry(.016,.029,.027),new T.MeshStandardMaterial({
    name:'Centre marker',color:0xf8a934,roughness:.69,emissive:0x422404}))
  band.position.set(0,.124,.001)
  wheel.add(band)
  const axis=pt(0,0,1),rotation=new T.Quaternion()
  let turn=0
  return (car,dt,active,weather)=>{
    turn=T.MathUtils.damp(turn,1.16*Math.tanh(car.steerAngle*3.8),19,dt)
    wheel.quaternion.copy(rest).multiply(rotation.setFromAxisAngle(axis,turn))
    glass.visible=!active
    arms(true);occupant(car,active)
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
  uniform vec2 windshield;
  vec3 beadNoise(vec2 cell){
    vec3 p=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.xxy+p.yzz)*p.zyx);
  }
  float residual(vec2 p,vec2 pivot){
    vec2 d=p-pivot;
    float rad=length(d);
    if(rad>${wipe.end}||rad<${wipe.start})return 1.;
    float angle=atan(d.y,-d.x);
    float fraction=(angle-${wipe.low})/${wipe.range};
    if(fraction>1.||fraction<0.)return 1.;
    float phase=acos(clamp(1.-2.*fraction,-1.,1.));
    float t=windshield.y;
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
    vec3 o=driverEye-vec3(0.,.675,-.893);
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
      float n=${profile};
      t=(b-n)/f;
    }
    vec3 hit=o+t*ray;
    p=vec2(hit.x,.5*hit.y+slope*hit.z);
    float r=p.x*p.x;
    if(p.y<.035+.155*r||p.y>.674+.17*r||abs(p.x)>.701-.144*p.y||t<0.||z<t*.77)return color;
    float density=windshield.x*min(residual(p,vec2(${wipe.axes[0]})),residual(p,vec2(${wipe.axes[1]})));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`
