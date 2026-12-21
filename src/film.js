import * as T from 'three'
import {windscreens} from './windscreen.js'
import {sun} from './light.js'
import {atmosphere,upsample,screenVertex} from './air.js'
import {rainOnGlass} from './cockpit.js'
import {defocus,jitterPhoto} from './photo.js'
import {sampleCount} from './quality.js'
import {gt500} from './vehicles.js'
import {rollingShutter,wheelExposure} from './rolling.js'
import {harbourMotion} from './harbour-motion.js'
import {BodyHistory,aaOptions,filterFor,displayFilter,jitterCamera,reprojection,temporalResolve} from './temporal.js'

function surface(name,uniforms,fragmentShader){
  const scene=new T.Scene()
  const material=new T.ShaderMaterial({
    name,uniforms,depthWrite:false,depthTest:false,vertexShader:screenVertex,fragmentShader
  })
  scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
  return scene
}

// Meter in log space to keep lamps and brake lights from dominating the shot.
// Both history buffers live on the GPU. No render-to-CPU readback in the loop.
function exposure(type,{frameTex,depthTex,sunScreen}){
  let previous=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  let current=previous.clone()
  const u={frameTex,depthTex,sunScreen,disk:{value:new T.Vector2()},
    previous:{value:null},delta:{value:0},first:{value:true}}
  const pass=surface('Eye adaptation',u,`
    varying vec2 st;
    uniform sampler2D frameTex,previous,depthTex;
    uniform vec3 sunScreen;
    uniform vec2 disk;
    uniform float delta;
    uniform bool first;
    // Integrate the apparent solar disk just once per frame. A bridge
    // cable can occlude a narrow strip without disabling all lens scatter.
    float visibleSun(){
      if(sunScreen.z<=0.)return 0.;
      float visibility=0.;
      vec2 d=vec2(1.,0.);
      for(int i=0;i<48;i++){
        vec2 p=sunScreen.xy+disk*d*sqrt((float(i)+.5)/48.);
        visibility+=smoothstep(.999999,1.,textureLod(depthTex,p,0.).r);
        d=mat2(-.737369,.67549,-.67549,-.737369)*d;
      }
      return visibility/48.;
    }
    void main(){
      float sum=0.,total=0.;
      for(int y=0;y<6;y++)for(int x=0;x<9;x++){
        vec2 p=(vec2(float(x),float(y))+st)/vec2(9.,6.);
        float w=1.-1.24*dot(p-.5,p-.5);
        vec3 c=textureLod(frameTex,p,5.4).rgb;
        float lum=dot(c,vec3(.2126,.7152,.0722));
        sum+=w*log2(.007+min(1.65,lum));total+=w;
      }
      float target=clamp(pow(.141/exp2(sum/total),.62),.78,2.65);
      vec2 prior=texture2D(previous,vec2(.5)).rg;
      float last=prior.r*4.;
      float adapt=1.-exp(-delta*(target<last?4.1:1.5));
      float gain=first?target:mix(last,target,adapt);
      float visibility=visibleSun();
      float solar=(first||delta<=0.)?visibility:mix(prior.g,visibility,1.-exp(-delta*37.));
      gl_FragColor=vec4(gain*.25,solar,0.,1.);
    }
  `)
  return function meter(renderer,ortho,dt,reset,camera){
    if(reset)u.first.value=true
    const projection=camera.projectionMatrix.elements
    u.disk.value.set(.00435*projection[0],.00435*projection[5])
    u.previous.value=previous.texture;u.delta.value=dt
    renderer.setRenderTarget(current)
    renderer.render(pass,ortho)
    u.first.value=false
    const tmp=previous;previous=current;current=tmp
    return previous.texture
  }
}

