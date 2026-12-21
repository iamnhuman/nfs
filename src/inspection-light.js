import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {raceKit} from './race-kit.js'
import {driverArms} from './driver.js'
import {smokePilot} from './smoke-pilot.js'
import {splitWindows} from './cabin-light.js'
import {coneVertex,coneTransform,coneFragment,contactLight,contactUV} from './vehicle-light.js'

// A filtered RGBA8 cube still supplies the GGX response when the device
// cannot render a floating-point PMREM. Let Three integrate the Fresnel
// and roughness terms for both the clear coat and the base layer.
const directCube=/* glsl */`
  uniform samplerCube garageCube;
  uniform float cubeGain;
  vec3 bodyReflection(vec3 V,vec3 N,float r){
    vec3 ray=mix(reflect(-V,N),N,r*r);
    vec3 axis=inverseTransformDirection(ray,viewMatrix);
    return cubeGain*textureLod(garageCube,axis,clamp(log2(1.+361.*r*r),0.,7.)).rgb;
  }
`
const bodyLighting=/* glsl */`
  #include <lights_fragment_maps>
  radiance+=bodyReflection(geometryViewDir,geometryNormal,material.roughness);
  #ifdef USE_CLEARCOAT
    clearcoatRadiance+=bodyReflection(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness);
  #endif
`

