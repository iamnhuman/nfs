// Build the game asset from the evaluated, displaced Blender mesh. All
// coordinates in this file are still in the model's original metric scale.
import {readFileSync,writeFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {MeshoptEncoder as encoder} from 'meshoptimizer/encoder'
import {MeshoptSimplifier as simplify} from 'meshoptimizer/simplifier'
import {MeshoptDecoder as decoder} from 'three/addons/libs/meshopt_decoder.module.js'

const folder='.cache/minus/'
const assets='public/assets/'
const run=(cmd,...args)=>{
  const {status,error}=spawnSync(cmd,args,{stdio:'inherit'})
  if(error||status!==0)throw error||Error(cmd+' stopped at '+status)
}
const paths=[
  ['skin','minus-diff',3072],['scales','minus-normal',2048],
  ['plate','fins-diff',2048],['ridge','fins-normal',2048],['veins','fissures',1024]
]
for(const [from,to,w] of paths){
  if(!process.argv.includes('--geometry'))run('cwebp','-quiet','-noalpha','-resize',String(w),String(w),'-q','92','-m','5','-sharp_yuv',
    folder+from+'.png','-o',assets+to+'.webp')
}

await Promise.all([encoder.ready,simplify.ready,decoder.ready])
const binary=name=>Uint8Array.from(readFileSync(folder+name)).buffer
const rig=JSON.parse(readFileSync(folder+'bind.json'))
let vertices=0,triangles=0,coarse=0
const streams=[]
for(const [id,limit,lod] of [['Body',124000,35000],['Spines',94000,23500],['Tongue'],['Nail'],['Teeth'],['Eyes']]){
  const data=binary('Minus'+id+'.verts'),f=new Float32Array(data),b=new Uint8Array(data),n=b.length/64
  const indices=new Uint32Array(binary('Minus'+id+'.tris'))
  // Weld float-noise duplicates of a Blender loop. Never weld across an
  // island, opposite tangent frame, material or a distinct source point.
  const table=new Map(),weld=new Uint32Array(n)
  const xyz=new Float32Array(n*3),features=new Float32Array(n*5),lock=new Uint8Array(n)
  for(let i=0;i<n;i++){
    const p=16*i
    const key=f[p+15]+':'+Math.round(f[p+10]*65535)+':'+Math.round(f[p+11]*65535)+':'+f[p+14]+':'+f[p+9]
    let j=table.get(key)
    if(j===undefined){
      j=i;table.set(key,j)
      xyz.set(f.subarray(p,p+3),3*j)
      features.set(f.subarray(p+3,p+6),5*j)
      features.set(f.subarray(p+10,p+12),5*j+3)
      // The face is a tiny part of a 49-unit-long animal. Preserve lips,
      // nose and eyelids, including the sharp outer edge of the scars.
      if(id==='Body'&&f[p+1]>22.7&&f[p+2]>7.24)lock[j]=1
    }
    weld[i]=j
  }
  for(let i=0;i<indices.length;i++)indices[i]=weld[indices[i]]
  function reduce(src,count,protect){
    if(!count||count*3>=src.length)return src
    const [out,error]=simplify.simplifyWithAttributes(src,xyz,3,features,5,
      [.025,.025,.025,1.12,1.12],protect?lock:null,3*count,.012,['Sparse','RegularizeLight','PreserveFolds'])
    console.log(id,src.length/3,'→',out.length/3,'relative error',error.toFixed(5))
    return out
  }
  const main=reduce(indices,limit,true)
  const low=reduce(main,lod,false)
  const reduced=low===main?main.slice():low
  const [remap,used]=encoder.reorderMesh(main,true,true)
  const records=new Uint8Array(used*64)
  for(let j=0;j<remap.length;j++)if(remap[j]!==0xffffffff)
    records.set(b.subarray(j*64,j*64+64),64*remap[j])
  for(let j=0;j<reduced.length;j++){
    const index=remap[reduced[j]]
    if(index>=used)throw Error('Out of range simplified index')
    reduced[j]=vertices+index
  }
  for(let j=0;j<main.length;j++)main[j]+=vertices
  streams.push({records,main,reduced})
  vertices+=used;triangles+=main.length/3;coarse+=reduced.length/3
}

const join=(kind,type)=>new type(Uint8Array.from(Buffer.concat(streams.map(s=>Buffer.from(s[kind].buffer)))).buffer)
const bytes=join('records',Uint8Array),points=new Float32Array(bytes.buffer)
const main=join('main',Uint32Array),low=join('reduced',Uint32Array)
const occluders=new Float32Array(vertices*7+triangles*10)
for(let i=0;i<vertices;i++)occluders.set(points.subarray(i*16,i*16+6),i*7)
for(let i=0;i<triangles;i++)for(let k=0;k<3;k++){
  const j=16*main[3*i+k]
  occluders.set(points.subarray(j,j+3),vertices*7+i*10+3*k)
}
writeFileSync(folder+'rays.bin',Buffer.concat([Buffer.from(new Uint32Array([vertices,triangles]).buffer),Buffer.from(occluders.buffer)]))
run(process.env.CXX||'c++','-std=c++17','-O3','-ffast-math','-Wall','-Wextra','tools/bounce.cpp','-o',folder+'trace')
run(folder+'trace','--creature',folder+'rays.bin',folder+'ao.bin',process.env.SAMPLES||'384','7')
const cones=new Float32Array(binary('ao.bin'))
const packed=Buffer.alloc(vertices*28)
const quant=(x,max)=>Math.max(0,Math.min(max,Math.round(x*max)))
const oct=(i,x,y,z)=>{
  const inv=1/(Math.abs(x)+Math.abs(y)+Math.abs(z)||1)
  let a=x*inv,b=y*inv
  if(z<0)[a,b]=[(1-Math.abs(b))*(a<0?-1:1),(1-Math.abs(a))*(b<0?-1:1)]
  packed[i]=quant(.5+.5*a,255)
  packed[i+1]=quant(.5+.5*b,255)
}
for(let i=0;i<vertices;i++){
  const k=16*i,r=28*i
  for(let a=0;a<3;a++){
    const x=points[k+a]
    if(x< -40||x>=40)throw Error('Vertex outside model quantization grid')
    packed.writeInt16LE(Math.round(x*800),r+2*a)
  }
  packed[r+6]=points[k+14]+(points[k+9]<0?8:0)
  packed[r+7]=quant(cones[i*4+3],255)
  for(let a=0;a<2;a++)packed.writeUInt16LE(quant(points[k+10+a],65535),r+8+2*a)
  oct(r+12,points[k+3],points[k+4],points[k+5])
  oct(r+14,points[k+6],points[k+7],points[k+8])
  packed.set(bytes.subarray(i*64+48,i*64+56),r+16)
  oct(r+24,cones[i*4],cones[i*4+1],cones[i*4+2])
}
const buf=encoder.encodeVertexBufferLevel(packed,vertices,28,3,0)
const hi=encoder.encodeIndexBuffer(new Uint8Array(main.buffer),main.length,4)
const lo=encoder.encodeIndexBuffer(new Uint8Array(low.buffer),low.length,4)
const joints=Buffer.from(JSON.stringify(rig,(_,v)=>typeof v==='number'?Number(v.toFixed(6)):v))
const header=new Uint32Array([0x314d4742,vertices,triangles,coarse,joints.length,buf.length,hi.length,lo.length])
const output=Buffer.concat([Buffer.from(header.buffer),joints,buf,hi,lo])
const test=new Uint8Array(packed.length)
decoder.decodeVertexBuffer(test,vertices,28,buf)
if(!packed.equals(test))throw Error('Corrupt model round trip')
writeFileSync(assets+'minus.bin',output)
console.log('Packed',vertices,'vertices',triangles,coarse,'triangles',output.length,'bytes')
