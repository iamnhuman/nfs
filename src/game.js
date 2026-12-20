import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {CarDynamics,DisplayPose} from './dynamics.js'
import {Tandem} from './tandem.js'
import {Pilot,driving} from './pilot.js'
import {TourCamera} from './tour.js'
import {DriveAudio} from './audio.js'
import {TireEffects} from './effects.js'
import {TireVolume} from './smoke.js'
import {Circuit,clamp,HALF_WIDTH} from './track.js'
import {Run} from './run.js'
import {makeRoad} from './road.js'
import {lightWorld,reflectionProbe} from './light.js'
import {rearMirror} from './mirror.js'
import {buildHighway} from './highway.js'
import {filterDistrictLamps} from './emitters.js'
import {addSkyline} from './skyline.js'
import {readMinus} from './minus-model.js'
import {QuayDust} from './ash.js'
import {addHarbour,HarbourClock,lookout,targets} from './harbour.js'
import {addDocks} from './docks.js'
import {addDepot,hallWeight} from './depot.js'
import {addWaterside} from './waterside.js'
import {addGallery} from './gallery.js'
import {addObservatory} from './observatory.js'
import {addGreenery} from './greenery.js'
import {structuralLighting} from './structural-light.js'
import {installVehicleLight} from './vehicle-light.js'
import {Conditions,climates} from './conditions.js'
import {IrradianceField} from './irradiance.js'
import {HeadlampBounce} from './bounce.js'
import {lightVolume} from './air.js'
import {weatherEffects} from './weather-fx.js'
import {portGlass} from './port-glass.js'
import {commuter} from './rail.js'
import {film} from './film.js'
import {tuneCar} from './trueno.js'
import {installDetail} from './lod.js'
import {distanceFilter} from './visibility.js'
import {Telemetry} from './telemetry.js'
import {FrameBudget,reflectionSize} from './quality.js'
import {Chase} from './camera.js'
import {PhotoCamera} from './photo.js'
import {Replay} from './replay.js'
import {get,createHUD,stopwatch} from './hud.js'
import {controls} from './input.js'

const colors=[['Жемчуг',0xebece8],['Кармин',0xb81015],['Синий металлик',0x165cbd],
  ['Мандарин',0xff681c],['Графит',0x292e38]]
const presets=['Авто','Высокая','Экономная']
const fixed=1/120
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
function saved(){
  try{
    const prefs=JSON.parse(localStorage.getItem('bayside-86-v1'))||{}
    const choice=(value,count)=>Number.isInteger(value)&&value>=0&&value<count?value:0
    const score=value=>Number.isFinite(value)&&value>0?value:0
    return {
      quality:choice(prefs.quality,presets.length),paint:choice(prefs.paint,colors.length),
      aa:typeof prefs.aa==='string'?prefs.aa:'Авто',
      climate:choice(prefs.climate,climates.length),muted:prefs.muted===true,leviathan:prefs.leviathan!==false,
      record:score(prefs.record),lap:score(prefs.lap),pairBest:score(prefs.pairBest)
    }
  }catch{return {}}
}
function save(data){
  try{localStorage.setItem('bayside-86-v1',JSON.stringify(data))}catch{/* Private mode */}
}

