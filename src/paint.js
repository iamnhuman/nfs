import * as T from 'three'
import {axle} from './gt500.js'
import {seeded} from './structure.js'
import {LIGHT} from './bake-layout.js'

function waterBeads(){
  const n=512,r=seeded(186927)
  const pixels=new Uint8Array(n*n*4)
  for(let i=0;i<pixels.length;i+=4){
    pixels[i]=pixels[i+1]=128
    pixels[i+2]=Math.floor(r()*256)
  }
  for(let k=0;k<1680;k++){
    const x0=n*r(),y0=n*r(),radius=.96+3.6*r()**3
    for(let x=Math.floor(x0-radius);x<x0+radius;x++)for(let y=Math.floor(y0-radius);y<y0+radius;y++){
      const u=(x-x0)/radius,v=(y-y0)/radius,d=u*u+v*v
      if(d>=1)continue
      const i=4*(((y+n)%n)*n+((x+n)%n))
      pixels[i]=128+Math.round(124*u)
      pixels[i+1]=128+Math.round(124*v)
      pixels[i+3]=Math.floor(255*(1-d*d))
    }
  }
  const map=new T.DataTexture(pixels,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter;map.anisotropy=4
  map.needsUpdate=true
  return map
}

const {lo,hi,side}=LIGHT.hall
const surface=`
  uniform samplerCube localSky,oldSky;
  uniform float skyMix;
  uniform sampler2D droplets;
  uniform vec3 probeCenter,oldCenter;
  uniform mat4 bodyToLocal;
  uniform float polish,coatBlur;
  uniform vec2 axleZ;
  uniform vec3 filmWater;
  uniform vec3 coatTravel;
  uniform float coatTurn;
  varying vec3 lacquerPoint;
  // At the depot gate the nearest bright crossbar is only 5 m above
  // the road. Its depth must agree for both capture origins, or passing
  // beneath it produces a second, displaced image of the same lamp.
  float gantryFootprint(vec3 p,vec3 r) {
    float z=p.z+r.z*(5.-p.y)/max(.10,r.y);
    return (1.-smoothstep(1.5,5.,abs(z-186.35)))*smoothstep(.27,.69,r.y);
  }
  // Parallax correction for the nearby walls, rather than assuming an
  // infinitely distant cubemap. Outdoor reflections transition continuously.
  vec3 localRay(vec3 p,vec3 r,vec3 center){
    vec3 farBox=vec3(${side},13.,${hi}.);
    vec3 nearBox=vec3(-${side},0.,${lo}.);
    vec3 wall=mix(nearBox,farBox,step(vec3(0.),r));
    vec3 t=(wall-p)/(r+vec3(.0000001));
    t.y=mix(t.y,(5.-p.y)/max(.10,r.y),gantryFootprint(p,r));
    float intersection=max(0.,min(min(t.x,t.y),t.z));
    vec3 hit=p+intersection*r;
    float fade=filmWater.y*(1.-smoothstep(25.,51.,intersection));
    vec3 roadHit=p+r*max(0.,-p.y/min(-.001,r.y));
    vec3 direct=mix(r,normalize(roadHit-center),smoothstep(.14,.57,-r.y));
    return normalize(mix(direct,normalize(hit-center),fade));
  }
  vec3 localReflection(vec3 point,vec3 dir,float gloss){
    vec3 current=localRay(point,dir,probeCenter);
    vec3 previous=localRay(point,dir,oldCenter);
    vec2 spread=max(vec2(length(dFdx(previous)),length(dFdx(current))),
      vec2(length(dFdy(previous)),length(dFdy(current))));
    // The reflected band of an overhead lamp crosses the glass even if the
    // camera follows the car exactly. Include angular travel over the shutter
    // in the reflection footprint. Distant skyline detail stays sharp.
    vec3 dx=coatTravel-dir*dot(coatTravel,dir);
    float gantry=gantryFootprint(point,dir);
    float height=mix(10.5,4.,gantry);
    // Outside the shed the pylons and lamps cross the reflection too.
    // Widen just the moving, upward-looking part of the specular lobe.
    float sweep=length(dx)*mix(.53,1.,filmWater.y)*max(0.,dir.y)*112./height;
    vec2 pixel=max(vec2(1.),spread*91.)*exp2(gloss);
    // The reflected direction turns up to twice as fast as the normal
    // during a drift. Only its horizontal component sweeps with yaw.
    float turnRadius=coatTurn*length(dir.xz);
    vec2 level=clamp(.5*log2(pixel*pixel+sweep*sweep+turnRadius*turnRadius),.87,5.);
    // The timing arch is very close to the glass. A complete high-speed
    // probe takes three frames. Sweep the parallax-corrected ray across
    // that interval in each capture, keeping the two origins separate.
    // The guard confines the extra taps to upward reflections by the arch.
    float gate=filmWater.y*smoothstep(.10,.56,dir.y)*(1.-smoothstep(4.,11.,abs(point.z-186.35)));
    vec3 a,b;
    if(gate>.001&&dot(coatTravel,coatTravel)>.000001){
      vec3 move=coatTravel*2.30;
      vec3 shiftP=localRay(point+move,dir,oldCenter)-localRay(point-move,dir,oldCenter);
      vec3 shiftC=localRay(point+move,dir,probeCenter)-localRay(point-move,dir,probeCenter);
      vec2 footprint=vec2(length(shiftP),length(shiftC))*113.;
      level=mix(level,max(level,clamp(log2(footprint+.01),.87,4.83)),gate);
      shiftP*=.45*gate;shiftC*=.45*gate;
      a=textureLod(oldSky,previous,level.x).rgb*.40
        +(textureLod(oldSky,previous+shiftP,level.x).rgb+textureLod(oldSky,previous-shiftP,level.x).rgb)*.30;
      b=textureLod(localSky,current,level.y).rgb*.40
        +(textureLod(localSky,current+shiftC,level.y).rgb+textureLod(localSky,current-shiftC,level.y).rgb)*.30;
    }else{
      a=textureLod(oldSky,previous,level.x).rgb;
      b=textureLod(localSky,current,level.y).rgb;
    }
    vec3 reflected=mix(a,b,skyMix);
    // Soft shoulder for the sun and small saturated fluorescent panels.
    return reflected/(1.+.138*max(max(reflected.r,reflected.g),reflected.b));
  }
`
const ripple=`
  vec3 pos=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
  vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
  vec3 nBody=mat3(bodyToLocal)*nWorld;
  vec3 w=pow(abs(nBody),vec3(8.));
  w/=max(.001,w.x+w.y+w.z);
  vec4 bead=texture2D(droplets,pos.zy*1.81)*w.x
      +texture2D(droplets,pos.xz*1.81)*w.y+texture2D(droplets,pos.xy*1.81)*w.z;
  vec2 perturb=bead.rg-vec2(.50196);
  vec3 micro=w.x*vec3(0.,perturb.y,perturb.x)
    +w.y*vec3(perturb.x,0.,perturb.y)+w.z*vec3(perturb,0.);
  float beadMask=bead.a*filmWater.x;
  float flake=bead.b-.5;
  // Trim strips are modelled separately on the new shell. Darken the
  // lower return below the sill, never a vertical slice of a curved panel.
  float hem=1.-smoothstep(.092,.146,pos.y);
  // Fine road film is thrown back and upwards from the two contact patches.
  // Sample the fine flake channel in car coordinates to prevent
  // this material detail from swimming during camera motion.
  float back=step(.01,pos.z);
  float aft=pos.z-mix(axleZ.x,axleZ.y,back);
  float sprayLevel=pos.y-.23-aft*.145;
  vec2 splash=vec2(pos.z+pos.x*.63,sprayLevel);
  float mist=texture2D(droplets,splash*vec2(.084,.147)).b;
  float fleck=texture2D(droplets,splash*vec2(.41,1.11)).b;
  float plume=smoothstep(.14,.39,aft)*(1.-smoothstep(.37,1.41,aft));
  float apron=smoothstep(.53,.77,abs(pos.x))*(1.-smoothstep(.19,.57,sprayLevel));
  float grime=apron*(.023+.179*plume)*clamp(.61*mist+.66*fleck+.25*flake,.0,1.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.083,.062,.045),grime);
  vec3 warp=mat3(viewMatrix)*transpose(mat3(bodyToLocal))*micro;
  clearcoatNormal=normalize(clearcoatNormal+warp*beadMask*.59);
  roughnessFactor=clamp(roughnessFactor+.022*flake-.038*beadMask+grime+.25*hem,.06,.66);
  diffuseColor.rgb*=1.+.07*flake;
`
const reflections=`
  vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),clearcoatNormal),viewMatrix);

  float cosine=clamp(dot(normalize(vViewPosition),clearcoatNormal),0.,1.);
  float layer=polish*(.082+.64*pow(1.-cosine,4.1));
  // Graphite needs a broader, dimmer highlight below the clear coat.
  // Let the local, filtered reflection describe the door and rear haunch,
  // including the ramp into the unlit shed. Keep printed ink and trim out.
  float base=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
  float mica=smoothstep(.61,.84,polish)*(1.-smoothstep(.091,.157,base));
  float veil=mica*(.031+.167*filmWater.z)*(1.-.64*filmWater.y);
  layer+=veil*(.52+.48*smoothstep(-.53,.36,R.y))*(1.-.82*pow(1.-cosine,2.));
  vec3 shine=localReflection(lacquerPoint,R,.96+material.roughness*1.8+3.7*veil+coatBlur);
  #ifdef HAS_VISIBILITY_CONE
    shine*=mix(1.,openReflection(R),.58);
  #endif
  outgoingLight=mix(outgoingLight,shine,min(.92,layer+beadMask*.145)*(1.-.82*hem)*(1.-grime));
  outgoingLight*=1.-.918*hem;
  // The directional sun is mathematically a point. Compress only extreme
  // clear-coat peaks before mip generation. A subpixel glint must not light
  // up the entire rear window via the low frequency bloom levels.
  float peakLacquer=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
  float excess=max(0.,peakLacquer-4.);
  outgoingLight*=(4.+excess/(1.+.085*excess))/max(4.,peakLacquer);
`

export function finish(probe,weather,spec=null){
  const water=new T.Vector3()
  const inverse=new T.Matrix4()
  const uniforms={
    ...(probe.uniforms||{localSky:{value:probe},oldSky:{value:probe},skyMix:{value:1},
      probeCenter:{value:new T.Vector3()},oldCenter:{value:new T.Vector3()}}),
    droplets:{value:waterBeads()},bodyToLocal:{value:inverse},filmWater:{value:water},
    coatTravel:{value:new T.Vector3()},coatTurn:{value:0},
    axleZ:{value:new T.Vector2((spec?.axle??axle).front,(spec?.axle??axle).rear)}
  }
  const glass=new T.ShaderMaterial({
    name:'Laminated glass',transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:false,
    uniforms:{...uniforms},
    vertexShader:`
      varying vec3 lacquerPoint,glassNormal;
      void main(){
        glassNormal=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        vec4 p=modelMatrix*vec4(position,1.);
        lacquerPoint=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:surface+`
      varying vec3 glassNormal;
      void main(){
        vec3 V=normalize(cameraPosition-lacquerPoint);
        vec3 N=normalize(glassNormal);
        vec3 p=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
        vec3 localN=mat3(bodyToLocal)*N;
        float side=smoothstep(.26,.69,abs(localN.x));
        float quarter=side*smoothstep(.529,.676,p.z);
        #ifdef FLIP_SIDED
          // A view through two windows also passes through the far pane.
          // Preserve its transmission without reflecting the same sky twice.
          float grazing=1.-min(1.,abs(dot(N,V)));
          // Light crossing the far pane is attenuated by both interfaces.
          float absorb=.40+.15*side+.42*pow(grazing,1.55);
          // Dark solar film in the two rear quarter lights attenuates
          // the sliver of bright sky seen at grazing angles through the cabin.
          float through=pow(.08,1./max(.18,1.-grazing));
          gl_FragColor=vec4(.006,.011,.016,mix(absorb,1.-through,quarter));
          return;
        #endif
        vec2 uv=mix(p.xz,p.zy,side)*1.86;
        vec4 bead=texture2D(droplets,uv);
        float wet=filmWater.x*bead.a;
        vec2 bend=(bead.rg-.50196)*wet;
        vec3 warp=mix(vec3(bend.x,0.,bend.y),vec3(0.,bend.y,bend.x),side);
        N=normalize(N+.32*transpose(mat3(bodyToLocal))*warp);
        float cosine=clamp(dot(N,V),0.,1.);
        float fr=.052+.53*pow(1.-cosine,4.6);
        float rear=smoothstep(.52,1.17,p.z);
        float opacity=mix(.406,.617,max(side*.91,rear))+.074*rear+.29*fr;
        opacity=mix(opacity,.854+.10*fr,quarter);
        vec3 shine=localReflection(lacquerPoint,reflect(-V,N),1.66);
        shine/=1.+.083*max(max(shine.r,shine.g),shine.b);
        vec3 tint=vec3(.006,.012,.017)+vec3(.009,.014,.019)*(1.-cosine);
        gl_FragColor=vec4(tint+shine*(fr+.085*wet)/opacity,opacity);
      }`
  })
  function lacquer(color,strength,roughness,metalness,satin=false){
    const material=new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:satin?.79:.94,
      clearcoatRoughness:satin?.274:.143,envMapIntensity:satin?.162:.21,side:T.DoubleSide})
    material.userData.shadowTravel=uniforms.coatTravel
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,uniforms,{polish:{value:strength},coatBlur:{value:satin?1.08:0}})
      shader.vertexShader='varying vec3 lacquerPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nlacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;')
      shader.fragmentShader=surface+shader.fragmentShader
        .replace('#include <map_fragment>',`
          #ifdef USE_MAP
            vec4 ink=texture2D(map,vMapUv);
            diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb,ink.a);
          #endif
        `)
        .replace('#include <clearcoat_normal_fragment_maps>','#include <clearcoat_normal_fragment_maps>\n'+ripple)
        .replace('#include <lights_physical_fragment>',`
          #include <lights_physical_fragment>
          vec3 coatX=dFdx(clearcoatNormal),coatY=dFdy(clearcoatNormal);
          float variance=dot(coatX,coatX)+dot(coatY,coatY);
          material.clearcoatRoughness=sqrt(sqrt(min(1.,pow4(material.clearcoatRoughness)+min(.009,.073*variance))));
          material.clearcoat*=1.-clamp(.96*hem+grime,0.,1.);
        `)
        .replace('#include <opaque_fragment>',reflections+'\n#include <opaque_fragment>')
    }
    return material
  }
  function weave(material){
    material.customProgramCacheKey=()=> 'carbon twill'
    material.onBeforeCompile=shader=>{
      shader.uniforms.bodyToLocal=uniforms.bodyToLocal
      shader.fragmentShader='uniform mat4 bodyToLocal;\n'+shader.fragmentShader
        .replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          vec3 point=(bodyToLocal*vec4(cameraPosition-transpose(mat3(viewMatrix))*vViewPosition,1.)).xyz;
          vec2 fiber=vec2(point.x+point.z*.73,point.y+point.z*.68)*139.;
          float support=1.-smoothstep(.17,.62,max(fwidth(fiber.x),fwidth(fiber.y)));
          float twill=sin(6.283*dot(fiber,vec2(.5,.5)))*sin(6.283*dot(fiber,vec2(-1.,1.)));
          diffuseColor.rgb*=1.+.285*twill*support;
          roughnessFactor+=.058*twill*support;
        `)
    }
  }
  function wheel(material,rubber){
    const polished=spec?.id==='a80'
    material.metalness=rubber?0:polished?.846:.78
    material.roughness=rubber?.81:polished?.259:.318
    material.customProgramCacheKey=()=>rubber?'wheel-rubber':'wheel-gunmetal'
    material.userData.shadowTravel=uniforms.coatTravel
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,uniforms)
      // The wheel shader already has the view position. Reconstruct world
      // space here to stay within the WebGL2 varying budget in tandem.
      shader.fragmentShader=surface.replace('varying vec3 lacquerPoint;','')+shader.fragmentShader
        .replace('#include <map_fragment>','#include <map_fragment>\n'+
          (rubber?'diffuseColor.rgb+=vec3(.007);':'diffuseColor.rgb=diffuseColor.rgb*.93+vec3(.023,.019,.014);'))
        .replace('#include <opaque_fragment>',`
          vec3 lacquerPoint=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          float facing=1.-max(0.,dot(normalize(vViewPosition),normal));
          vec3 environment=localReflection(lacquerPoint,ray,${rubber?'4.14':'2.95'});
          float contact=smoothstep(.004,.24,lacquerPoint.y);
          #ifdef HAS_VISIBILITY_CONE
            environment*=openReflection(ray);
          #endif
          // The arch stays on the sprung body while the wheel spins.
          vec3 hubLocal=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
          float liner=smoothstep(.38,.60,hubLocal.y)*(1.-smoothstep(.69,.857,abs(hubLocal.x)));
          environment*=1.-.83*liner;
          outgoingLight*=1.-.64*liner;
          outgoingLight+=environment*contact*${rubber?
            '(.013+.051*filmWater.x+.085*facing*facing)':
            '(vec3(.174,.163,.153)+.16*facing*facing)'};
          #include <opaque_fragment>
        `)
    }
  }
  return {
    paint:spec?.id==='a90'?lacquer(0x1e2128,.79,.357,.535,true):lacquer(0xebece8,.91,.218,.25),
    skirt:lacquer(0x111318,.47,.359,.166),
    glass,wheel,weave,bodyToLocal:uniforms.bodyToLocal,
    update(pose,dt,car){
      inverse.copy(pose).invert()
      const exposure=Math.min(.018,.64*dt)
      uniforms.coatTurn.value=(car?.yawRate||0)*exposure*338
      uniforms.coatTravel.value.set((car?.vx||0)*exposure,0,(car?.vz||0)*exposure)
      water.x=T.MathUtils.damp(water.x,.035*weather.wetness+.965*weather.glassWet,.76,dt)
      water.y=weather.shelter
      water.z=weather.night??0
    }
  }
}