// The garage shares the complete, rigid GLB and its bent normals with
// the driving scene. Only the lighting rig and finish change for a dry car.
export function displayCar(template,spec,environment=null,cube=null){
  const car=template.clone(true),paints=[]
  const racing=spec.id==='gt500',granite=spec.id==='a90'
  const cache=new Map()
  car.traverse(o=>{
    if(!o.isMesh)return
    const src=o.material
    o.castShadow=!src.transparent
    o.receiveShadow=true
    if(cache.has(src)){o.material=cache.get(src);return}
    const paint=src.name==='Primary',skirt=src.name==='Secondary'
    const m=paint||skirt?new T.MeshPhysicalMaterial({
      name:src.name,color:paint?0xffffff:0x101218,map:src.map,side:src.side,
      roughness:paint?(granite?.352:racing?.211:.158):.291,metalness:paint?(granite?.55:.235):.423,
      clearcoat:paint?(granite?.693:racing?.74:.94):.284,clearcoatRoughness:paint&&granite?.154:racing?.079:.062
    }):src.name==='LampGlass'&&granite?new T.MeshPhysicalMaterial({
      name:src.name,transparent:true,iridescence:.88,iridescenceIOR:1.48,
      iridescenceThicknessRange:[230,446],clearcoat:.24,clearcoatRoughness:.114
    }):src.clone()
    cache.set(src,m)
    if(paint)paints.push(m)
    if(m.name==='Windows'){
      m.color.setHex(granite?0x244243:racing?0x122623:0x0d2119)
      m.opacity=granite?.415:racing?.74:.683
      m.depthWrite=false;m.roughness=granite?.126:.107;m.metalness=granite?.143:racing?.465:.255
      m.envMapIntensity=granite?.923:racing?.362:.241
    }
    if(m.name==='LampGlass'){
      m.color.setHex(granite?0x68647a:0x393a3f);m.opacity=granite?.301:racing?.136:.18;m.depthWrite=false
      m.roughness=.074;m.metalness=.35;m.envMapIntensity=granite?1.51:racing?.772:1.32;m.side=T.FrontSide
    }
    if(m.name==='ProjectorLED'){
      if(racing)m.emissive.setRGB(6.1,6.21,6.45)
      else m.emissive.multiplyScalar(granite?.14:.086)
    }
    if(spec.id==='a80'){
      if(m.name==='Aluminized'){m.color.setHex(0xdad6d5);m.envMapIntensity=1.686;m.roughness=.115}
      if(m.name==='RimMaterial'){m.color.setHex(0xc9c4c1);m.envMapIntensity=1.76;m.roughness=.107;m.metalness=.944}
      if(m.name==='DiamondCut')m.envMapIntensity=1.79
      if(m.name==='LensQuartz'){m.envMapIntensity=2.277;m.roughness=.097;m.metalness=.724;m.color.setHex(0x3b424a)}
      if(m.name==='TireMaterial')m.color.setHex(0x212120)
      if(m.name==='Chin'){m.color.setHex(0x080909);m.envMapIntensity=.379;m.roughness=.292}
    }
    if(m.name==='RimMaterial'&&granite){
      m.color.setHex(0x343235)
      m.metalness=.723;m.roughness=.28;m.envMapIntensity=1.61
    }
    if(m.name==='DiamondCut'&&granite){
      m.color.setHex(0x6d6971)
      m.metalness=.749;m.roughness=.268;m.envMapIntensity=1.46
    }
    if(m.name==='TireMaterial'&&granite)m.color.setHex(0x292727)
    if(m.name==='MouldedABS'){m.color.setHex(0x393843);m.roughness=.505;m.envMapIntensity=granite?.916:1.78}
    if(m.name==='SatinBlack'){m.envMapIntensity=.189;m.roughness=.696;m.metalness=.326}
    if(m.name==='AirGuide'&&granite){m.color.setHex(0x3a3b3e);m.emissive.setScalar(.0221)}
    if(m.name==='Carmine'){m.roughness=.375;m.metalness=.216;m.color.setHex(0x970314)}
    if(m.name==='Caliper'&&granite){m.color.setHex(0xc5140b);m.roughness=.327;m.envMapIntensity=1.4}
    if(m.name==='DaylightLED')m.emissive.setRGB(.94,1.015,1.034).multiplyScalar(racing?1.88:granite?.779:.751)
    if(m.name==='TailLED')m.emissive.setRGB(1.58,.009,.003)
    if(m.name==='TwinStop')m.emissive.setRGB(.83,.007,.002)
    if(m.name==='Printing'){m.emissiveMap=m.map;m.emissive.setScalar(.053)}
    // A scene-level environment replaces per-material intensity in
    // Three. Bind the probe directly for the tinted glass and machined lip.
    if(environment&&m.envMapIntensity!==1)m.envMap=environment
    if(m.map)m.map.anisotropy=8
    m.shadowSide=T.DoubleSide
    const vinyl=racing&&paint&&m.map
    const coatedCover=granite&&m.name==='LampGlass'
    if(!m.transparent||cube||coatedCover){
      m.customProgramCacheKey=()=>[vinyl?'dry-vinyl':'dry-solid',m.transparent,!!cube,coatedCover].join('-')
      m.onBeforeCompile=s=>{
        if(cube){
          s.uniforms.garageCube={value:cube}
          s.uniforms.cubeGain={value:m.envMapIntensity===1?(granite?.86:1.87):m.envMapIntensity*1.49}
          s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+directCube)
            .replace('#include <lights_fragment_maps>',bodyLighting)
        }
        if(coatedCover){
          // A gentle thickness gradient across the vacuum-coated lamp
          // cover, in nanometres. Anchor it to the model so colour
          // shifts with the eye and light, never with screen pixels.
          s.vertexShader='varying vec3 lensPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',
            '#include <begin_vertex>\n lensPoint=position;')
          s.fragmentShader='varying vec3 lensPoint;\n'+s.fragmentShader.replace('#include <lights_physical_fragment>',`
            #include <lights_physical_fragment>
            float wedge=clamp((abs(lensPoint.x)-.41)*2.96+.31*(lensPoint.y-.62),0.,1.);
            material.iridescenceThickness=285.+215.*wedge;
          `)
        }
        if(m.transparent)return
        s.vertexShader=coneVertex+s.vertexShader.replace('#include <project_vertex>',coneTransform+'\n#include <project_vertex>')
        s.fragmentShader=coneFragment+s.fragmentShader.replace('#include <lights_fragment_end>',
          '#include <lights_fragment_end>\n'+contactLight)
        if(vinyl)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
          'vec4 art=texture2D(map,vMapUv);diffuseColor.rgb=mix(diffuseColor.rgb,art.rgb,art.a);')
      }
    }
    o.material=m
  })
  // Reproduce the small steering lock in the reference photographs. Use
  // the existing uprights, including the brakes. No body nodes are rotated.
  const steer=T.MathUtils.degToRad(granite?-2.3:racing?0:20.6)
  const joints=[]
  const store=name=>{
    const node=car.getObjectByName(name)
    joints.push([node,node.quaternion.clone(),template.getObjectByName(name).quaternion])
  }
  if(steer){
    for(const corner of ['FL','FR'])for(const part of ['Wheel','Caliper']){
      const name=corner+'_'+part
      car.getObjectByName(name).rotateY(steer)
      store(name)
    }
    car.getObjectByName('SteeringWheel').rotateZ(1.16*Math.tanh(steer*3.8))
    store('SteeringWheel')
  }
  const driver=smokePilot(car,spec.cockpitFrame)
  const far=splitWindows(car)
  const hands=driverArms(car.getObjectByName('SteeringWheel'),car,driver.uniforms,spec.cockpitFrame)
  hands.pose()
  const setSteered=on=>{
    for(const [node,posed,neutral] of joints)node.quaternion.copy(on?posed:neutral)
    hands.pose()
  }
  const parts=racing?raceKit(car):null
  return {car,paints,setSteered,driver,dispose(){
    parts?.dispose();hands.dispose();driver.dispose()
    far.material.dispose()
    for(const material of cache.values())material.dispose()
  }}
}

