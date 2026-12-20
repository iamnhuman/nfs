import * as T from 'three'
import {seeded} from './structure.js'
import {shadowFields,dustCast} from './quay-shadow.js'
import {LIGHT} from './bake-layout.js'
import {leadIn,rigidFPS,towerZ} from './fracture-plan.js'

const smooth=T.MathUtils.smoothstep
const {PI,min,max,abs,cos,sin,exp,floor,ceil}=Math

// A fracture releases fine material immediately. The other, much heavier
// jets originate at actual contacts in the solved motion. Extract the first
// large loss of downward momentum, including slabs caught on lower floors.
export function landings(event,plan){
  const hits=[],v=plan.values
  for(const part of plan.parts){
    for(let f=part.begin+1,i=part.offset+7;f<part.end;f++,i+=7){
      const before=(v[i+1]-v[i-6])*rigidFPS/256
      const after=(v[i+8]-v[i+1])*rigidFPS/256
      if(before>=-4.5||after-before<=5.8)continue
      const power=min(1,(after-before)*Math.sqrt(part.mass)/69)
      hits.push({
        id:part.id,at:event.at+(f-leadIn)/rigidFPS,
        x:event.x+v[i]/256,y:v[i+1]/256,z:towerZ+v[i+2]/256,power,
        vx:(v[i+7]-v[i-7])*rigidFPS/512,vz:(v[i+9]-v[i-5])*rigidFPS/512
      })
      break
    }
  }
  return hits
}

function parcels(events,plans,steps){
  const sources=[],rand=seeded(4608),turn=2*PI
  const add=(at,life,x,y,z,vx,vy,vz,r,aspect,density,burn=0,heel=false)=>{
    sources.push({at,life,x,y,z,vx,vy,vz,r,aspect,density,burn,heel,seed:rand()*turn})
  }
  for(const step of steps){
    for(let i=0;i<15;i++){
      const a=(i+rand())*turn/15
      const s=8+rand()*12
      add(step.land+rand()*.137,2.7+rand()*1.5,step.x+5*cos(a),-2.98,step.z+2+6*sin(a),
        s*cos(a),1.8+rand()*3,s*sin(a),6.1+rand()*6.4,.59,.86,0,true)
    }
  }
  events.forEach((e,k)=>{
    const p=plans[k]
    // Hot, short lived gas near the ruptured rooftop plant and the point
    // where the claws travel into the structure.
    for(let i=0;i<17;i++){
      const a=i*2.39996,s=5+rand()*12
      const lag=rand()**2*.84
      add(e.at+lag,1.8+rand()*1.59,e.x-7.8*e.side+cos(a)*2,e.h-lag*14,e.z-5.4+sin(a)*2,
        s*cos(a),3.9+rand()*5.6,s*sin(a),6.9+rand()*8.4,1.14,.63,1.3)
    }
    for(const part of p.parts){
      if(part.kind!=='slab'||rand()>.45)continue
      const [x,y,z]=part.center
      const speed=1.7+rand()*2.1
      const t=e.at+(part.phase-leadIn)/rigidFPS+rand()*.15
      const fraction=y/e.h
      add(t,4.4+rand()*4.96,e.x+x,y,towerZ+z,x*speed*.56,1.9+rand()*2.65,z*speed*.61,
        10.5+8.4*rand(),.73+.44*rand(),.54+.34*rand(),fraction>.85?.16:0)
    }
    for(const h of landings(e,p)){
      // Muzzle velocity follows the incoming piece. Spread less material
      // from a light frame than a reinforced slab. Quay level is -4.7 m.
      const speed=3.3+h.power*6.6,angle=rand()*turn
      add(h.at,3.1+4.48*h.power+rand()*1.7,h.x,h.y+.74,h.z,
        .47*h.vx+speed*cos(angle),1.24+rand()*2.79,.47*h.vz+speed*sin(angle),
        4.7+h.power*10.8+rand()*3.05,.61+.31*rand(),.32+.54*h.power)
    }
  })
  return sources.sort((a,b)=>a.at-b.at)
}

