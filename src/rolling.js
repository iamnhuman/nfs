import {axle} from './gt500.js'
export {axle}

// The front pair rolls freely while the driven rear axle can spin or lock.
// S selects reverse at low speed. Share one signal between the lamp lenses,
// the wet surface and the volume, including in tandem and on replay.
export function stopLamp(car,input){
  return Math.max(input?.handbrake||0,car.gear>0?input?.brake||0:0)
}

export function frontRate(car){
  const wheels=car.spec?.axle??axle
  return car.speed/(wheels.frontRadius??wheels.radius)*Math.sign(car.gear)
}

export function wheelExposure(out,car,seconds){
  if(!car||seconds<=0)return out.set(1,0,0,0)
  // A full period of these spokes gives a uniform disk. Sampling
  // beyond that would just reintroduce repeated images at high revs.
  const cap=2*Math.PI/(car.spec?.axle??axle).spokes
  const sweep=rate=>Math.min(cap,Math.max(-cap,rate*seconds))
  return out.set(Math.cos(car.steerAngle),Math.sin(car.steerAngle),sweep(frontRate(car)),sweep(car.wheelSpin))
}

// Integrate a 3D circular arc projected into the current camera. Only
// fragments near a wheel pay for the arc. Depth rejects foreground bodywork
// and samples beyond the back of the rim. No additional render target.
export const rollingShutter=/* glsl */`
  uniform vec4 rollMain,rollOther,axleFrame;
  uniform vec3 tyres;
  uniform vec3 opticOrigin;
  uniform mat4 currentVP;
  bool spinWheel(vec3 p,vec4 frame,vec4 roll,vec2 uv,vec2 velocity,float z,inout vec3 color){
    vec2 offset=p.xz-frame.xy;
    vec2 vx=frame.zw,vz=vec2(-vx.y,vx.x);
    bool front=dot(offset,vz)<0.;
    float sweep=front?roll.z:roll.w;
    if(abs(sweep)<.026)return false;
    float side=sign(dot(offset,vx));
    vec2 hub=vx*side*axleFrame.x+vz*(front?axleFrame.y:axleFrame.z);
    vec2 longitudinal=front?vz*roll.x+vx*roll.y:vz;
    vec2 wheel=offset-hub;
    vec2 axleDir=vec2(longitudinal.y,-longitudinal.x);
    float lateral=dot(wheel,axleDir);
    float outer=front?tyres.z:axleFrame.w;
    vec2 radial=vec2(p.y-outer,dot(wheel,longitudinal));
    float radius=length(radial);
    float halfWidth=front?tyres.x:tyres.y;
    if(abs(lateral)>halfWidth+.006||radius>outer+.003||radius<.016)return false;
    // Through a gap in the spokes the depth belongs to the stationary brake
    // disc, or even the inside of the barrel. Move those samples along their
    // view ray to the face of the spokes before spinning them. This prevents
    // the blur's apparent centre from oscillating between depth layers.
    vec3 viewRay=p-opticOrigin;
    float faceCos=dot(viewRay.xz,axleDir);
    float tilt=smoothstep(.32,.68,abs(faceCos)/max(.01,length(viewRay)));
    float dish=mix(.04,halfWidth-.016,smoothstep(.051,.221,radius));
    float faceStep=(side*dish-lateral)*sign(faceCos)/max(.015,abs(faceCos));
    faceStep*=tilt*(1.-smoothstep(.18,.232,radius));
    radial+=vec2(viewRay.y,dot(viewRay.xz,longitudinal))*faceStep;
    z*=1.+faceStep;
    float mask=(1.-smoothstep(outer-.018,outer+.003,radius))*(1.-smoothstep(halfWidth-.011,halfWidth+.006,abs(lateral)));
    mask*=smoothstep(.026,.093,abs(sweep))*smoothstep(.016,.05,radius);
    if(mask<.004)return false;
    const int segments=16;
    float inc=sweep/float(segments);
    mat2 spin=mat2(cos(inc),sin(inc),-sin(inc),cos(inc));
    float start=(.5-.5*float(segments))*inc;
    vec2 v=mat2(cos(start),sin(start),-sin(start),cos(start))*radial;
    vec3 sum=vec3(0.);
    float weight=0.;
    for(int i=0;i<segments;i++){
      float phase=(float(i)+.5)/float(segments)-.5;
      vec2 d=v-radial;
      vec4 delta=currentVP*vec4(longitudinal.x*d.y,d.x,longitudinal.y*d.y,0.);
      float w=max(.08,z+delta.w);
      vec2 q=uv+.5*(delta.xy-(2.*uv-1.)*delta.w)/w+velocity*phase;
      float visible=1.-smoothstep(.076,.18,abs(w-linearZ(q)));
      sum+=sampleFrame(q,.78)*visible;
      weight+=visible;
      v=spin*v;
    }
    color=mix(color,sum/max(.00001,weight),mask*smoothstep(0.,5.,weight));
    return true;
  }
`
