import * as T from 'three'
import {LIGHT} from './bake-layout.js'
import {Conditions} from './conditions.js'

// Rotate the panorama so the sun cuts across the bridge, just above the city.
export const sun = new T.Vector3(...LIGHT.sun).normalize()
const rotation = .687 - Math.atan2(sun.z,sun.x)
export const panoramaRotation=rotation
const sampleSky = `
  uniform sampler2D panorama;
  uniform vec3 sun;
  uniform float rotation;
  uniform vec4 conditions;
  vec3 sky(vec3 ray){
    vec2 st = vec2(fract(.5+(atan(ray.z,ray.x)+rotation)*.15915494),
                   .5 + asin(clamp(ray.y-sun.y+.033,-1.,1.))*.3183099);
    vec3 hdr = texture2D(panorama,st).rgb;
    float day = max(dot(sun,ray),0.);
    vec3 dusk = mix(vec3(.104,.168,.298),vec3(.49,.225,.12),pow(day,7.));
    float lum=dot(hdr,vec3(.3,.6,.1));
    vec3 clouds=vec3(.016,.037,.081)*min(.68,lum*.45)+vec3(.003,.006,.009);
    vec3 color = mix(hdr*dusk,clouds,conditions.x);
    color += conditions.w*vec3(1.,.45,.12)*(.22*pow(day,85.)+1.23*pow(day,1600.));
    color += conditions.w*vec3(27.,16.,5.)*smoothstep(.999953,.99998,day);
    return mix(mix(vec3(.378,.303,.339),vec3(.025,.039,.067),conditions.x),color,smoothstep(-.031,.074,ray.y));
  }
`

