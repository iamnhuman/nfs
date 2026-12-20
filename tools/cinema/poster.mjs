// Render the link artwork from the game with a separately framed virtual lens.
// The small JPEG is a site asset. It is never sampled by the game's shaders.
import {createCanvas,ImageData,GlobalFonts} from '@napi-rs/canvas'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {offscreen} from './offscreen.mjs'
import {picture} from './picture.mjs'

const arg=(k,f)=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]??f
const draft=process.argv.includes('--draft')
const time=+arg('time',15.21),fps=60,lead=36,scale=draft?1:3
const w=1200*scale,h=630*scale
const director=picture('feature',(k,f)=>k==='start'?time-lead/fps:f,fps)
const project=director.place
director.place=function(camera,car,track){
  project.call(this,camera,car,track)
  const radius=+arg('radius',.718),sx=+arg('sx',.044),sy=+arg('sy',-.086)
  camera.position.x=car.x+(camera.position.x-car.x)*radius
  camera.position.y+=+arg('lift',.028)
  camera.position.z=car.z+(camera.position.z-car.z)*radius
  camera.setViewOffset(w,h,sx*w,sy*h,w,h)
  this.shutter=.34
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
const vignette=ctx.createLinearGradient(0,620,240,310)
vignette.addColorStop(0,'rgba(3,8,18,.77)')
vignette.addColorStop(1,'rgba(3,8,18,0)')
ctx.fillStyle=vignette
ctx.fillRect(0,0,1200,630)
ctx.font='italic 700 80px Bayside'
ctx.translate(44,584)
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
ctx.fillText('86',51+ctx.measureText('BAYSIDE').width,0)
const output=draft?'.cache/cinema/poster.jpg':'public/bayside-86.jpg'
const jpg=result.toBuffer('image/jpeg',94)
writeFileSync(output,jpg)
if(!draft){
  // Tell link crawlers when the artwork changes while keeping old links valid.
  const version=createHash('sha256').update(jpg).digest('hex').slice(0,12)
  const html=readFileSync('web/index.html','utf8')
  writeFileSync('web/index.html',html.replace(/bayside-86\.jpg(?:\?v=[\da-f]+)?/g,'bayside-86.jpg?v='+version))
}
console.log(output,jpg.length)
