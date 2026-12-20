import * as T from 'three'
import {seeded} from './structure.js'
import {LIGHT} from './bake-layout.js'
import {leadIn,rigidFPS,towerZ} from './fracture-plan.js'

// These chips are much smaller than the load-bearing rigid bodies. Solve
// motion with linear drag in closed form so seeking cannot alter the spray.
const ballistic=/*glsl*/`
  attribute vec4 source,launch,spin;
  uniform float age;
  vec3 path(float dt,out vec3 velocity){
    vec3 terminal=vec3(3.45,-9.81/launch.w,.645);
    float fall=exp(-dt*launch.w);
    velocity=mix(terminal,launch.xyz,fall);
    return source.xyz+terminal*dt+(launch.xyz-terminal)*((1.-fall)/launch.w);
  }
  vec3 turn(vec3 p,float theta){
    float c=cos(theta);
    return p*c+cross(spin.xyz,p)*sin(theta)+spin.xyz*dot(spin.xyz,p)*(1.-c);
  }
`
const shardVertex=/*glsl*/`
  ${ballistic}
  attribute vec3 finish;
  varying vec3 n,p;
  varying vec2 pane;
  void main(){
    float t=age-source.w;
    if(t<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 velocity;
    vec3 center=path(t,velocity);
    if(center.y<-4.9){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=finish.z+spin.w*(1.-exp(-.22*t))/.22;
    float life=smoothstep(-4.8,-3.9,center.y)*smoothstep(0.,.067,t);
    p=(modelMatrix*vec4(center+turn(position,angle)*life,1.)).xyz;
    n=mat3(modelMatrix)*turn(normal,angle);
    pane=finish.xy;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`

const shardPixel=/*glsl*/`
  uniform vec4 sky,strike;
  uniform vec3 keyDir;
  varying vec3 n,p;
  varying vec2 pane;
  void main(){
    vec3 v=normalize(cameraPosition-p);
    vec3 N=normalize(n);
    if(dot(v,N)<0.)N=-N;
    vec3 away=reflect(-v,N);
    vec3 delta=p-strike.xyz;
    float flash=strike.w/(1.+.0044*dot(delta,delta));
    vec3 overcast=mix(vec3(.23,.29,.43),vec3(.019,.045,.091),sky.x);
    vec3 warm=vec3(.95,.493,.189)*sky.w;
    vec3 rim=vec3(1.05,.304,.059)*flash;
    vec3 cool=overcast*mix(.21,1.,smoothstep(-.23,.61,N.y));
    vec3 light=cool+warm*max(0.,dot(N,keyDir))+rim;
    vec3 concrete=mix(vec3(.048,.046,.042),vec3(.39,.34,.31),pane.y);
    vec3 glass=overcast*mix(.19,1.39,smoothstep(-.24,.42,away.y));
    float reflected=pow(max(0.,dot(keyDir,away)),14.);
    float edge=pow(1.-max(0.,dot(v,N)),3.);
    glass+=warm*reflected*1.18+rim*.37;
    vec3 surface=mix(light*concrete,glass*(.41+.42*edge+.3*pane.y),pane.x);
    float air=exp(-max(0.,distance(cameraPosition,p)-56.)*.00151);
    gl_FragColor=vec4(mix(mix(vec3(.211,.18,.174),vec3(.012,.025,.047),sky.x),surface,air),1.);
  }`

const sparkVertex=/*glsl*/`
  ${ballistic}
  uniform vec4 viewport;
  varying float life;
  varying vec2 coord;
  void main(){
    float t=age-source.w;
    if(t<0.||t>=spin.w){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 velocity;
    vec3 positionNow=path(t,velocity);
    vec3 center=(modelViewMatrix*vec4(positionNow,1.)).xyz;
    vec3 speed=mat3(modelViewMatrix)*velocity;
    vec2 along=speed.xy/max(.0001,length(speed.xy));
    vec2 tangent=vec2(-along.y,along.x);
    float px=max(.002,-2.*center.z/(viewport.w*projectionMatrix[1][1]));
    float r=max(spin.y,px*1.41);
    float lengthStreak=spin.z*length(speed.xy);
    float fade=smoothstep(0.,.035,t)*(1.-smoothstep(spin.w*.31,spin.w,t));
    life=fade*min(1.,spin.y/r)*min(1.,lengthStreak/r);
    coord=position.xy;
    center.xy+=along*(coord.x*max(lengthStreak,r))+tangent*(coord.y*r);
    gl_Position=projectionMatrix*vec4(center,1.);
  }`

const sparkPixel=/*glsl*/`
  varying float life;
  varying vec2 coord;
  void main(){
    float fall=max(0.,1.-dot(coord,coord));
    vec3 colour=mix(vec3(2.91,.42,.079),vec3(9.4,4.2,.79),life*fall);
    gl_FragColor=vec4(colour,life*fall*fall);
  }`