export function lightWorld(scene,hdr,normal,small,weather=new Conditions()){
  hdr.mapping=T.EquirectangularReflectionMapping
  scene.environment=hdr
  scene.environmentIntensity=.22
  scene.environmentRotation.y=rotation
  scene.fog=new T.FogExp2(0xa899a2,.0028)
  const uniforms={panorama:{value:hdr},sun:{value:sun},rotation:{value:rotation},
    ripples:{value:normal},time:{value:0},conditions:weather.uniform}
  const sky = new T.Mesh(new T.SphereGeometry(1,36,18),new T.ShaderMaterial({
    side:T.BackSide,uniforms,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,
    fragmentShader:sampleSky+`
      varying vec3 ray;
      void main(){ gl_FragColor=vec4(sky(normalize(ray)),1.); }`
  }))
  sky.frustumCulled=false;sky.renderOrder=-10
  scene.add(sky)
  const water=new T.Mesh(new T.PlaneGeometry(2600,2600),new T.ShaderMaterial({
    uniforms,vertexShader:`
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader:sampleSky+`
      varying vec3 point;
      uniform sampler2D ripples;
      uniform float time;
      void main(){
        vec2 noise=texture2D(ripples,point.xz*vec2(.015,.046)+time*.004).rg
          + texture2D(ripples,point.zx*.01-time*.007).rg-1.;
        vec3 R=reflect(normalize(point-cameraPosition),normalize(vec3(noise.x*.19,1.,noise.y*.24)));
        vec3 c=mix(vec3(.009,.036,.059)*(1.-.8*conditions.x),sky(R),.37);
        vec3 haze=mix(vec3(.38,.32,.36),vec3(.02,.036,.053),conditions.x);
        gl_FragColor=vec4(mix(c,haze,smoothstep(120.,740.,distance(point,cameraPosition))),1.);
      }`
  }))
  water.rotation.x=-Math.PI/2
  water.position.y=-7.5
  scene.add(water)
  const key=new T.DirectionalLight(new T.Color(1,4.48/8.6,1.85/8.6),8.6)
  key.castShadow=true
  key.shadow.autoUpdate=false
  const half=small?27:39
  Object.assign(key.shadow.camera,{left:-half,right:half,top:half,bottom:-half,near:.5,far:250})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.setScalar(small?1024:2048)
  key.shadow.bias=-.000058;key.shadow.normalBias=.019
  key.shadow.radius=2
  const hemi=new T.HemisphereLight(0xacc8ff,0x7d6468,.51)
  const dayFog=new T.Color(0xbfa9a1),nightFog=new T.Color(0x24354b)
  const lamps=Array.from({length:small?2:4},()=>new T.PointLight(0xffffff,0,24,2))
  scene.add(key,key.target,hemi,...lamps)
  const ranking=[]
  const prev=new T.Vector3(Infinity,Infinity,Infinity)
  const axisX=new T.Vector3(-sun.z,0,sun.x).normalize()
  const axisY=new T.Vector3().crossVectors(sun,axisX)
  const texel=2*half/key.shadow.mapSize.x
  const update=(car,t,anotherMoving=false)=>{
    uniforms.time.value=t
    scene.environmentIntensity=.16*weather.day
    scene.fog.color.copy(dayFog).lerp(nightFog,weather.night)
    scene.fog.density=.00237+.00092*weather.rain
    hemi.intensity=.43*weather.day+.037
    key.intensity=8.6*weather.sun
    const moved=Math.hypot(car.x-prev.x,car.z-prev.z)>.011||Math.abs(car.heading-prev.y)>.006
    key.shadow.needsUpdate=!key.shadow.map||((moved||anotherMoving)&&weather.sun>.0001)
    if(key.shadow.needsUpdate)prev.set(car.x,car.heading,car.z)
    key.target.position.set(car.x,0,car.z)
    // Snap in sun space, not world space. This prevents shadow swimming as
    // the car advances by a fraction of a shadow texel per frame.
    for(const axis of [axisX,axisY]){
      const offset=key.target.position.dot(axis)
      key.target.position.addScaledVector(axis,Math.round(offset/texel)*texel-offset)
    }
    key.position.copy(key.target.position).addScaledVector(sun,140)
    // All emitters contribute diffuse light to the bake. Pick the strongest
    // local sources for highlights on the moving car and road normal map.
    const lights=scene.userData.sources||[]
    if(ranking.length!==lights.length){
      ranking.length=0
      for(const point of lights)ranking.push({point,brightness:Math.max(point[3],point[4],point[5])})
    }
    for(const candidate of ranking){
      const p=candidate.point
      const r2=(p[0]-car.x)**2+(p[2]-car.z)**2+(p[1]-1.2)**2
      candidate.score=candidate.brightness*Math.max(0,1-r2/729)/(r2+1)
    }
    ranking.sort((a,b)=>b.score-a.score)
    const cutoff=ranking[lamps.length]?.score||0
    for(let j=0;j<lamps.length;j++){
      const light=lamps[j],hit=ranking[j]
      if(!hit||hit.score<.001){light.intensity=0;continue}
      const p=hit.point
      light.position.fromArray(p)
      light.color.fromArray(p,3)
      light.intensity=weather.electric*T.MathUtils.smoothstep(hit.score,cutoff,cutoff*1.76+.037)
    }
  }
  update.sunLight=key
  return update
}

// Stage a complete cube privately. No reflective surface ever sees faces
// from different probe positions. The two published captures have independent
// origins so both can be parallax corrected before the transition.
export function reflectionProbe(renderer,scene,road,small,floatType,field,weather){
  const maps=Array.from({length:3},()=>({
    target:new T.WebGLCubeRenderTarget(small?128:256,{
      generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:floatType
    }),center:new T.Vector3()
  }))
  const queue=new ProbeQueue(maps)
  const cube=new T.CubeCamera(.37,1100,maps[0].target)
  const uniforms={
    localSky:{value:maps[0].target.texture},probeCenter:{value:maps[0].center},
    oldSky:{value:maps[0].target.texture},oldCenter:{value:maps[0].center},skyMix:{value:1}
  }
  function publish(){
    const {previous,current}=queue
    uniforms.localSky.value=current.target.texture
    uniforms.probeCenter.value=current.center
    uniforms.oldSky.value=previous.target.texture
    uniforms.oldCenter.value=previous.center
    uniforms.skyMix.value=queue.mix
  }
  // The captures cannot recurse through the road reflector. Draw the same
  // ribbon with its diffuse and distant solar visibility buffers instead.
  const floor=new T.Mesh(road.geometry,new T.ShaderMaterial({
    name:'Road in secondary cameras',
    uniforms:{...field.uniforms,paving:{value:road.material.map},weather:weather.uniform,
      fogColor:{value:scene.fog.color}},
    vertexShader:`
      varying vec2 lane;
      varying float depth;
      void main(){
        lane=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        depth=-p.z;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      uniform sampler2D solarMap,practicalMap,paving;
      uniform float inverseLength,useBake;
      uniform vec2 energy;
      uniform vec3 fogColor;
      uniform vec4 weather;
      varying vec2 lane;
      varying float depth;
      void main(){
        float x=abs(lane.x);
        vec2 uv=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);
        vec3 a=texture2D(solarMap,uv).rgb;
        vec4 b=texture2D(practicalMap,uv);
        vec3 e=mix(vec3(.16*energy.x+.025),4.*(a*a*energy.x+b.rgb*b.rgb*energy.y),useBake);
        e+=vec3(.429,.224,.092)*weather.w*b.a;
        float width=max(.007,fwidth(x)*.64);
        float along=max(.01,fwidth(lane.y)*.67);
        float d=mod(lane.y+5.45,11.)-5.5;
        float dash=smoothstep(-along,along,d+2.05)-smoothstep(-along,along,d-2.05);
        dash=mix(dash,4.1/11.,smoothstep(2.,4.4,along));
        vec2 band=vec2(x-8.82,x-2.95);
        vec2 lines=smoothstep(-width,width,band+.084)-smoothstep(-width,width,band-.084);
        vec3 ground=texture2D(paving,lane*.196).rgb*.36;
        ground=mix(ground,vec3(.59),max(lines.x,lines.y*dash));
        gl_FragColor=vec4(mix(ground*e+.008,fogColor,smoothstep(54.,405.,depth)),1.);
      }`
  }))
  floor.rotation.copy(road.rotation)
  floor.visible=false
  scene.add(floor)
  const eye=new T.Vector3()
  function capture(rig,render){
    const previousTarget=renderer.getRenderTarget()
    const prev=renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate=false
    rig.visible=road.visible=false;floor.visible=true
    try {render()}
    finally {
      rig.visible=road.visible=true;floor.visible=false
      renderer.setRenderTarget(previousTarget)
      renderer.shadowMap.autoUpdate=prev
    }
  }
  function behind(rig,camera,buffer){
    capture(rig,()=>{
      renderer.setRenderTarget(buffer)
      renderer.render(scene,camera)
    })
  }
  return {uniforms,behind,refresh(rig,force,changing,car,dt,compact){
    eye.set(rig.position.x,1.07,rig.position.z)
    if(force||!queue.current){
      queue.reset(eye)
      cube.position.copy(eye)
      cube.renderTarget=queue.current.target
      cube.renderTarget.texture.generateMipmaps=true
      capture(rig,()=>cube.update(renderer,scene))
      publish()
      return
    }
    if(dt===0)return
    const rate=compact?1:car.speed>18?2:1
    const lead=Math.min(.18,4.3*dt/rate)
    eye.x+=lead*car.vx
    eye.z+=lead*car.vz
    const running=queue.advance(eye,rate,changing,(stage,face)=>{
      cube.position.copy(stage.center)
      cube.updateMatrixWorld()
      // Generate levels only after the final face. Cubemap seams therefore
      // never pull stale highlights into the specular lobe.
      stage.target.texture.generateMipmaps=face===5
      capture(rig,()=>{
        renderer.setRenderTarget(stage.target,face)
        renderer.render(scene,cube.children[face])
      })
    })
    if(running)publish()
  }}
}

export class ProbeQueue {
  constructor(maps){this.maps=maps}
  reset(eye){
    this.current=this.previous=this.maps[0]
    this.staging=this.maps[1]
    this.current.center.copy(eye)
    this.face=0;this.mix=1;this.unsettled=false
  }
  advance(eye,rate,changing,draw){
    const last=this.mix
    this.mix=Math.min(1,last+rate/6)
    // A stopped car can see a storm clear or a tower fall. Take one whole
    // cube after the transition so its first faces never retain the old light.
    if(changing)this.unsettled=true
    if(!this.face){
      if(!this.unsettled&&this.current.center.distanceToSquared(eye)<.35*.35)
        return this.mix!==last
      this.unsettled=changing
      this.staging.center.copy(eye)
    }
    for(let i=0;i<rate;i++){
      draw(this.staging,this.face)
      if(++this.face===6){
        this.previous=this.current
        this.current=this.staging
        this.staging=this.maps.find(m=>m!==this.current&&m!==this.previous)
        this.mix=0
        this.face=0
        break
      }
    }
    return true
  }
}
