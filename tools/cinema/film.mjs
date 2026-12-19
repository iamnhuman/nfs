import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {sequence} from './sequence.mjs'
import {picture} from './picture.mjs'
import {stability,glassMotion} from './stability.mjs'
import {offscreen} from './offscreen.mjs'

const arg=(k,fallback)=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]??fallback
const w=+arg('w',960),h=+arg('h',540),fps=+arg('fps',30)
const frames=+arg('frames',60)
const name=arg('name','rushes')
if(!/^[a-zA-Z0-9_-]+$/.test(name))throw Error('Invalid clip name')
const target='.cache/cinema/'+name+'.mp4'
const mode=arg('reel','inspection')
const director=(['feature','lap'].includes(mode)?picture:sequence)(mode,arg,fps)
const samples=+arg('samples',1)
if(!Number.isInteger(samples)||samples<1||samples>12||samples>1&&mode!=='feature')throw Error('Invalid shutter samples')
director.samples=samples
const motion=process.argv.includes('--motion-audit')?glassMotion(director,w,h,fps):null
const {gl,step,renderer}=await offscreen(w,h,director,arg)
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
