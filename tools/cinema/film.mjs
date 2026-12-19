import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import * as T from 'three'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {start} from '../../src/game.js'
import {sequence} from './sequence.mjs'
import {picture} from './picture.mjs'
import {stability,glassMotion} from './stability.mjs'
import {filmContext} from './gl.mjs'

const arg=(k,fallback)=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]??fallback
const w=+arg('w',960),h=+arg('h',540),fps=+arg('fps',30)
const frames=+arg('frames',60)
const name=arg('name','rushes')
if(!/^[a-zA-Z0-9_-]+$/.test(name))throw Error('Invalid clip name')
const gl=filmContext(w,h,process.argv.includes('--debug'))
const target='.cache/cinema/'+name+'.mp4'
const load=name=>Uint8Array.from(fs.readFileSync('public'+name)).buffer
globalThis.self=globalThis
globalThis.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()))
GLTFLoader.prototype.loadAsync=async function(name){return this.parseAsync(load(name),'')}
HDRLoader.prototype.loadAsync=async function(name){
  const h=this.parse(load(name))
  const t=new T.DataTexture(h.data,h.width,h.height,T.RGBAFormat,h.type)
  t.colorSpace=T.LinearSRGBColorSpace;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true
  // Desktop GL's typed uploads don't have WebGL's UNPACK_FLIP_Y.
  const row=4*h.width
  for(let y=0;y<h.height/2;y++){
    const a=y*row,b=(h.height-1-y)*row,stash=h.data.slice(a,a+row)
    h.data.copyWithin(a,b,b+row);h.data.set(stash,b)
  }
  t.flipY=false;t.needsUpdate=true
  return t
}
T.FileLoader.prototype.loadAsync=async function(name){return load(name)}
T.TextureLoader.prototype.loadAsync=async function(s){const t=new T.Texture(await loadImage('public/assets/'+s));t.needsUpdate=true;return t}
const events={}
function elem(id){
  const e=createCanvas(420,456)
  e.setAttribute=e.addEventListener=e.removeEventListener=e.blur=()=>{}
  e.style={};e.classList={toggle(){},add(){},remove(){}}
  return e
}
const html=fs.readFileSync('web/index.html','utf8')
const elems=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],elem(m[1])]))
elems.rpm=elem();elems.fuel=elem()
const prefs={quality:1,aa:arg('aa','Авто'),climate:+arg('climate',0)}
Object.assign(globalThis,{
  document:{addEventListener(){},createElement:elem,getElementById:id=>elems[id],querySelectorAll:()=>[]},
  window:{addEventListener(k,f){events[k]=f}},localStorage:{getItem:()=>JSON.stringify(prefs),setItem(){}},
  matchMedia:()=>({matches:false}),innerWidth:w,innerHeight:h,devicePixelRatio:1,requestAnimationFrame:fn=>fn(0)
})
const mode=arg('reel','inspection')
const director=(['feature','lap'].includes(mode)?picture:sequence)(mode,arg,fps)
const samples=+arg('samples',1)
if(!Number.isInteger(samples)||samples<1||samples>12||samples>1&&mode!=='feature')throw Error('Invalid shutter samples')
director.samples=samples
const motion=process.argv.includes('--motion-audit')?glassMotion(director,w,h,fps):null
let step,renderer
await start(e=>{throw e},opts=>{
  renderer=new T.WebGLRenderer({...opts,context:gl})
  renderer.setAnimationLoop=draw=>{step=draw}
  return renderer
},director)
const pixels=Buffer.alloc(w*h*4)
const inspect=process.argv.includes('--audit')?stability(w,h,+arg('span',10),+arg('shot',0)):null
const ffmpeg=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba',
  '-video_size',w+'x'+h,'-framerate',String(fps),'-i','pipe:0','-vf','vflip,scale=in_range=full:out_range=tv:out_color_matrix=bt709',
  '-c:v','libx264','-crf','15','-preset','fast','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709',
  '-pix_fmt','yuv420p','-movflags','+faststart',target],{stdio:['pipe','inherit','inherit']})
const exit=once(ffmpeg,'exit')
const startTime=performance.now()
for(let i=0;i<frames;i++){
  director.index=i
  for(let pass=0;pass<samples;pass++){
    director.phase=pass
    step(1000+(1000/fps)*(i+pass/samples))
    const error=gl.frame(pixels,pass,samples)
    if(error)throw Error('Renderer error '+error)
  }
  inspect?.(pixels,i)
  motion?.measure(pixels,i)
  if(!ffmpeg.stdin.write(pixels))await once(ffmpeg.stdin,'drain')
  if(i%60===0)console.log('Frame',i,((performance.now()-startTime)*.001).toFixed(2)+'s',renderer.info.render.calls)
}
ffmpeg.stdin.end()
motion?.report()
if((await exit)[0]!==0)throw Error('Video encoding failed')
if(director.telemetry)fs.writeFileSync(target.slice(0,-4)+'.json',JSON.stringify({w,h,fps,mode,poses:director.telemetry}))
console.log('Wrote',target,frames,'frames',((performance.now()-startTime)*.001).toFixed(2)+'s')
