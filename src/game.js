import * as T from 'three'
import {Inspection,inspectionMaps} from './inspection.js'
import {garageSlots,garageProfile,labelGarage,loadCar} from './garage.js'
import {vehicle,cars,gt500} from './vehicles.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {CarDynamics,DisplayPose} from './dynamics.js'
import {Tandem} from './tandem.js'
import {Pilot,driving} from './pilot.js'
import {TourCamera,vistas} from './tour.js'
import {DriveAudio} from './audio.js'
import {TireEffects} from './effects.js'
import {TireVolume} from './smoke.js'
import {Circuit,clamp,GRID,HALF_WIDTH} from './track.js'
import {Run} from './run.js'
import {makeRoad} from './road.js'
import {lightWorld,reflectionProbe} from './light.js'
import {buildHighway} from './highway.js'
import {footfalls} from './footfalls.js'
import {spall} from './spall.js'
import {seaLevel} from './tug.js'
import {filterDistrictLamps} from './emitters.js'
import {addSkyline} from './skyline.js'
import {readMinus} from './minus-model.js'
import {Pursuit,pursuitPose} from './pursuit.js'
import {impactSpray,pursuitView,protectCamera,rearPursuit,defeatCamera,defeatSummary} from './intercept.js'
import {QuayDust} from './ash.js'
import {addHarbour,HarbourClock,lookout,targets} from './harbour.js'
import {addDocks} from './docks.js'
import {addDepot,hallWeight} from './depot.js'
import {addWaterside} from './waterside.js'
import {addGallery} from './gallery.js'
import {addObservatory} from './observatory.js'
import {addGreenery} from './greenery.js'
import {structuralLighting} from './structural-light.js'
import {Conditions,climates} from './conditions.js'
import {IrradianceField} from './irradiance.js'
import {HeadlampBounce} from './bounce.js'
import {lightVolume} from './air.js'
import {weatherEffects} from './weather-fx.js'
import {portGlass} from './port-glass.js'
import {commuter} from './rail.js'
import {film} from './film.js'
import {distanceFilter} from './visibility.js'
import {Telemetry} from './telemetry.js'
import {FrameBudget,reflectionSize} from './quality.js'
import {Chase,inspectionAngles} from './camera.js'
import {PhotoCamera} from './photo.js'
import {Replay} from './replay.js'
import {get,createHUD,stopwatch} from './hud.js'
import {controls} from './input.js'
import {preferences,save} from './preferences.js'

const colors=[['Жемчуг',0xebece8],['Кармин',0xb81015],['Синий металлик',0x165cbd],
  ['Мандарин',0xff681c],['Графит',0x1e2128]]
const presets=['Авто','Высокая','Экономная']
const fixed=1/120
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))

