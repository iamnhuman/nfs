// Render the link artwork from the game with a separately framed virtual lens.
// The small JPEG is a site asset. It is never sampled by the game's shaders.
import {createCanvas,ImageData,GlobalFonts} from '@napi-rs/canvas'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {RectAreaLight} from 'three'
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js'
import {vehicle} from '../../src/vehicles.js'
import {offscreen} from './offscreen.mjs'
import {picture} from './picture.mjs'

const option=k=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]
const model=vehicle(option('car')??'a90')
const card={
  a90:{time:.35,yaw:-.991,radius:8.16,lens:21.58,height:1.22,aim:.886,sx:.016,sy:-.067,roll:0,climate:0,fill:.81,shutter:.1},
  a80:{time:2.248,yaw:.455,radius:7.08,lens:31.6,height:.81,aim:1.05,sx:-.019,sy:-.096,roll:0,climate:0},
  gt500:{yaw:.886,radius:6.23,lens:42.9,height:.604,aim:1.043,sx:-.034,sy:-.11,roll:0}
}[model.id]
const arg=(k,f)=>option(k)??card[k]??f
const draft=process.argv.includes('--draft')
const time=+arg('time',5.272),fps=60,lead=36,scale=draft?1:3
const w=1200*scale,h=630*scale
const director=picture('lap',(k,f)=>k==='start'?time-lead/fps:k==='climate'?+arg('climate',0):f,fps)
director.scripted=true
// Keep each print pose registered to the original driving line and the pier.
director.fixedPath=true
director.vehicle=model
// Softboxes, only for the printed artwork. Draw the line of the door on
// a dark metallic finish without lifting the blacks of the skyline.
const fill=+arg('fill',0)
if(fill>0){
  RectAreaLightUniformsLib.init()
  const lamps=[
    [new RectAreaLight(0xb9dbff,4.16*fill,6.1,.82),-3.65,2.29,-.97],
    [new RectAreaLight(0xffcba3,2.74*fill,3.86,.73),1.46,3.04,3.66]
  ]
  const frame=director.frame
  director.frame=function(state){
    const output=frame.call(this,state)
    const {car,scene}=state,s=Math.sin(car.heading),c=Math.cos(car.heading)
    for(const [lamp,x,y,z] of lamps){
      if(!lamp.parent)scene.add(lamp)
      lamp.position.set(car.x+c*x+s*z,y,car.z+c*z-s*x)
      lamp.lookAt(car.x,.76,car.z)
    }
    return output
  }
}
director.place=function(camera,car){
  const yaw=+arg('yaw',.881),r=+arg('radius',5.10),y=+arg('height',.926)
  const sx=+arg('sx',-.017),sy=+arg('sy',-.146)
  camera.position.set(car.x+Math.sin(yaw)*r,y,car.z+Math.cos(yaw)*r)
  camera.lookAt(car.x,+arg('aim',.86),car.z)
  camera.rotateZ(+arg('roll',.014))
  camera.fov=+arg('lens',52.8)
  camera.near=.24
  camera.setViewOffset(w,h,sx*w,sy*h,w,h)
  this.shutter=+arg('shutter',.14)
}
const {gl,step}=await offscreen(w,h,director,arg)
const bytes=Buffer.alloc(w*h*4)
for(let i=0;i<=lead;i++){
  director.index=i
  step(1000+i*1000/fps)
}
const error=gl.frame(bytes,0,1)
if(error)throw Error('GPU '+error)
const pixels=new Uint8ClampedArray(w*h*4)
for(let y=0;y<h;y++)pixels.set(bytes.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4)
const photo=createCanvas(w,h),raw=photo.getContext('2d')
raw.putImageData(new ImageData(pixels,w,h),0,0)
const result=createCanvas(1200,630),ctx=result.getContext('2d')
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
ctx.drawImage(photo,0,0,1200,630)
// Reuse the game's lettering. Keep the car and the action in the square
// centre crop so that compact link cards work without the corner wordmark.
if(!GlobalFonts.registerFromPath('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-italic.woff2','Bayside'))
  throw Error('Install the title font with npm ci')
const top=arg('title','top')==='top'
const vignette=ctx.createLinearGradient(0,top?0:620,240,top?270:310)
vignette.addColorStop(0,'rgba(3,8,18,.77)')
vignette.addColorStop(1,'rgba(3,8,18,0)')
ctx.fillStyle=vignette
ctx.fillRect(0,0,1200,630)
ctx.font='italic 700 80px Bayside'
ctx.translate(44,top?103:584)
ctx.save()
ctx.transform(1,0,-.21,1,0,0)
ctx.fillStyle='#fff'
ctx.fillRect(0,-56,9,56)
ctx.fillStyle='#ff5826'
ctx.fillRect(14,-56,17,56)
ctx.restore()
ctx.fillStyle='#fffaf1'
ctx.fillText('BAYSIDE',48,0)
ctx.fillStyle='#ff5826'
ctx.fillText('GT',63+ctx.measureText('BAYSIDE').width,0)
if(director.vehicle.id!=='gt500'){
  ctx.font='italic 700 31px Bayside'
  ctx.fillStyle='#fff'
  ctx.fillText(director.vehicle.name.toUpperCase(),4,top?41:-79)
}
const street=director.vehicle.id!=='gt500'
const output=draft?'.cache/cinema/poster.jpg':street?'public/bayside-'+director.vehicle.id+'.jpg':'public/bayside-gt.jpg'
const jpg=result.toBuffer('image/jpeg',94)
writeFileSync(output,jpg)
if(!draft&&model.id==='a90'){
  // Tell link crawlers when the artwork changes while keeping old links valid.
  const version=createHash('sha256').update(jpg).digest('hex').slice(0,12)
  const html=readFileSync('web/index.html','utf8')
  writeFileSync('web/index.html',html.replace(/bayside-a90\.jpg(?:\?v=[\da-f]+)?/g,'bayside-a90.jpg?v='+version))
}
console.log(output,jpg.length)
