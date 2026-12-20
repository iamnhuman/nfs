// Exercise the bytes in the shipped HTML without a server or a browser.
// --gpu also executes the shipped IIFE on the optional macOS film backend.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {FileLoader,LoadingManager} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {mountAssets} from '../src/embedded.js'

const html=readFileSync('index.html','utf8')
const head=html.slice(0,html.indexOf('<script'))
assert.ok(head.includes('<details class="credits">')&&head.includes('Toyota GR Supra GT500 • сезон 2026')&&head.includes('Nelzonis1'))
assert.ok(!/\b(?:src|href)="(?!data:|#)|@import|url\((?!["']?data:)/i.test(head))
assert.ok(!/<script\b[^>]*\bsrc=/i.test(html))
assert.equal(html.match(/<script>/g)?.length,1)
const entry=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'))
const bundle=new Script(entry,{filename:'Bayside-GT-offline.js'})
assert.ok(entry===readFileSync('play/game.js','utf8'),'Hosted and offline game bundles differ')
const live=readFileSync('play/site.html','utf8')
for(const page of [head,live]){
  assert.match(page,/<title>Bayside GT — дрифт на Toyota GR Supra GT500<\/title>/)
  assert.doesNotMatch(page,/Bayside 86|AE86|Trueno/i)
}
const pages=process.argv.includes('--pages')
const baseURI='https://iamnhuman.github.io/nfs/'
const requested=new Set()
const assets=[...html.matchAll(/<script data-bayside-asset="([\w.-]+)" type="([^"]+)">([^<]+)<\/script>/g)]
const names=assets.map(match=>match[1])
assert.deepEqual(names,readdirSync('public/assets').filter(s=>!s.startsWith('.')&&!s.endsWith('.txt')).sort())
const nodes=()=>assets.map(([,name,type,textContent])=>({
  dataset:{baysideAsset:name},type,textContent,remove(){this.removed=true}
}))
globalThis.self=globalThis
globalThis.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
globalThis.ProgressEvent??=class{constructor(type,init){Object.assign(this,{type},init)}}
const fetchBlob=globalThis.fetch
globalThis.fetch=(resource,...opts)=>{
  const url=resource.url??String(resource)
  if(pages&&url.startsWith(baseURI+'public/assets/')){
    const path=url.slice(baseURI.length).split('?')[0]
    assert.ok(names.includes(path.split('/').at(-1)))
    requested.add(path)
    return Promise.resolve(new Response(readFileSync(path)))
  }
  assert.ok(url.startsWith('blob:'),'Offline request outside HTML: '+url.slice(0,80))
  return fetchBlob(resource,...opts)
}
const manager=new LoadingManager(),blocks=nodes()
const release=mountAssets({querySelectorAll:()=>blocks},manager)
const file=new FileLoader(manager).setResponseType('arraybuffer')
for(const name of names){
  const path='/assets/'+name
  const bytes=Buffer.from(await file.loadAsync(path))
  assert.ok(bytes.equals(readFileSync('public'+path)),name+' differs from the source file')
  if(/\.(jpg|png|webp)$/.test(name)){
    const image=await loadImage(bytes)
    assert.ok(image.width>0&&image.height>0,name)
  }
}
assert.ok(blocks.every(node=>node.removed))
const toyota=await new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder).loadAsync('/assets/supra.glb')
let meshes=0
toyota.scene.traverse(node=>{if(node.isMesh)meshes++})
assert.ok(meshes>1)
const sky=await new HDRLoader(manager).loadAsync('/assets/belfast.hdr')
assert.equal(sky.image.width,2048)
const probe=manager.resolveURL('/assets/air.bin')
release()
assert.equal(manager.resolveURL('/assets/air.bin'),'/assets/air.bin')
await assert.rejects(fetch(probe))
console.log('OK • Standalone JS, embedded fonts and credits,',names.length,'matching assets,',meshes,'car meshes, HDR, URL cleanup.')
if(process.argv.includes('--gpu')){
  const tour=process.argv.includes('--cinema'),full=process.argv.includes('--full-hd')
  const {filmContext}=await import('./cinema/gl.mjs')
  const w=full?1920:640,h=full?1080:360,gl=filmContext(w,h),events={},queue=[],data=pages?[]:nodes()
  function element(){
    const e=createCanvas(420,456)
    e.setAttribute=e.addEventListener=e.removeEventListener=e.blur=()=>{}
    e.style={};e.classList={toggle(){},add(){},remove(){}}
    return e
  }
  const controls=Object.fromEntries([...(pages?live:head).matchAll(/\bid="(\w+)"/g)].map(m=>[m[1],element()]))
  controls.rpm=element();controls.fuel=element()
  controls.world.getContext=name=>name==='webgl2'?gl:null
  // ImageLoader expects an img element. Use a CPU canvas whose pixels are
  // filled solely from the current object URL, including embedded GLB maps.
  function image(){
    const c=element(),handlers={}
    c.addEventListener=(type,fn)=>{handlers[type]=fn}
    Object.defineProperty(c,'src',{set(url){
      fetch(url).then(r=>r.blob()).then(createImageBitmap).then(img=>{
        c.width=img.width;c.height=img.height
        c.getContext('2d').drawImage(img,0,0)
        handlers.load.call(c)
      }).catch(err=>handlers.error.call(c,err))
    }})
    return c
  }
  Object.assign(globalThis,{
    document:{baseURI,documentElement:{dataset:{publicRoot:pages?live.match(/data-public-root="([^"]+)"/)[1]:null,
      vehicleVersion:pages?live.match(/data-vehicle-version="([^"]+)"/)[1]:null,
      lightVersion:pages?live.match(/data-light-version="([^"]+)"/)[1]:null}},
      addEventListener(){},createElement:element,createElementNS:(_,tag)=>tag==='img'?image():element(),
      getElementById:id=>controls[id],querySelectorAll:q=>q==='script[data-bayside-asset]'?data:[]},
    window:{addEventListener:(name,fn)=>{events[name]=fn}},
    location:{search:tour?'?demo=cinema':''},localStorage:{getItem(){throw Error('Storage disabled')},setItem(){}},
    matchMedia:()=>({matches:false}),innerWidth:w,innerHeight:h,devicePixelRatio:1,
    requestAnimationFrame:fn=>queue.push(fn)
  })
  bundle.runInThisContext()
  const until=performance.now()+45000
  let now=performance.now()
  while(!controls.loading.hidden){
    assert.ok(!controls.retry.onclick,controls.stage.textContent)
    assert.ok(performance.now()<until,'Timeout loading self-contained game')
    if(queue.length)queue.shift()(now+=1000/60)
    else await new Promise(resolve=>setTimeout(resolve,10))
  }
  assert.ok(data.every(n=>n.removed),'Unconsumed assets')
  if(pages)assert.equal(requested.size,names.length)
  assert.equal(controls.hud.hidden,false)
  // Exercise the entire *packaged* tour and cross the finish line. Read
  // only summary statistics. A black pass or an unexposed camera cut fails.
  if(tour){
    const pixels=Buffer.alloc(w*h*4)
    let low=255,high=0,peak=0,cold=0
    // These are simulated clock ticks, independent of execution time.
    const fps=full?60:30,frames=68*fps,sizes=new Set()
    for(let i=0;i<frames;i++){
      queue.shift()(now+=1000/fps)
      if(i%(fps/10)!==0)continue
      assert.equal(gl.frame(pixels,0,1),0)
      // The test context owns a fixed backing store. After an adaptive
      // resize only the lower-left part contains the current viewport.
      const {width,height}=controls.world
      assert.ok(width>0&&height>0&&width<=w&&height<=h)
      sizes.add(width+'x'+height)
      let sum=0,n=0
      for(let y=0;y<height;y+=3)for(let x=y%7;x<width;x+=7){
        const k=4*(y*w+x)
        sum+=.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]
        n++
      }
      low=Math.min(low,sum/n);high=Math.max(high,sum/n)
      peak=Math.max(peak,+controls.speed.textContent)
      if(i>3*fps&&+controls.speed.textContent<32)cold++
    }
    assert.equal(controls.run.hidden,true)
    assert.ok(low>8&&high<238,'Invalid live tour exposure')
    assert.ok(peak>135&&cold===0,'Car stopped during live tour')
    if(full)assert.deepEqual([...sizes],['1920x1080'])
    else assert.ok(sizes.size>1,'Test needs to cross the resolution threshold')
    console.log('Live tour •',frames,'frames • peak',peak,'km/h • Y',low.toFixed(1),'…',high.toFixed(1),Array.from(sizes).join(', '))
  }
  events.keydown({code:'KeyW',target:{},preventDefault(){}})
  for(let i=0;i<42;i++)queue.shift()(now+=1000/60)
  assert.ok(+controls.speed.textContent>5,'No acceleration')
  assert.equal(controls.run.hidden,false)
  gl.finish()
  assert.equal(gl.getError(),0)
  console.log('OK • Local CGL,',pages?'Pages layout on mock origin,':'offline layout,','storage disabled, manual drive to',controls.speed.textContent,'km/h.')
}
