import * as T from 'three'
import {lights} from './gt500.js'
import {AIR,LIGHT} from './bake-layout.js'
import {seeded} from './structure.js'
import {sun} from './light.js'
import {ashMarch} from './ash.js'

export const screenVertex=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`
export function lightVolume(bytes){
  const [w,h,d]=AIR.shape
  if(bytes.byteLength!==w*h*d*4)throw new Error('Неполная карта объёмного света')
  const t=new T.Data3DTexture(new Uint8Array(bytes),w,h,d)
  t.magFilter=t.minFilter=T.LinearFilter
  t.needsUpdate=true
  return t
}

function noise(){
  const seed=seeded(7351)
  const data=Uint8Array.from({length:32**3},()=>Math.floor(seed()*256))
  const t=new T.Data3DTexture(data,32,32,32)
  t.format=T.RedFormat
  t.magFilter=t.minFilter=T.LinearFilter
  t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
  t.needsUpdate=true
  return t
}

// A compact periodic field of folded eddies. The first channel erodes
// density, the others move samples inside the macroscopic parcel field.
// Precompute once rather than evaluating five octaves at every march step.
let turbulent
function vortices(){
  if(turbulent)return turbulent
  const rand=seeded(2104),n=64,values=new Float32Array(n**3)
  for(const [k,gain] of [[4,.49],[8,.36],[16,.265],[32,.161],[64,.099]]){
    const field=Float32Array.from({length:k**3},()=>rand()-.5)
    const curve=i=>i*i*(3-2*i)
    for(let z=0,j=0;z<n;z++){
      const zz=z*k/n,p=Math.floor(zz),a=p*k*k,b=(p+1)%k*k*k,f=curve(zz-p)
      for(let y=0;y<n;y++){
        const yy=y*k/n,q=Math.floor(yy),c=q*k,d=(q+1)%k*k,g=curve(yy-q)
        for(let x=0;x<n;x++,j++){
          const xx=x*k/n,l=Math.floor(xx),r=(l+1)%k,h=curve(xx-l)
          const u=(field[a+c+l]*(1-h)+field[a+c+r]*h)*(1-g)+(field[a+d+l]*(1-h)+field[a+d+r]*h)*g
          const v=(field[b+c+l]*(1-h)+field[b+c+r]*h)*(1-g)+(field[b+d+l]*(1-h)+field[b+d+r]*h)*g
          values[j]+=gain*(u*(1-f)+v*f)
        }
      }
    }
  }
  const bytes=new Uint8Array(4*values.length)
  for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){
    const encode=f=>Math.min(255,Math.max(0,Math.round(127.5+377*f)))
    bytes[4*i]=encode(values[i])
    bytes[4*i+1]=encode(values[(i+97311)%values.length])
    bytes[4*i+2]=encode(values[z+n*(x+n*y)])
    bytes[4*i+3]=encode(values[(y+n*(z+n*x)+67191)%values.length])
  }
  const t=new T.Data3DTexture(bytes,n,n,n)
  t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
  t.needsUpdate=true
  return turbulent=t
}

// Avoid bright veils around the silhouette. Use the same depth samples the
// neighbouring low-resolution pixels used to terminate their rays.
export const upsample=`
  uniform sampler2D fogLight;
  uniform vec2 volumeSize;
  uniform bool ashLive;
  vec4 gatherAir(vec2 uv,float z){
    vec2 pixel=uv*volumeSize-.5;
    vec2 base=floor(pixel+.5);
    vec4 acc=vec4(0.);
    float sum=0.;
    for(int i=0;i<9;i++){
      vec2 d=vec2(float(i%3),float(i/3))-1.;
      vec2 diff=base+d-pixel;
      vec2 p=(base+d+.5)/volumeSize;
      float z2=linearZ(p);
      float distanceError=abs(min(z2,62.)-min(z,62.));
      if(ashLive)distanceError+=min(48.,abs(max(z2,62.)-max(z,62.))/16.);
      float w=exp(-1.08*dot(diff,diff))/(1.+distanceError*distanceError*6.);
      acc+=w*texture2D(fogLight,p);
      sum+=w;
    }
    return acc/max(sum,.000000001);
  }
