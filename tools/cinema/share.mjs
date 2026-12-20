// Optional compact local copies. Preserve the full-rate masters and audio.
import {execFileSync} from 'node:child_process'
import {renameSync,statSync} from 'node:fs'
const reels=[
  ['Bayside-GT','Showcase',11400,1920,1920],
  ['Bayside-GT-Lap','One-Lap',10500,1920,3720],
  ['Bayside-GT-4K','Showcase-4K',22600,3840,1920]
]
for(const [name,short,rate,width,count] of reels){
  if(process.argv[2]&&process.argv[2]!==short)continue
  const source='media/'+name+'.mp4',target='media/'+short+'.mp4'
  const output='.cache/cinema/'+short+'-share.mp4'
  const codec=width===3840?
    ['-c:v','libx265','-tag:v','hvc1','-preset','fast','-crf','20','-pix_fmt','yuv420p10le',
      '-x265-params','pools=7:frame-threads=3:log-level=error:aq-mode=3']:
    ['-c:v','libx264','-preset','medium','-threads','7','-crf','19','-pix_fmt','yuv420p']
  execFileSync('ffmpeg',['-nostdin','-y','-v','error','-i',source,'-map','0:v','-map','0:a','-map_metadata','0',...codec,
    '-maxrate',rate+'k','-bufsize',rate+'k','-g','120','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709',
    '-c:a','copy','-movflags','+faststart',output],{stdio:'inherit'})
  const [video,sound]=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',output])).streams
  const size=statSync(output).size
  if(video.width!==width||video.height!==width*9/16||video.avg_frame_rate!=='60/1'||+video.nb_frames!==count||
    sound.codec_name!=='aac'||sound.channels!==2||Math.abs(+sound.duration-count/60)>.022||size>99*1024*1024)
    throw Error('Check the encoded copy of '+name)
  renameSync(output,target)
  console.log(target,video.codec_name,video.width,video.nb_frames,size)
}
