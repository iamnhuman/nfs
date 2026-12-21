import * as T from 'three'
import {gt500} from './vehicles.js'

// Integrate emissive gas inside a small volume at the right-hand tailpipe.
// All coordinates below are in metres from the lip. A camera through the
// mirror sees the same jet as the chase camera and the photo shutter.
export function sideExhaust(suspension,spec=gt500){
  const {exhaust}=spec
  const road=spec!==gt500
  const flow=new T.Vector4()
  const volume=new T.Mesh(
    new T.BoxGeometry(.45,.20,.42).translate(.225,0,.11),
    new T.ShaderMaterial({
      name:road?'Supra / rear exhaust':'GT500 / side exhaust',
      uniforms:{flow:{value:flow},lip:{value:exhaust.radius*.86},sweep:{value:exhaust.sweep}},
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
        varying vec3 entry,eye;
        void main(){
          entry=position;
          eye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        uniform vec4 flow;
        uniform float lip,sweep;
        varying vec3 entry,eye;
        void main(){
          vec3 dir=normalize(entry-eye);
          vec3 end=mix(vec3(0.,-.1,-.1),vec3(.45,.1,.32),step(vec3(0.),dir));
          vec3 span=abs(end-entry)/max(abs(dir),vec3(1.e-6));
          float ds=min(span.x,min(span.y,span.z))/16.;
          vec3 p=entry+dir*(.5*ds);
          float strength=max(flow.x,flow.y);
          float reach=.06+(.25+.022*sin(flow.z)+.016*sin(flow.z*1.72))*strength;
          vec3 light=vec3(0.);
          // The fuel-rich edge burns warm and is swept back by passing air.
          for(int i=0;i<16;i++){
            float t=clamp(p.x/reach,0.,1.);
            float phase=p.x*59.-flow.z;
            vec2 axis=p.x*vec2(.01+.064*t,sweep+flow.w*t);
            vec2 wave=sin(vec2(phase,1.24*phase+1.47))*.012*t;
            vec2 q=(p.yz-axis-wave)/(lip*(.88+.35*sin(4.2*t)));
            float r=dot(q,q);
            float core=exp(-3.5*r)*(1.-smoothstep(.15,.76,t));
            float rim=exp(-1.5*r)*(1.-smoothstep(.32,1.,t));
            rim*=.85+.15*sin(phase*1.43+q.y*2.);
            light+=flow.x*(vec3(.28,1.55,4.8)*rim+vec3(3.1,4.,4.5)*core)
                  +flow.y*(vec3(4.7,.96,.14)*rim+vec3(3.,2.7,1.9)*core);
            p+=dir*ds;
          }
          gl_FragColor=vec4(light*(ds*18.),1.);
        }`
    }))
  const outlets=exhaust.dual?[volume,volume.clone()]:[volume]
  for(let i=0;i<outlets.length;i++){
    const jet=outlets[i]
    jet.name=volume.material.name
    jet.position.set((i?-1:1)*exhaust.x+(road?0:.005),exhaust.y,exhaust.z+(road?.005:0))
    if(road)jet.rotation.y=-Math.PI/2
    jet.visible=false
    suspension.add(jet)
  }
  return car=>{
    const {jet=0,overrun=0,pulse=0,speed=0}=car
    for(const outlet of outlets)outlet.visible=jet>.004||overrun>.004
    flow.set(jet,overrun,pulse,road?0:Math.min(.5,speed*.009))
  }
}