// Pre-integrate optical thickness toward the key and the zenith. Each
// incoming ray hits the previous z slice at a fractional xy position.
// All voxels use the same spacing on every axis, including mobile.
const [sx,sy,sz]=LIGHT.sun
const u=sx/-sz,v=sy/-sz
const a=(1-u)*(1-v),b=u*(1-v),c=(1-u)*v,d=u*v
const extinction=.138
function deepShadow(data,w,h,n,cell){
  const row=w*4,stride=row*h
  const key=cell*extinction*Math.sqrt(1+u*u+v*v)/6
  const up=cell*extinction/6
  for(let z=0;z<n;z++){
    for(let y=h-2;y>=0;y--){
      let i=z*stride+y*row
      for(let x=0;x<w-1;x++,i+=4){
        const j=i-stride
        const sun=z===0?0:data[j+2]*a+data[j+6]*b+data[j+row+2]*c+data[j+row+6]*d
        data[i+2]=min(255,sun+key*data[i]+.5)
        data[i+3]=min(255,data[i+row+3]+up*data[i]+.5)
      }
    }
  }
}

// Evaluate a Lagrangian parcel at the requested encounter time, then
// splat its compact kernel. No frame history is required for replay seeks.
function deposit(f,t,data,w,h,n,base,cell,rain){
  const dt=t-f.at
  if(dt<=0||dt>=f.life)return
  const age=dt/f.life
  const push=1-exp(-dt*(f.heel?2.12:1.24))
  const growth=1-exp(-dt*(f.heel?4.1:f.burn>.5?3.44:1.66))
  const strength=smooth(dt,0,.135)*(1-smooth(age,.29,1))*(1-rain*(f.heel?.77:.27))
  const radius=(2.1+f.r*growth*(.82+age*.76))/cell
  const ry=radius*f.aspect,rz=radius*.94
  const rX=1/(radius*radius),rY=1/(ry*ry),rZ=1/(rz*rz)
  const swirl=dt*(1.09+.48*age)
  const x=(f.x+f.vx*push+dt*3.45+swirl*sin(f.seed+dt*.79)-base.x)/cell-.5
  const y=(f.y+f.vy*dt*(1-.22*age)+swirl*.48*cos(f.seed+dt*.68)-base.y)/cell-.5
  const z=(f.z+f.vz*push+.645*dt+swirl*cos(f.seed-dt*.61)-base.z)/cell-.5
  const rho=f.density*strength*255
  const heat=f.burn*strength*255*(1-smooth(age,.094,.82))
  const left=max(1,ceil(x-radius)),right=min(w-2,floor(x+radius))
  const low=max(0,ceil(y-ry)),high=min(h-2,floor(y+ry))
  const stop=min(n-2,floor(z+rz))
  for(let k=max(1,ceil(z-rz));k<=stop;k++){
    const plane=1-(k-z)*(k-z)*rZ
    for(let j=low;j<=high;j++){
      const line=plane-(j-y)*(j-y)*rY
      if(line<=0)continue
      for(let i=left,idx=4*(left+w*(j+h*k));i<=right;i++,idx+=4){
        const val=line-(i-x)*(i-x)*rX
        if(val<=0)continue
        const weight=val*val
        data[idx]=min(255,data[idx]+rho*weight+.5)
        if(heat>0)data[idx+1]=min(255,data[idx+1]+heat*weight*val+.5)
      }
    }
  }
}

export class QuayDust{
  constructor(small,camera){
    this.cell=small?4.5:3
    const [w,h,n]=small?[64,28,34]:[96,42,51]
    const field=new T.Data3DTexture(new Uint8Array(w*h*n*4),w,h,n)
    field.name='Quay / density, hot gas and two optical depths'
    field.magFilter=field.minFilter=T.LinearFilter
    field.needsUpdate=true
    this.primary=camera
    this.uniforms={
      ...shadowFields(),ashGrid:{value:field},ashLive:{value:false},ashTime:{value:0},
      ashBase:{value:new T.Vector3(-216,-7.5,-405)},ashSpan:{value:new T.Vector3(w,h,n).multiplyScalar(this.cell)}
    }
  }
  bind(scene,events,plans,steps,weather){
    this.seeds=parcels(events,plans,steps)
    this.start=this.seeds[0].at
    this.end=Math.max(...this.seeds.map(f=>f.at+f.life))
    this.weather=weather
    this.secondary=reflectedDust(this,weather,events,this.cell>3?12:21)
    scene.add(this.secondary)
  }
  update(t){
    const u=this.uniforms,rain=this.weather.rain
    if(t===this.time&&this.rain===rain)return
    this.time=t;this.rain=rain
    const enabled=t>this.start&&t<this.end
    this.secondary.visible=u.ashLive.value=enabled
    u.ashTime.value=enabled?t:0
    if(!enabled)return
    const texture=u.ashGrid.value
    const {data,width:w,height:h,depth:n}=texture.image
    data.fill(0)
    for(const f of this.seeds){
      if(f.at>=t)break
      deposit(f,t,data,w,h,n,u.ashBase.value,this.cell,rain)
    }
    deepShadow(data,w,h,n,this.cell)
    texture.needsUpdate=true
  }
}

