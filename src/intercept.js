import * as T from 'three'
import {get,stopwatch} from './hud.js'
import {clamp} from './track.js'
import {stance} from './pursuit.js'
import {seaLevel} from './tug.js'
import {footClearance} from './camera-clearance.js'

// Fit the head, both toes and a strip of ground in the rear inset. Use
// the same deck, rig and tidal surface. The road skips its planar pass
// for this lens so there is no second reflection or recursive camera.
export function frameHunter(eye,pose,car,head){
  const bearing=Math.atan2(pose.x-car.x,pose.z-car.z)
  const a=pose.heading+.33*Math.sin(bearing-pose.heading)+.19
  // Settle into a fixed chase lens on the bridge. Reframing around the
  // animated head or switching height with each toe made the zoom pump.
  const d=157+72*(1-pose.join)
  const floor=seaLevel*(1-T.MathUtils.smoothstep(pose.join,.88,1))
  eye.position.set(pose.x-Math.sin(a)*d,24,pose.z-Math.cos(a)*d)
  const aimX=pose.x+.19*(head.x-pose.x),aimZ=pose.z+.19*(head.z-pose.z)
  // The nearest claws reach forward by up to 45 m at full extension.
  const bottom=Math.atan2(eye.position.y-floor+5,d-48)
  const top=Math.atan2(95-eye.position.y,d-40)
  const reach=Math.hypot(aimX-eye.position.x,aimZ-eye.position.z)
  eye.lookAt(aimX,eye.position.y+Math.tan((top-bottom)*.5)*reach,aimZ)
  eye.fov=T.MathUtils.radToDeg(top+bottom)+1.5
  eye.updateProjectionMatrix()
}

