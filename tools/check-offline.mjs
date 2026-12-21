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
import {cars,vehicle} from '../src/vehicles.js'
import {inspectionAngles as angles} from '../src/camera.js'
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
  assert.equal(page.match(/<title>([^<]*)<\/title>/)?.[1],'Bayside GT — GR Supra A90, Supra Mk4 и GT500')
  assert.doesNotMatch(page,/Bayside 86|AE86|Trueno/i)
  const preview=page.match(/property="og:image" content="([^"]+)"/)?.[1]
  assert.match(preview,/\/public\/bayside-a90\.jpg\?v=[a-f0-9]{12}$/)
  assert.ok(page.includes('name="twitter:image" content="'+preview+'"'))
  assert.ok(head.includes('property="og:image" content="'+preview+'"'))
}
const pages=process.argv.includes('--pages')
const baseURI='https://iamnhuman.github.io/nfs/'
const requested=new Set()
const assets=[...html.matchAll(/<script data-bayside-asset="([\w.-]+)" type="([^"]+)"(?: data-codec="(zlib)")?>([^<]+)<\/script>/g)]
const names=assets.map(match=>match[1])
assert.deepEqual(names,readdirSync('public/assets').filter(s=>!s.startsWith('.')&&!s.endsWith('.txt')).sort())
assert.ok(assets.some(([,name,,codec])=>name==='irradiance.bin'&&codec==='zlib'))
const nodes=()=>assets.map(([,name,type,codec,textContent])=>({
  dataset:{baysideAsset:name,codec},type,textContent,remove(){this.removed=true}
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
  const view=process.argv.find(a=>a.startsWith('--view='))?.slice(7)
  assert.ok(!view||view==='wheel'||view==='tower')
  const inspection=process.argv.includes('--garage')
  const portrait=process.argv.includes('--portrait')
  const angle=process.argv.find(s=>s.startsWith('--angle='))?.slice(8)??angles[0]
  assert.ok(angles.includes(angle)&&(angle==='cover'||inspection))
  assert.ok(!portrait||inspection,'Use --portrait together with --garage')
  const tour=process.argv.includes('--cinema')||!!view,full=process.argv.includes('--full-hd')
  const carParam=process.argv.find(s=>s.startsWith('--car='))?.slice(6)
  const selected=vehicle(carParam)
  const params=new URLSearchParams()
  if(carParam)params.set('car',carParam)
  if(tour)params.set('demo',view||'cinema')
  if(inspection){params.set('view','garage');params.set('angle',angle)}
  const {filmContext}=await import('./cinema/gl.mjs')
  const w=portrait?390:full?1920:640,h=portrait?844:full?1080:360
  const gl=filmContext(w,h),events={},queue=[],data=pages?[]:nodes()
  function element(){
    const e=createCanvas(420,456)
    e.setAttribute=e.addEventListener=e.removeEventListener=e.blur=()=>{}
    e.style={};e.classList={toggle(){},add(){},remove(){}}
    return e
  }
  assert.ok(!inspection||!tour,'Use the static vehicle lighting set or the live tour separately')
  const controls=Object.fromEntries([...(pages?live:head).matchAll(/\bid="(\w+)"/g)].map(m=>[m[1],element()]))
  controls.rpm=element();controls.fuel=element()
  controls.world.getContext=name=>name==='webgl2'?gl:null
  const handlers={}
  controls.world.addEventListener=(event,fn)=>(handlers[event]??=[]).push(fn)
  controls.world.getBoundingClientRect=()=>({left:0,top:0,width:w,height:h})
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
    location:{search:params.size?'?'+params:''},localStorage:{getItem(){throw Error('Storage disabled')},setItem(){}},
    matchMedia:q=>({matches:portrait&&q==='(pointer: coarse)'}),innerWidth:w,innerHeight:h,devicePixelRatio:1,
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
  const drySet=names.filter(name=>name.startsWith('inspection-'))
  assert.equal(drySet.length,6)
  const vehicles=names.filter(s=>cars.some(c=>c!==selected&&
    [c.asset+'.glb',c.asset+'-lod.bin',c.asset+'-light.bin'].includes(s)))
  assert.equal(vehicles.length,6)
  const deferred=inspection?vehicles:[...vehicles,...drySet].sort()
  if(pages)assert.equal(requested.size,names.length-deferred.length)
  else assert.deepEqual(data.filter(n=>!n.removed).map(n=>n.dataset.baysideAsset),deferred)
  assert.equal(controls.selection.textContent,selected.name,'Initial car selected via link')
  const press=code=>events.keydown({code,target:{},preventDefault(){}})
  const pixels=Buffer.alloc(w*h*4)
  function sample(id){
    assert.equal(gl.frame(pixels,0,1),0)
    let sum=0,n=0,blacks=0,whites=0
    for(let i=0;i<pixels.length;i+=44){
      const y=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2]
      sum+=y;n++;blacks+=y<72;whites+=y>186
    }
    const y=sum/n
    assert.ok(y>22&&y<236&&blacks>n*.01&&whites>n*.002,'Low-contrast or blank inspection set '+id+' '+[y,blacks/n,whites/n])
    if(id.endsWith(' driver')){
      // The pilot is the only emitter inside the centre of the windscreen.
      // Count hot amber pixels after the far pane, smoke and near pane.
      let fire=0,lo=w,hi=0
      for(let row=Math.floor(h*.41);row<h*.59;row++)for(let x=Math.floor(w*.413);x<w*.587;x++){
        const k=4*(x+row*w),r=pixels[k]
        if(r<137||r-pixels[k+1]<37||r-pixels[k+2]<62)continue
        fire++;lo=Math.min(lo,x);hi=Math.max(hi,x)
      }
      assert.ok(fire>w*w*.0003&&hi-lo>.053*w,'No visible fire behind the glass of '+id)
      console.log('Cabin •',id,'• ember pixels',fire,'• span',hi-lo)
    }
    console.log('Inspection •',id,'• Y',y.toFixed(1),'• dark / light', (100*blacks/n).toFixed(1),(100*whites/n).toFixed(1))
    return y
  }
  if(!tour){
    if(inspection)assert.equal(controls.inspect.textContent,'На трассу')
    for(let n=1;n<=cars.length;n++){
      const index=(cars.indexOf(selected)+n)%cars.length
      const code='Digit'+(index+1),title=cars[index].name
      events.keydown({code,target:{},preventDefault(){}})
      const end=performance.now()+14000
      while(controls.selection.textContent!==title){
        assert.ok(performance.now()<end,'Could not select '+title+', got '+controls.selection.textContent)
        await new Promise(resolve=>setTimeout(resolve,6))
      }
      for(let j=0;j<(inspection?10:4);j++)queue.shift()(now+=1000/60)
      assert.equal(gl.getError(),0)
      if(inspection){
        const original=sample(title+' '+angle)
        const projections=[]
        for(let i=1;i<=angles.length;i++){
          const view=angles[(angles.indexOf(angle)+i)%angles.length]
          press('KeyC')
          for(let j=0;j<10;j++)queue.shift()(now+=1000/60)
          assert.equal(controls.inspect.textContent,'На трассу')
          projections.push(sample(title+' '+view))
          assert.equal(gl.getError(),0)
        }
        assert.ok(Math.abs(projections.at(-1)-original)<(angle==='driver'?3:.5),'Failed to restore the initial angle')
        assert.ok(Math.max(...projections)-Math.min(...projections)>1,'Camera shortcut did not change the projection')
        assert.equal(controls.inspect.textContent,'На трассу')
        assert.equal(controls.garage.hidden,false)
      }
    }
    const rest=inspection?[]:drySet
    if(pages)assert.equal(requested.size,names.length-rest.length)
    else assert.deepEqual(data.filter(n=>!n.removed).map(n=>n.dataset.baysideAsset),rest)
    if(inspection){
      if(angle!=='cover'){
        // Double-click must return to the reference portrait, including
        // when the initial elevation was requested via a direct link.
        for(const fn of handlers.dblclick)fn({})
        for(let i=0;i<10;i++)queue.shift()(now+=1000/60)
      }
      const original=sample('base')
      for(const fn of handlers.wheel)fn({deltaY:-474,clientX:w*.42,clientY:h*.58,preventDefault(){}})
      for(let i=0;i<10;i++)queue.shift()(now+=1000/60)
      assert.ok(Math.abs(sample('zoom')-original)>1,'Unchanged framing')
      for(const fn of handlers.dblclick)fn({})
      for(let i=0;i<10;i++)queue.shift()(now+=1000/60)
      assert.ok(Math.abs(sample('reset')-original)<.5)
      press('KeyH');assert.equal(controls.hud.hidden,true);press('KeyH')
      press('KeyO')
      queue.shift()(now+=1000/60)
      assert.equal(controls.inspect.textContent,'Осмотр')
      assert.ok(!controls.garage.hidden)
      press('KeyO')
      queue.shift()(now+=1000/60)
      assert.equal(controls.inspect.textContent,'На трассу')
    }else{
      press('KeyO')
      const end=performance.now()+16000
      while(controls.inspect.textContent!=='На трассу'){
        assert.ok(performance.now()<end,'Inspection did not open')
        await new Promise(resolve=>setTimeout(resolve,8))
      }
      for(let i=0;i<10;i++)queue.shift()(now+=1000/60)
      sample('late open')
      press('KeyO')
      queue.shift()(now+=1000/60)
    }
    assert.ok(data.every(n=>n.removed),'Unconsumed garage assets')
    if(pages)assert.equal(requested.size,names.length)
    console.log('Garage • all three vehicles loaded and rendered on demand')
  }
  assert.equal(controls.hud.hidden,false)
  // Exercise the entire *packaged* tour and cross the finish line. Read
  // only summary statistics. A black pass or an unexposed camera cut fails.
  if(tour){
    const pixels=Buffer.alloc(w*h*4)
    let low=255,high=0,peak=0,cold=0
    // These are simulated clock ticks, independent of execution time.
    const duration=view==='wheel'?12:view==='tower'?9:68
    const fps=full?60:30,frames=duration*fps,sizes=new Set()
    if(view)assert.equal(controls.weather.textContent,view==='wheel'?'Ночной ливень':'Золотой час')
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
    assert.ok(peak>(view?54:135)&&cold===0,'Car stopped during live tour')
    assert.ok(controls.defeat.hidden&&controls.pursuit.hidden,'Attack during a demo')
    if(full)assert.deepEqual([...sizes],['1920x1080'])
    else assert.ok(sizes.size>1,'Test needs to cross the resolution threshold')
    console.log('Live tour •',view||'cinema',selected.name,frames,'frames • peak',peak,'km/h • Y',low.toFixed(1),'…',high.toFixed(1),Array.from(sizes).join(', '))
  }
  events.keydown({code:'KeyW',target:{},preventDefault(){}})
  for(let i=0;i<42;i++)queue.shift()(now+=1000/60)
  assert.ok(+controls.speed.textContent>5,'No acceleration')
  if(inspection)assert.equal(controls.inspect.textContent,'Осмотр')
  assert.equal(controls.run.hidden,false)
  if(view){
    assert.equal(controls.garage.hidden,true)
    events.keydown({code:'KeyR',target:{},preventDefault(){}})
    for(let i=0;i<4;i++)queue.shift()(now+=1000/60)
    assert.equal(+controls.speed.textContent,0)
    assert.equal(controls.garage.hidden,false)
    events.keydown({code:'KeyW',target:{},preventDefault(){}})
    for(let i=0;i<42;i++)queue.shift()(now+=1000/60)
    assert.ok(+controls.speed.textContent>5)
    console.log('Demo takeover, reset to the bridge and manual acceleration')
  }
  if(process.argv.includes('--hunt')&&(!tour||view)){
    let seen=false,active=false
    for(let i=0;i<372&&controls.defeat.hidden;i++){
      queue.shift()(now+=1000/20)
      active||=!controls.pursuit.hidden
      seen||=controls.intent.textContent==='← Влево'||controls.intent.textContent==='Вправо →'
    }
    assert.ok(active&&seen&&!controls.defeat.hidden,'Expected a telegraphed defeat')
    events.keydown({code:'KeyR',target:{},preventDefault(){}})
    for(let i=0;i<4;i++)queue.shift()(now+=1000/60)
    assert.ok(controls.defeat.hidden&&controls.pursuit.hidden&&!controls.garage.hidden)
    assert.equal(+controls.speed.textContent,0)
    console.log(selected.name,'• lock, visible warning, defeat, restart')
    if(process.argv.includes('--evade')){
      events.keydown({code:'KeyW',target:{},preventDefault(){}})
      let arrow=null,frames=0,evaded=false
      for(let i=0;i<354&&controls.defeat.hidden;i++){
        queue.shift()(now+=1000/20)
        if(!arrow&&!controls.pursuit.hidden&&!controls.dodge.hidden){
          if(controls.intent.textContent==='← Влево')arrow='KeyA'
          if(controls.intent.textContent==='Вправо →')arrow='KeyD'
        }
        if(arrow){
          frames++
          if(frames===4)events.keydown({code:arrow,target:{},preventDefault(){}})
          if(frames===17)events.keyup({code:arrow})
          if(controls.intent.textContent==='Уклонился'){evaded=true;break}
        }
      }
      assert.ok(arrow&&evaded&&controls.defeat.hidden,'Could not evade by following the displayed warning')
      console.log(selected.name,'• steered',arrow,'and escaped without stopping')
    }
  }
  gl.finish()
  assert.equal(gl.getError(),0)
  console.log('OK • Local CGL,',pages?'Pages layout on mock origin,':'offline layout,','storage disabled, manual drive to',controls.speed.textContent,'km/h.')
}
