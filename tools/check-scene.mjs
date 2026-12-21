// Terminal-only integration test. No browser, rasterisation or sound device.
// Real geometry, loader and shader specialisation. Optionally link every
// vertex/fragment pair with Khronos glslangValidator (--glsl).
import fs from 'node:fs'
import {strict as assert} from 'node:assert'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {WebGLProgram} from 'three/src/renderers/webgl/WebGLProgram.js'
import {WebGLPrograms} from 'three/src/renderers/webgl/WebGLPrograms.js'
import {start} from '../src/game.js'
const validate=process.argv.includes('--glsl')
const mobile=process.argv.includes('--mobile')
const load=name=>Uint8Array.from(fs.readFileSync('public'+name)).buffer
globalThis.self=globalThis
globalThis.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
GLTFLoader.prototype.loadAsync=async function(name){return this.parseAsync(load(name),'')}
HDRLoader.prototype.loadAsync=async function(name){
  const h=this.parse(load(name))
  assert.equal(h.width,2048)
  return new T.DataTexture(h.data,h.width,h.height,T.RGBAFormat,h.type)
}
T.FileLoader.prototype.loadAsync=async function(name){return load(name)}
T.TextureLoader.prototype.loadAsync=async function(s){return new T.Texture(await loadImage('public/assets/'+s))}
const stage=mobile?'.cache/shaders-mobile':'.cache/shaders'
if(validate)fs.mkdirSync(stage,{recursive:true})
function compiler(){
  if(process.env.GLSLANG_VALIDATOR)return process.env.GLSLANG_VALIDATOR
  const suffix={darwin:'.darwin',win32:'.exe',linux:'.linux'}[process.platform]
  if(!suffix||process.platform==='linux'&&process.arch!=='x64')return 'glslangValidator'
  const bin='glslang-validator-prebuilt-predownloaded/bin/glslangValidator'+suffix
  const local=stage+'/validator'+suffix
  fs.copyFileSync(fileURLToPath(import.meta.resolve(bin)),local)
  if(process.platform!=='win32')fs.chmodSync(local,0o755)
  return local
}
const validator=validate?compiler():null
let maxSamplers=0,maxVaryings=0
let path
const gl={
  createProgram(){return {}},createShader(t){return t},
  shaderSource(t,s){fs.writeFileSync(path+'.'+t,s)},
  compileShader(){},attachShader(){},linkProgram(){},VERTEX_SHADER:'vert',FRAGMENT_SHADER:'frag'
}
const maps={get:env=>env?{mapping:T.CubeUVReflectionMapping,image:{height:1024}}:null}
const checked=new Set(),seen=Array.from({length:6},()=>new WeakSet())
let tandem=false
function inspect(scene,renderer){
  const target=renderer.getRenderTarget()
  const scenes=seen[(tandem?3:0)+(target?(target.isWebGLCubeRenderTarget?1:2):0)]
  if(!validate||scenes.has(scene))return
  scenes.add(scene)
  const lights={directional:[],point:[],spot:[],spotLightMap:[],rectArea:[],hemi:[],directionalShadowMap:[],
    pointShadowMap:[],spotShadowMap:[],numSpotLightShadowsWithMaps:0,numLightProbes:0}
  scene.traverseVisible(o=>{
    if(o.isSpotLight){lights.spot.push(o);if(o.map)lights.spotLightMap.push(o.map)}
    if(o.isDirectionalLight){lights.directional.push(o);if(o.castShadow)lights.directionalShadowMap.push(o)}
    if(o.isPointLight)lights.point.push(o)
    if(o.isHemisphereLight)lights.hemi.push(o)
  })
  const programs=WebGLPrograms(renderer,maps,maps,{has:()=>false},{vertexTextures:true,precision:'highp'}, {}, {numPlanes:0,numIntersection:0})
  function* passes(material){
    for(const m of Array.isArray(material)?material:[material]){
      // Mirror Three's two transparent passes. The inner view through the
      // front windshield and the near sheet have separate defines.
      if(m.transparent&&m.side===T.DoubleSide&&!m.forceSinglePass){
        for(const side of [T.BackSide,T.FrontSide]){
          const mat=Object.create(m)
          mat.side=side
          yield mat
        }
      }else yield m
    }
  }
  scene.traverse(o=>{
    if(!o.material)return
    for(const mat of passes(o.material)){
      const p=programs.getParameters(mat,lights,lights.directionalShadowMap,scene,o)
      p.uniforms={}
      mat.onBeforeCompile(p,renderer)
      const key=[p.vertexShader,p.fragmentShader,programs.getProgramCacheKey(p)].join('|')
      if(checked.has(key))continue
      checked.add(key)
      path=stage+'/'+checked.size
      new WebGLProgram(renderer,path,p,{})
      const res=spawnSync(validator,
        ['-l','-q','-Daverage=THREE_average',path+'.vert',path+'.frag'],{encoding:'utf8'})
      if(res.error)throw res.error
      if(res.status)console.error(o.name,mat.name,mat.type,res.stdout,res.stderr)
      assert.equal(res.status,0)
      const samplers=[...res.stdout.matchAll(/type 8b(?:5e|5f|60|62), size (\d+), .*stages 1[67]/g)]
        .reduce((total,match)=>total+Number(match[1]),0)
      maxSamplers=Math.max(maxSamplers,samplers)
      assert.ok(samplers<=16,'too many fragment samplers in '+path)
      // Count unpacked interface slots conservatively, including the arrays
      // for the extra two spotlights in tandem. The WebGL 2 minimum is 15.
      const source=spawnSync(validator,['-E','-Daverage=THREE_average',path+'.frag'],{encoding:'utf8'})
      assert.equal(source.status,0)
      const varyings=[...source.stdout.matchAll(/^\s*(?:flat )?in (?:highp )?(vec[234]|float|mat[234]) (\w+)(?:\[\s*(\d+)\s*\])?;/gm)]
        .reduce((sum,m)=>sum+Number(m[3]||1)*(m[1].startsWith('mat')?Number(m[1][3]):1),0)
      maxVaryings=Math.max(maxVaryings,varyings)
      assert.ok(varyings<=15,'too many varyings in '+path)
    }
  })
}
let step,rt=null,renders=0,prints=0,velocityPasses=0,previousFrame=null,temporalReads=0,wetReads=0,filters=new Set(),iris=0
class Renderer{
  debug={checkShaderErrors:false}
  info={render:{calls:0,triangles:0},autoReset:true,reset(){}}
  getContext(){return gl}
  outputColorSpace=T.SRGBColorSpace
  shadowMap={}
  extensions={has:()=>!mobile}
  capabilities={getMaxAnisotropy:()=>8}
  xr={enabled:false}
  coordinateSystem=T.WebGLCoordinateSystem
  state={buffers:{depth:{setMask(){},getReversed(){return false}}}}
  autoClear=true
  setSize(){}
  setAnimationLoop(frame){step=frame}
  getRenderTarget(){return rt}
  getActiveCubeFace(){return 0}
  getActiveMipmapLevel(){return 0}
  setRenderTarget(next){rt=next}
  render(scene,cam){
    renders++
    const mat=scene.children[0]?.material
    if(mat?.name==='Quay motion / bones'){
      assert.ok(!mobile&&rt.texture.type===T.HalfFloatType)
      assert.equal(rt.texture.name,'Quay / displacement and signed view depth')
      assert.equal(mat.uniforms.oldPose.value.image.height,143)
      velocityPasses++
    }
    if(mat?.name==='Temporal resolve'){
      const u=mat.uniforms
      if(mobile)assert.equal(u.wetOnly.value,true)
      assert.equal(rt.texture.type,mobile?T.UnsignedByteType:T.HalfFloatType)
      assert.equal(rt.texture.generateMipmaps,true)
      assert.equal(u.rawColor.value.generateMipmaps,false)
      assert.notEqual(u.rawColor.value,rt.texture)
      assert.notEqual(u.lastColor.value,rt.texture)
      if(u.validHistory.value){
        assert.equal(u.lastColor.value,previousFrame)
        if(u.wetOnly.value)wetReads++
        else temporalReads++
      }else assert.equal(u.lastColor.value,null)
      previousFrame=rt.texture
    }
    if(mat?.name==='Optics'){
      const u=mat.uniforms
      iris=u.bokeh.value.y
      assert.equal(u.frameTex.value.generateMipmaps,true)
      filters.add(u.spatial.value)
      if(u.spatial.value===2)assert.equal(u.frameTex.value,previousFrame)
      if(rt)assert.equal(u.spatial.value,0)
    }
    if(mat?.name==='Photo resolve'){
      assert.equal(rt,null)
      assert.ok(mat.uniforms.previousPhoto.value.isRenderTargetTexture)
      prints++
    }
    if(mat?.name==='Optics'&&rt){
      assert.notEqual(mat.uniforms.previousPhoto.value,rt.texture)
      assert.ok(mat.uniforms.portion.value>0)
    }
    scene.updateMatrixWorld();cam.updateMatrixWorld()
    assert.ok(cam.matrixWorld.elements.every(Number.isFinite))
    assert.ok(cam.projectionMatrix.elements.every(Number.isFinite))
    inspect(scene,this)
    scene.traverseVisible(m=>{
      assert.ok(m.matrixWorld.elements.every(Number.isFinite))
      if(m.isReflector&&m.layers.test(cam.layers))m.onBeforeRender(this,scene,cam)
    })
  }
}
const events={},buttons={},ranges={}
function elem(id){
  const e=createCanvas(420,456)
  e.setAttribute=()=>{}
  e.addEventListener=(name,fn)=>{
    if(name==='click')buttons[id]=fn
    if(name==='input')ranges[id]=fn
  }
  const tags=new Set()
  e.style={};e.classList={toggle(){},add:n=>tags.add(n),remove:n=>tags.delete(n),contains:n=>tags.has(n)}
  e.blur=()=>{}
  return e
}
const html=fs.readFileSync('web/index.html','utf8')
const elems=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],elem(m[1])]))
elems.rpm=elem();elems.fuel=elem()
let storage
const cinema=process.argv.includes('--cinema'),reduced=process.argv.includes('--reduced')
const demo=cinema||process.argv.includes('--demo')
if(demo)globalThis.location={search:cinema?'?demo=cinema':'?demo=lap'}
Object.assign(globalThis,{
  document:{addEventListener(){},createElement:elem,getElementById:id=>elems[id],querySelectorAll:()=>[]},
  window:{addEventListener(k,f){events[k]=f}},localStorage:{getItem(){},setItem(key,val){storage=JSON.parse(val)}},
  matchMedia:query=>({matches:mobile&&query.includes('pointer')||reduced&&query.includes('reduced-motion')}),
  innerWidth:mobile?390:1600,innerHeight:mobile?844:900,devicePixelRatio:1,requestAnimationFrame:fn=>fn(0)
})
await start(e=>{throw e},()=>new Renderer())
let now=performance.now()
const press=(code,on=true)=>events[on?'keydown':'keyup']({code,target:{},preventDefault(){}})
const simulate=n=>{for(let i=0;i<n;i++)step(now+=1000/60)}
simulate(3)
assert.equal(elems.loading.hidden,true)
if(demo){
  assert.equal(elems.run.hidden,true)
  assert.equal(elems.weather.textContent,cinema?'Золотой час':'Синие сумерки')
  const directed=cinema&&!reduced
  assert.equal(elems.hud.classList.contains('tour'),directed)
  // The bridge opener holds the GT and the far quay in focus together.
  assert.equal(iris,0)
  simulate(120)
  const speed=+elems.speed.textContent
  assert.ok(speed>50)
  press('KeyB');simulate(3);press('KeyB',false)
  assert.equal(iris,0)
  simulate(2)
  assert.equal(iris,0)
  if(directed){
    // The quay shot after the first drift has a shallow focus pull.
    simulate(302)
    assert.equal(iris>0,!mobile)
    press('KeyB');simulate(2);press('KeyB',false)
    assert.equal(iris,0)
    simulate(2)
    assert.equal(iris>0,!mobile)
    press('KeyF');simulate(2)
    assert.equal(elems.studio.hidden,false)
    press('KeyF');simulate(2)
    assert.equal(elems.hud.classList.contains('tour'),true)
    if(mobile){
      press('KeyC');simulate(2)
      assert.equal(elems.hud.classList.contains('tour'),false)
    }
  }
  assert.equal(elems.run.hidden,true)
  press('Escape');simulate(2)
  buttons.paint({currentTarget:elems.paint})
  assert.equal(storage.climate,0,'watching the twilight lap must preserve normal game preferences')
  assert.equal(storage.record,0)
  assert.equal(storage.lap,0)
  press('Escape');simulate(1)
  press('KeyW');simulate(1);press('KeyW',false)
  assert.equal(elems.run.hidden,false)
  assert.equal(elems.hud.classList.contains('tour'),false)
  assert.equal(iris,0)
  assert.ok(+elems.speed.textContent>=speed)
  assert.equal(elems.time.textContent,'до старта')
  press('KeyR');simulate(3)
  assert.equal(elems.time.textContent,'0:00.00')
  assert.equal(+elems.speed.textContent,0)
  assert.equal(elems.run.hidden,false)
  console.log('OK • Live drive, look back, pause, preferences, manual takeover at speed and unassisted restart.')
  process.exit(0)
}
assert.equal(elems.harbourLabel.textContent,'Вкл')
press('KeyK');simulate(1)
assert.equal(elems.harbourLabel.textContent,'Выкл')
assert.equal(storage.leviathan,false)
buttons.harbour({currentTarget:elems.harbour});simulate(1)
assert.equal(storage.leviathan,true)
assert.equal(elems.harbourLabel.textContent,'Вкл')
assert.equal(elems.aliasLabel.textContent,'Авто · FXAA')
assert.equal(temporalReads,0)
assert.ok(wetReads>0)
if(!mobile){
  press('Escape')
  buttons.alias({currentTarget:elems.alias})
  press('Escape')
  simulate(6)
  assert.ok(temporalReads>0)
  press('Escape')
  for(let k=0;k<3;k++)buttons.alias({currentTarget:elems.alias})
  press('Escape')
  simulate(2)
}
press('KeyI');assert.equal(elems.telemetry.hidden,false)
press('KeyG');simulate(1);assert.equal(elems.giLabel.textContent,'Выключен')
press('KeyG');simulate(1);assert.equal(elems.giLabel.textContent,'Включён')
press('KeyT');tandem=true;simulate(1);assert.equal(elems.linkInfo.hidden,false)
press('KeyW')
simulate(130)
assert.ok(+elems.speed.textContent>50)
assert.match(elems.telemetry.textContent,/^60 FPS/)
press('KeyI');assert.equal(elems.telemetry.hidden,true)
press('KeyA');press('Space');simulate(17);press('Space',false);simulate(40)
assert.equal(elems.combo.hidden,false)
const frozen=elems.time.textContent
press('KeyF');simulate(10);assert.equal(elems.studio.hidden,false)
assert.equal(prints,mobile?4:8)
const done=renders
simulate(3);assert.equal(renders,done,'no more passes after the last sample')
assert.equal(elems.focal.textContent,'54 мм')
press('KeyQ');press('KeyE');simulate(2)
assert.equal(elems.aperture.textContent,'ƒ/4')
assert.equal(elems.focal.textContent,'67 мм')
press('KeyG');simulate(2);assert.equal(elems.studioGI.textContent,'GI выкл')
press('KeyG');simulate(2);assert.equal(elems.studioGI.textContent,'GI вкл')
assert.equal(prints,(mobile?4:8)+6)
assert.equal(elems.time.textContent,frozen)
press('KeyF');simulate(3);assert.equal(elems.studio.hidden,true)
assert.notEqual(elems.time.textContent,frozen)
const drivingTime=elems.time.textContent
press('KeyV');simulate(33)
assert.equal(elems.playback.hidden,false)
assert.equal(elems.hud.hidden,true)
assert.equal(elems.clipRate.textContent,'0,5×')
press('Space');simulate(1)
assert.equal(elems.playClip.textContent,'Смотреть')
press('KeyQ');press('KeyC');simulate(3)
assert.equal(elems.clipRate.textContent,'0,25×')
assert.equal(elems.clipAngle.textContent,'У трассы')
ranges.timeline({currentTarget:{value:'730'}});simulate(3)
assert.equal(elems.timeline.value,'730')
press('KeyF');simulate(12)
assert.equal(elems.studio.hidden,false)
assert.equal(elems.playback.hidden,true)
press('Escape');simulate(4)
assert.equal(elems.playback.hidden,false)
assert.equal(elems.time.textContent,drivingTime)
press('KeyV');simulate(5)
assert.equal(elems.playback.hidden,true)
assert.equal(elems.hud.hidden,false)
assert.notEqual(elems.time.textContent,drivingTime)
press('Escape');assert.equal(elems.menu.hidden,false)
assert.equal(elems.replay.disabled,false)
for(const mode of (mobile?['FXAA','Выкл','Авто']:['TAA','FXAA','Выкл','Авто'])){
  buttons.alias({currentTarget:elems.alias})
  simulate(2)
  assert.equal(storage.aa,mode)
  assert.ok(elems.aliasLabel.textContent.startsWith(mode))
}
assert.deepEqual([...filters].sort(),mobile?[0,1]:[0,1,2])
buttons.climate({currentTarget:elems.climate});simulate(2)
assert.equal(elems.weather.textContent,'Ночной ливень')
assert.equal(storage.climate,1)
simulate(10);press('Escape');press('KeyC');simulate(10);press('KeyC');simulate(10)
press('KeyC');simulate(10);assert.equal(elems.meter.hidden,true)
press('KeyB');simulate(2);assert.equal(elems.meter.hidden,false)
press('KeyB',false);simulate(2);assert.equal(elems.meter.hidden,true)
press('KeyC');simulate(3);assert.equal(elems.meter.hidden,false)
press('KeyR');simulate(5)
assert.equal(String(elems.speed.textContent),'0')
press('KeyT');tandem=false;simulate(2);assert.equal(elems.linkInfo.hidden,true)
press('KeyN');simulate(160);assert.equal(elems.weather.textContent,'Синие сумерки')
// Reach the bridge and the first strike, then disable the encounter while
// a camera history is still active. This also links the velocity shaders.
press('KeyA',false);press('KeyW',false);press('KeyR')
simulate(3)
press('KeyW');simulate(535);press('KeyW',false)
assert.ok(mobile?velocityPasses===0:velocityPasses>50,'animated geometry was not tracked')
assert.equal(elems.pursuit.hidden,false)
assert.equal(elems.hunterFeed.hidden,false)
press('KeyB');simulate(2);assert.equal(elems.hunterFeed.hidden,true)
press('KeyB',false);simulate(2)
const beforeMute=velocityPasses
press('KeyK');simulate(3)
assert.equal(velocityPasses,beforeMute)
assert.equal(elems.pursuit.hidden,true)
press('KeyK');press('KeyR');simulate(2)
press('KeyW')
for(let j=0;j<1000&&elems.defeat.hidden;j++)simulate(1)
press('KeyW',false)
assert.equal(elems.defeat.hidden,false)
assert.equal(elems.hud.hidden,true)
assert.equal(elems.survived.textContent,'0')
assert.equal(elems.lastRun.disabled,false)
assert.match(elems.caughtCar.textContent,/GR Supra A90/)
press('Escape');simulate(2)
assert.equal(elems.defeat.hidden,false)
press('KeyV');simulate(5)
assert.equal(elems.playback.hidden,false)
assert.equal(elems.defeat.hidden,true)
ranges.timeline({currentTarget:{value:'980'}});simulate(3)
press('KeyV');simulate(3)
assert.equal(elems.defeat.hidden,false)
buttons.again({currentTarget:elems.again});simulate(3)
assert.equal(elems.defeat.hidden,true)
assert.equal(elems.hud.hidden,false)
assert.equal(elems.pursuit.hidden,true)
assert.equal(elems.time.textContent,'0:00.00')
assert.equal(+elems.speed.textContent,0)
// Select all three models from both entry points, including with a live
// partner. Confirm switching is atomic and per-car paint survives a round trip.
const pick=async (button,name)=>{
  await buttons[button]({currentTarget:elems[button]})
  simulate(3)
  assert.equal(elems.selection.textContent,name)
  assert.equal(elems.menu.hidden,true)
  assert.equal(elems.garage.hidden,false)
  assert.equal(+elems.speed.textContent,0)
}
await pick('starta90','GR Supra A90')
assert.equal(elems.finish.textContent,'Графит')
press('Escape');buttons.paint({currentTarget:elems.paint})
press('Escape');press('KeyW');simulate(45)
assert.equal(elems.garage.hidden,true)
assert.ok(+elems.speed.textContent>5)
press('KeyX');simulate(1)
assert.equal(elems.menu.hidden,false)
await pick('menua80','Supra Mk4 A80')
assert.equal(storage.garage.selected,'a80')
assert.equal(elems.finish.textContent,'Жемчуг')
press('KeyT');tandem=true;simulate(3)
for(let j=0;j<3;j++){press('KeyC');simulate(2)}
assert.equal(elems.meter.hidden,true)
press('KeyW');simulate(73)
press('KeyV');simulate(4);press('KeyV');press('Escape')
await pick('menua90','GR Supra A90')
assert.equal(elems.finish.textContent,'Жемчуг')
assert.equal(storage.garage.selected,'a90')
press('KeyT');tandem=false;simulate(2)
await pick('startgt500','GR Supra GT500')
assert.equal(storage.garage.selected,'gt500')
console.log('OK • Three cars, pursuit, loss and retry, GLB, HDR, lightmaps, harbour, scene graph, controls, drift, HUD, telemetry, AA, tandem, replay, photo, pause, cameras, climate, restart.',renders,'mock calls')
if(validate)console.log('GLSL •',checked.size,'linked shader variants, peak fragment samplers',maxSamplers,'and varying slots',maxVaryings)
