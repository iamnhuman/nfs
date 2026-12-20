// Sample the middle twelve road texels at a fixed spacing. Values are stored
// as sqrt(E/pi)/2 in RGB, sky visibility and direct solar visibility in A.
import fs from 'node:fs'
import {Circuit} from '../src/track.js'
import {LIGHT} from '../src/bake-layout.js'
import {IrradianceField} from '../src/irradiance.js'
const bytes=Uint8Array.from(fs.readFileSync(new URL('../public/assets/irradiance.bin',import.meta.url)))
const track=new Circuit()
const field=new IrradianceField(bytes.buffer,track.length)
const {solarMap,practicalMap}=field.uniforms
function region(start,end){
  const sum=[0,0,0,0,0,0,0,0]
  let count=0
  for(let m=start;m<end;m+=.5){
    const row=Math.floor(((m+track.length)%track.length)*LIGHT.rows/track.length)
    for(let i=22;i<=33;i++){
      const base=4*(row*LIGHT.width+i)
      for(let c=0;c<8;c++){
        const map=c<4?solarMap:practicalMap
        const n=map.value.image.data[base+c%4]/255
        sum[c]+=c%4===3?n:4*n*n
      }
      count++
    }
  }
  const v=sum.map(x=>(x/count).toFixed(4))
  return {road:start+'…'+end+' m',samples:count,sky:v[3],sun:v[7],day:v.slice(0,3).join(' '),electric:v.slice(4,7).join(' ')}
}
console.log('Indirect light • '+field.samples+' directions per texel • '+track.length.toFixed(2)+' m')
console.table([region(-4,4),region(8,68),region(97,128),region(865,925),region(1040,1090),region(1324,1468),region(1480,1530)])
