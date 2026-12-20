// Measure a real rooftop signal as its projected centre crosses the pixel
// grid. Keep range constant and integrate the red channel in a small ROI.
import * as T from 'three'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {pulse} from './stability.mjs'
import {addSkyline} from '../../src/skyline.js'

const mirror=process.argv.includes('--mirror')
const w=mirror?846:1280,h=mirror?476:720
const gl=filmContext(w,h)
globalThis.self=globalThis
globalThis.document={createElement:()=>createCanvas(1,1)}
const canvas=createCanvas(w,h)
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(w,h,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const sky=addSkyline(new T.Scene(),null)
const lights=sky.getObjectByName('Rooftop signals')
assert.ok(lights?.isMesh)
const {position,color}=lights.geometry.attributes
let k=0
while(k<position.count&&color.getX(k)<3.5)k+=4
assert.ok(k<position.count)
lights.geometry.setDrawRange(k/4*6,6)
lights.frustumCulled=false
const location=new T.Vector3().fromBufferAttribute(position,k)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,w/h,.42,1220)
scene.add(lights)
const pixels=Buffer.alloc(w*h*4)
console.log('Rooftop',w+'x'+h,'120 km/h 60 Hz')
for(const distance of [175,325,540]){
  const flux=[]
  for(let j=0;j<145;j++){
    camera.position.copy(location)
    camera.position.x+=(j-72)*120/(3.6*60)
    camera.position.y+=.7*Math.cos(j*.18)+.41
    camera.position.z+=distance
    renderer.render(scene,camera)
    assert.equal(gl.frame(pixels,0,1),0)
    const p=location.clone().project(camera)
    const x=Math.floor((p.x+1)*w*.5),y=Math.floor((p.y+1)*h*.5)
    let power=0
    for(let a=x-16;a<=x+16;a++)for(let b=y-16;b<=y+16;b++)power+=pixels[4*(a+w*b)]
    flux.push(power/255)
  }
  const mean=flux.reduce((a,b)=>a+b,0)/flux.length
  const spikes=flux.slice(1,-1).map((x,i)=>pulse(flux[i],x,flux[i+2])/mean).sort((a,b)=>a-b)
  const p95=spikes[Math.floor(spikes.length*.95)]
  console.log(distance+' m, zero '+flux.filter(x=>x===0).length+'/'+flux.length,'mean',mean.toFixed(3),
    'p95 pulse',p95.toFixed(3),'peak',spikes.at(-1).toFixed(3))
  assert.ok(Math.min(...flux)>0,'signal disappeared')
  assert.ok(p95<.08,'signal pulse')
}