// The horizontal receiver comes from actual on-car BVH intersections.
// Neither the hand-authored contact patch nor an elliptical drop shadow
// would follow the different rear overhangs and wheel positions.
const occlusion=/* glsl */`
  uniform sampler2D footprint;
  ${contactUV}
  float groundLight(vec2 p){
    vec2 uv=footprintUV(p);
    vec2 q=abs(uv-.5);
    float a=texture2D(footprint,uv).r;
    return mix(.011+.989*pow(max(.0,a),2.43),1.,smoothstep(.407,.5,max(q.x,q.y)));
  }
`

// Polished concrete. The reflected image contains the current model and
// actual light tubes. Its footprint widens over the patches of worn sealer.
export function polishedFloor(maps,footprint,type){
  const plate=new Reflector(new T.PlaneGeometry(32,32),{textureWidth:828,textureHeight:512,multisample:0,clipBias:.0007})
  plate.rotation.x=-Math.PI/2
  plate.renderOrder=-10
  const target=plate.getRenderTarget()
  target.texture.generateMipmaps=true
  target.texture.minFilter=T.LinearMipmapLinearFilter
  target.texture.type=type
  const {textureMatrix,tDiffuse}=plate.material.uniforms
  plate.material.dispose()
  plate.material=new T.ShaderMaterial({
    uniforms:{textureMatrix,tDiffuse,footprint,albedo:{value:maps.floor},wear:{value:maps.rough},bump:{value:maps.floorNormal}},
    vertexShader:`
      varying vec2 ground;
      varying vec4 ref;
      uniform mat4 textureMatrix;
      void main(){
        ref=textureMatrix*vec4(position,1.);
        vec4 p=modelMatrix*vec4(position,1.);
        ground=p.xz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:`
      ${occlusion}
      varying vec4 ref;
      varying vec2 ground;
      uniform sampler2D tDiffuse,albedo,wear,bump;
      void main(){
        vec2 uv=ground*.25;
        vec2 xy=mat2(.902,.432,-.432,.902)*uv;
        vec2 tile=(xy*4.+vec2(.19,.76))/2.18;
        vec2 seam=abs(fract(tile+.5)-.5);
        vec2 df=clamp(fwidth(tile),.00015,.04);
        vec2 join=1.-smoothstep(vec2(.00025),.001+df,seam);
        float line=max(join.x,join.y);
        float fine=texture2D(albedo,xy).g;
        float stain=texture2D(albedo,uv*.464+.41).r;
        float matte=texture2D(wear,xy).g;
        vec2 n=texture2D(bump,xy).rg*2.-1.;
        vec2 grain=texture2D(bump,uv*1.416).rg*2.-1.;
        float ceiling=.74+.26*smoothstep(.0,1.,length(ground));
        vec3 base=vec3(.106,.106,.097)*(.56+2.17*fine+.63*stain)*ceiling;
        vec3 eye=normalize(cameraPosition-vec3(ground.x,0.,ground.y));
        vec2 at=ref.xy/ref.w+(.045*n+.012*grain)*vec2(.48,1.);
        vec3 reflection=textureLod(tDiffuse,at,1.26+3.17*matte+1.6*line).rgb;
        float fresnel=.052+.546*pow(max(0.,1.-eye.y),3.38);
        float glint=clamp(fresnel*(1.08-.83*matte),.052,.36);
        vec3 color=mix(base,reflection,glint)*(1.-line*.48);
        color*=groundLight(ground);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  return plate
}

export function parkingSurface(maps,footprint,apron){
  const paint=new T.MeshStandardMaterial({color:0xffffff,roughness:.92,metalness:0,envMapIntensity:.82})
  paint.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{footprint,aggregate:{value:maps.asphalt},paving:{value:maps.floor}})
    s.vertexShader='varying vec2 ground;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nground=position.xz;')
    s.fragmentShader=occlusion+'\nvarying vec2 ground;uniform sampler2D aggregate,paving;\n'+s.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 uv=ground*.252;
        float fine=texture2D(aggregate,uv).r;
        float dirt=texture2D(paving,mat2(.31,.125,-.125,.31)*uv).r;
        float grain=texture2D(aggregate,uv*2.86+.652).g;
        float detail=texture2D(aggregate,uv*1.58+vec2(.108,.534)).r;
        float asphalt=max(.029,-.119+fine*.637+grain*.595+detail*.661+dirt*.027);
        float grit=texture2D(aggregate,ground*.73).r-.232;
        asphalt+=clamp((grit+.247*(detail-.224))*1.4,-.166,.201);
        vec2 bays=mat2(.518,.855,-.855,.518)*ground+vec2(.36,.62);
        float dash=abs(fract((bays.x+.58)*.394)-.5)*2.54;
        float stripe=1.-smoothstep(.03,.044+fwidth(bays.x),dash+.033*(.3-grain));
        stripe*=(1.-smoothstep(6.2,6.22,abs(bays.y)))*smoothstep(2.3,2.32,bays.y);
        diffuseColor.rgb=mix(asphalt*vec3(.832,.85,.896),vec3(.626,.351,.138),stripe*.611);
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=mix(sqrt(groundLight(ground)),1.,.043);
        #include <opaque_fragment>`)
  }
  // End the road at the rail. Extending a ground plane to the horizon
  // wipes out the landscape behind it when looking across the parking bay.
  const {left,right,back,x,z,angle,pitch}=apron
  const geometry=new T.BufferGeometry()
  const gate=left+pitch*8
  geometry.setAttribute('position',new T.Float32BufferAttribute([
    left-.08,0,.08,right+.08,0,.08,right+.08,0,back,
    gate+pitch,0,back,gate,0,back,left-.08,0,back,
    gate,-2.6,back-23,gate+pitch,-2.6,back-23,
    // Split normals at the lip. The level bays don't slope into the ramp.
    gate,0,back,gate+pitch,0,back
  ],3))
  geometry.setIndex([0,1,2, 0,2,3, 0,3,4, 0,4,5, 8,9,7, 8,7,6])
  geometry.rotateY(angle).translate(x,0,z)
  geometry.computeVertexNormals()
  const ground=new T.Mesh(geometry,paint)
  ground.receiveShadow=true
  return ground
}