`

const {lo,hi,side}=LIGHT.hall
// Single scattering, accumulated front to back. The light volume stores
// static lighting (RGB) and distant solar visibility (A). Nearby sun shadows
// include the moving car. Headlamp cones are evaluated in car space.
const shader=`
  #include <packing>
  precision highp sampler3D;
  uniform sampler3D scatterVolume,noiseTex;
  uniform sampler3D wheelMist,eddyTex;
  uniform bool mistActive;
  uniform vec3 mistOrigin;
  uniform vec4 secondMotor;
  uniform vec2 rearPower;
  uniform sampler2D depthTex,sunDepth;
  uniform mat4 rayBasis,sunMatrix;
  uniform vec3 eye,sun,extent,origin;
  uniform vec4 motor,conditions;
  uniform float electric,time,sampleShift;
  uniform int slices;
  varying vec2 st;
  float phase(float cosTheta,float g) {
    float d=1.+g*g-2.*g*cosTheta;
    return .07957747*(1.-g*g)/(d*sqrt(d));
  }
  ${ashMarch}
  float visibility(vec3 coord,float farVisibility){
    vec3 limit=.5-abs(coord-.5);
    float edge=min(min(limit.x,limit.y),limit.z);
    if(edge<=0.)return farVisibility;
    float z=unpackRGBAToDepth(textureLod(sunDepth,coord.xy,0.));
    return mix(farVisibility,smoothstep(coord.z-.000132,coord.z+.000039,z),smoothstep(0.,.036,edge));
  }
  vec3 headlights(vec3 p,vec4 pose){
    vec2 r=p.xz-pose.xy;
    float z=dot(r,vec2(-pose.w,-pose.z))${lights.front[2]};
    if(z<.02 || z>37.)return vec3(0.);
    float x=abs(dot(r,vec2(pose.z,-pose.w)))-${lights.front[0]};
    float y=p.y-${lights.front[1]}+z*.0528;
    vec2 beam=vec2(x,y*2.72)/(.28+.47*z);
    float edge=1.-smoothstep(.13,1.,dot(beam,beam));
    float cut=1.-smoothstep(.11,.41,y/max(z,.3));
    return (vec3(16.2,17.4,18.)/(.48+z*z))*edge*cut*(1.-smoothstep(18.,37.,z));
  }
  float taillights(vec3 p,vec4 pose){
    vec2 r=p.xz-pose.xy;
    float z=dot(r,pose.wz)-${lights.rear[2]};
    float x=abs(dot(r,vec2(pose.z,-pose.w)))-${lights.rear[0]};
    vec3 d=vec3(x,p.y-${lights.rear[1]},z);
    return smoothstep(-.23,.09,z)/(1.+6.7*dot(d,d));
  }
  void main(){
    float depth=texture2D(depthTex,st).r;
    vec4 endpoint=rayBasis*vec4(st*2.-1.,2.*depth-1.,1.);
    vec3 ray=endpoint.xyz/endpoint.w;
    float distanceToEye=length(ray);
    vec3 dir=ray/max(.001,distanceToEye);
    float lengthRay=min(62.,distanceToEye);
    float jitter=fract(sampleShift+52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 start=(sunMatrix*vec4(eye,1.)).xyz;
    vec3 sd=mat3(sunMatrix)*dir;
    vec3 key=vec3(8.6,4.48,1.85)*conditions.w*phase(dot(sun,dir),.59);
    vec3 smokeKey=vec3(8.6,4.48,1.85)*conditions.w*phase(dot(sun,dir),.28);
    vec3 sum=vec3(0.);
    float trans=1.;
    for(int i=0;i<64;i++){
      if(i>=slices||trans<.009)break;
      float base=float(i)/float(slices);
      float stepLen=lengthRay*(.21+.79*(2.*base+1./float(slices)))/float(slices);
      float travel=lengthRay*base*(.21+.79*base)+jitter*stepLen;
      vec3 p=eye+dir*travel;
      vec3 s=start+sd*travel;
      vec3 cell=(p-origin)/extent;
      vec4 grid=textureLod(scatterVolume,clamp(cell,vec3(.0),vec3(1.)),0.);
      float distant=mix(grid.a,1.,smoothstep(.85,1.2,cell.y));
      float inShed=step(abs(p.x),${side})*step(${lo}.,p.z)*step(p.z,${hi}.)*step(p.y,15.);
      float solar=conditions.w>.001?visibility(s,distant):0.;
      float h=clamp(1.06-p.y*.039,.14,1.);
      float drifting=textureLod(noiseTex,p*.013+vec3(time*.0017,-time*.00055,0.),0.).r;
      // Moisture drifts up off the inlet, below the open steel roof.
      // Modulate extinction in world space so a camera pan cannot drag the
      // lit volume with it. Sun visibility still comes from the real trusses.
      vec2 port=abs((p.xz-vec2(-279.,285.))/vec2(86.,38.));
      float south=(1.-smoothstep(.67,1.05,max(port.x,port.y)))*(1.-smoothstep(4.,17.,p.y));
      float density=(.00086+.0011*conditions.y+inShed*.00382+south*.00204)*h*(.51+.98*drifting);
      vec3 ground=mix(vec3(.106,.133,.166),vec3(.014,.025,.044),conditions.x);
      vec3 incident=key*solar+ground*(1.-.74*inShed-.39*south);
      // A phase-averaged term for the many stationary lamps.
      incident+=grid.rgb*grid.rgb*electric*1.27324;
      if(p.y<4.4){
        vec3 beam=headlights(p,motor);
        if(rearPower.y>.0)beam+=headlights(p,secondMotor);
        incident+=beam*(.38+.62*conditions.x);
      }
      if(mistActive&&travel<30.){
        vec3 uvw=(p-mistOrigin)/vec3(32.,6.,32.);
        if(all(lessThan(abs(uvw-.5),vec3(.5)))){
          float sigma=textureLod(wheelMist,uvw,0.).r*4.;
          if(sigma>.001){
            // Coherent eddies ride the buoyant smoke. Broad clumps survive
            // the downsampled light pass even when the sun is behind them.
            vec3 flow=p-vec3(.76,.88,.213)*time;
            float plumeLod=clamp(log2(max(.5,stepLen*4.5)),.0,2.65);
            vec4 eddy=textureLod(eddyTex,flow*.176,plumeLod);
            vec3 curl=eddy.yzw-.5;
            float billow=textureLod(eddyTex,flow.zyx*.319+curl*.185,plumeLod+.34).r;
            float strength=smoothstep(.066,.68,p.y);
            vec3 fold=curl*vec3(.023,.109,.023)*strength;
            float wisps=textureLod(wheelMist,uvw+fold,.0).r*4.;
            // A denser core survives the wind. Stretch the perimeter into
            // thin breaks instead of modulating the entire plume equally.
            float cloud=.57*eddy.x+.43*billow;
            float edge=smoothstep(.238,.738,cloud);
            float continuity=smoothstep(.27,1.37,sigma);
            float erosion=mix(.058,1.91,edge);
            sigma=mix(sigma,wisps,.78)*smoothstep(.69,2.26,travel)*
              mix(erosion,.79+.47*cloud,continuity);
            vec3 ds=sun/vec3(32.,6.,32.);
            float optical=textureLod(wheelMist,uvw+.36*ds,0.).r*1.68+
              textureLod(wheelMist,uvw+.92*ds,0.).r*2.72+
              textureLod(wheelMist,uvw+1.91*ds,0.).r*5.36;
            float ceiling=textureLod(wheelMist,uvw+vec3(.0,.125,.0),0.).r;
            // Break up the shadow at the same scale as the illuminated rim.
            float shadow=exp(-min(6.,optical*(.47+1.17*edge)));
            float brake=taillights(p,motor)*rearPower.x;
            if(rearPower.y>.0)brake+=taillights(p,secondMotor)*rearPower.y;
            // Collimated sunlight is attenuated by the intervening smoke.
            // Keep a diffuse term in shadow, plus red scatter near the lamps.
            vec3 diffuse=(incident-key*solar+ground*vec3(.39,.51,.66))*exp(-1.94*ceiling);
            vec3 light=diffuse+smokeKey*solar*mix(.12,1.,shadow)+vec3(1.57,.047,.011)*brake;
            incident=mix(incident,light,sigma/(sigma+density));
            density+=sigma;
          }
        }
      }
      float atten=exp(-density*stepLen);
      sum+=incident*trans*(1.-atten)*.76;
      trans*=atten;
    }
    quarry(sum,trans,dir,distanceToEye,jitter);
    gl_FragColor=vec4(sum,trans);
  }
`

export function atmosphere(type,weather,key,depth,volume,mist,dust){
  const result=new T.WebGLRenderTarget(2,2,{type,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  const scene=new T.Scene()
  const u={
    eddyTex:{value:vortices()},depthTex:{value:depth},scatterVolume:{value:volume},noiseTex:{value:noise()},
    sunDepth:{value:null},sunMatrix:{value:key.shadow.matrix},eye:{value:new T.Vector3()},
    sun:{value:sun},origin:{value:new T.Vector3(...AIR.base)},extent:{value:new T.Vector3(...AIR.span)},
    rayBasis:{value:new T.Matrix4()},motor:{value:new T.Vector4()},electric:{value:1},
    conditions:weather.uniform,time:{value:0},slices:{value:32},sampleShift:{value:0},...mist.uniforms,...dust.uniforms
  }
  const material=new T.ShaderMaterial({
    name:'Sun shafts and local scattering',uniforms:u,depthWrite:false,depthTest:false,
    vertexShader:screenVertex,fragmentShader:shader
  })
  scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
  const dims=new T.Vector2()
  return {
    uniforms:{fogLight:{value:result.texture},volumeSize:{value:dims},ashLive:u.ashLive},
    resize(w,h,fine){
      const scale=fine?Math.min(.42,Math.sqrt(272000/(w*h))):.247
      dims.set(Math.ceil(w*scale),Math.ceil(h*scale))
      result.setSize(dims.x,dims.y)
      u.slices.value=fine?60:24
    },
    compute(renderer,camera,ortho,car,time,sample){
      u.time.value=time
      u.sampleShift.value=sample*.6180339887
      u.electric.value=weather.electric
      u.motor.value.set(car.x,car.z,Math.cos(car.heading),Math.sin(car.heading))
      u.sunDepth.value=key.shadow.map?.texture||null
      u.eye.value.setFromMatrixPosition(camera.matrixWorld)
      u.rayBasis.value.copy(camera.matrixWorld).setPosition(0,0,0).multiply(camera.projectionMatrixInverse)
      renderer.setRenderTarget(result)
      renderer.render(scene,ortho)
    }
  }
}
