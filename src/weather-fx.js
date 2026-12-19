import * as T from 'three'
import {AIR,LIGHT} from './bake-layout.js'
import {seeded} from './structure.js'

const {side,lo,hi}=LIGHT.hall
// Particles live in a repeating world volume. Moving the camera wraps only
// those particles which are already beyond the faded outer edge.
const shared=`
  precision highp sampler3D;
  uniform sampler3D grid;
  uniform float time,night,electric,rain;
  uniform vec3 base,span,velocity;
  uniform vec4 driver;
  varying vec4 tint;
  vec3 localLight(vec3 p){
    vec3 lamps=textureLod(grid,(p-base)/span,0.).rgb;
    vec2 offset=p.xz-driver.xy;
    float z=dot(offset,vec2(-driver.w,-driver.z))-2.;
    vec3 beam=vec3(0.);
    if(z>0. && z<20.){
      float x=dot(offset,vec2(driver.z,-driver.w));
      float d=length(vec2(x,(p.y-.67)*3.7))/(1.+z*.48);
      beam=vec3(1.,.72,.45)*2.5*(1.-smoothstep(.3,1.,d))*(1.-smoothstep(8.,20.,z));
    }
    return 2.4*lamps*lamps*electric+beam;
  }
`

function downpour(uniforms,n,r){
  const plane=new T.PlaneGeometry(1,1)
  const geometry=new T.InstancedBufferGeometry()
  geometry.index=plane.index
  geometry.setAttribute('position',plane.attributes.position)
  geometry.setAttribute('sampleOffset',new T.InstancedBufferAttribute(Float32Array.from({length:n*4},r),4))
  geometry.instanceCount=n
  const material=new T.ShaderMaterial({
    name:'World rain streaks',uniforms,depthWrite:false,blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,
    vertexShader:shared+`
      attribute vec4 sampleOffset;
      varying vec2 loc;
      void main(){
        loc=position.xy;
        vec3 size=vec3(50.,16.,50.);
        vec3 fall=vec3(-1.72,-13.7-6.2*sampleOffset.w,.93);
        vec3 center=vec3(cameraPosition.x,6.,cameraPosition.z);
        vec3 p=mod(sampleOffset.xyz*size+fall*time-center+.5*size,size)-.5*size+center;
        float d=length(p-cameraPosition);
        bool covered=abs(p.x)<${side} && p.z>${lo}. && p.z<${hi}. && p.y<14.;
        if(covered||d>25.||d<.38||p.y<.04){
          tint=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);return;
        }
        vec3 dir=mat3(viewMatrix)*(fall-velocity);
        vec4 mid=viewMatrix*vec4(p,1.);
        vec2 streak=dir.xy*mid.z-mid.xy*dir.z;
        vec2 right=normalize(vec2(streak.y,-streak.x)+vec2(1e-6));
        vec4 q=mid;
        q.xyz+=dir*(loc.y*(.0085+.006*sampleOffset.w));
        q.xy+=right*loc.x*max(.007,d*.00105);
        gl_Position=projectionMatrix*q;
        vec3 c=vec3(.27,.36,.446)+localLight(p);
        float fade=smoothstep(.42,2.,d)*(1.-smoothstep(10.,25.,d))*rain;
        tint=vec4(c,(.065+.23*sampleOffset.w)*fade);
      }`,
    fragmentShader:`
      varying vec4 tint;
      varying vec2 loc;
      void main(){
        float falloff=(1.-4.*loc.x*loc.x)*(1.-4.*loc.y*loc.y);
        gl_FragColor=vec4(tint.rgb,tint.a*falloff);
      }`
  })
  material.forceSinglePass=true
  return new T.Mesh(geometry,material)
}

function suspendedDust(uniforms,n,r){
  const geometry=new T.BufferGeometry()
  const points=[]
  for(let i=0;i<n;i++)points.push((r()-.5)*26,.12+r()**1.45*11,lo+r()*(hi-lo))
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  const material=new T.ShaderMaterial({
    name:'Airborne dust in light shafts',uniforms,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
    vertexShader:shared+`
      #include <packing>
      uniform sampler2D shadows;
      uniform mat4 worldToSun;
      uniform float sunlight;
      void main(){
        float t=.25*time+position.z*4.;
        vec3 p=position+.41*vec3(sin(1.4*t+position.y),.64*cos(1.3*t),cos(t+position.x));
        float d=distance(p,cameraPosition);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp((5.+4.*sin(position.z))/max(.2,d),1.,5.);
        vec3 coord=(worldToSun*vec4(p,1.)).xyz;
        float depth=unpackRGBAToDepth(textureLod(shadows,coord.xy,0.));
        float light=step(coord.z-.000048,depth)*sunlight;
        float fade=smoothstep(.3,1.3,d)*(1.-smoothstep(6.,18.,d));
        tint=vec4(light*vec3(2.6,1.76,.88)+localLight(p)*.79,.36*fade);
      }`,
    fragmentShader:`
      varying vec4 tint;
      void main(){
        vec2 a=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(tint.rgb,tint.a*max(0.,1.-dot(a,a)));
      }`
  })
  return new T.Points(geometry,material)
}

export function weatherEffects(scene,camera,small,volume,key){
  const r=seeded(42995)
  const u={time:{value:0},driver:{value:new T.Vector4()},velocity:{value:new T.Vector3()},
    grid:{value:volume},base:{value:new T.Vector3(...AIR.base)},span:{value:new T.Vector3(...AIR.span)},
    shadows:{value:null},worldToSun:{value:key.shadow.matrix},sunlight:{value:1},
    rain:{value:0},night:{value:0},electric:{value:1}}
  const rain=downpour(u,small?5300:14400,r),dust=suspendedDust(u,small?3600:12900,r)
  camera.layers.enable(1)
  for(const mesh of [dust,rain]){
    mesh.frustumCulled=false
    mesh.layers.set(1)
    mesh.renderOrder=5
    scene.add(mesh)
  }
  dust.onBeforeRender=()=>{u.shadows.value=key.shadow.map?.texture||null}
  return (car,t,weather)=>{
    u.time.value=t
    u.driver.value.set(car.x,car.z,Math.cos(car.heading),Math.sin(car.heading))
    u.velocity.value.set(car.vx,0,car.vz)
    u.rain.value=weather.rain
    u.night.value=weather.night
    u.sunlight.value=weather.sun
    u.electric.value=weather.electric
    rain.visible=weather.rain>.003
    dust.visible=Math.abs(car.x)<36&&car.z>lo-24&&car.z<hi+24
  }
}
