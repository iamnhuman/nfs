import * as T from 'three'
import {vortices} from './vortices.js'

// Seat coordinates, metres from the driver's sight line. The proxy stops
// under the roof liner and inside the near door. The front of the car is -Z.
const bottom=-.61,back=.182,front=-.302,span=.306
const vertex=/* glsl */`
  varying vec3 entry,observer;
  void main(){
    entry=position;
    observer=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`
const volume=/* glsl */`
  precision highp sampler3D;
  uniform sampler3D vortices;
  uniform float age,ceiling,daylight,fire;
  uniform vec3 shift;
  uniform mat3 gaze;
  uniform mat4 projectionMatrix,modelViewMatrix;
  varying vec3 entry,observer;

  // Half a pixel in the driver's plane sets a lower bound on the width of
  // each active coal. Preserve its energy across the chase lens and mirrors.
  vec3 eyeLight(vec3 ro,vec3 rd,float signX,float pixel){
    vec3 normal=vec3(.428*signX,0.,-.904);
    vec3 across=vec3(.904*signX,0.,.428);
    vec3 center=vec3(.050*signX,.002,-.120);
    float facing=-dot(rd,normal);
    if(facing<.005)return vec3(0.);
    vec3 r=ro-center;
    vec3 p=r+rd*(dot(r,normal)/facing);
    vec2 xy=vec2(dot(across,p),p.y);
    float spread=.68*pixel*min(2.8,1./facing);
    vec2 size=vec2(.031,.0106);
    vec2 st=vec2(xy.x,xy.y-.245*xy.x)/size;
    vec2 aa=vec2(spread,pixel*.61)/size;
    float flow=age*(signX>.0?.816:.904);
    vec4 n=textureLod(vortices,vec3(st*.064+vec2(signX*.356,-flow),.3+flow*.167),0.);
    float lick=smoothstep(-.17,.99,st.y);
    vec4 tongues=textureLod(vortices,vec3(st*vec2(.23,.147)+vec2(signX*.65,-1.63*flow),.23+n.g*.2),0.);
    st.x+=(n.g-.5)*(.153+.42*lick)+(tongues.r-.5)*(.123+.16*lick);
    st.y+=.19*st.x*st.x-(n.r-.5)*(.46+1.25*lick)-(tongues.a-.5)*(.39+1.04*lick);
    float shape=abs(st.y)+st.x*st.x;
    float filament=(1.-smoothstep(.22,1.25+aa.y,shape))/
      (1.+aa.x*aa.x*.58+aa.y*.62);
    float flare=(1.-smoothstep(.54,1.81+aa.y,shape))*max(.18,1.-.31*abs(st.x));
    float tip=(1.-smoothstep(.22,1.32,abs(st.x-.24*st.y)))*
       smoothstep(-.14,1.04,st.y)*(1.-smoothstep(.6,2.75+n.b*2.4,st.y))*
       smoothstep(.38,.82,n.b+.4*(tongues.g-.3));
    float halo=exp(-.55*abs(st.x*st.x)-.51*abs(st.y));
    vec3 c=vec3(13.,5.05,1.26)*filament+vec3(4.3,.39,.021)*flare+
      vec3(4.21,.46,.027)*tip+vec3(.86,.061,.009)*halo;
    return c*fire*smoothstep(.18,.52,facing)*(.68+.54*tongues.a);
  }
  float ball(vec3 p,vec3 aspect){
    return length(p*aspect);
  }
  float softUnion(float a,float b,float width){
    float d=max(0.,width-abs(a-b));
    return min(a,b)-.25*d*d/width;
  }
  // Dense crown, tapered jaw, neck and hunched shoulders. Density is
  // advected up from the chest. Eddies roll around the cheek and fall
  // apart at the temples. No screen noise or per-frame random offsets.
  float soot(vec3 p,vec3 q,vec3 flow,out vec3 tint){
    float y=p.y;
    vec3 u=p*vec3(2.67,2.35,2.67)+flow;
    u.xz+=.071*vec2(sin(21.*y+age*1.96),sin(24.*y-age*2.3));
    vec4 base=textureLod(vortices,u,.5)-.5;
    vec3 v=u*1.88+base.gba*.121+flow*.31;
    vec4 fine=textureLod(vortices,v.zyx,0.)-.5;
    vec3 warp=.122*base.gba+.046*fine.gba;
    float fold=textureLod(vortices,(v+fine.gba*.103)*2.79,0.).r-.5;
    float turbulence=.68*base.r+.32*fine.r+.183*fold;
    vec3 a=q+warp;
    float skull=ball(a+vec3(0.,.018,.002),vec3(8.46,7.57,7.5));
    float jaw=ball(a+vec3(0.,.113,.048),vec3(12.2,11.3,10.6));
    float head=softUnion(skull,jaw,.32);
    vec3 r=p+warp;
    r.z-=.41*min(0.,y+.3);
    float shoulder=ball(r+vec3(0.,.293,.038),vec3(4.32,7.24,7.86));
    float trunk=ball(r+vec3(0.,.489,.055),vec3(5.83,3.25,7.32));
    r.x=abs(r.x);
    float arm=ball(r-vec3(.207,-.405,-.088),vec3(15.86,5.83,13.6));
    float chest=softUnion(softUnion(trunk,shoulder,.42),arm,.37);
    float bulk=softUnion(head,chest,.66)+turbulence;

    // A quiet core behind the eyes prevents pinholes as a wisp crosses
    // the brow. Erode the sides into thin illuminated filaments.
    float core=ball(q+vec3(0.,.039,.004),vec3(11.,8.,8.74));
    float d=min(bulk,core);
    float opacity=1.-smoothstep(.79,1.24,d);
    float cutoff=smoothstep(0.,.052,ceiling-y)*smoothstep(-.61,-.53,y)*
       (1.-smoothstep(.264,.302,abs(p.x)))*(1.-smoothstep(.133,.182,p.z));
    cutoff*=1.-smoothstep(.157,.214,abs(p.x)+max(0.,y)*.27)*smoothstep(-.202,-.036,y);
    // The near folds catch light, pockets behind them remain almost
    // opaque. Sample a second point towards the key to pick out the curls.
    vec3 key=vec3(-.028,.058,-.017);
    vec4 shade=textureLod(vortices,u+key,.66)-.5;
    float sunlit=smoothstep(-.11,.34,shade.r-base.r+.32*(shade.a-base.a)+.26*fold);
    float ridge=smoothstep(.58,1.26,bulk+.32*fold);
    float light=ridge*(.081+.91*sunlit)*(.83+.98*fine.g+.86*fold);
    float sky=.31+.69*daylight;
    vec3 cloud=vec3(.001,.0013,.002)+vec3(.248,.266,.304)*light;
    vec3 f=vec3(abs(q.x),q.y,q.z)-vec3(.052,.011,-.105);
    f.x-=.26*max(0.,f.y);
    float hot=exp(-46.*length(f*vec3(1.,.84,1.1)));
    float sparks=smoothstep(.38,.57,fold+.55*fine.b)*smoothstep(.1,.43,base.a);
    float coals=hot*(.29+2.2*light+.87*fine.g)+.3*sparks*ridge;
    tint=cloud*sky+vec3(1.36,.116,.01)*fire*coals;
    return opacity*cutoff;
  }
  void main(){
    vec3 ray=normalize(entry-observer);
    vec3 lo=vec3(-.306,-.61,-.302),hi=vec3(.306,ceiling,.182);
    vec3 farSide=mix(lo,hi,step(vec3(0.),ray));
    vec3 interval=(farSide-entry)/(ray+mix(vec3(-1.e-7),vec3(1.e-7),step(vec3(0.),ray)));
    float extent=max(.0,min(interval.x,min(interval.y,interval.z)));
    vec3 ro=gaze*(entry-shift),rd=gaze*ray;
    float pixel=length(observer)*max(length(dFdx(ray)),length(dFdy(ray)));
    // Integrate from the first intersection in seat space. More samples
    // near the glass. Keep the sampling phase fixed in still/photo mode.
    float count=clamp(ceil(extent/(.0048+min(.019,pixel)*.77)),8.,112.);
    float stepSize=extent/count;
    vec3 flow=vec3(.039*sin(age*1.63),-age*.299,age*.072);
    vec3 color=vec3(0.);
    float depth=0.,transmission=1.;
    for(int i=0;i<112;i++){
      if(float(i)>=count||transmission<.006)break;
      float t=(float(i)+.5)*stepSize;
      vec3 p=entry+ray*t,q=ro+rd*t;
      vec3 tint;
      float fog=soot(p,q,flow,tint);
      float a=transmission*(1.-exp(-stepSize*82.*fog*fog));
      color+=a*tint;
      depth+=a*t;
      transmission-=a;
    }
    float coverage=1.-transmission;
    if(coverage<.003)discard;
    // Both coals live in the same head frame. The far eye turns away at
    // a profile view. The rear of the skull emits no light.
    if(rd.z>-.43&&entry.y+max(0.,ray.y*extent)>-.125)
      color+=(eyeLight(ro,rd,1.,pixel)+eyeLight(ro,rd,-1.,pixel))*smoothstep(.08,.85,coverage);
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(entry+ray*(depth/coverage),1.);
    gl_FragDepth=clip.z/clip.w*.5+.5;
    gl_FragColor=vec4(color/coverage,coverage);
  }
`