async function assets(renderer,spec) {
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
  const [car,hdr,irradiance,air,cityLight,...maps]=await Promise.all([
    loadCar(spec,tick),new HDRLoader().loadAsync('/assets/belfast.hdr').then(tick),
    binary('irradiance'),binary('air'),binary('city-light'),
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
  return {initial:car,hdr,irradiance,volume:lightVolume(air),cityLight,maps:Object.fromEntries(maps)}
}

export async function start(error,makeRenderer=opts=>new T.WebGLRenderer(opts),director=null,freeLoaded=null){
  const prefs=preferences(presets.length,colors.length,climates.length)
  const garage=garageProfile(prefs,colors.length,globalThis.location?.search)
  const spec=director?.vehicle??(director?gt500:vehicle(garage.selected))
  const profile=garage[spec.id]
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
  const {initial,hdr,irradiance,volume,cityLight,maps}=await assets(renderer,spec)
  get('stage').textContent='Подготовка освещения'
  await nextFrame()
  const track=new Circuit()
  const car=new CarDynamics(spec)
  const tandem=new Tandem(track,profile.pairBest)
  const mainPose=new DisplayPose(car),otherPose=new DisplayPose(tandem.car)
  // Inherit live tandem stats and controls, but give graphics a private pose.
  const visiblePair=Object.create(tandem)
  visiblePair.car=otherPose.visible
  const audio=new DriveAudio(spec.cylinders)
  audio.selectEngine(spec)
  canvas.addEventListener('pointerdown',()=>audio.unlock())
  const run=new Run(track.length,profile.record,profile.lap)
  const replay=new Replay()
  const hud=createHUD(track)
  const chase=new Chase(camera,canvas,track)
  const demo=director?null:new URLSearchParams(globalThis.location?.search).get('demo')
  const initialView=!director&&!demo&&new URLSearchParams(globalThis.location?.search).get('view')
  chase.front=initialView==='front'
  const vista=vistas.get(demo)
  const watchLap=demo==='lap'||demo==='cinema'||!!vista
  let preferredClimate=prefs.climate||0,pilot=null,tour=null
  const weather=new Conditions(vista?.sky??(demo==='lap'?2:demo==='cinema'?0:preferredClimate))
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
  const fixtures=buildHighway(scene,track,maps)
  const strikes=targets(),encounter=new HarbourClock(prefs.leviathan)
  const skyline=addSkyline(scene,weather,{...maps,hdr,cityLight,
    energy:field.uniforms.energy,useBake:field.uniforms.useBake},strikes)
  const portWindows=portGlass({...maps,hdr},weather)
  const docks=addDocks(scene,track,{...maps,hdr,portWindows,energy:field.uniforms.energy,useBake:field.uniforms.useBake},weather)
  addDepot(scene,maps)
  addWaterside(scene,track,maps,weather)
  addGallery(scene,track,maps)
  const observation=addObservatory(scene,{...maps,hdr},weather)
  const planting=addGreenery(scene,track,maps,weather)
  structuralLighting(scene)
  filterDistrictLamps(scene)
  const cull=distanceFilter(scene)
  const damage=footfalls(scene,track,road.road,fixtures)
  const dust=new QuayDust(small,camera),motions=[]
  const harbour=addHarbour(scene,weather,{...maps,hdr},strikes,skyline.children[0].material,small,renderer,{dust,motions,entries:illuminate.tide.entries})
  const pursuit=new Pursuit(track)
  const spray=impactSpray(scene,small,weather)
  const stones=spall(scene,track,small)
  const hunter=pursuitView(scene,renderer,small,type,skyline)
  const avoidFeet=protectCamera(scene.getObjectByName('Godzilla / Minus'),track)
  let lost=false,linger=0
  const animateTrain=commuter(scene,maps,portWindows)
  illuminate.tide.bind(camera,type)
  const assemble=garageSlots(camera,probe,weather,small,type,field)
  let slot=await assemble(spec,initial)
  let {detail,toyota,rear}=slot
  let loading=null,inspection=null,displayMaps=null,preparing=false
  scene.add(toyota.rig)
  field.apply(scene)
  field.apply(road.road,'road')
  const particles=new TireEffects(scene,small)
  const airParticles=weatherEffects(scene,camera,small,volume,illuminate.sunLight)
  const lens=film(renderer,small,type,weather,illuminate.sunLight,volume,mist,dust,motions)
  const spawn=track.at(GRID)
  let started=false,paused=false,clean=false,refresh=true,renderOnce=true,refining=false
  let previousView='',lastInput={}
  const photo=new PhotoCamera(canvas,track,()=>{renderOnce=true})
  let cursor=track.nearest(spawn.x,spawn.z)
  let elapsed=0,accum=0,prev=0,lastImpact=-1,frame=0
  let quality=prefs.quality||0,paint=profile.paint,scale=1,fine=true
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
    pursuit.reset()
    get('run').hidden=false
    run.join(track.raceDistance(cursor.m))
    hud.say('Ты за рулём')
  }
  function enablePair(on){
    takeWheel()
    replay.reset();lens.cut()
    if(on&&!partner){
      if(!partnerLight){
        partnerLight=new IrradianceField(irradiance,track.length,maps,bounce.lights)
        partnerLight.uniforms.useBake=field.uniforms.useBake
        partnerTires=new TireEffects(scene,small,8201)
      }
      partner=slot.createPartner(partnerLight)
      scene.add(partner.rig)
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
  function remember(){
    garage.selected=car.spec.id
    Object.assign(garage[car.spec.id],{paint,record:run.record,lap:run.bestLap,pairBest:tandem.best})
  }
  function persist(){
    remember()
    save({quality,aa,paint,muted:audio.muted,record:run.record,lap:run.bestLap,climate:preferredClimate,
      pairBest:tandem.best,leviathan:encounter.enabled,garage})
  }
  async function selectCar(index){
    if(preparing||loading||photo.active||replay.active||lost)return
    if(started&&!paused){
      if(index===undefined)pause()
      return
    }
    const next=cars[index??((cars.indexOf(car.spec)+1)%cars.length)]
    if(!next||next===car.spec)return
    loading=next
    controlsState.clear()
    labelGarage(car.spec,loading)
    let replacement
    try{
      replacement=await assemble(next)
      freeLoaded?.()
    }catch(err){
      console.error(err)
      loading=null
      labelGarage(car.spec,null,true)
      return
    }
    remember()
    scene.remove(toyota.rig)
    if(partner)scene.remove(partner.rig)
    partner=null
    partnerTires?.reset()
    slot=replacement
    toyota=slot.toyota;rear=slot.rear;detail=slot.detail
    scene.add(toyota.rig)
    poses.main=toyota.cabinPose
    car.spec=next
    tandem.car.spec=next
    const saved=garage[next.id]
    paint=saved.paint
    run.record=saved.record;run.bestLap=saved.lap
    tandem.best=saved.pairBest
    audio.selectEngine(next)
    pairChanged=true;loading=null
    const elevation=chase.elevation
    chase.mode=0
    restart()
    if(inspection)chase.align(elevation)
    chase.showcase=true
    settings();resize();persist()
    labelGarage(next)
  }
  function resize(){
    const width=innerWidth||1,height=innerHeight||1
    const budget=director?.fullSize?width*height:quality===1?4000000:quality===2?760000:small?1050000:2440000
    const displayScale=photo.active||inspection?1:scale
    const dpr=Math.min(devicePixelRatio,2,Math.sqrt(budget/(width*height)))*displayScale
    const w=Math.max(1,Math.floor(width*dpr)),h=Math.max(1,Math.floor(height*dpr))
    camera.aspect=width/height
    fine=quality===1||(!small&&quality===0&&(photo.active||performanceBudget.detailed))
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
    if(inspection)inspection.frame=0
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
  function showInspection(on,launch=false){
    if(!on){
      inspection?.dispose()
      inspection=null
    }else inspection=new Inspection(renderer,displayMaps,type,small)
    const button=get('inspect')
    button.setAttribute('aria-pressed',String(on))
    button.textContent=on?'На трассу':'Осмотр'
    button.title=on?'Вернуться на старт (O)':'Осмотреть машину (O)'
    get('hud').classList.toggle('inspecting',on)
    get('camera').title=on?'Ракурс осмотра (C)':'Камера (C)'
    chase.front=on||initialView==='front'
    chase.inspection=on
    chase.mode=0
    chase.clearDrag()
    chase.reset(car,launch)
    audio.setPaused(on||paused)
    prev=0
    refresh=renderOnce=true
    lens.cut();lens.meterCut()
    resize()
  }
  async function toggleInspection(){
    if(director||loading||preparing||paused||replay.active||photo.active||lost)return
    if(started){hud.say('Осмотр доступен на старте');return}
    if(inspection){showInspection(false);return}
    const button=get('inspect')
    button.disabled=preparing=true
    button.textContent='Загрузка…'
    controlsState.clear()
    try{
      if(!displayMaps){
        displayMaps=await inspectionMaps(renderer,maps,type)
        freeLoaded?.()
      }
      showInspection(true)
    }catch(err){
      console.error(err)
      button.textContent='Осмотр'
      hud.say('Не удалось загрузить освещение')
    }finally{
      button.disabled=preparing=false
    }
  }
  chase.onPinch=(...args)=>{
    if(inspection&&!paused)inspection.pinch(...args)
  }
  canvas.addEventListener('wheel',e=>{
    if(!inspection||paused)return
    e.preventDefault()
    const rect=canvas.getBoundingClientRect()
    inspection.magnify(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),
      (e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height)
  },{passive:false})
  canvas.addEventListener('dblclick',()=>{
    if(!inspection||paused)return
    inspection.resetLens()
    chase.reset(car)
  })
  function pause(){
    if(lost&&!replay.active)return
    if(photo.active){togglePhoto();return}
    if(replay.active){toggleReplay();return}
    paused=!paused
    if(pursuit.current)renderOnce=true
    controlsState.clear()
    audio.setPaused(paused||!!inspection)
    get('menu').hidden=!paused
    get('hud').hidden=paused||clean
    hud.records(run)
    hud.pair(tandem)
    clipLabel()
    if(paused&&tandem.active)persist()
    if(!paused)prev=0
  }
  function togglePhoto(){
    if(lost&&!replay.active)return
    if(inspection)showInspection(false)
    if(paused)pause()
    if(photo.active)photo.active=false
    else photo.begin(replay.active?replay.current.car:mainPose.visible,camera)
    chase.clearDrag()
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
    chase.clearDrag();chase.blocked=replay.active||lost
    get('playback').hidden=!replay.active
    get('hud').hidden=replay.active||clean||lost
    get('defeat').hidden=!lost||replay.active
    get('exitReplay').textContent=lost?'Результат ↗':'Заезд ↗'
    if(lost)linger=.95
    audio.setPaused(lost&&!replay.active)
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
    run.reset();particles.reset();encounter.reset();pursuit.reset()
    lost=false;linger=0;chase.blocked=false;chase.clearDrag()
    get('defeat').hidden=get('pursuit').hidden=true
    get('hud').hidden=clean
    controlsState.clear()
    audio.setPaused(!!inspection)
    inspection?.resetLens()
    prev=0
    pilot=automatic?new Pilot(track):null
    if(automatic&&(demo==='cinema'||vista)&&!chase.reduced){
      tour=new TourCamera(track,vista)
      get('hud').classList.add('tour')
    }
    get('run').hidden=automatic
    const entry=automatic&&vista?track.at(vista.origin):spawn
    car.reset(entry.x,entry.z,entry.heading)
    chase.reset(car,automatic)
    mainPose.reset()
    cursor=track.nearest(car.x,car.z)
    if(tandem.active)enablePair(true)
    started=automatic;refresh=true;accum=0;lastImpact=-1;lens.cut()
    chase.showcase=!automatic&&car.spec!==gt500
    get('garage').hidden=automatic
    get('notice').classList.remove('show')
    if(chase.mode!==0)chase.preview=0
  }
  const controlsState=controls({
    pause,restart,selectCar,inspect:toggleInspection,photo:togglePhoto,replay:toggleReplay,
    cycleCar:delta=>selectCar((cars.indexOf(car.spec)+delta+cars.length)%cars.length),
    loading:()=>preparing||!!loading,
    defeated:()=>lost&&!replay.active,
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
      if(lost&&!replay.active){audio.setPaused(true);return}
      if(replay.active){replay.hold=true;renderOnce=true;audio.setPaused(true)}
      else if(started&&!paused&&!photo.active)pause()
    },
    mute(){audio.setMuted(!audio.muted);settings();persist()},
    camera(){
      if(photo.active||paused)return
      if(inspection){
        chase.align((chase.elevation+1)%inspectionAngles.length)
        inspection.resetLens()
        return
      }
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
      pursuit.reset()
      refresh=true;lens.cut();settings();persist()
      if(!paused)hud.say(encounter.enabled?'Погоня включена':'Порт спокоен')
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
  labelGarage(spec)
  settings();resize();restart(watchLap)
  if(initialView==='garage'){
    await toggleInspection()
    const angle=new URLSearchParams(globalThis.location?.search).get('angle')
    if(inspection)chase.align(Math.max(0,inspectionAngles.indexOf(angle)))
  }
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
    const event=run.update(car,track.raceDistance(cursor.m),fixed,impact)
    if(impact>3.3)tandem.breakLink()
    if(event.lapTime)hud.say('Круг за '+stopwatch(event.lapTime))
    else if(event.points)hud.say('+'+event.points.toLocaleString('ru-RU')+' очков')
    else if(event.lost)hud.say('Связка прервана')
    if(event.points||event.lapTime)persist()
    if(!encounter.enabled)return
    const state=pursuit.tick(car,cursor,elapsed-accum+fixed,fixed)
    if(!state)return
    if(state.roar)audio.bellow(.5,true)
    if(state.footstep){
      const hit=state.contact,water=hit.base===seaLevel
      const distance=Math.hypot(hit.x-car.x,hit.z-car.z)
      const strength=clamp(58/Math.max(1,distance),.16,1)
      audio.footfall(.45*strength,water)
      chase.shake=Math.max(chase.shake,(water?.09:.19)*strength)
    }
    if(state.warning)audio.warning()
    if(state.landed){
      audio.footfall(1)
      chase.shake=1
    }
    if(pursuit.defeat){
      lost=true
      controlsState.clear()
      audio.crash(25)
      run.cancel()
      defeatSummary(state,run,car.spec?.body.name??'GR Supra GT500')
      get('defeat').hidden=false
      get('hud').hidden=true
      get('lastRun').disabled=!replay.available
      chase.blocked=true
      lens.cut()
      persist()
    }
  }
  // The offline film supplies a prescribed driving sequence on a fixed clock.
  // It uses the same world, vehicle, light transport, effects and post passes.
  function draw(now){
    if(director){
      const {cut,time,dt,input,inside}=director.frame({track,car,weather,scene,toyota,camera})
      if(cut){
        particles.reset();chase.reset(car,true);lens.cut();lens.meterCut()
        refresh=renderOnce=true
      }
      chase.mode=inside?3:0
      started=true
      cursor=track.nearest(car.x,car.z)
      present(car,cursor,input,tandem,time,dt,dt,false)
      return
    }
    controlsState.poll()
    const hit=lost&&!replay.active
    const frozen=hit||paused||photo.active||(replay.active&&replay.hold)
    if(hit&&linger<.95){
      linger+=prev?clamp((now-prev)*.001,0,.09):1/60
      if(linger>=.95)audio.setPaused(true)
      renderOnce=true
    }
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
    const manual=frozen?lastInput:loading||preparing?{}:controlsState.read()
    if(pilot&&!frozen&&driving(manual))takeWheel()
    const input=pilot?pilot.input:manual
    if(pilot&&!frozen)input.back=manual.back
    lastInput=input
    if(inspection){
      if(!frozen&&(input.throttle||input.brake))showInspection(false,true)
      else{
        chase.update(car,dt,0,false,false,null)
        inspection.render(camera,car,slot,!chase.elevation,dt)
        renderOnce=refining=false
        return
      }
    }
    if(!frozen && (input.throttle||input.brake))started=true
    get('garage').hidden=started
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
        if(lost){
          elapsed-=accum;accum=0
          mainPose.reset()
          if(tandem.active)otherPose.reset()
          break
        }
      }
    }
    const visible=mainPose.at(accum/fixed)
    if(tandem.active)otherPose.at(accum/fixed)
    const roadPoint=track.nearest(visible.x,visible.z)
    if(!frozen&&!pursuit.current)encounter.tick(roadPoint.m,elapsed,started&&(input.throttle>0||visible.speed>.1))
    present(visible,roadPoint,input,visiblePair,elapsed,dt,raw,frozen)
    if(started&&!frozen)replay.record(elapsed,visible,input,visiblePair,toyota,partner)
  }
  // A replay supplies separate interpolated poses. The live integrator, race
  // clock, controls and records never receive the view's playhead time.
  function present(car,cursor,input,tandem,elapsed,dt,raw,frozen){
    const changing=weather.change>0
    weather.update(car,dt)
    const age=director?.eventTime??encounter.at(elapsed)
    const hunt=pursuit.at(elapsed)
    const pose=hunt?pursuitPose(track,hunt):null
    const crushed=lost&&!replay.active
    const when=(hunt?.time??elapsed)+(crushed?linger:0)
    const impacts=damage(hunt?pursuit.contacts:null,when)
    const attack=harbour(age,elapsed,car,audio,dt,pose,pursuit.contacts,impacts,when)
    spray(pursuit.contacts,impacts,when)
    stones(pursuit.contacts,impacts,when,car)
    field.energy.set(weather.day,weather.electric)
    field.sampleBody(car,cursor)
    if(field.uniforms.useBake.value&&(!frozen||renderOnce))
      bounce.update(car,cursor,weather,tandem.active?tandem.car:null,toyota.paint.color,partner?.paint.color)
    // Starting a drive and returning to the garage do not resize the canvas.
    // The parked car and photo mode always use the complete body and optics.
    detail(started&&!photo.active&&!fine)
    toyota.rig.scale.y=crushed?.32:1
    toyota.update(car,input,dt,!photo.active&&!replay.active&&!lost&&chase.mode===3&&!input.back,elapsed)
    if(tandem.active){
      const other=tandem.car
      partnerLight.energy.copy(field.energy)
      const otherCursor=track.nearest(other.x,other.z)
      partnerLight.sampleBody(other,otherCursor)
      partner.update(other,tandem.input,dt,false,elapsed)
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
    road.update(car,input,elapsed,tandem,hunt,slot.footprint)
    const liveCamera=tour&&!photo.active&&!replay.active&&!input.back?tour:null
    let view=photo.active?'still':replay.active?replay.cut:input.back?'rear':chase.mode
    if(photo.active){
      photo.update(car,camera)
      chase.inside=false
      get('studioGI').textContent=field.uniforms.useBake.value?'GI вкл':'GI выкл'
      get('studioWeather').textContent=weather.name
    }else if(replay.active){
      replay.direct(camera,track,pursuit.contacts)
      chase.inside=false
    }else if(crushed){
      view='defeat'
      chase.inside=false
      defeatCamera(camera,hunt.target,track,car)
      if(!chase.reduced){
        camera.translateZ(-Math.min(.95,linger)*.88)
        camera.rotateZ(.021*Math.sin(56*linger)*Math.exp(-6*linger))
      }
    }else{
      if(chase.front&&chase.preview&&started)lens.cut()
      chase.update(car,dt,elapsed,started,input.back,toyota.cabinPose,encounter.enabled&&!pose?lookout(cursor.m):0)
      if(input.back&&pose)rearPursuit(camera,car,pose,track)
    }
    if(liveCamera){
      // Keep chase tracking the actual direction of travel underneath the
      // live edit, ready for steering input even in the middle of a drift.
      view=liveCamera.place(camera,car,cursor,dt,fine)
    }
    if(director&&director.scripted!==false&&!chase.inside)director.place(camera,car,track)
    if(pose&&avoidFeet(camera,car,pose,hunt,view)){
      if(chase.inside)toyota.showExterior(car,elapsed)
      chase.inside=false
      view='defeat'
    }
    if(view!==previousView)lens.cut()
    previousView=view
    get('meter').hidden=chase.inside
    const train=animateTrain(elapsed)
    observation.spin(elapsed)
    docks.userData.scan(elapsed)
    planting.wind(elapsed)
    const listener=replay.active||liveCamera?{position:camera.position,
      heading:Math.atan2(camera.position.x-car.x,camera.position.z-car.z),
      fixed:liveCamera?liveCamera.fixed:replay.shot===1,rate:liveCamera?1:replay.rate}:null
    if(!crushed)audio.update(car,input,dt,weather,chase.inside,train,tandem,listener)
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
    poses.encounter=hunt?.time??age
    poses.otherCar=tandem.active?tandem.car:null
    poses.partner=tandem.active?partner.cabinPose:null
    refining=lens.render(scene,camera,elapsed,still?0:clamp((car.speed-25)/46,0,1),still||replay.active?0:chase.nitro,car,dt,
      poses,photo.active?photo:null,liveCamera||director)
    hunter(hunt,pose,car,!crushed&&!paused&&!photo.active&&!replay.active&&!clean,input.back)
    stats.end(frozen?0:raw,canvas)
    if(!clean&&!photo.active&&!replay.active&&!lost)hud.update(car,run,started,tandem)
    frame++
    // Dynamic resolution changes only after sustained pressure, never a single stall.
    if(!quality && !director?.fullSize && frame>16 && dt){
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
