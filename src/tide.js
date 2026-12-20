import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {seeded} from './structure.js'
import {addTug,seaLevel} from './tug.js'
import {splashWaves,wavelets} from './breaker.js'
import {wavePhase} from './swell.js'

const channelLayer=7
let surface
// Two independent directional spectra. Integer spatial harmonics are
// exactly periodic at the wrap boundary, even after linear mip filtering.
export function waveSlopes(){
  if(surface)return surface
  const rand=seeded(4583),n=256
  const samples=new Float32Array(n*n*4),sines=new Float32Array(n)
  for(let i=0;i<n;i++)sines[i]=Math.sin(2*Math.PI*i/n)
  for(let i=0;i<68;i++){
    const phi=.34+rand()*.91-rand()*.91+(i%2)*1.38
    const k=3+Math.pow(rand(),1.85)*67
    const a=Math.round(Math.cos(phi)*k),b=Math.round(Math.sin(phi)*k),phase=Math.floor(n*rand())
    const amplitude=.114/(1+k*.018)
    for(let z=0;z<n;z++)for(let x=0;x<n;x++){
      const base=(z*n+x)*4+(i%2)*2
      const f=sines[(phase+a*x+b*z)&255]*amplitude/k
      samples[base]+=a*f;samples[base+1]+=b*f
    }
  }
  const image=Uint8Array.from(samples,x=>Math.round(T.MathUtils.clamp(127.5+147*x,0,255)))
  const map=new T.DataTexture(image,n,n,T.RGBAFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return surface=map
}

// Keep a Lagrangian coordinate for the normal and fade out geometry
// whose wavelength the local mesh spacing cannot represent.
const displacement=wavePhase+/* glsl */`
  uniform float segments;
  varying vec2 rest;
  uniform vec4 conditions;
  uniform mat4 textureMatrix;
  uniform bool portView;
  varying vec3 point;
  varying vec4 uvFlat;
  void main(){
    vec2 cell=position.xy;
    vec2 r=cell*cell;
    vec2 stillWater=cell*(42.+1564.*r*r*r)+vec2(cameraPosition.x,-cameraPosition.z);
    rest=vec2(stillWater.x,-stillWater.y);
    vec3 p=vec3(stillWater,0.);
    if(portView){
      vec2 spacing=(42.+10948.*r*r*r)*(2./segments);
      vec4 width=max(spacing.x*abs(waveX),spacing.y*abs(waveZ));
      vec4 a=swell(rest);
      vec4 h=(.69+.57*conditions.y)*height*(1.-smoothstep(vec4(.19),vec4(.48),width/waveLength));
      vec4 q=h*orbit*cos(a);
      p+=vec3(dot(q,waveX),-dot(q,waveZ),dot(h,sin(a)));
    }
    uvFlat=textureMatrix*vec4(p.xy,0.,1.);
    point=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }
`
const surfaceShader=wavePhase+/* glsl */`
  varying vec2 rest;
  varying vec3 point;
  varying vec4 uvFlat;
  uniform vec4 tow,wash[7];
  uniform mat4 textureMatrix;
  uniform sampler2D port,spectrum;
  uniform bool portView;
  uniform float sharpness;
  ${splashWaves}
  float bank(vec2 p,vec4 limits){
    vec2 d=max(limits.xy-p,p-limits.zw);
    return length(max(d,0.))+min(0.,max(d.x,d.y));
  }
  float coast(vec2 p){
    float m=min(p.y+290.,342.-p.y);
    m=min(m,p.x+475.);
    m=min(m,516.-p.x);
    m=min(m,bank(p,vec4(66.,-122.,438.,339.)));
    m=min(m,bank(p,vec4(-254.,-68.,-64.,148.)));
    m=min(m,bank(p,vec4(29.,-108.,57.,78.)));
    m=min(m,bank(vec2(p.x,abs(p.y+205.)),vec4(404.,76.35,430.,84.65)));
    return max(0.,m);
  }
  // Width, travelled distance, shortest distance to the hull. Include the
  // curving Kelvin arms and the narrow aerated path left by the screws.
  vec3 wake(vec2 p,float grain,float footprint){
    if(length(p-tow.xy)>96.)return vec3(0.);
    vec2 offset=p-tow.xy;
    float along=dot(offset,tow.zw);
    float abeam=abs(dot(offset,vec2(tow.w,-tow.z)));
    float bow=length(vec2(abeam*.96,max(0.,along+2.)*.37))-4.8;
    float swellArm=abs(abeam-.326*(12.4-along));
    float foam=0.;
    float r=100.,progress=0.;
    for(int j=0;j<6;j++){
      vec2 a=wash[j].xy-wash[j].zw*11.2;
      vec2 b=wash[j+1].xy-wash[j+1].zw*11.2;
      vec2 ab=b-a;
      float k=clamp(dot(p-a,ab)/max(.1,dot(ab,ab)),0.,1.);
      float d=length(p-a-k*ab);
      if(d<r){r=d;progress=(float(j)+k)/6.;}
    }
    float turbulence=grain*1.93-.87;
    float life=1.-smoothstep(.23,1.,progress);
    float churn=(1.-smoothstep(.64,4.82+5.84*progress+footprint,r+turbulence*2.3))*life;
    float V=(1.-smoothstep(.17,1.59+footprint,swellArm+turbulence))*
      smoothstep(-65.,-6.,along)*(1.-smoothstep(11.,14.,along));
    float rim=(1.-smoothstep(.15,1.7+footprint,abs(bow)+turbulence))*smoothstep(-14.,-8.,along);
    float lee=(1.-smoothstep(-.9,3.,bow))*smoothstep(-20.,-9.,along);
    foam=(churn*.81+V*.64+rim*.91)*smoothstep(.257,.73,grain);
    return vec3(clamp(foam,0.,1.),churn+V,lee);
  }
  void main(){
    vec3 ray=point-cameraPosition;
    float range=length(ray);
    ray/=range;
    vec2 p=point.xz;
    vec4 a=swell(rest);
    vec4 dx=dFdx(a),dy=dFdy(a);
    vec4 pass=1.-smoothstep(vec4(1.),vec4(5.),abs(dx)+abs(dy));
    vec4 amp=height*waveK*pass*(.69+.57*conditions.y);
    vec4 s=cos(a)*amp;
    // Solve the two tangents of the parametric surface for the world
    // space gradient. The horizontal drift sharpens the crests.
    vec4 curvature=orbit*sin(a)*amp;
    vec2 d=vec2(dot(s,waveX),dot(s,waveZ));
    float xx=1.-dot(curvature,waveX*waveX),zz=1.-dot(curvature,waveZ*waveZ);
    float xz=dot(curvature,waveX*waveZ);
    vec2 slope=mat2(zz,xz,xz,xx)*d/max(.5,xx*zz-xz*xz);
    vec2 q=p+vec2(time*-.58,time*-.14);
    vec4 broad=texture2D(spectrum,q*.037);
    vec4 fine=texture2D(spectrum,(p+vec2(.16,-.28)*time)*.151);
    vec2 chop=broad.xy+fine.zw-.999;
    vec2 ripple=fine.xy+broad.zw-.999;
    float grain=clamp(.36*broad.x+.26*broad.w+.38*fine.y,0.,1.);
    float shore=coast(p);
    float footprint=min(length(dFdx(point)),length(dFdy(point)));
    vec3 trail=wake(p,grain,footprint);
    breaker(slope,trail,p,footprint,grain);
    float wind=.86+.44*conditions.y;
    slope+=wind*(.63+trail.y)*(.092*chop+.064*ripple);
    // Short waves returning from harbour walls interfere with the incoming
    // swell. Limit the return by distance, footprint and incident height.
    float shorePass=1.-smoothstep(.44,2.6,max(length(dFdx(point)),length(dFdy(point))));
    float runup=0.;
    if(shore<11.&&shorePass>.0){
      vec2 g=vec2(coast(p+vec2(.18,0.))-coast(p-vec2(.18,0.)),
        coast(p+vec2(0.,.18))-coast(p-vec2(0.,.18)));
      vec2 normal=g/max(.01,length(g));
      float phase=shore*1.15-3.36*time+dot(p-.53*shore*normal,vec2(.29,.11));
      float returnWave=exp(-.27*shore)*shorePass*(1.-smoothstep(7.,11.,shore));
      float crest=sin(phase)*.5+dot(sin(a),pass*vec4(.22,.15,.09,.04));
      slope+=normal*returnWave*(.047*cos(phase)+.019*cos(2.31*phase));
      runup=returnWave*smoothstep(-.26,.62,crest);
    }
    vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 R=reflect(ray,N);
    float fresnel=.023+.95*pow(1.-clamp(dot(-ray,N),0.,1.),5.);
    vec3 env=sky(R);
    vec3 image=env;
    if(portView){
      vec2 stillWater=uvFlat.xy/max(.0001,uvFlat.w);
      vec4 tilted=textureMatrix*vec4(R.x,-R.z,R.y,0.);
      vec2 warp=tilted.xy/max(.001,tilted.w)-stillWater;
      // A harbour wall very close to the reflected point has little parallax.
      // Limit the displacement before the horizon and screen-edge transitions.
      float travel=mix(.19,.83,smoothstep(.3,64.,shore));
      vec2 v=stillWater+clamp(warp,vec2(-.064,-.108),vec2(.064,.108))*travel;
      vec2 border=min(v,1.-v);
      float good=smoothstep(.002,.045,min(border.x,border.y));
      float scattering=1.-dot(pass,vec4(.25));
      float lod=clamp(sharpness+wind*.29+.51*grain+1.01*scattering+.77*trail.y,.68,3.79);
      vec2 stepY=vec2(.00013,.00146+.0034*scattering+.0021*trail.y);
      vec3 detail=textureLod(port,v,lod).rgb*.46;
      detail+=.27*(textureLod(port,v-stepY,lod+.36).rgb+textureLod(port,v+stepY,lod+.36).rgb);
      image=mix(env,detail,good);
    }
    float shade=1.-exp(-shore*.061);
    vec3 scatter=mix(vec3(.011,.046,.061),vec3(.002,.009,.017),conditions.x);
    scatter*=.32+.68*shade;
    vec3 c=mix(scatter,image,.235+.72*fresnel);
    c*=mix(.46,1.,smoothstep(.0,7.,shore))*(1.-.42*trail.z);
    float foam=(1.-smoothstep(.22,1.41+runup,shore+grain*.88))*(.42+runup*.57)+trail.x;
    vec3 light=mix(vec3(.53,.61,.653),vec3(.052,.088,.118),conditions.x);
    c=mix(c,light,clamp(foam*(.44+.62*grain),0.,.92));
    // Grazing glints are broad highlights filtered by the unresolved waves.
    float sigma=.0089+.022*conditions.y+.009*(1.-pass.z);
    float lobe=clamp(dot(R,sun),0.,1.);
    float glint=exp((lobe-1.)/sigma);
    float visibility=smoothstep(.092,.51,dot(image,vec3(.51,.36,.13)));
    c+=vec3(.57,.294,.093)*conditions.w*glint*visibility*(.49+grain);
    float mist=1.-exp(-max(0.,range-97.)*(.00084+.00059*conditions.y));
    vec3 haze=mix(vec3(.193,.177,.209),vec3(.015,.029,.051),conditions.x);
    gl_FragColor=vec4(mix(c,haze,mist),1.);
  }
`

export function createTide(scene,base,sky,small){
  const n=small?82:148
  const mesh=new Reflector(new T.PlaneGeometry(2,2,n,n),{textureWidth:640,textureHeight:360,multisample:0,clipBias:.0002})
  mesh.name='Tide / tidal channel'
  mesh.frustumCulled=false
  mesh.renderOrder=1
  mesh.rotation.x=-Math.PI*.5
  mesh.position.y=seaLevel
  mesh.camera.layers.set(channelLayer)
  const {textureMatrix,tDiffuse}=mesh.material.uniforms
  const mirror=mesh.getRenderTarget()
  mirror.texture.minFilter=T.LinearMipmapLinearFilter
  mirror.texture.generateMipmaps=true
  mirror.texture.name='Waterfront reflection'
  const tug=addTug(scene),entries=wavelets()
  const active={value:false},sharpness={value:.27}
  const reflect=mesh.onBeforeRender
  mesh.material.dispose()
  mesh.material=new T.ShaderMaterial({
    name:'Tide / wind waves and wake',
    uniforms:{...base,segments:{value:n},textureMatrix,port:tDiffuse,spectrum:{value:waveSlopes()},tow:{value:tug.tow},
      wash:{value:tug.trail},entries:{value:entries},sharpness,portView:active},
    vertexShader:displacement,fragmentShader:sky+surfaceShader
  })
  scene.add(mesh)
  let main
  mesh.onBeforeRender=function(renderer,world,camera){
    active.value=camera===main&&camera.position.y>seaLevel+.1
    if(!active.value)return
    // The virtual camera has its own height, clipping plane, layer mask and
    // target. Never update it for a car probe, road mirror or rear mirror.
    const p=camera.projectionMatrix.elements,x=p[8],y=p[9]
    p[8]=p[9]=0
    try{reflect.call(mesh,renderer,world,camera)}
    finally{p[8]=x;p[9]=y}
  }
  function bind(camera,type){
    main=camera
    mirror.texture.type=type
    scene.traverse(object=>{
      if(object.isReflector||object===mesh||object.userData.foliage)return
      if(object.isLight||object.isMesh||object.isPoints)object.layers.enable(channelLayer)
    })
  }
  function resize(w,h,high){
    const scale=Math.min(small?.34:high?.535:.39,Math.sqrt((high?634880:251904)/(w*h)))
    const width=Math.max(2,Math.round(w*scale))
    mirror.setSize(width,Math.max(2,Math.round(h*scale)))
    sharpness.value=clampFloor(width)
  }
  return {tug,entries,bind,resize,mesh,mirror,update:t=>tug.cruise(t,base.conditions?.value.y??0)}
}
const clampFloor=w=>Math.max(.12,.37+Math.log2(w/960))
