// Keep the GLB intact. An alternate triangle list points into the same
// vertex buffers, so material seams, UVs and wheel pivots remain in register.
import fs from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshoptSimplifier as simplify} from 'meshoptimizer/simplifier'

const assetDir=process.argv.includes('--draft')?'.cache/design/':'public/assets/'
const asset=process.argv[2]??'supra'
if(!['a80','a90','supra'].includes(asset))throw Error('Unknown body: '+asset)
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
const bytes=fs.readFileSync(assetDir+asset+'.glb')
const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(Uint8Array.from(bytes).buffer,'')
await simplify.ready
const entries=[],parts=[]
let source=0,total=0
gltf.scene.traverse(m=>{
  if(!m.isMesh)return
  const g=m.geometry
  const pos=g.attributes.position
  const norm=g.attributes.normal
  const uv=g.attributes.uv
  const count=pos.count
  const indices=new Uint32Array(g.index.array)
  const positions=new Float32Array(3*count)
  const attributes=new Float32Array(5*count)
  for(let i=0;i<count;i++){
    positions.set([pos.getX(i),pos.getY(i),pos.getZ(i)],i*3)
    if(norm)attributes.set([norm.getX(i),norm.getY(i),norm.getZ(i)],i*5)
    if(uv)attributes.set([uv.getX(i),uv.getY(i)],i*5+3)
  }
  const n=indices.length/3
  source+=n
  if(n<700){total+=n;return}
  const silhouette=/Primary|Secondary|Windows|Trim|LampCovers/.test(m.name)
  const cabin=/Interior|Steering/.test(m.name)
  const ratio=silhouette?.24:cabin?.102:.157
  const cap=silhouette?.006:.023
  const [lod,err]=simplify.simplifyWithAttributes(indices,positions,3,attributes,5,
    [.046,.046,.046,.117,.117],null,Math.floor(n*ratio)*3,cap,['Permissive','Prune'])
  if(err>cap+.0001||lod.length<3||count>65535)throw Error('Invalid reduction '+m.name)
  entries.push([m.name,count,g.index.count,lod.length])
  parts.push(Buffer.from(new Uint16Array(lod).buffer))
  total+=lod.length/3
})
const meta=Buffer.from(JSON.stringify(entries))
const header=Buffer.alloc(8+meta.length+meta.length%2)
header.writeUInt32LE(0x38364c44,0)
header.writeUInt32LE(meta.length,4)
meta.copy(header,8)
const result=Buffer.concat([header,...parts])
fs.writeFileSync(assetDir+asset+'-lod.bin',result)
console.log(source,'triangles, reduced to',total,'for secondary passes,',result.length,'bytes')
