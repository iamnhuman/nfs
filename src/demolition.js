import * as T from 'three'
import {seeded} from './structure.js'
import {cityBatch,tint,steel,charcoal,concrete,facade,red,sign,ice} from './facades.js'

const gravel=tint(0x8a817a),basalt=tint(0x282831)
const unit=tint(0xf6ede1)
const gravity=15.7
const smooth=T.MathUtils.smoothstep
const clamp=T.MathUtils.clamp

// The tower is split along the lift cores and expansion joints. The 3x2
// structural bays on each tier share buffers. Separate visible concrete slabs
// seal every fracture face when the modules peel apart.
function tower(root,ev,material,rand){
  const levels=ev.side===1?15:18, podium=6
  const w=9.22,h=(ev.h-podium)/levels,d=11.84
  const b=cityBatch(),base=cityBatch(),roof=cityBatch()
  base.block(0,-4.7,0,31,10.1,26,unit,facade(6,.29,3.46),steel,.43)
  base.block(0,5.4,0,31.6,.6,26.6,gravel,concrete)
  base.block(0,4.2,13.2,18,.21,.4,ice)
  for(const s of [-1,1])base.block(s*13.31,5.99,0,.9,11+rand()*9,3.45,steel)
  const foot=base.mesh(material)
  root.add(foot)
  const exterior=facade(ev.side===1?0:2,.481,h)
  b.block(0,-h/2+.16,0,w-.07,h-.29,d-.07,unit,exterior,basalt,.21)
  b.block(0,-h/2,0,w-.011,.16,d-.011,gravel,concrete,basalt)
  b.block(0,h/2-.13,0,w-.01,.121,d-.01,steel)
  for(const s of [-1,1]){
    b.block(s*(w/2-.17),-h/2+.16,0,.22,h-.29,d-.013,steel)
    b.block(s*w*.29,-h/2+.16,0,.12,h-.29,d-.014,charcoal)
  }
  const count=6*levels
  const mesh=new T.InstancedMesh(b.mesh(material).geometry,material,count)
  const damage=new T.InstancedBufferAttribute(new Float32Array(count*3),3)
  mesh.geometry.setAttribute('damage',damage)
  damage.setUsage(T.DynamicDrawUsage)
  mesh.name='Seismic joints'
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,26,0),99)
  root.add(mesh)
  roof.block(0,0,0,28.21,.83,24.4,steel)
  roof.block(.75,.83,-1,18.6,4.76,11.5,gravel,concrete,charcoal,.28)
  for(let i=-1;i<=1;i++){
    roof.block(6*i,5.59,-.33,5.02,1.34,5.3,basalt)
    roof.block(6*i,6.93,-.33,4.74,.3,4.82,steel)
  }
  for(let i=-1;i<=1;i++)roof.block(i*7,.83,9,.22,6.28,.18,steel)
  roof.block(0,2.25,9.3,19,5.6,.78,basalt)
  roof.quad([-9.3,2.48,9.73],[9.3,2.48,9.73],[9.3,7.66,9.73],[-9.3,7.66,9.73],unit,sign(ev.side===1?1:7))
  roof.block(-11,.83,-7,.241,12.3,.24,steel)
  roof.block(-11,13.13,-7,.43,.33,.42,red)
  const crown=roof.mesh(material)
  crown.name='Escaping roof deck'
  root.add(crown)
  const chunks=[]
  for(let j=0;j<levels;j++){
    for(let x=-1;x<=1;x++)for(let z=0;z<=1;z++){
      const high=(j+1)/levels
      const y=podium+(j+.5)*h
      const delay=(1-high)*1.21+rand()*.24+(x*ev.side>0?.1:0)
      // The base parts gently pancake. The claw imparts an outward impulse
      // and the diagonally opposite corner fails slightly later.
      chunks.push({
        x:x*w,y,z:(z-.5)*d,delay,
        vx:((x*5.5-ev.side*3)+(rand()-.5)*6.2)*high,
        vy:-4.2-rand()*7+Math.abs(x)*high*9,
        vz:((z-.5)*9+rand()*4)*high,seed:rand(),
        rx:(z-.5)*.84+rand()*.87,ry:rand()*.92-.46,rz:ev.side*.41-x*.72+rand()*.72,
        stop:3.5+rand()*5+high*3.2
      })
    }
  }
  const part=new T.Object3D()
  let last=-1
  return function updateTower(a){
    const t=clamp(a,0,5)
    if(last===t)return
    last=t
    for(const [i,s] of chunks.entries()){
      const dt=Math.max(0,t-s.delay)
      const cap=(s.vy+Math.sqrt(s.vy*s.vy+2*gravity*Math.max(0,s.y-s.stop)))/gravity
      const time=Math.min(cap,dt)
      const impact=Math.max(0,dt-cap)
      const bounce=impact*Math.exp(-9*impact)*7
      const spin=time*(.75+.18*time)+bounce*.17
      part.position.set(s.x+s.vx*time,s.y+s.vy*time-gravity*.5*time*time+bounce,s.z+s.vz*time)
      part.rotation.set(s.rx*spin,s.ry*spin,s.rz*spin,'ZXY')
      part.updateMatrix()
      damage.setXYZ(i,(i%6)*.5,Math.floor(i/6)*.2,smooth(time,0,.55)*(.2+.8*s.seed))
      mesh.setMatrixAt(i,part.matrix)
    }
    damage.needsUpdate=mesh.instanceMatrix.needsUpdate=true
    const fall=Math.min(t,Math.sqrt((ev.h-4)/9.4))
    crown.position.set(-ev.side*5.4*fall,ev.h-9.4*fall*fall,3.9*fall)
    crown.rotation.set(.34*fall,.18*fall,.79*fall*ev.side)
  }
}