// A compact HDR pyramid for glare. A lone specular sample can be hundreds of
// times brighter than its neighbours. Weight the four original samples before
// any reduction so it cannot overwhelm the low-frequency levels. Bright
// regions which fill the whole footprint keep their colour and bloom.
function glowPyramid(type,frameTex){
  if(type===T.UnsignedByteType)return {resize(){},apply(){return frameTex.value}}
  const levels=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const pass=surface('Glare prefilter',{frameTex},`
    varying vec2 st;
    uniform sampler2D frameTex;
    vec4 tap(vec2 p) {
      vec3 c=textureLod(frameTex,p,0.).rgb;
      float peak=max(max(c.r,c.g),c.b);
      float excess=max(0.,peak-3.);
      float weight=1./(1.+.13*excess);
      c*=(3.+excess/(1.+.095*excess))/max(3.,peak);
      return vec4(c,1.)*weight;
    }
    void main(){
      vec2 off=.5/vec2(textureSize(frameTex,0));
      vec4 avg=tap(st+off)+tap(st-off)+tap(st+vec2(off.x,-off.y))+tap(st+vec2(-off.x,off.y));
      gl_FragColor=vec4(avg.rgb/max(.00001,avg.a),1.);
    }
  `)
  return {
    resize(w,h){levels.setSize(Math.ceil(w/2),Math.ceil(h/2))},
    apply(renderer,ortho){
      renderer.setRenderTarget(levels)
      renderer.render(pass,ortho)
      return levels.texture
    }
  }
}

// Reproject a depth pixel into the previous camera. Near the body use car-
// relative motion to avoid streaking the car into the road on fast corners.
const shutter=`
  ${reprojection}
  ${rollingShutter}
  uniform float shutterAngle;
  vec3 integrate(vec3 rgb,vec2 uv,float z){
    bool onBody;
    vec4 w=unprojectPoint(uv,texture2D(depthTex,uv).r);
    vec4 past=projectHistory(uv,w,z,onBody);
    vec2 movement=(.5+.5*past.xy/max(.01,past.w)-uv)*shutterAngle;
    float extent=length(movement);
    if(past.w<.05)return rgb;
    movement*=min(1.,.042/max(extent,.00001));
    if(w.y<.635&&w.y>.008&&z<28.){
      if(spinWheel(w.xyz,motor,rollMain,uv,movement,z,rgb))return rgb;
      if(dot(companion.zw,companion.zw)>.5&&spinWheel(w.xyz,companion,rollOther,uv,movement,z,rgb))return rgb;
    }
    if(extent<.00056)return rgb;
    vec3 total=rgb;
    float weight=1.;
    for(int i=0;i<6;i++){
      vec2 p=uv+(float(i)-2.5)*movement*.154;
      float d=linearZ(p);
      float coverage=1.-smoothstep(.08,.34,(z-d)/max(1.,z));
      if(onBody)coverage*=1.-smoothstep(.04,.26,(d-z)/max(1.,z));
      total+=sampleFrame(p,.58)*coverage;
      weight+=coverage;
    }
    return total/weight;
  }
`

// The display transfer runs exactly once, after all optical integration.
const output=`
  // Preserve separation in dark metal and rubber. A fixed contrast
  // subtraction after ACES used to clip the whole first stop to black.
  // This toe has finite gain at the origin and maps true black to zero.
  vec3 sceneRGB=max(c,vec3(0.));
  float sensorY=dot(sceneRGB,vec3(.2126,.7152,.0722));
  float toe=1./(1.+24.*sensorY);
  sceneRGB+=.125*toe*(sqrt(sceneRGB+.0009)-.03);
  // Roll bright, saturated light into the display transform without
  // hard clipping an individual colour channel at the shoulder.
  float top=max(sceneRGB.r,max(sceneRGB.g,sceneRGB.b));
  float brightPart=max(0.,top-2.12);
  sceneRGB*=(2.12+brightPart/(1.+brightPart*.165))/max(2.12,top);
  gl_FragColor=vec4(sceneRGB,1.);
  #include <tonemapping_fragment>
  vec3 exposed=gl_FragColor.rgb;
  gl_FragColor.rgb=exposed+.024*(exposed-.19)*smoothstep(vec3(.032),vec3(.19),exposed);
  #include <colorspace_fragment>
  // Screen-locked 1.25-LSB dither breaks bands in the fog without turning
  // an otherwise still reflection into a moving noise field.
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(grain-.5)*.0049;
`