async function assets(renderer) {
  const textures=new T.TextureLoader().setPath('/assets/')
  const names={
    asphalt:'asphalt_04_diff_2k',normal:'asphalt_04_nor_gl_2k',roughness:'asphalt_04_rough_2k',
    cracks:'asphalt_02_diff_1k',concrete:'cracked_concrete_wall_diff_1k',
    concreteNormal:'cracked_concrete_wall_nor_gl_1k',shutter:'painted_metal_shutter_diff_1k',
    shed:'shed-diff.webp',shops:'shops-diff.webp',office:'office-diff.webp',homes:'homes-diff.webp',quay:'quay-diff.webp',
    minusSkin:'minus-diff.webp',minusNormal:'minus-normal.webp',fins:'fins-diff.webp',finsNormal:'fins-normal.webp',
    veins:'fissures.webp',enamel:'enamel-diff.jpg',hide:'saurian-diff.jpg',freight:'freight-diff.jpg',bridge:'salt-diff.webp',leaves:'quay-leaves-diff.png'
  }
  let done=0
  function tick(r){get('progress').style.transform='scaleX('+(++done/(Object.keys(names).length+10))+')';return r}
  const binary=name=>new T.FileLoader().setResponseType('arraybuffer').loadAsync('/assets/'+name+'.bin').then(tick)
  const [car,hdr,irradiance,air,lod,visibility,cityLight,...maps]=await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/assets/trueno.glb').then(tick),
    new HDRLoader().loadAsync('/assets/belfast.hdr').then(tick),
    binary('irradiance'),binary('air'),binary('trueno-lod'),binary('trueno-light'),binary('city-light'),
    binary('minus').then(readMinus).then(rig=>['monster',rig]),
    binary('yard-light').then(bytes=>['yardLight',bytes]),
    binary('collapse').then(bytes=>['collapse',bytes]),
    ...Object.entries(names).map(async ([key,file])=>{
      const map=await textures.loadAsync(file.includes('.')?file:file+'.jpg')
      if(file.includes('diff'))map.colorSpace=T.SRGBColorSpace
      map.wrapS=map.wrapT=T.RepeatWrapping
      map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
      return tick([key,map])
    })
  ])
  installVehicleLight(car.scene,visibility)
  return {model:car.scene,hdr,irradiance,volume:lightVolume(air),lod,cityLight,maps:Object.fromEntries(maps)}
}