// The shadow inside the cabin is driven by the same shutter and simulation
// time as the car. No wall clock, so pauses, photo exposures and seeks agree.
export function smokePilot(root,seat){
  const pilot=new T.Group()
  pilot.name='Pilot'
  pilot.position.fromArray(seat.eye)
  const ceiling=seat.headroom
  const shape=new T.BoxGeometry(span*2,ceiling-bottom,back-front)
  shape.translate(0,(ceiling+bottom)*.5,(back+front)*.5)
  const uniforms={
    vortices:{value:vortices()},age:{value:0},fire:{value:1},
    shift:{value:new T.Vector3()},gaze:{value:new T.Matrix3()},
    daylight:{value:1},ceiling:{value:ceiling}
  }
  const material=new T.ShaderMaterial({
    name:'Cinder / volume',uniforms,vertexShader:vertex,fragmentShader:volume,
    transparent:true,depthWrite:false
  })
  const cloud=new T.Mesh(shape,material)
  cloud.name='Smoke and fire'
  // Blend in front of the distant sky, before the near window, rain and spray.
  cloud.renderOrder=-1
  pilot.add(cloud)
  root.add(pilot)

  const rotation=new T.Matrix4(),angles=new T.Euler(),eye=new T.Vector3()
  let yaw=0,roll=0,pitch=0,parked=0
  cloud.onBeforeRender=(_renderer,_scene,camera)=>{
    // When at rest the figure turns its face towards the open view. It
    // always looks into a turn under power, regardless of the chase lens.
    eye.setFromMatrixPosition(camera.matrixWorld)
    cloud.worldToLocal(eye).normalize()
    const glance=parked*eye.x*T.MathUtils.smoothstep(.54-eye.z,0,.56)
    rotation.makeRotationFromEuler(angles.set(pitch,yaw-.69*glance,roll,'YXZ'))
    uniforms.gaze.value.setFromMatrix4(rotation).transpose()
  }
  function update(car,inside,time,night=0,direct=0){
    pilot.visible=!inside
    const curve=T.MathUtils.clamp((car.lateralAccel||0)/18,-1,1)
    const surge=T.MathUtils.clamp((car.accel||0)/15,-1,1)
    parked=1-T.MathUtils.smoothstep(car.speed||0,.3,5.)
    const phase=time*1.66
    uniforms.age.value=time
    uniforms.shift.value.set(curve*.016,-.034+.003*Math.sin(phase),-.044+.009*surge)
    uniforms.fire.value=(1+.061*Math.sin(time*6.2)+.039*Math.cos(time*10.8)+.027*Math.sin(time*17.1))*
      (1-.29*night)
    uniforms.daylight.value=(1-night)*(.71+.61*direct)
    pitch=.013+surge*.046+.011*Math.sin(phase)
    roll=-.096*curve+.017*Math.cos(phase*.734)
    yaw=T.MathUtils.clamp(.164*curve-.68*(car.slip||0),-.77,.77)+.037*Math.sin(phase*.67)
  }
  function dispose(){
    root.remove(pilot)
    shape.dispose()
    material.dispose()
  }
  update({},false,0)
  return {update,dispose,uniforms,cloud}
}
