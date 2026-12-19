import * as T from 'three'
import {driverArms,pilot} from './driver.js'
import {pt} from './structure.js'

// The instrument lens in the original car is part of the window mesh. The
// insert fits just in front of the old digit, behind the steering wheel.
function instruments(root){
  const canvas=document.createElement('canvas')
  canvas.width=896;canvas.height=224
  const g=canvas.getContext('2d')
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  const display=new T.Mesh(new T.PlaneGeometry(.278,.0695),
    new T.MeshBasicMaterial({name:'Fluorescent digital cluster',map:texture,color:new T.Color(1.34,1.43,1.46)}))
  display.position.set(.3668,.795,-.534)
  display.rotation.x=-.19
  root.add(display)
  const mint='#60ffdf',shade='#0f2725',hot='#ff612c'
  const codes=[63,6,91,79,102,109,125,7,127,111]
  function digit(x,y,n){
    const s=codes[n]||0
    g.save();g.translate(x,y);g.transform(1,0,-.079,1,0,0)
    for(const [i,[dx,dy,rot]] of [[4,0,0],[63,4,1],[63,72,1],[4,135,0],[0,72,1],[0,4,1],[4,67,0]].entries()){
      g.save();g.translate(dx,dy)
      if(rot)g.rotate(Math.PI/2)
      g.fillStyle=s&(1<<i)?mint:shade
      g.beginPath();g.moveTo(0,0);g.lineTo(7,-7);g.lineTo(50,-7)
      g.lineTo(57,0);g.lineTo(50,7);g.lineTo(7,7);g.closePath();g.fill()
      g.restore()
    }
    g.restore()
  }
  let last=''
  return (car,show)=>{
    display.visible=show
    if(!show)return
    const v=Math.round(car.speed*3.6),rpm=Math.round(car.rpm/200)
    const stamp=[v,rpm,car.gear,Math.round(car.boost*12)].join('/')
    if(last===stamp)return
    last=stamp
    g.fillStyle='#060c0c';g.fillRect(0,0,896,224)
    g.textAlign='left';g.fillStyle=mint;g.font='bold 22px Arial'
    g.fillText('×1000 r/min',24,38)
    for(let i=0;i<=40;i++){
      const x=28+i*6.6,h=14+75*Math.pow(i/40,1.7)
      g.fillStyle=i<=rpm?(i<33?mint:hot):shade
      g.fillRect(x,157-h,5,h)
      if(i%5===0){
        g.fillStyle=i<33?mint:hot
        g.fillText(i/5,x-4,188)
        g.fillRect(x,145-h,6,7)
      }
    }
    digit(337,39,v>=100?Math.floor(v/100):-1)
    digit(420,39,v>=10?Math.floor(v/10)%10:-1)
    digit(503,39,v%10)
    g.fillStyle=mint;g.font='bold 22px Arial';g.fillText('km/h',494,205)
    g.fillStyle=rpm>34?hot:'#e0eee3'
    g.font='bold 87px monospace';g.fillText(car.gear<0?'R':car.gear,632,128)
    g.font='bold 19px Arial';g.fillText('N₂O',638,196)
    for(let k=0;k<12;k++){
      g.fillStyle=k/12<car.boost?mint:shade
      g.fillRect(638+k*17,146,14,20)
    }
    texture.needsUpdate=true
  }
}

export const wipe={low:.069,range:1.505,rate:5.62,axes:[-.059,.538]}
function wipers(root){
  const group=new T.Group()
  group.name='Windshield linkage'
  const material=new T.MeshStandardMaterial({name:'Wiper blade',color:0x151920,roughness:.56,metalness:.27})
  const geom=new T.BoxGeometry(1,1,1)
  const pieces=[]
  for(const pivot of wipe.axes){
    for(const [from,to,width,offset] of [[0,.363,.011,.017],[.12,.37,.008,.007],[.37,.632,.008,.007]]){
      const blade=new T.Mesh(geom,material)
      group.add(blade)
      pieces.push({pivot,from,to,width,offset,blade})
    }
  }
  root.add(group)
  const a=pt(0,0,0),b=pt(0,0,0),dir=pt(0,0,0),base=pt(1,0,0)
  function point(to,x0,f,angle,h){
    const x=x0-Math.cos(angle)*f,s=f*Math.sin(angle)
    return to.set(x,.865+s*.5+h,-.778+s*.866+.193*x*x-h*.45)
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
  band.position.set(0,.158,-.003)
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
  float residual(vec2 p,float x){
    vec2 d=p-vec2(x,0.);
    float rad=length(d);
    if(rad>.634||rad<.119)return 1.;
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
    float f=.5*ray.z-.866*ray.y;
    if(f>-.045||z<.39)return color;
    float t=(.866*(driverEye.y-.865)-.5*(driverEye.z+.778))/f;
    float x=driverEye.x+ray.x*t;
    t+=.097*x*x/f;
    vec3 hit=driverEye+t*ray;
    vec2 p=vec2(hit.x,2.*(hit.y-.865));
    if(p.y<0.||p.y>.695||abs(p.x)>.713-.24*p.y||t<0.)return color;
    float density=windshield.x*min(residual(p,${wipe.axes[0]}),residual(p,${wipe.axes[1]}));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`