// Turbulent billows in camera-facing volumes. The density field is attached
// to the moving gas, with no per-frame random sequence or screen-space hash.
function flow(){
  const s=32,rand=seeded(55984)
  const t=new T.Data3DTexture(Uint8Array.from({length:s*s*s},()=>rand()*255),s,s,s)
  t.format=T.RedFormat
  t.magFilter=t.minFilter=T.LinearFilter
  t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
  t.needsUpdate=true
  return t
}
function billows(root,ev,weather,texture,rand,small){
  const stomp=ev.land!=null
  const count=stomp?(small?12:24):(small?36:65)
  const geometry=new T.PlaneGeometry(2,2)
  const heat=new T.InstancedBufferAttribute(new Float32Array(3*count),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('plume',heat)
  const material=new T.ShaderMaterial({
    name:'Concrete dust and fuel vapour',depthWrite:false,transparent:true,
    uniforms:{noiseField:{value:texture},sky:weather.uniform,t:{value:0},light:{value:ev.flash}},
    vertexShader:`
      attribute vec3 plume;
      varying vec2 local;
      varying vec3 params,center;
      varying float radius;
      void main(){
        mat4 tr=modelMatrix*instanceMatrix;
        vec4 anchor=tr[3];
        center=anchor.xyz;
        params=plume;
        local=position.xy;
        radius=tr[0][0];
        gl_Position=projectionMatrix*(viewMatrix*anchor+vec4(local*radius,0.,0.));
      }`,
    fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D noiseField;
      uniform vec4 sky,light;
      uniform float t;
      varying vec2 local;
      varying vec3 params,center;
      varying float radius;
      float field(vec3 p){
        return texture(noiseField,p).r*.54+texture(noiseField,p*2.28).r*.27+
          texture(noiseField,p*4.31).r*.13+texture(noiseField,p*8.76).r*.06;
      }
      void main(){
        float d=dot(local,local);
        if(d>1.)discard;
        float seed=params.z;
        float life=params.y;
        float burn=params.x;
        vec3 v=vec3(local,sqrt(1.-d));
        vec3 p=transpose(mat3(viewMatrix))*v;
        vec3 q=p*.093+vec3(seed,t*-.024+seed*.62,t*.012);
        float n=field(q);
        float body=1.-d+(n-.5)*1.82-.22;
        float alpha=smoothstep(.0,.87,body)*life*(1.-smoothstep(.71,1.,d));
        if(alpha<.004)discard;
        vec3 normal=normalize(p+.42*(n-.5));
        float key=.5+.5*dot(normal,vec3(.61,.65,-.36));
        float occlusion=clamp(.86-n*1.28+key*.79,.13,1.);
        vec3 delta=light.xyz-center-p*radius*.6;
        float scatter=light.w/(1.+.0019*dot(delta,delta));
        vec3 ash=mix(vec3(.27,.23,.205),vec3(.026,.032,.046),sky.x);
        vec3 daylight=vec3(.39,.22,.076)*sky.w*key;
        vec3 glow=vec3(1.7,.3,.038)*scatter;
        vec3 c=(ash+daylight+glow)*occlusion;
        float core=clamp((body*.61+.59-n)*burn,0.,1.);
        vec3 flame=mix(vec3(1.1,.119,.012),vec3(6.4,2.64,.36),core*core);
        c=mix(c*.69,c,1.-burn)+flame*core*core;
        float fog=1.-exp(-max(0.,distance(cameraPosition,center)-55.)*.00127);
        c=mix(c,mix(vec3(.211,.18,.174),vec3(.012,.025,.047),sky.x),fog);
        gl_FragColor=vec4(c,alpha);
      }`
  })
  const clouds=new T.InstancedMesh(geometry,material,count)
  clouds.instanceMatrix.setUsage(T.DynamicDrawUsage)
  clouds.boundingSphere=new T.Sphere(new T.Vector3(0,48,0),134)
  clouds.name=stomp?'Quay footfall':'Rolling dust'
  clouds.renderOrder=2
  root.add(clouds)
  const feeds=[]
  for(let i=0;i<count;i++){
    const a=rand()*Math.PI*2
    if(stomp){
      // A low pressure front runs out from the heel. The higher, slower
      // grit follows in its wake. Both are evaluated in event time.
      const theta=(i+rand())*Math.PI*2/count
      const jet=6+rand()*7
      feeds.push({
        fire:false,base:true,delay:rand()*.21,life:2.6+rand()*1.62,
        x:Math.cos(theta)*jet,z:Math.sin(theta)*jet,seed:rand()*4.25,
        r:5.9+rand()*6.58,y:-3.14,vy:1.47+rand()*3.18
      })
      continue
    }
    const fire=i>=count*.7
    const base=i%2===0&&!fire
    const jet=(base?7:fire?2:4)+rand()*8
    feeds.push({
      fire,base,delay:base?.93+rand()*.87:fire?(i%4===0?1.54:0)+rand()*.45:rand()*1.45,
      life:(fire?1.71:base?9.03:7.1)*(.76+rand()*.64),
      x:Math.cos(a)*jet,z:Math.sin(a)*jet,seed:rand()*4.25,
      r:(base?27:fire?15:17)*(.64+.58*rand()),
      y:base?6.22:ev.h-(fire?rand()*12:rand()*26),vy:base?rand()*2.81:2.8+rand()*5.29
    })
  }
  feeds.sort((a,b)=>a.z-b.z)
  const transform=new T.Matrix4()
  return function updateClouds(a){
    clouds.visible=a>0&&a<(stomp?4.44:16)
    if(!clouds.visible)return
    let n=0
    material.uniforms.t.value=a
    for(const f of feeds){
      const dt=a-f.delay
      if(dt<=0||dt>=f.life)continue
      const progress=dt/f.life
      const growth=1-Math.exp(-dt*(stomp?3.34:f.fire?4.4:1.39))
      const push=1-Math.exp(-dt*1.28)
      const fall=f.base?0:Math.min(25,f.delay*f.delay*16)
      const lift=f.vy*dt*(.8+.3*progress)
      const fade=(1-smooth(progress,f.fire?.37:.42,1))*smooth(dt,0,.118)
      const r=f.r*growth*(.86+.63*progress)
      transform.makeScale(r,r,r).setPosition(
        f.x*(.51+1.41*push)+dt*3.72+Math.sin(f.seed+dt*1.39)*dt,
        f.y+lift-fall,f.z*(.66+push)+dt*.86+2.8)
      clouds.setMatrixAt(n,transform)
      // Rain binds most of the loose surface dust on the quay.
      const alpha=stomp?.47*(1-.76*weather.rain):f.fire?.92:.72
      heat.setXYZ(n,stomp?0:(f.fire?1:.14)*(1-smooth(progress,.11,.79)),fade*alpha,f.seed)
      n++
    }
    clouds.count=n
    clouds.instanceMatrix.needsUpdate=heat.needsUpdate=true
  }
}

function fragments(root,ev,rand,small){
  const count=small?185:414
  const g=new T.OctahedronGeometry(1,0)
  const material=new T.MeshBasicMaterial({fog:true})
  const spray=new T.InstancedMesh(g,material,count)
  spray.name='Facade fragments'
  spray.instanceMatrix.setUsage(T.DynamicDrawUsage)
  spray.boundingSphere=new T.Sphere(new T.Vector3(0,33,0),153)
  root.add(spray)
  const pieces=[]
  for(let i=0;i<count;i++){
    const flame=i%5===0
    const a=rand()*Math.PI*2,s=7+rand()*25
    const r=rand()**2*1.67+.2,delay=rand()**2*1.68
    pieces.push({
      delay,dx:Math.cos(a),dz:Math.sin(a),h:ev.h-rand()*10-delay**2*12,
      speed:s,vy:rand()*25-6,rate:1+rand()*5,
      w:flame?.29:r*.56,h2:flame?1.23:r,d:r*.4,flame
    })
    const tau=rand()
    spray.setColorAt(i,flame?new T.Color(5.7,.98,.086):tau<.78?new T.Color(.028,.023,.022):new T.Color(.45,.44,.49))
  }
  const part=new T.Object3D()
  return function updateFragments(a){
    spray.visible=a>0&&a<7.4
    if(!spray.visible)return
    for(const [i,f] of pieces.entries()){
      const t=a-f.delay
      const y=f.h+f.vy*t-.5*gravity*t*t
      if(t<=0||y<-3){
        part.position.setScalar(0)
        part.quaternion.identity()
        part.scale.setScalar(0)
      }else{
        const range=4.6+f.speed*t/(1+t*.25)
        const l=1-smooth(t,f.flame?.74:2.8,f.flame?1.78:4.6)
        part.scale.set(f.w*l,f.h2*l,f.d*l)
        part.position.set(range*f.dx-ev.side*2*t,y,range*f.dz)
        part.rotation.set(f.rate*t,t*4.71,f.rate*.71*t)
      }
      part.updateMatrix()
      spray.setMatrixAt(i,part.matrix)
    }
    spray.instanceMatrix.needsUpdate=true
  }
}

export function breakwaters(scene,events,material,weather,small,steps=[]){
  const volume=flow()
  const rebuild=events.map(ev=>{
    const rand=seeded(817+ev.side)
    const root=new T.Group()
    root.name=ev.side>0?'North Quay offices':'Shipyard elevator'
    root.position.set(ev.x,0,ev.z)
    scene.add(root)
    const updateTower=tower(root,ev,material,rand)
    const updateClouds=billows(root,ev,weather,volume,rand,small)
    const updateFragments=fragments(root,ev,rand,small)
    return t=>{
      const a=t-ev.at
      const h=ev.h-4-31*smooth(a,.58,2.28)
      const power=smooth(a,-.06,.19)*(1-smooth(a,.22,1.67))+.47*smooth(a,1.43,1.8)*(1-smooth(a,1.8,3.45))
      ev.flash.set(ev.x,h,ev.z+6,power*3.51)
      updateTower(a);updateClouds(a);updateFragments(a)
    }
  })
  for(const step of steps){
    const root=new T.Group()
    root.position.set(step.x,0,step.z+2.2)
    scene.add(root)
    const flash=events.find(e=>e.side===step.side).flash
    const clouds=billows(root,{land:step.land,flash},weather,volume,seeded(126+step.x),small)
    rebuild.push(t=>clouds(t-step.land))
  }
  return t=>{for(const update of rebuild)update(t)}
}
