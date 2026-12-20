import assert from 'node:assert/strict'
import {rigidFPS,leadIn,runFrames} from '../src/fracture-plan.js'

const bytes=x=>Buffer.from(x.buffer,x.byteOffset,x.byteLength)
const header=(...a)=>bytes(new Uint32Array(a))
export function pack(files){
  const chunks=[header(0x31444252,files.length,rigidFPS,leadIn,runFrames)]
  for(const {values,job:{parts,signature}} of files){
    const n=parts.length,windows=[],keys=[]
    let peak=0,maxRise=0,resting=0,submerged=0
    for(const part of parts){
      const row=[],zero=part.center
      let hidden=false
      for(let frame=0;frame<runFrames;frame++){
        const k=(frame*n+part.id)*7,prev=row.at(-1)
        let [x,y,z,i,j,l,w]=values.subarray(k,k+7)
        // Once clear of the sea surface, the frame range can end.
        if(y< -22&&z>38)hidden=true
        if(hidden){submerged++;break}
        if(!frame)assert.ok(Math.hypot(x-zero[0],y-zero[1],z-zero[2])<.001,'bad bind pose')
        maxRise=Math.max(maxRise,y-zero[1])
        const q=[x,y,z,i,j,l,w]
        if(prev){
          const speed=rigidFPS*Math.hypot(x-prev[0],y-prev[1],z-prev[2])
          peak=Math.max(peak,speed)
          // Resolve quaternion double cover before quantisation for nlerp.
          if(i*prev[3]+j*prev[4]+l*prev[5]+w*prev[6]<0)for(let h=3;h<7;h++)q[h]*=-1
        }
        row.push(q)
      }
      let first=0,last=row.length-1
      const still=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<.003&&
        Math.hypot(a[3]-b[3],a[4]-b[4],a[5]-b[5],a[6]-b[6])<.00037
      while(first<last-1&&still(row[0],row[first+1]))first++
      while(last>first+1&&still(row.at(-1),row[last-1]))last--
      if(last<row.length-2)resting++
      windows.push(first,last)
      for(let f=first;f<=last;f++)for(let i=0;i<7;i++){
        const a=Math.round(row[f][i]*(i<3?256:32767))
        assert.ok(Number.isFinite(a)&&Math.abs(a)<=32767,'rigid part escaped site '+part.id+' / '+a)
        keys.push(a)
      }
    }
    assert.ok(peak<70&&maxRise<30,'check high-energy impact')
    console.log('rigid parts',n,'max speed',peak.toFixed(2),'max rise',maxRise.toFixed(2),
      'trimmed tracks',resting,'water entries',submerged,'samples',keys.length/7)
    chunks.push(header(signature,n,keys.length/7),bytes(new Uint16Array(windows)),bytes(new Int16Array(keys)))
    if(keys.length%2)chunks.push(Buffer.alloc(2))
  }
  const out=Buffer.concat(chunks)
  console.log('Packed',out.length,'bytes')
  return out
}