// Primary view and reflected views use the same density and lighting.
const scattering=/*glsl*/`
  uniform highp sampler3D ashGrid;
  uniform vec3 ashBase,ashSpan;
  uniform float ashTime;
  uniform vec4 ashA,ashB;
  float flashAt(vec3 p,vec4 strike){
    vec3 delta=p-strike.xyz;
    return strike.w/(1.+dot(delta,delta)*.0049);
  }
  vec3 quarryLight(vec3 p,vec4 f,vec3 incoming,float night,float noiseValue){
    vec3 cool=mix(vec3(.192,.207,.239),vec3(.027,.041,.078),night);
    // Fold in the extra sub-voxel path length on the lee side of
    // dense curls. The exposed edge sees much more sky than the core.
    float thickness=clamp(.03+1.92*noiseValue,.21,1.79);
    vec3 ambient=cool*(.19+.81*exp(-4.74*f.a*thickness));
    float lit=exp(-min(6.,f.b*5.74*thickness));
    vec3 rim=incoming*(.022+.978*lit);
    float heat=clamp(f.g*(.45+noiseValue),0.,1.);
    float flash=flashAt(p,ashA)+flashAt(p,ashB);
    vec3 orange=vec3(.77,.208,.042)*flash*(.35+.65*lit);
    vec3 sparks=mix(vec3(.77,.12,.006),vec3(3.6,1.34,.24),heat*heat);
    return ambient+rim+orange+sparks*heat*heat;
  }
`

export const ashMarch=/*glsl*/`
  ${scattering}
  ${dustCast}
  uniform bool ashLive;
  void quarry(inout vec3 sum,inout float trans,vec3 dir,float stopAt,float jitter){
    if(!ashLive||trans<.01)return;
    vec3 inv=1./mix(dir,vec3(.000001),lessThan(abs(dir),vec3(.000001)));
    vec3 a=(ashBase-eye)*inv,b=a+ashSpan*inv;
    vec3 nearD=min(a,b),farD=max(a,b);
    float start=max(max(0.,nearD.x),max(nearD.y,nearD.z));
    float finish=min(min(stopAt,farD.x),min(farD.y,farD.z));
    if(finish<=start)return;
    float depth=finish-start;
    float stride=max(slices>32?2.44:4.21,depth/(slices>32?56.:32.));
    float offset=.41+.18*jitter;
    vec3 wind=vec3(3.45,2.91,.645)*ashTime;
    vec3 incident=vec3(8.6,4.48,1.85)*conditions.w*phase(dot(sun,dir),.34)*.89;
    vec3 fog=mix(vec3(.211,.18,.174),vec3(.012,.025,.047),conditions.x);
    for(int i=0;i<56;i++){
      float t=start+float(i)*stride;
      if(t>=finish||trans<.012)break;
      float segment=min(finish-t,stride);
      vec3 p=eye+dir*(t+offset*segment);
      vec3 uvw=(p-ashBase)/ashSpan;
      vec4 f=textureLod(ashGrid,uvw,0.);
      if(f.r<.0009)continue;
      vec3 phaseP=(p-wind)*.0167;
      vec4 eddy=textureLod(eddyTex,phaseP,.05);
      vec3 curl=eddy.yzw-.5;
      vec4 roll=textureLod(eddyTex,phaseP.zxy*2.71+.19*curl+ashTime*.024,.62);
      vec3 eddies=roll.yzw-.5;
      vec3 fold=9.4*curl+4.7*eddies;
      float grit=textureLod(eddyTex,phaseP*6.66+.39*eddies+ashTime*.043,1.16).r;
      vec4 clumps=textureLod(ashGrid,uvw+fold/ashSpan,0.);
      f=mix(f,clumps,.79);
      float n=clamp(.53+1.57*(.41*eddy.x+.39*roll.x+.2*grit-.5),0.,1.);
      float edge=smoothstep(.227,.82,n);
      float sigma=${extinction}*f.r*mix(.042+1.65*edge,.29+1.18*n,smoothstep(.24,.96,f.r));
      sigma*=smoothstep(-6.84,-4.,p.y);
      // Integrate the final partial step against the nearest visible
      // surface. No dust leaks over the skyline, claws or flyover.
      float scatter=1.-exp(-sigma*segment);
      vec3 light=quarryLight(p,f,incident*volumeLight(p),conditions.x,n);
      float air=exp(-.00119*max(0.,t-61.));
      sum+=trans*scatter*mix(fog,light,air);
      trans*=1.-scatter;
    }
  }
`

