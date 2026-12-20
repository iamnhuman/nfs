import fs from 'node:fs'
import * as T from 'three'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {start} from '../../src/game.js'
import {filmContext} from './gl.mjs'

// One native game instance shared by all off-screen render tools. It owns
// its own colour/depth buffers and never needs a desktop window.
export async function offscreen(w,h,director,arg=(_,fallback)=>fallback){
  const gl=filmContext(w,h,process.argv.includes('--debug'))
  if(process.argv.includes('--ldr')){
    const get=gl.getExtension
    gl.getExtension=k=>k.startsWith('EXT_color_buffer_')?null:get(k)
  }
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
  const compact=process.argv.includes('--mobile')
  const prefs={quality:+arg('quality',compact?0:1),aa:arg('aa','Авто'),climate:+arg('climate',0)}
  Object.assign(globalThis,{
    document:{addEventListener(){},createElement:elem,getElementById:id=>elems[id],querySelectorAll:()=>[]},
    window:{addEventListener(k,f){events[k]=f}},localStorage:{getItem:()=>JSON.stringify(prefs),setItem(){}},
    matchMedia:query=>({matches:compact&&query==='(pointer: coarse)'}),innerWidth:w,innerHeight:h,devicePixelRatio:1,requestAnimationFrame:fn=>fn(0)
  })
  let step,renderer
  await start(e=>{throw e},opts=>{
    renderer=new T.WebGLRenderer({...opts,context:gl})
    renderer.setAnimationLoop=draw=>{step=draw}
    return renderer
  },director)
  return {gl,step,renderer}
}