export async function start(error,makeRenderer=opts=>new T.WebGLRenderer(opts),director=null){
  const prefs=saved()
  const small=matchMedia('(pointer: coarse)').matches
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.065,1220)
  const canvas=get('world')
  const renderer=makeRenderer({canvas,powerPreference:'high-performance',alpha:false,antialias:false})
  const stats=new Telemetry(renderer,get('telemetry'))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=.97
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const type=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
    ? T.HalfFloatType:T.UnsignedByteType
  const {model,hdr,irradiance,volume,lod,cityLight,maps}=await assets(renderer)
  get('stage').textContent='Подготовка освещения'
  await nextFrame()
  const track=new Circuit()
  const car=new CarDynamics()
  const tandem=new Tandem(track,prefs.pairBest||0)
  const mainPose=new DisplayPose(car),otherPose=new DisplayPose(tandem.car)
  // Inherit live tandem stats and controls, but give graphics a private pose.
  const visiblePair=Object.create(tandem)
  visiblePair.car=otherPose.visible
  const audio=new DriveAudio()
  canvas.addEventListener('pointerdown',()=>audio.unlock())
  const run=new Run(track.length,prefs.record,prefs.lap)
  const replay=new Replay()
  const hud=createHUD(track)
  const chase=new Chase(camera,canvas,track)
  const demo=director?null:new URLSearchParams(globalThis.location?.search).get('demo')
  const watchLap=demo==='lap'||demo==='cinema'
  let preferredClimate=prefs.climate||0,pilot=null,tour=null
  const weather=new Conditions(demo==='lap'?2:demo==='cinema'?0:preferredClimate)
  const bounce=new HeadlampBounce(track,small)
  const field=new IrradianceField(irradiance,track.length,maps,bounce.lights)
  const illuminate=lightWorld(scene,hdr,small,weather)
  // Three's built-in PMREM filter allocates renderable half floats. Devices
  // without that capability keep the explicit sky, SH and local captures.
  if(type===T.UnsignedByteType)scene.environment=null
  const mist=new TireVolume(small)
  const road=makeRoad(scene,track,maps,weather,mist)
  road.mirror.texture.type=type
  const probe=reflectionProbe(renderer,scene,road.road,small,type,field,weather)
  buildHighway(scene,track,maps)
  const strikes=targets(),encounter=new HarbourClock(prefs.leviathan)
  const skyline=addSkyline(scene,weather,{...maps,hdr,cityLight,
    energy:field.uniforms.energy,useBake:field.uniforms.useBake},strikes)
  const portWindows=portGlass({...maps,hdr},weather)
  const docks=addDocks(scene,track,{...maps,hdr,portWindows,energy:field.uniforms.energy,useBake:field.uniforms.useBake},weather)
  addDepot(scene,maps)
  addWaterside(scene,track,maps,weather)
  addGallery(scene,track,maps)
  const observation=addObservatory(scene,maps)
  const planting=addGreenery(scene,track,maps,weather)
  structuralLighting(scene)
  filterDistrictLamps(scene)
  const cull=distanceFilter(scene)
  const dust=new QuayDust(small,camera),motions=[]
  const harbour=addHarbour(scene,weather,{...maps,hdr},strikes,skyline.children[0].material,small,renderer,{dust,motions,entries:illuminate.tide.entries})
  const animateTrain=commuter(scene,maps,portWindows)
  illuminate.tide.bind(camera,type)
  // Clone the unmodified node hierarchy before detaching the wheel groups.
  // Vertex buffers and images are shared. Mutable materials stay independent.
  const partnerModel=model.clone(true)
  partnerModel.traverse(o=>{if(o.isMesh)o.material=o.material.clone()})
  const detail=installDetail(model,lod,camera)
  const toyota=tuneCar(scene,model,probe,weather)
  const rear=rearMirror(toyota,probe,small,type)
  field.apply(scene)
  field.apply(road.road,'road')
  field.apply(toyota.rig,'vehicle')
  const particles=new TireEffects(scene,small)
  const airParticles=weatherEffects(scene,camera,small,volume,illuminate.sunLight)
  const lens=film(renderer,small,type,weather,illuminate.sunLight,volume,mist,dust,motions)
  const spawn=track.at(0)
  let started=false,paused=false,clean=false,refresh=true,renderOnce=true,refining=false
  let previousView='',lastInput={}
  const photo=new PhotoCamera(canvas,track,()=>{renderOnce=true})
  let cursor=track.nearest(spawn.x,spawn.z)
  let elapsed=0,accum=0,prev=0,lastImpact=-1,frame=0
  let quality=prefs.quality||0,paint=prefs.paint||0,scale=1,fine=true
  let aa=lens.options.includes(prefs.aa)?prefs.aa:'Авто'
  const poses={main:toyota.cabinPose,partner:null,cockpit:false}
  const performanceBudget=new FrameBudget()
  let partner=null,partnerLight=null,partnerTires=null,pairChanged=false
  function leaveTour(){
    if(!tour)return
    tour=null
    get('hud').classList.remove('tour')
    chase.preview=0
    lens.cut()
  }
  function takeWheel(){
    if(!pilot)return
    leaveTour()
    pilot=null
    get('run').hidden=false
    run.join(cursor.m)
    hud.say('Ты за рулём')
  }
  function enablePair(on){
    takeWheel()
    replay.reset();lens.cut()
    if(on&&!partner){
      installDetail(partnerModel,lod,camera)(true)
      partner=tuneCar(scene,partnerModel,probe,weather,true)
      partnerLight=new IrradianceField(irradiance,track.length,maps,bounce.lights)
      partnerLight.uniforms.useBake=field.uniforms.useBake
      partnerLight.apply(partner.rig,'vehicle')
      partnerTires=new TireEffects(scene,small,8201)
    }
    tandem.active=on
    tandem.reset(car,cursor)
    otherPose.reset()
    if(partner)partner.rig.visible=on
    partnerTires?.reset()
    pairChanged=true
    hud.pair(tandem);renderOnce=true
    clipLabel()
  }
  function persist(){
    save({quality,aa,paint,muted:audio.muted,record:run.record,lap:run.bestLap,climate:preferredClimate,pairBest:tandem.best,leviathan:encounter.enabled})
  }
  function resize(){
    const width=innerWidth||1,height=innerHeight||1
    const budget=director?.fullSize?width*height:quality===1?4000000:quality===2?760000:small?1050000:2440000
    const displayScale=photo.active?1:scale
    const dpr=Math.min(devicePixelRatio,2,Math.sqrt(budget/(width*height)))*displayScale
    const w=Math.max(1,Math.floor(width*dpr)),h=Math.max(1,Math.floor(height*dpr))
    camera.aspect=width/height
    fine=quality===1||(!small&&quality===0&&(photo.active||performanceBudget.detailed))
    detail(!photo.active&&!fine)
    const actual=lens.quality(fine,aa,photo.active)
    get('aliasLabel').textContent=aa==='Авто'?'Авто · '+actual:aa
    lens.resize(w,h)
    const mirror=reflectionSize(w,h,quality,small,fine,actual)
    if(road.mirror.samples!==mirror.samples){
      road.mirror.dispose()
      road.mirror.samples=mirror.samples
    }
    road.mirror.setSize(mirror.w,mirror.h)
    illuminate.tide.resize(w,h,fine)
    get('qualityLabel').textContent=presets[quality]
    renderOnce=true
  }
  function settings(){
    toyota.paint.color.setHex(colors[paint][1])
    get('finish').textContent=colors[paint][0]
    get('weather').textContent=weather.name
    get('harbourLabel').textContent=encounter.enabled?'Вкл':'Выкл'
    get('giLabel').textContent=field.uniforms.useBake.value?'Включён':'Выключен'
    get('sound').classList.toggle('muted',audio.muted)
    get('sound').setAttribute('aria-pressed',String(!audio.muted))
    renderOnce=true
  }
  function pause(){
    if(photo.active){togglePhoto();return}
    if(replay.active){toggleReplay();return}
    paused=!paused
    controlsState.clear()
    audio.setPaused(paused)
    get('menu').hidden=!paused
    get('hud').hidden=paused||clean
    hud.records(run)
    hud.pair(tandem)
    clipLabel()
    if(paused&&tandem.active)persist()
    if(!paused)prev=0
  }
  function togglePhoto(){
    if(paused)pause()
    if(photo.active)photo.active=false
    else photo.begin(replay.active?replay.current.car:mainPose.visible,camera)
    chase.drag=null
    chase.blocked=photo.active||replay.active
    controlsState.clear()
    audio.setPaused(photo.active||replay.active&&replay.hold)
    get('studio').hidden=!photo.active
    get('hud').hidden=photo.active||clean||replay.active
    get('playback').hidden=photo.active||!replay.active
    refresh=true;prev=0
    resize()
  }
  function clipLabel(){
    get('replay').disabled=!replay.available
    get('replayLength').textContent=replay.available?replay.length.toFixed(1)+' с · V':'Нужна 1 с заезда'
  }
  function toggleReplay(){
    if(photo.active)togglePhoto()
    if(replay.active){
      const last=replay.sample(replay.end)
      toyota.update(last.car,last.input,0)
      if(tandem.active)partner.update(last.tandem.car,last.tandem.input,0)
      particles.resume()
      partnerTires?.resume()
      replay.active=false
    }else{
      if(!replay.start()){
        if(!paused)hud.say('Для повтора проедь ещё секунду')
        return
      }
      if(paused){
        paused=false
        get('menu').hidden=true
      }
    }
    controlsState.clear()
    chase.drag=null;chase.blocked=replay.active
    get('playback').hidden=!replay.active
    get('hud').hidden=replay.active||clean
    audio.setPaused(false)
    refresh=renderOnce=true;prev=0;lens.cut()
  }
  function clipControls(){
    get('clipTime').textContent=(replay.clock-replay.begin).toFixed(2)+' / '+replay.length.toFixed(2)+' с'
    get('timeline').value=String(Math.round((replay.clock-replay.begin)/replay.length*1000))
    get('playClip').textContent=replay.clock>=replay.end?'Сначала':replay.hold?'Смотреть':'Пауза'
    get('clipAngle').textContent=replay.viewLabel
    get('clipRate').textContent=String(replay.rate).replace('.',',')+'×'
    if(audio.paused!==(replay.hold||photo.active))audio.setPaused(replay.hold||photo.active)
  }
  function restart(automatic=false){
    if(photo.active)togglePhoto()
    if(replay.active)toggleReplay()
    if(paused)pause()
    replay.reset()
    leaveTour()
    run.reset();particles.reset();chase.reset();encounter.reset()
    pilot=automatic?new Pilot(track):null
    if(automatic&&demo==='cinema'&&!chase.reduced){
      tour=new TourCamera(track)
      get('hud').classList.add('tour')
    }
    get('run').hidden=automatic
    car.reset(spawn.x,spawn.z,automatic?spawn.heading:0)
    mainPose.reset()
    cursor=track.nearest(car.x,car.z)
    if(tandem.active)enablePair(true)
    started=automatic;refresh=true;accum=0;lastImpact=-1;lens.cut()
    get('notice').classList.remove('show')
    if(chase.mode!==0)chase.preview=0
  }
  const controlsState=controls({
    pause,restart,photo:togglePhoto,replay:toggleReplay,
    playClip(){
      if(!replay.active||photo.active)return false
      if(replay.clock>=replay.end){refresh=true;lens.cut()}
      replay.toggle();renderOnce=true;prev=0
      return true
    },
    seek(ratio){
      if(!replay.active||photo.active)return
      replay.seek(ratio);refresh=renderOnce=true;lens.cut()
    },
    telemetry(){stats.toggle()},
    tandem(){
      if(photo.active||replay.active)return
      enablePair(!tandem.active)
      persist()
      if(!paused)hud.say(tandem.active?'Тандем · повторяй занос в радиусе 24 м':'Одиночный заезд')
    },
    aperture(){if(photo.active){photo.aperture();renderOnce=true}},
    focal(){
      if(photo.active)photo.zoom()
      else if(replay.active)replay.changeSpeed()
      renderOnce=true
    },
    suspend(){
      if(replay.active){replay.hold=true;renderOnce=true;audio.setPaused(true)}
      else if(started&&!paused&&!photo.active)pause()
    },
    mute(){audio.setMuted(!audio.muted);settings();persist()},
    camera(){
      if(photo.active||paused)return
      if(replay.active){replay.angle();lens.cut();renderOnce=true}
      else if(tour){leaveTour();hud.say('Погоня')}
      else hud.say(chase.change())
    },
    hide(){
      if(photo.active)get('studio').hidden=!get('studio').hidden
      else if(replay.active)get('playback').hidden=!get('playback').hidden
      else if(!paused){clean=!clean;get('hud').hidden=clean}
    },
    paint(){paint=(paint+1)%colors.length;settings();persist()},
    harbour(){
      if(replay.active||photo.active)return
      encounter.toggle(cursor.m,elapsed)
      refresh=true;lens.cut();settings();persist()
      if(!paused)hud.say(encounter.enabled?'Годзилла в порту':'Порт спокоен')
    },
    climate(){
      weather.next()
      preferredClimate=weather.index
      if(paused||photo.active||replay.active){weather.change=0;refresh=true;lens.meterCut()}
      else hud.say(weather.name)
      settings();persist()
    },
    lighting(){
      const toggle=field.uniforms.useBake
      toggle.value=1-toggle.value; lens.cut()
      if(!paused)hud.say(toggle.value?'Непрямой свет включён':'Непрямой свет выключен')
      refresh=true;settings()
    },
    alias(){
      aa=lens.options[(lens.options.indexOf(aa)+1)%lens.options.length]
      resize();persist()
    },
    quality(){quality=(quality+1)%presets.length;scale=1;performanceBudget.clear();resize();persist()},
  },audio)
  audio.setMuted(!!prefs.muted)
  settings();resize();restart(watchLap)
  window.addEventListener('resize',resize)
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault()
    error(new Error('Потеряно соединение с видеоустройством'))
    paused=true
    audio.setPaused(true)
  })
  function step(input){
    if(pilot)pilot.plan(car,cursor,weather.rain,fixed)
    car.step(fixed,input,weather.rain*(1-.72*hallWeight(car.x,car.z)))
    cursor=track.nearest(car.x,car.z)
    const linked=tandem.link>0
    const other=tandem.car
    const contact=tandem.step(car,cursor,weather.rain*(1-.72*hallWeight(other.x,other.z)),fixed)
    if(tandem.active)cursor=track.nearest(car.x,car.z)
    if(linked&&!tandem.link)persist()
    const impact=Math.max(contact,track.contain(car,cursor))
    if(impact>1 && elapsed-lastImpact>.17){
      const p=contact>1?{x:(car.x+tandem.car.x)*.5,z:(car.z+tandem.car.z)*.5}:
        track.at(cursor.m,(HALF_WIDTH-.18)*Math.sign(cursor.lateral))
      particles.impact(p.x,p.z,car.vx,car.vz,impact)
      audio.crash(impact)
      chase.shake=clamp(impact/14,0,1)
      lastImpact=elapsed
    }
    if(pilot)return
    const event=run.update(car,cursor.m,fixed,impact)
    if(impact>3.3)tandem.breakLink()
    if(event.lapTime)hud.say('Круг за '+stopwatch(event.lapTime))
    else if(event.points)hud.say('+'+event.points.toLocaleString('ru-RU')+' очков')
    else if(event.lost)hud.say('Связка прервана')
    if(event.points||event.lapTime)persist()
  }
  // The offline film supplies a prescribed driving sequence on a fixed clock.
  // It uses the same world, vehicle, light transport, effects and post passes.
  function draw(now){
    if(director){
      const {cut,time,dt,input,inside}=director.frame({track,car,weather,scene,toyota,camera})
      if(cut){
        particles.reset();lens.cut();lens.meterCut()
        refresh=renderOnce=true
      }
      chase.mode=inside?3:0
      started=true
      cursor=track.nearest(car.x,car.z)
      present(car,cursor,input,tandem,time,dt,dt,false)
      return
    }
    controlsState.poll()
    const frozen=paused||photo.active||(replay.active&&replay.hold)
    if(frozen&&!renderOnce&&!refining)return
    if(renderOnce)lens.invalidate()
    const raw=prev?(now-prev)*.001:1/60
    const dt=frozen?0:Math.min(.09,raw)
    prev=now
    if(replay.active){
      const state=replay.advance(dt)
      clipControls()
      const p=track.nearest(state.car.x,state.car.z)
      present(state.car,p,state.input,state.tandem,state.time,dt*replay.rate,raw,frozen)
      return
    }
    const manual=frozen?lastInput:controlsState.read()
    if(pilot&&!frozen&&driving(manual))takeWheel()
    const input=pilot?pilot.input:manual
    if(pilot&&!frozen)input.back=manual.back
    lastInput=input
    if(!frozen && (input.throttle||input.brake))started=true
    elapsed+=dt
    if(started){
      accum+=dt
      while(accum>=fixed){
        if(accum<2*fixed){
          mainPose.beforeStep()
          if(tandem.active)otherPose.beforeStep()
        }
        step(input)
        accum-=fixed
      }
    }
    const visible=mainPose.at(accum/fixed)
    if(tandem.active)otherPose.at(accum/fixed)
    const roadPoint=track.nearest(visible.x,visible.z)
    if(!frozen)encounter.tick(roadPoint.m,elapsed,started&&visible.speed>.1)
    present(visible,roadPoint,input,visiblePair,elapsed,dt,raw,frozen)
    if(started&&!frozen)replay.record(elapsed,visible,input,visiblePair,toyota,partner)
  }
  // A replay supplies separate interpolated poses. The live integrator, race
  // clock, controls and records never receive the view's playhead time.
  function present(car,cursor,input,tandem,elapsed,dt,raw,frozen){
    const changing=weather.change>0
    weather.update(car,dt)
    const age=director?.eventTime??encounter.at(elapsed)
    const attack=harbour(age,elapsed,car,audio,dt)
    field.energy.set(weather.day,weather.electric)
    field.sampleBody(car,cursor)
    if(field.uniforms.useBake.value&&(!frozen||renderOnce))
      bounce.update(car,cursor,weather,tandem.active?tandem.car:null,toyota.paint.color,partner?.paint.color)
    toyota.update(car,input,dt,!photo.active&&!replay.active&&chase.mode===3&&!input.back)
    if(tandem.active){
      const other=tandem.car
      partnerLight.energy.copy(field.energy)
      const otherCursor=track.nearest(other.x,other.z)
      partnerLight.sampleBody(other,otherCursor)
      partner.update(other,tandem.input,dt)
      if(!replay.active){
        partnerTires.update(other,tandem.input,dt,weather,otherCursor)
        hud.pair(tandem)
      }
    }
    if(replay.active){
      if(!frozen||renderOnce){
        particles.rewind(replay.end-elapsed)
        if(tandem.active)partnerTires.rewind(replay.end-elapsed)
      }
    }else particles.update(car,input,dt,weather,cursor)
    if(!frozen||renderOnce)mist.update(car,particles,tandem.active?partnerTires:null,tandem.car,input,tandem.input)
    airParticles(car,elapsed,weather)
    road.update(car,input,elapsed,tandem)
    const liveCamera=tour&&!photo.active&&!replay.active&&!input.back?tour:null
    let view=photo.active?'still':replay.active?replay.cut:input.back?'rear':chase.mode
    if(photo.active){
      photo.update(car,camera)
      chase.inside=false
      get('studioGI').textContent=field.uniforms.useBake.value?'GI вкл':'GI выкл'
      get('studioWeather').textContent=weather.name
    }else if(replay.active){
      replay.direct(camera,track)
      chase.inside=false
    }else chase.update(car,dt,elapsed,started,input.back,toyota.cabinPose,encounter.enabled?lookout(cursor.m):0)
    if(liveCamera){
      // Keep chase tracking the actual direction of travel underneath the
      // live edit, ready for steering input even in the middle of a drift.
      view=liveCamera.place(camera,car,cursor,dt,fine)
    }
    if(view!==previousView)lens.cut()
    previousView=view
    if(director&&director.scripted!==false&&!chase.inside)director.place(camera,car,track)
    get('meter').hidden=chase.inside
    const train=animateTrain(elapsed)
    observation.spin(elapsed)
    docks.userData.scan(elapsed)
    planting.wind(elapsed)
    const listener=replay.active||liveCamera?{position:camera.position,
      heading:Math.atan2(camera.position.x-car.x,camera.position.z-car.z),
      fixed:liveCamera?liveCamera.fixed:replay.shot===1,rate:liveCamera?1:replay.rate}:null
    audio.update(car,input,dt,weather,chase.inside,train,tandem,listener)
    illuminate(car,elapsed,pairChanged||(tandem.active&&tandem.car.speed>.08))
    pairChanged=false
    cull(car,photo.active?1:quality||(fine?0:2))
    stats.begin()
    if(refresh||!frozen){
      // The inaugural cubemap and a jump in replay time need current shadow
      // data before the first face. Rebuild with the cars for the main pass.
      const prime=refresh&&illuminate.sunLight.shadow.needsUpdate
      if(prime)renderer.shadowMap.needsUpdate=true
      if(partner)partner.rig.visible=false
      probe.refresh(toyota.rig,refresh,changing||attack,car,dt,quality===2||small)
      if(partner)partner.rig.visible=tandem.active
      if(prime)illuminate.sunLight.shadow.needsUpdate=true
    }
    rear(car,chase.inside&&camera.aspect>1.03,frame,small||quality===2,refresh)
    refresh=renderOnce=false
    const still=chase.reduced||photo.active||frozen
    poses.cockpit=chase.inside
    poses.still=still
    poses.train=train
    poses.encounter=age
    poses.otherCar=tandem.active?tandem.car:null
    poses.partner=tandem.active?partner.cabinPose:null
    refining=lens.render(scene,camera,elapsed,still?0:clamp((car.speed-25)/46,0,1),still||replay.active?0:chase.nitro,car,dt,
      poses,photo.active?photo:null,liveCamera||director)
    stats.end(frozen?0:raw,canvas)
    if(!clean&&!photo.active&&!replay.active)hud.update(car,run,started,tandem)
    frame++
    // Dynamic resolution changes only after sustained pressure, never a single stall.
    if(!quality && frame>16 && dt){
      const previous=performanceBudget.detailed
      const next=performanceBudget.adapt(scale,raw)
      if(next!==scale||(!small&&previous!==performanceBudget.detailed)){scale=next;resize()}
    }
  }
  get('progress').style.transform='scaleX(.95)'
  await nextFrame()
  draw(performance.now())
  get('hud').hidden=false
  get('loading').hidden=true
  if(watchLap)hud.say(small?'Демо · коснись педали, чтобы ехать':'Демо · WASD, чтобы сесть за руль')
  prev=0
  renderer.setAnimationLoop(draw)
}
