import {mkdirSync,readFileSync,copyFileSync,renameSync,statSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const name=process.argv[2]||'negative'
if(!/^[a-zA-Z0-9_-]+$/.test(name))throw Error('Invalid reel name')
const base='.cache/cinema/'+name
const {w,h,fps,mode,poses}=JSON.parse(readFileSync(base+'.json','utf8'))
const film=mode==='feature'
if(statSync(base+'.f32').size!==Math.round(48000*poses.length/fps)*8)
  throw Error('Audio does not match the frame clock. Rerun sound.mjs for this reel.')
const out=film?'Bayside-86':'Bayside-86-Lap'
const title=film?'Bayside 86 / Undertow':'Bayside 86 / One Lap'
const credit='Toyota AE86 Sprinter Trueno Zenki by Martin Trafas, https://sketchfab.com/3d-models/toyota-ae86-sprinter-trueno-zenki-a5737bf3cc9b4179a6e5ebe173ff70d9 (https://creativecommons.org/licenses/by/4.0/). Adapted paint, lighting, cockpit, wheels and glass. See credits.txt.'
const metadata=['-metadata','title='+title,'-metadata','artist=Bayside 86','-metadata','comment='+credit,
  '-metadata','description=Original driving scene rendered from the game. '+credit,'-metadata:s:a:0','language=und',
  '-metadata:s:a:0','handler_name='+(film?'Original stereo mix':'Engine and ambience')]
mkdirSync('media',{recursive:true})
copyFileSync('public/credits.txt','media/credits.txt')
const file='media/'+out+(h===2160?'-4K':'')+'.mp4'
const ffmpeg=args=>execFileSync('ffmpeg',['-nostdin','-v','error','-y',...args],{stdio:'inherit'})
const validate=(path,width,height)=>{
  const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries',
    'stream=width,height,codec_name,avg_frame_rate,channels,sample_rate,nb_frames,duration','-of','json',path]))
  const [video,audio]=probe.streams
  const [num,den]=video.avg_frame_rate.split('/').map(Number)
  if(video.width!==width||video.height!==height||num/den!==fps||
    video.codec_name!=='h264'||+video.nb_frames!==poses.length||audio.codec_name!=='aac'||audio.channels!==2||
    +audio.sample_rate!==48000||Math.abs(+video.duration-poses.length/fps)>.001||
    Math.abs(+audio.duration-poses.length/fps)>.022)throw Error('Invalid encoded media')
  console.log(path,video.width,video.height,video.nb_frames,video.duration,audio.duration)
}
// Finish in the cache first. Someone playing the existing movie can keep it
// open throughout the encode, even if this export is interrupted.
const master=base+'-ready.mp4'
ffmpeg(['-i',base+'.mp4','-f','f32le','-ar','48000','-ac','2','-i',base+'.f32',
  '-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','320k',
  ...metadata,'-movflags','+faststart',master])
validate(master,w,h)
if(h>1080&&!process.argv.includes('--master-only')){
  const hd=base+'-hd.mp4'
  ffmpeg(['-i',master,'-vf','scale=1920:1080:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709',
    '-c:v','libx264','-crf','17','-preset','medium','-threads','7','-color_primaries','bt709',
    '-colorspace','bt709','-color_trc','bt709','-pix_fmt','yuv420p','-c:a','copy',
    ...metadata,'-movflags','+faststart',hd])
  validate(hd,1920,1080)
  renameSync(hd,'media/'+out+'.mp4')
}
renameSync(master,file)
console.log('Ready',file)