// The road, tide, rear-view mirror and paint probes have separate depth
// buffers. Slice the very same voxels back to front in those views. Each
// slice can be occluded by the ship or crane without an extra depth copy.
function reflectedDust(dust,weather,events,count){
  const u=dust.uniforms
  u.ashA={value:events[0].flash}
  u.ashB={value:events[1].flash}
  const material=new T.ShaderMaterial({
    name:'Reflected quay dust',depthWrite:false,transparent:true,
    uniforms:{...u,mainView:{value:false},sky:weather.uniform,
      keyDir:{value:new T.Vector3(...LIGHT.sun).normalize()}},
    vertexShader:`
      uniform bool mainView;
      uniform vec3 ashBase,ashSpan;
      varying vec3 point;
      varying float dz;
      void main(){
        if(mainView){gl_Position=vec4(2.,2.,2.,1.);return;}
        mat3 axes=mat3(viewMatrix);
        vec3 range=.5*(abs(axes[0])*ashSpan.x+abs(axes[1])*ashSpan.y+abs(axes[2])*ashSpan.z);
        dz=2.*range.z/${count}.;
        point=ashBase+ashSpan*.5+transpose(axes)*(position*range);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader:`
      uniform vec4 sky;
      uniform vec3 keyDir;
      varying vec3 point;
      varying float dz;
      ${scattering}
      ${dustCast}
      void main(){
        vec3 uvw=(point-ashBase)/ashSpan;
        if(any(greaterThan(abs(uvw-.5),vec3(.5))))discard;
        vec4 f=textureLod(ashGrid,uvw,0.);
        if(f.r<.001)discard;
        vec3 view=point-cameraPosition;
        float light=1.-.56*dot(keyDir,normalize(view));
        vec3 incident=vec3(.41,.217,.09)*sky.w/(light*sqrt(light));
        vec3 radiance=quarryLight(point,f,incident*volumeLight(point),sky.x,.5);
        vec3 fog=mix(vec3(.211,.18,.174),vec3(.012,.025,.047),sky.x);
        radiance=mix(fog,radiance,exp(-.00119*max(0.,length(view)-61.)));
        float depth=dz/max(.48,abs((mat3(viewMatrix)*normalize(view)).z));
        gl_FragColor=vec4(radiance,1.-exp(-f.r*${extinction}*depth));
      }`
  })
  const points=[],indices=[]
  for(let i=0;i<count;i++){
    const z=2*(i+.5)/count-1,j=4*i
    points.push(-1,-1,z,1,-1,z,1,1,z,-1,1,z)
    indices.push(j,j+1,j+2,j,j+2,j+3)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.setIndex(indices)
  const center=u.ashSpan.value.clone().multiplyScalar(.5).add(u.ashBase.value)
  geometry.boundingSphere=new T.Sphere(center,u.ashSpan.value.length()*.5)
  const mesh=new T.Mesh(geometry,material)
  mesh.onBeforeRender=(_renderer,_scene,camera)=>{material.uniforms.mainView.value=camera===dust.primary}
  mesh.name='Rolling dust'
  mesh.renderOrder=2
  return mesh
}