export function film(renderer,small,type,weather,key,volume,mist,dust,motions=[]) {
  const msaa=sampleCount(renderer,type)
  const options=aaOptions(type,msaa)
  const player=new BodyHistory(),partner=new BodyHistory()
  const flow=harbourMotion(!small&&type===T.HalfFloatType?motions:[])
  let filter='Выкл',phase=0,wetHistory=false
  const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
  const target=new T.WebGLRenderTarget(1,1,{
    type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,samples:small?0:msaa,depthTexture:depth
  })
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const air=atmosphere(type,weather,key,depth,volume,mist,dust)
  const u={frameTex:{value:target.texture},time:{value:0},speed:{value:0},boost:{value:0},
    previousPhoto:{value:null},portion:{value:0},bladeRotation:{value:0},
    depthTex:{value:depth},sunScreen:{value:new T.Vector3()},clip:{value:new T.Vector2()},
    glareMap:{value:null},glareShift:{value:type===T.UnsignedByteType?0:1},
    screen:{value:new T.Vector2()},fine:{value:!small},meter:{value:null},bokeh:{value:new T.Vector2()},
    clipToCabin:{value:new T.Matrix4()},driverEye:{value:new T.Vector3()},windshield:{value:new T.Vector2()},
    shutterAngle:{value:0},viewToWorld:{value:new T.Matrix4()},previousVP:{value:new T.Matrix4()},
    currentVP:{value:new T.Matrix4()},opticOrigin:{value:new T.Vector3()},
    rollMain:{value:new T.Vector4()},rollOther:{value:new T.Vector4()},
    axleFrame:{value:new T.Vector4()},tyres:{value:new T.Vector3()},
    vehicleBounds:{value:new T.Vector3()},paneOrigin:{value:new T.Vector2()},paneModel:{value:0},
    ...flow.uniforms,transit:{value:new T.Vector4()},bodyHistory:{value:player.project},motor:{value:player.frame},
    partnerHistory:{value:partner.project},companion:{value:partner.frame},spatial:{value:0},...air.uniforms}
  const temporal=temporalResolve(surface,u,target.texture,type)
  const meter=exposure(type,u)
  const glow=glowPyramid(type,u.frameTex)
  const print=surface('Photo resolve',{previousPhoto:u.previousPhoto,time:u.time},`
    uniform sampler2D previousPhoto;
    uniform float time;
    varying vec2 st;
    void main(){
      vec3 c=texture2D(previousPhoto,st).rgb;
      ${output}
    }`)
  const lens=surface('Optics',u,`
    varying vec2 st;
    uniform sampler2D frameTex,depthTex,meter,glareMap;
    uniform float glareShift;
    uniform vec2 clip,screen;
    uniform vec3 sunScreen;
    uniform bool fine;
    uniform sampler2D previousPhoto;
    uniform float portion;
    uniform float speed,time,boost;
    vec3 sampleFrame(vec2 p,float lod){return textureLod(frameTex,p,lod).rgb;}
    float linearZ(vec2 p) {
      float d=texture2D(depthTex,p).r;
      return clip.x*clip.y / (clip.y-d*(clip.y-clip.x));
    }
    ${displayFilter}
    ${upsample}
    ${shutter}
    ${rainOnGlass}
    ${defocus}
    // Paired samples cancel out the slope of a flat surface. Only local
    // discontinuities within the radius of the sample darken a crevice.
    float occlusion(vec2 p,float z) {
      vec2 off=vec2(1.,0.);
      float blocked=0.;
      for(int i=0;i<5;i++){
        float rad=(.03+.037*float(i));
        vec2 stepUV=off*rad/(max(1.,z)*screen);
        float a=(z-linearZ(p+stepUV))/rad;
        float b=(z-linearZ(p-stepUV))/rad;
        vec2 ao=vec2(a,b)*exp(-.44*vec2(a*a,b*b));
        blocked+=clamp(ao.x+ao.y-.035,0.,1.);
        off=mat2(.3624,.932,-.932,.3624)*off;
      }
      return 1.-.095*blocked*(1.-smoothstep(14.,39.,z));
    }
    void main(){
      vec2 v=st-.5;
      float r=dot(v,v);
      float fringe=.00139*r;
      vec3 raw=sampleFrame(st,0.);
      vec3 c=smoothEdges(st,raw);
      c.r+=sampleFrame(st+v*fringe,0.).r-raw.r;
      c.b+=sampleFrame(st-v*fringe,0.).b-raw.b;
      c=max(c,vec3(0.));
      float z=linearZ(st);
      vec2 rotation=max(abs(rollMain.zw),abs(rollOther.zw));
      if(fine && (shutterAngle>.01||(z<28.&&max(rotation.x,rotation.y)>.026)))c=integrate(c,st,z);
      float rush=smoothstep(.085,.38,r)*(speed*(fine?.003:.018)+boost*.036);
      if(rush>.001){
        vec3 trail=vec3(0.);
        for(int i=1;i<=5;i++)trail+=sampleFrame(st-v*rush*(float(i)*.2),.8);
        c=mix(c,trail*.2,min(.74,rush*51.));
      }
      if(fine && z<39.) c*=occlusion(st,z);
      vec4 haze=gatherAir(st,z);
      c=c*haze.a+haze.rgb;
      if(windshield.x>.005)c=wetWindshield(c,st,z);
      if(bokeh.y>0.)c=opticalBlur(c,z,st);
      vec3 bloom=vec3(0.);
      for(int i=1;i<8;i++){
        vec3 glow=textureLod(glareMap,st,float(i)+.53-glareShift).rgb;
        float peak=max(max(glow.r,glow.g),glow.b);
        bloom+=min(glow,vec3(4.8))*smoothstep(.34,1.43,peak);
      }
      c+=.044*bloom+.017*textureLod(glareMap,st,4.-glareShift).rgb;
      // Lens scatter only when the solar disk itself is visible.
      vec2 sunDelta=sunScreen.xy-st;
      float dist=length(sunDelta*screen);
      vec2 eye=texture2D(meter,vec2(.5)).rg;
      c+=vec3(.159,.08,.023)*eye.g*exp(-dist*9.)*sunScreen.z;
      c*=eye.r*4.;
      c*=vec3(1.012,1.016,1.046);
      c+=vec3(.0007,.0013,.0026)*(1.-smoothstep(.03,.55,c.b));
      c*=1.-.54*r;
      if(portion>0.){
        if(portion<1.)c=mix(texture2D(previousPhoto,st).rgb,c,portion);
        gl_FragColor=vec4(c,1.);
        return;
      }
      ${output}
    }
  `)
  const projection=new T.Matrix4(),vp=u.currentVP.value
  let history=false,meterReset=false,sample=0
  const prints=[]
  function finish(renderer,photo){
    if(!photo){
      u.portion.value=0
      renderer.setRenderTarget(null)
      renderer.render(lens,ortho)
      return
    }
    if(!prints.length)for(let k=0;k<2;k++){
      prints.push(new T.WebGLRenderTarget(target.width,target.height,{type,depthBuffer:false}))
    }
    const write=prints[sample%2]
    u.portion.value=1/(sample+1)
    u.previousPhoto.value=sample?prints[1-sample%2].texture:null
    renderer.setRenderTarget(write)
    renderer.render(lens,ortho)
    u.previousPhoto.value=write.texture
    renderer.setRenderTarget(null)
    renderer.render(print,ortho)
    sample++
  }
  return {
    options,
    cut(){history=false;phase=0},
    invalidate(){sample=0},
    meterCut(){meterReset=true;history=false},
    quality(high,mode,photo){
      u.fine.value=high
      filter=filterFor(mode,high,photo,options)
      u.spatial.value=filter==='TAA'?2:filter==='FXAA'?1:0
      const samples=filter==='MSAA'?msaa:0
      // Only the texture reaching exposure and bloom needs a mip chain.
      wetHistory=!photo&&filter!=='Выкл'&&filter!=='TAA'
      const mips=filter!=='TAA'&&!wetHistory
      if(target.samples!==samples||target.texture.generateMipmaps!==mips){
        target.dispose()
        target.samples=samples
        target.texture.generateMipmaps=mips
        target.texture.minFilter=mips?T.LinearMipmapLinearFilter:T.LinearFilter
      }
      return filter
    },
    resize(w,h){
      history=false;sample=0;phase=0
      u.frameTex.value=target.texture
      temporal.resize(w,h,filter==='TAA'||wetHistory,wetHistory)
      for(const rt of prints)rt.dispose()
      prints.length=0
      u.previousPhoto.value=null
      renderer.setSize(w,h,false)
      target.setSize(w,h)
      glow.resize(w,h)
      air.resize(w,h,u.fine.value)
    },
    render(scene,camera,t,speed,boost,car,dt,poses,photo,director=null){
      const cabinPose=poses.cockpit?poses.main:null
      const refine=photo&&jitterPhoto(camera,target.width,target.height,sample,u.fine.value)
      u.bladeRotation.value=sample*2.399963
      if(photo||director?.bokeh)u.bokeh.value.copy((photo||director).bokeh)
      else u.bokeh.value.set(0,0)
      u.time.value=t;u.speed.value=speed;u.boost.value=boost
      u.clip.value.set(camera.near,camera.far)
      u.screen.value.set(camera.aspect,1)
      camera.updateMatrixWorld()
      const p=u.sunScreen.value.copy(sun).transformDirection(camera.matrixWorldInverse)
      if(p.z<0){
        p.applyMatrix4(camera.projectionMatrix).multiplyScalar(.5).addScalar(.5)
        p.z=weather.sun*T.MathUtils.smoothstep(Math.min(p.x,p.y,1-p.x,1-p.y),0,.071)
      }else p.z=0
      player.update(poses.main,u.previousVP.value)
      partner.update(poses.partner,u.previousVP.value)
      const transit=u.transit.value,train=poses.train
      const dx=history&&train?transit.x-train.x:0
      if(train)transit.set(train.x,train.y,train.z,Math.abs(dx)<4?dx:0)
      else transit.set(0,0,0,0)
      // The speed streak effect starts at 90 km/h. The actual shutter has
      // to integrate much earlier: on a hairpin the nearest posts already
      // travel several pixels per frame at city speeds. Match wheel exposure.
      const travel=T.MathUtils.smoothstep(car.speed,2.5,23)
      const shutter=director?.shutter??Math.min(.62,.0086/Math.max(.0001,dt))*travel
      u.shutterAngle.value=history&&!poses.still&&!photo&&dt>0?shutter:0
      const exposure=history&&!poses.still&&!photo&&dt>0?
        (director?.shutter!=null?dt*director.shutter:Math.min(.0086,dt*.62)):0
      const {axle,body,id}=car.spec??gt500
      u.axleFrame.value.set(axle.halfTrack,axle.front,axle.rear,axle.radius)
      u.tyres.value.set(axle.frontWidth*.5,axle.rearWidth*.5,axle.frontRadius??axle.radius)
      u.vehicleBounds.value.set(body.halfWidth+.045,body.height+.085,body.halfLength+.043)
      const pane=windscreens[id]
      u.paneOrigin.value.fromArray(pane.origin)
      u.paneModel.value=pane.code
      wheelExposure(u.rollMain.value,car,exposure)
      wheelExposure(u.rollOther.value,poses.otherCar,exposure)
      u.opticOrigin.value.copy(camera.position)
      vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      u.viewToWorld.value.copy(vp).invert()
      u.windshield.value.set(cabinPose?weather.glassWet:0,weather.wipePhase)
      if(cabinPose){
        u.clipToCabin.value.copy(cabinPose).invert()
        u.driverEye.value.copy(camera.position).applyMatrix4(u.clipToCabin.value)
        u.clipToCabin.value.multiply(u.viewToWorld.value)
      }
      // The depth reconstruction and presentation grid stay unjittered.
      // Only rasterisation and the corresponding air rays move subpixel.
      const shifted=filter==='TAA'&&dt>0
      if(shifted){
        projection.copy(camera.projectionMatrix)
        jitterCamera(camera,target.width,target.height,phase++)
      }
      renderer.setRenderTarget(target)
      renderer.render(scene,camera)
      air.compute(renderer,camera,ortho,car,t,sample)
      flow.update(renderer,camera,target,poses.encounter,
        Number.isFinite(poses.encounter)&&dt>0&&(shifted||(u.fine.value&&u.shutterAngle.value>.01)),history)
      if(shifted){
        camera.projectionMatrix.copy(projection)
        camera.projectionMatrixInverse.copy(projection).invert()
      }
      u.frameTex.value=temporal.apply(renderer,ortho,(shifted||wetHistory)&&history&&dt>0&&dt<.085,dt)
      u.glareMap.value=glow.apply(renderer,ortho)
      u.meter.value=meter(renderer,ortho,dt,meterReset,camera)
      meterReset=false
      finish(renderer,photo)
      u.previousVP.value.copy(vp)
      history=dt>0
      return refine
    }
  }
}