export function pursuitView(scene,renderer,small,type,skyline){
  const model=scene.getObjectByName('Godzilla / Minus')
  const head=model.getObjectByName('head')
  const eye=new T.PerspectiveCamera(34,3.42,.3,1600)
  const layer=6
  eye.layers.set(layer)
  eye.userData.pursuitView=true
  model.layers.enable(layer)
  const sky=scene.getObjectByName('Harbour sky')
  sky.layers.enable(layer)
  for(const m of skyline.children)if(m.name.startsWith('Skyline / ')||m.userData.sheds)m.layers.enable(layer)
  scene.traverse(m=>{
    if(m.isLight||m.isReflector||m.userData.parapet||m.userData.palette||
       m.name==='Quay / falling spray'||m.name.startsWith('Footfalls / '))m.layers.enable(layer)
  })
  const target=new T.WebGLRenderTarget(small?326:512,small?96:150,{type})
  target.texture.name='Live pursuit / rear'
  const overlay=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const rect=new T.Vector4()
  const glass=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    name:'Live pursuit / glass',depthTest:false,depthWrite:false,
    uniforms:{rear:{value:target.texture},rect:{value:rect},alarm:{value:0}},
    vertexShader:`
      uniform vec4 rect;
      varying vec2 mirrorUV;
      void main(){
        mirrorUV=vec2(1.-uv.x,uv.y);
        gl_Position=vec4(rect.xy+position.xy*rect.zw,0.,1.);
      }`,
    fragmentShader:`
      uniform sampler2D rear;
      uniform float alarm;
      varying vec2 mirrorUV;
      void main(){
        vec2 d=(mirrorUV-.5)*2.;
        vec2 edge=abs(d)*vec2(3.42,1.)-vec2(3.29,.87);
        if(length(max(edge,vec2(0.)))>.13)discard;
        vec3 c=texture2D(rear,mirrorUV).rgb;
        c=vec3(1.,.986,.96)*c*(1.32-.17*dot(d,d))+.012;
        c+=vec3(.68,.06,.014)*alarm*pow(abs(d.x),5.);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  glass.frustumCulled=false
  overlay.add(glass)
  const frame=get('hunterFeed'),box=get('pursuit'),notice=get('dodge')
  const caption=get('intent'),distance=get('range'),clock=get('countdown')
  const bar=get('impactGauge'),count=get('escapes')
  const point=new T.Vector3()
  let last=null,prior=null,visible=false
  return function show(state,pose,car,allow,back){
    const live=allow&&!!pose
    box.hidden=!live
    frame.hidden=!!back
    if(!live){visible=false;last=null;return}
    const goal=state.target
    const dt=goal?goal.hit-state.time:-99
    const danger=dt>=-stance
    const success=!danger&&dt> -1.21
    const title=danger?(goal.side>0?'← Влево':'Вправо →'):success?'Уклонился':state.join<1?'Годзилла догоняет':''
    if(prior!==title){
      prior=title
      caption.textContent=title
      notice.hidden=!title
      notice.classList.toggle('incoming',danger)
      notice.classList.toggle('clear',success)
      clock.hidden=!danger
    }
    const ratio=danger?clamp(dt/goal.lead,0,1):0
    if(danger){
      clock.textContent=dt>0?dt.toFixed(1).replace('.',',')+' с':'Удар'
      bar.style.transform='scaleX('+ratio+')'
    }
    distance.textContent=Math.round(Math.hypot(pose.x-car.x,pose.z-car.z))+' м'
    count.textContent='Уклонения  '+state.evaded
    if(back){visible=false;return}
    const w=innerWidth,h=innerHeight
    if(!visible||!last||last.w!==w||last.h!==h){
      const size=frame.getBoundingClientRect?.()
      const width=size?.width||Math.min(w*.28,326),height=size?.height||width/3.42
      rect.set(2*((size?.left??(w-width)/2)+width*.5)/w-1,
        1-2*((size?.top??20)+height*.5)/h,width/w,height/h)
      eye.aspect=width/height
      last={w,h}
    }
    visible=true
    head.getWorldPosition(point)
    frameHunter(eye,pose,car,point)
    glass.material.uniforms.alarm.value=danger?1-ratio:0
    const destination=renderer.getRenderTarget(),clear=renderer.autoClear
    const shadows=renderer.shadowMap.autoUpdate
    try{
      renderer.shadowMap.autoUpdate=false
      renderer.setRenderTarget(target)
      renderer.render(scene,eye)
      renderer.setRenderTarget(destination)
      renderer.autoClear=false
      renderer.render(overlay,ortho)
    }finally{
      renderer.autoClear=clear
      renderer.shadowMap.autoUpdate=shadows
      renderer.setRenderTarget(destination)
    }
  }
}

// Use the nearer exposed end of the car. Looking back from beyond the
// toes when the bonnet clips the heel obscures the car behind the ankle.
export function defeatCamera(camera,goal,track,car){
  const behind=(car.x-goal.x)*goal.s+(car.z-goal.z)*goal.c
  const from=track.at(goal.station+(behind>5?-14:23),-goal.side*8.5)
  camera.position.set(from.x,3.9,from.z)
  camera.lookAt(car.x,3.6,car.z)
  camera.near=.18
  camera.fov=57+clamp(1/camera.aspect-.87,0,1)*24
  camera.updateProjectionMatrix()
}

// A spherical clearance around the lens that includes all four corners
// of the near plane, even at a wide angle on a landscape display.
function lensRadius(camera,tan){
  return .63+camera.near*Math.hypot(1,tan,tan*camera.aspect)
}

export function protectCamera(model,track){
  const shell=footClearance(model),focus=new T.Vector3(),ideal=new T.Vector3()
  return function avoid(camera,car,pose,state,view){
    const eye=camera.position
    focus.set(car.x,.76,car.z)
    const length=focus.distanceTo(eye)
    if(pose.feet.every(f=>(f.x-car.x)**2+(f.z-car.z)**2>(length+38)**2))return false
    shell.begin()
    const tan=Math.tan(camera.fov*Math.PI/360)/camera.zoom
    const radius=lensRadius(camera,tan)
    if(view==='rear'||view==='defeat'){
      // These shots frame the pursuer itself. The car may legitimately
      // be hidden under a foot, but the camera may never enter the mesh.
      if(shell.travel(eye,eye,radius)>=-.001)return false
    }else{
      let clear=shell.travel(eye,focus,radius)
      if(clear>=length-.001)return false
      // Keep the subject in the same place on the sensor while shortening
      // the boom. Check the moved lens too, especially on glancing strikes.
      ideal.copy(eye)
      for(let pass=0;pass<4&&clear>4.1;pass++){
        eye.lerpVectors(focus,ideal,clear/length)
        const fov=Math.min(103,2*T.MathUtils.radToDeg(Math.atan(tan*camera.zoom*length/clear)))
        const newRadius=lensRadius(camera,Math.tan(fov*Math.PI/360)/camera.zoom)
        const safe=shell.travel(eye,focus,newRadius)
        if(safe>=clear-.001){
          camera.fov=fov
          camera.updateProjectionMatrix()
          return false
        }
        // Along a grazing angle, one metre down the boom can clear much
        // less than a metre of skin. Overstep the residual and test again.
        clear=safe-(clear-safe)-.04
      }
    }
    // A strike can cover the whole cabin a few ticks before the hit.
    // Hand off to the impact lens while the car is still visible.
    const target=state.target
    if(target&&pose.t>=-.22&&pose.t<.55){
      defeatCamera(camera,target,track,car)
      if(eye.distanceToSquared(focus)>4.1**2&&shell.travel(eye,eye,1.7)>=0)return true
    }
    const at=track.nearest(car.x,car.z)
    const closest=pose.feet.reduce((p,q)=>(p.x-car.x)**2+(p.z-car.z)**2<
      (q.x-car.x)**2+(q.z-car.z)**2?p:q)
    for(const offset of [-8,12,-18,23,-32,39]){
      const shot=track.at(at.m+offset,-8.45*closest.side)
      eye.set(shot.x,3.35,shot.z)
      if(eye.distanceToSquared(focus)>4.1**2&&shell.travel(eye,eye,2)>=0)break
    }
    camera.near=.25
    camera.fov=54+clamp(1/camera.aspect-.87,0,1)*22
    camera.lookAt(car.x,1.27,car.z)
    camera.updateProjectionMatrix()
    return true
  }
}

export function rearPursuit(camera,car,pose,track){
  const h=Math.atan2(car.x-pose.x,car.z-pose.z)
  const from=track.nearest(car.x+10.8*Math.sin(h),car.z+10.8*Math.cos(h))
  // The look-back camera leads the bonnet by 11 m. Bring it across to
  // the free shoulder as the foot rises, before the toes descend onto it.
  const sweep=T.MathUtils.smoothstep(pose.t,-.87,-.11)*(1-T.MathUtils.smoothstep(pose.t,.42,1.18))
  const lane=T.MathUtils.lerp(clamp(from.lateral,-8.75,8.75),-pose.side*8.65,sweep)
  const p=track.at(from.m,lane)
  camera.position.set(p.x,1.08,p.z)
  // A hard brake can put the hips ahead of the car. Keep the lens
  // leading the car instead of orbiting behind it into the planted leg.
  const close=1-T.MathUtils.smoothstep(Math.hypot(car.x-pose.x,car.z-pose.z),18,48)
  if(close){
    const driver=track.nearest(car.x,car.z)
    const lead=track.at(driver.m+11,lane)
    camera.position.x=T.MathUtils.lerp(p.x,lead.x,close)
    camera.position.z=T.MathUtils.lerp(p.z,lead.z,close)
  }
  const x=T.MathUtils.lerp(pose.x,car.x,.84*close),z=T.MathUtils.lerp(pose.z,car.z,.84*close)
  const d=Math.hypot(x-camera.position.x,z-camera.position.z),pitch=Math.atan2(82,d)
  camera.lookAt(x,1.08+Math.tan(pitch*.42)*d,z)
  camera.fov=clamp(pitch*180/Math.PI*1.38+22,58,112)
  camera.near=.32
  camera.updateProjectionMatrix()
}

export function defeatSummary(state,run,name){
  get('caughtCar').textContent='Годзилла раздавил '+name
  get('survival').textContent=stopwatch(state.since)
  get('survived').textContent=String(state.evaded)
  get('earned').textContent=run.total.toLocaleString('ru-RU')
}

// White water leaves the outside edge of the sole before the heavy grit.
// Evaluate from impact time and fixed seeds so seeking cannot accumulate
// particles and the glass, wet mirror and main camera agree at every instant.
export function impactSpray(scene,small,weather){
  const slots=5,stride=small?283:789,count=slots*stride
  const hints=new Float32Array(count*4)
  let seed=18201
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<count;i++)hints.set([random(),random(),random(),random()],i*4)
  const plate=new T.PlaneGeometry(1,1)
  const geom=new T.InstancedBufferGeometry()
  geom.index=plate.index
  geom.attributes=plate.attributes
  geom.setAttribute('hint',new T.InstancedBufferAttribute(hints,4))
  geom.instanceCount=count
  const origins=Array.from({length:slots},()=>new T.Vector4())
  const bursts=Array.from({length:slots},()=>new T.Vector4())
  const spray=new T.Mesh(geom,new T.ShaderMaterial({
    name:'Impact / brine and grit',transparent:true,depthWrite:false,
    uniforms:{origins:{value:origins},bursts:{value:bursts},weather:weather.uniform},
    vertexShader:`
      uniform vec4 origins[${slots}],bursts[${slots}],weather;
      attribute vec4 hint;
      varying vec4 colour;
      varying vec2 shape;
      void main(){
        int k=gl_InstanceID/${stride};
        vec4 origin=origins[k],hit=bursts[k];
        float t=max(0.,hit.x-hint.w*.118);
        float brine=step(.5,hit.z);
        float dust=step(.5,-hit.z);
        float a=6.283185*hint.x;
        vec2 n=vec2(cos(a),sin(a));
        float ash=step(.74-.28*dust,hint.z)*(1.-brine);
        float fog=1.-step(.21+.21*dust,hint.z);
        float start=mix(8.05,10.3,hint.w);
        float thrust=(9.+19.*hint.z+12.*hint.w)*hit.w;
        float arc=1.+hint.y*(10.+brine*7.)+2.1*ash;
        float g=mix(10.,17.,ash)-6.*fog;
        vec2 p=n*vec2(start,start*1.27)+n*(1.-exp(-3.*t))*thrust*.33;
        float height=.21+t*arc-t*t*g;
        vec3 point=vec3(origin.x+p.x*origin.z-p.y*origin.w,
          height+hit.y,origin.y-p.x*origin.w-p.y*origin.z);
        vec3 v=vec3(n.x*origin.z-n.y*origin.w,0.,-n.x*origin.w-n.y*origin.z);
        v*=thrust*exp(-3.*t);v.y=arc-2.*g*t;
        vec4 eye=viewMatrix*vec4(point,1.);
        vec2 axis=normalize((mat3(viewMatrix)*v).xy+vec2(.00001));
        float r=(.024+.098*hint.y+.1*ash+.68*fog)*(1.+fog*t*4.)*hit.w;
        vec2 size=vec2(r,r+(1.-max(ash,fog))*.34*exp(-t*2.));
        eye.xy+=mat2(axis.y,-axis.x,axis.x,axis.y)*(position.xy*size);
        float alpha=smoothstep(.0,.028,t)*(1.-smoothstep(.33,1.1+.63*fog,t))*smoothstep(0.,.16,height);
        vec3 dry=vec3(.54,.394,.273),wet=vec3(.74,.89,.97);
        vec3 tint=mix(wet,dry,max(dust,(1.-brine)*(.52-.38*weather.y)));
        tint=mix(tint,vec3(.057,.044,.039),ash);
        tint*=vec3(.72,.77,.83)-vec3(.49,.48,.49)*weather.x+weather.w*vec3(.44,.172,.033);
        colour=vec4(tint,alpha*mix(.59,.94,ash)*(1.-fog*.76));
        shape=position.xy*2.;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying vec2 shape;
      varying vec4 colour;
      void main(){
        float a=colour.w*(1.-smoothstep(.14,1.,dot(shape,shape)));
        gl_FragColor=vec4(colour.rgb,a);
      }`
  }))
  spray.name='Footfalls / brine and grit'
  spray.frustumCulled=false
  spray.visible=false
  scene.add(spray)
  return (hits,applied,now)=>{
    let active=0
    for(let i=applied-1;i>=0&&active<slots;i--){
      const hit=hits[i],age=now-hit.time
      if(age>1.87)break
      if(age<0)continue
      origins[active].set(hit.x,hit.z,hit.c,hit.s)
      const type=hit.base===seaLevel?1:hit.base===0?0:-1
      bursts[active++].set(age,hit.base,type,hit.stomp?1.23:type?1.12:.86)
    }
    geom.instanceCount=active*stride
    spray.visible=active>0
  }
}