function fragments(plan,event,rand,compact,sparks){
  const pos=[],src=[],impulse=[],spin=[],finish=[]
  const axis=new T.Vector3()
  const total=sparks?(compact?59:143):(compact?178:437)
  const targets=plan.parts.filter(p=>p.kind==='slab'||p.kind==='wall')
  const point=(p,l,v,r,c)=>{
    pos.push(...p);src.push(...l);impulse.push(...v);spin.push(...r)
    if(!sparks)finish.push(...c)
  }
  for(let i=0;i<total;i++){
    const part=targets[Math.floor((1-rand()**1.42)*targets.length)%targets.length]
    const pane=part.kind==='wall'
    const [x,y,z]=part.center
    const upper=sparks&&i%4>0
    const t=upper?rand()**2*.79:(part.phase-leadIn)/rigidFPS+rand()*.209
    const origin=upper?[-7.8*event.side+(rand()-.5)*10,event.h-12*t,event.z-towerZ-5.44+rand()*3,t]:
      [x+(rand()-.5)*(pane&&part.side%2?0:4.4),y,z+(rand()-.5)*(pane&&part.side%2===0?0:4.7),t]
    const theta=Math.atan2(origin[2],origin[0])+2.1*(rand()-.5)
    const s=sparks?7+rand()*27:2.3+(pane?17:10)*rand()
    const velocity=[Math.cos(theta)*s,rand()*(sparks?22:15)-5,Math.sin(theta)*s,sparks?.79:pane?.376:.173]
    if(sparks){
      const r=[0,.046+rand()*.058,.011+.016*rand(),.61+rand()*1.38]
      for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])point([u,v,0],origin,velocity,r)
      continue
    }
    axis.set(rand()-.5,rand()-.5,rand()-.5).normalize()
    const r=[axis.x,axis.y,axis.z,2.41+rand()*8.4]
    const colour=[Number(pane),rand(),rand()*6.28]
    const emit=p=>point(p,origin,velocity,r,colour)
    // Radial fracture, sheared rim and an irregular fresh cross section.
    const size=.16+rand()**2*(pane?.81:.58)
    const w=.28+.68*rand(),thickness=pane?.021:.18+rand()*.29
    const front=[],back=[]
    const sides=3+Math.floor(rand()*(pane?3:5))
    for(let j=0;j<sides;j++){
      const a=(j+rand()*.57)*6.283185/sides,k=size*(.71+.47*rand())
      const u=k*w*Math.cos(a),v=k*Math.sin(a),d=k*thickness
      front.push([u,v,d*.52])
      back.push([u+d*.35,v-d*.19,-d*.37])
    }
    for(let j=0;j<sides;j++){
      const k=(j+1)%sides
      emit(front[j]);emit(front[k]);emit([0,0,size*thickness*.66])
      emit(back[k]);emit(back[j]);emit([0,0,-size*thickness*.54])
      if(!pane){
        emit(back[j]);emit(back[k]);emit(front[k])
        emit(front[j]);emit(back[j]);emit(front[k])
      }
    }
  }
  const geo=new T.BufferGeometry()
  const upload=(key,list,n)=>geo.setAttribute(key,new T.Float32BufferAttribute(list,n))
  upload('position',pos,3);upload('source',src,4);upload('launch',impulse,4);upload('spin',spin,4)
  if(!sparks){upload('finish',finish,3);geo.computeVertexNormals()}
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,30,0),117)
  return geo
}

export function spray(root,event,plan,weather,compact){
  const age={value:-1}
  const viewport={value:new T.Vector4(0,0,1,1)}
  const rand=seeded(7335+event.side)
  const material=new T.ShaderMaterial({
    name:'Glass and aggregate',vertexShader:shardVertex,fragmentShader:shardPixel,side:T.DoubleSide,
    uniforms:{age,sky:weather.uniform,strike:{value:event.flash},keyDir:{value:new T.Vector3(...LIGHT.sun).normalize()}}
  })
  const lit=new T.ShaderMaterial({
    name:'Weld flash and embers',vertexShader:sparkVertex,fragmentShader:sparkPixel,
    uniforms:{age,viewport},transparent:true,depthWrite:false,blending:T.AdditiveBlending
  })
  lit.onBeforeRender=renderer=>renderer.getCurrentViewport(viewport.value)
  const chips=new T.Mesh(fragments(plan,event,rand,compact,false),material)
  const sparks=new T.Mesh(fragments(plan,event,rand,compact,true),lit)
  chips.name='Facade fragments'
  sparks.name='Metal spray'
  chips.position.z=sparks.position.z=towerZ-event.z
  root.add(chips,sparks)
  return t=>{
    chips.visible=t>-.1&&t<8.4
    sparks.visible=t>-.1&&t<4.26
    age.value=chips.visible?t:-1
  }
}
