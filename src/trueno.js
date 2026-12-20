import {restorePanels} from './panels.js'
import {finish} from './paint.js'
import * as T from 'three'
import {clamp} from './track.js'
import {cockpit} from './cockpit.js'
import {Conditions} from './conditions.js'
import {beamPower,headlampCone,headlampIntensity} from './bounce.js'
import {hallWeight} from './depot.js'
import {frontRate,stopLamp} from './rolling.js'

function plate(partner){
  const c=document.createElement('canvas')
  c.width=1024;c.height=512
  const g=c.getContext('2d')
  g.fillStyle='#eaeadd';g.fillRect(0,0,1024,512)
  g.fillStyle=g.strokeStyle='#123b30'
  g.lineWidth=13;g.strokeRect(18,18,988,476)
  g.textAlign='center'
  g.font='bold 134px sans-serif';g.fillText('横浜  330',512,155)
  g.font='bold 115px sans-serif';g.fillText('せ',112,390)
  g.font='bold 328px Arial';g.fillText(partner?'86-21':'86-07',562,445,771)
  for(const x of [143,881]){
    g.beginPath();g.arc(x,86,17,0,2*Math.PI);g.fill()
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  return map
}
function glowMap(){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const g=c.getContext('2d')
  const glow=g.createRadialGradient(64,64,0,64,64,64)
  for(const [u,a] of [[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])
    glow.addColorStop(u,'rgba(255,255,255,'+a+')')
  g.fillStyle=glow;g.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}

export function tuneCar(scene,model,probe,weather=new Conditions(),partner=false) {
  const rig=new T.Group(),suspension=new T.Group()
  scene.add(rig);rig.add(suspension);suspension.add(model)
  model.scale.setScalar(.01)
  model.rotation.y=Math.PI
  model.position.y=-.006
  restorePanels(model)
  const finishCoat=finish(probe,weather)
  const {paint,skirt,glass}=finishCoat
  if(partner)paint.color.setHex(0xc6170b)
  paint.shadowSide=skirt.shadowSide=T.BackSide
  const brake={value:0},reverse={value:0}
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    mesh.receiveShadow=true
    mesh.castShadow=!/Interior|SteeringWheel|Caliper|Brake Disc|RimMaterial|LampCovers|Reflector|LicensePlate/.test(mesh.name)
    const m=mesh.material
    if(m.map) m.map.anisotropy=4
    if(m.name==='Primary')mesh.material=paint
    if(m.name==='Secondary')mesh.material=skirt
    if(m.name==='Windows'){mesh.material=glass;mesh.castShadow=false}
    if(/^(Interior|Seatbelt|SteeringWheel)/.test(m.name)){
      // Unfiltered metal in the source upholstery atlas leaves tiny mirror
      // facets on the seats and dashboard. The cabin is mainly textured vinyl.
      m.metalness=Math.min(m.metalness,.19)
      m.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader
          .replace('#include <roughnessmap_fragment>',
            '#include <roughnessmap_fragment>\nroughnessFactor=max(.55,roughnessFactor);')
          .replace('#include <lights_fragment_end>',`
            #include <lights_fragment_end>
            reflectedLight.directDiffuse*=.77;
            // Narrow glints through two panes exceed the seat fabric's
            // specular response. Bound their energy while retaining the
            // colour of reflected strip lights and the broader sun wash.
            vec3 vinyl=reflectedLight.directSpecular*.57;
            reflectedLight.directSpecular=vinyl/(1.+7.4*max(vinyl.r,max(vinyl.g,vinyl.b)));
          `)
      }
    }
    if(m.name==='LicensePlate'){
      m.map=plate(partner);m.normalMap=null
      m.emissiveMap=m.map;m.emissive.setScalar(.17)
    }
    if(mesh.castShadow&&mesh.material.side===T.DoubleSide)mesh.material.shadowSide=T.BackSide
    if(m.name==='TireMaterial'||m.name==='RimMaterial')finishCoat.wheel(m,m.name==='TireMaterial')
    if(mesh.name==='Headlights_Reflector_0'){
      mesh.material=new T.ShaderMaterial({
        name:'Prismatic headlamps',side:T.DoubleSide,uniforms:{bodyToLocal:finishCoat.bodyToLocal},
        vertexShader:`
          uniform mat4 bodyToLocal;
          varying vec3 local,eye;
          void main(){
            vec4 p=modelMatrix*vec4(position,1.);
            local=(bodyToLocal*p).xyz;
            eye=mat3(bodyToLocal)*(cameraPosition-p.xyz);
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,
        fragmentShader:`
          varying vec3 local,eye;
          void main(){
            vec2 uv=(vec2(abs(local.x),local.y)-vec2(.515,.698))/vec2(.104,.08);
            vec3 direction=normalize(eye);
            float axis=pow(max(0.,-direction.z),7.);
            float aperture=1.-smoothstep(.82,1.04,max(abs(uv.x),abs(uv.y)));
            vec2 ridges=uv*vec2(27.,9.);
            vec2 width=fwidth(ridges);
            vec2 louvre=cos(ridges*3.1416)*(1.-smoothstep(vec2(.48),vec2(1.87),width));
            float glint=.79+.241*louvre.x+.17*louvre.y;
            float lamp=exp(-dot(uv,uv)*2.93)*(3.31+axis*7.59);
            float glass=.22+glint*aperture*(.73+axis*1.33+lamp);
            gl_FragColor=vec4(vec3(1.,.817,.528)*glass,1.);
          }`
      })
    }
    if(mesh.name==='CarBody_LampCovers_0'){
      const lenses=m.clone()
      mesh.material=lenses
      lenses.metalness=.12;lenses.roughness=.24;lenses.opacity=.89
      lenses.side=T.FrontSide
      lenses.onBeforeCompile = shader=>{
        Object.assign(shader.uniforms,{braking:brake,reverseGear:reverse,bodyToLocal:finishCoat.bodyToLocal})
        shader.vertexShader='uniform mat4 bodyToLocal;varying vec3 lensPosition;\n'+
          shader.vertexShader.replace('#include <begin_vertex>',
            '#include <begin_vertex>\nlensPosition=(bodyToLocal*modelMatrix*vec4(transformed,1.)).xyz;')
        shader.fragmentShader='uniform float braking,reverseGear;varying vec3 lensPosition;\n'+
          shader.fragmentShader.replace('#include <emissivemap_fragment>',`
            float redLens = smoothstep(.02,.32,diffuseColor.r-diffuseColor.g*10.);
            float whiteLens = smoothstep(.19,.71,diffuseColor.b);
            vec2 p=vec2(abs(lensPosition.x),lensPosition.y);
            vec2 cell=vec2(min(abs(p.x-.36),abs(p.x-.574)),p.y-.681);
            float center=exp(-dot(cell*vec2(98.,233.),cell));
            vec2 scaled=p*vec2(57.,63.);
            vec2 prisms=cos(scaled*6.2832)*(1.-smoothstep(vec2(.27),vec2(.86),fwidth(scaled)));
            float ribs=1.+dot(vec2(.122,.214),prisms);
            float rim=smoothstep(.0,.016,min(.749-p.y,p.y-.613));
            float filament=(.2+center*2.01)*ribs*(.42+.58*rim);
            totalEmissiveRadiance += vec3(1.,.008,.002)*redLens*filament*(.89+braking*2.48)
              + vec3(2.3,2.2,1.95)*whiteLens*reverseGear;
          `)
      }
    }
  })

  // Detach the wheel assemblies so body roll moves the sprung mass only.
  const wheels=['FL','FR','RL','RR'].map(name=>{
    const wheel=model.getObjectByName(name+'_Wheel')
    const caliper=model.getObjectByName(name+'_Caliper')
    const pivot=new T.Group()
    pivot.position.copy(wheel.getWorldPosition(new T.Vector3()))
    rig.add(pivot);pivot.attach(wheel);pivot.attach(caliper)
    const axle=new T.Group()
    pivot.add(axle);axle.attach(wheel)
    return {pivot,axle}
  })
  const map=glowMap()
  function glow(color,x,y,z,w,h){
    const mat=new T.SpriteMaterial({map,color,blending:T.AdditiveBlending,depthWrite:false,
      transparent:true,fog:false})
    const sprite=new T.Sprite(mat)
    sprite.position.set(x,y,z)
    sprite.scale.set(w,h,1)
    suspension.add(sprite)
    return sprite
  }
  const tails=[]
  for(const s of [-1,1]){
    tails.push(glow(0xff0a04,s*.37,.68,2.073,.72,.56),glow(0xff1002,s*.573,.68,2.065,.67,.54))
    glow(0xffe4b0,s*.515,.698,-1.995,.88,.72).material.opacity=.71
    glow(0xffd6ad,s*.515,.698,-1.995,1.34,.077).material.opacity=.47
  }
  const profile=headlampProfile()
  const headlights=[-1,1].map(side=>{
    const lamp=new T.SpotLight(0xffefd3,345,54,headlampCone,.40,1.77)
    lamp.position.set(.515*side,.697,-2.014)
    lamp.target.position.set(.96*side,-.14,-16.)
    lamp.map=profile
    suspension.add(lamp,lamp.target)
    return lamp
  })
  const driver=cockpit(suspension,model,glass)
  const flame=glow(0x28bfff,-.469,.246,2.12,.43,.39)
  const plume=new T.Mesh(new T.ConeGeometry(.046,.42,8),new T.MeshBasicMaterial({
    color:new T.Color(1,2.2,7),blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  plume.rotation.x=Math.PI/2
  plume.position.set(-.469,.246,2.248)
  suspension.add(plume)
  let pop=0,gear=1
  return {
    rig,paint,suspension,cabinPose:suspension.matrixWorld,
    record(to){
      to.pitch=suspension.rotation.x;to.roll=suspension.rotation.z
      to.frontRotation=wheels[0].axle.rotation.x
      to.rearRotation=wheels[2].axle.rotation.x
      to.flare=plume.visible
    },
    update(car,input,dt,inside=false){
      rig.position.set(car.x,0,car.z)
      rig.rotation.y=car.heading
      const playback=car.frontRotation!==undefined
      suspension.rotation.z=car.roll??T.MathUtils.damp(suspension.rotation.z,clamp(-car.lateralAccel*.0018,-.044,.044),10,dt)
      suspension.rotation.x=car.pitch??T.MathUtils.damp(suspension.rotation.x,clamp(car.accel*.00145,-.022,.014),12,dt)
      suspension.updateWorldMatrix(true,false)
      driver?.(car,dt,inside,weather)
      finishCoat.update(suspension.matrixWorld,dt,car)
      const power=headlampIntensity({night:weather.night,shelter:hallWeight(car.x,car.z)})
      for(const light of headlights)light.intensity=power
      for(let i=0;i<4;i++){
        const {axle,pivot}=wheels[i]
        if(i<2)pivot.rotation.y=car.steerAngle
        if(playback)axle.rotation.x=i>1?car.rearRotation:car.frontRotation
        else axle.rotation.x-=dt*(i>1?car.wheelSpin:frontRate(car))
      }
      brake.value=stopLamp(car,input)
      reverse.value=car.gear<0?1:0
      for(const tail of tails)tail.material.opacity=.34+brake.value*.65
      if(!playback){
        if(gear<car.gear && gear>0 && car.rpm>5000)pop=.09
        gear=car.gear
        pop=Math.max(pop-dt,0)
      }
      flame.visible=plume.visible=playback?car.flare:car.boosting||pop>0
      if(flame.visible&&dt>0){
        flame.material.color.set(car.boosting?0x38bbff:0xff7b23)
        plume.material.color.copy(flame.material.color).multiplyScalar(5)
        plume.scale.y=.62+Math.random()*.47
        flame.scale.setScalar(.26+Math.random()*.58)
      }
    }
  }
}

// Smooth asymmetric low beam with a cutoff, broad fill and a hot centre.
function headlampProfile(){
  const n=128,data=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=(x+.5)/n*2-1,v=(y+.5)/n*2-1
    const power=Math.round(255*beamPower(u,v))
    data.set([power,power,power,255],(y*n+x)*4)
  }
  const map=new T.DataTexture(data,n,n)
  map.minFilter=map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
