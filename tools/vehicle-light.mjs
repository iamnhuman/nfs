// Derive the car's local ambient response without editing the source GLB.
import {mkdirSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {availableParallelism} from 'node:os'
import {ground} from '../src/vehicle-light.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'

const assetDir=process.argv.includes('--draft')?'.cache/design/':'public/assets/'
const asset=process.argv[2]??'supra'
if(!['a80','a90','supra'].includes(asset))throw Error('Unknown body: '+asset)
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
const glb=Uint8Array.from(readFileSync(assetDir+asset+'.glb')).buffer
const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(glb,'')
scene.updateMatrixWorld(true)

const meshes=[],entries=[]
let vertices=0,triangles=0
scene.traverse(o=>{
  // Light passes through the glass. The prismatic bulbs do not receive GI,
  // but their backing plates can occlude adjacent bodywork.
  if(!o.isMesh||o.material.transparent)return
  const {attributes,index}=o.geometry
  meshes.push(o)
  vertices+=attributes.position.count
  triangles+=index.count/3
  entries.push([o.name,attributes.position.count,index.count])
})
const pointCount=vertices+ground.width*ground.height
const samples=new Float32Array(7*pointCount),panels=new Float32Array(10*triangles)
let v=0,t=0
const p=new T.Vector3(),n=new T.Vector3()
for(const mesh of meshes){
  const {attributes:{position,normal},index}=mesh.geometry
  const group=mesh.name.includes('_Wheel_')?['FL','FR','RL','RR'].indexOf(mesh.name.slice(0,2))+1:0
  const transform=new T.Matrix3().getNormalMatrix(mesh.matrixWorld)
  const base=v
  for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld).toArray(samples,v)
    n.fromBufferAttribute(normal,i).applyNormalMatrix(transform).toArray(samples,v+3)
    samples[v+6]=group
    v+=7
  }
  for(let i=0;i<index.count;i+=3){
    for(let j=0;j<3;j++){
      const k=base+7*index.getX(i+j)
      panels[t++]=samples[k];panels[t++]=samples[k+1];panels[t++]=samples[k+2]
    }
    panels[t++]=group
  }
}
// A horizontal receiver shares the same BVH and cosine quadrature as
// the paint. Include all four tyres, brake assemblies and undertrays.
// Rows advance from the nose to the tail in vehicle-local metres.
for(let z=0;z<ground.height;z++)for(let x=0;x<ground.width;x++){
  samples[v]=(x+.5-ground.width/2)/ground.density
  // Start just below the lowest tread. The C++ origin bias is +1.6 mm.
  // A ray starting inside a tyre would see the far side of the rubber.
  samples[v+1]=-.005
  samples[v+2]=(z+.5-ground.height/2)/ground.density
  samples[v+4]=1
  v+=7
}
mkdirSync('.cache',{recursive:true})
const input='.cache/'+asset+'-vehicle.bin',out='.cache/'+asset+'-visibility.bin'
writeFileSync(input,Buffer.concat([Buffer.from(new Uint32Array([pointCount,triangles]).buffer),
  Buffer.from(samples.buffer),Buffer.from(panels.buffer)]))
const spp=Number(process.env.SAMPLES)||640
const jobs=Number(process.env.BAKE_JOBS)||Math.min(7,Math.max(1,availableParallelism()-2))
execFileSync(process.env.CXX||'c++',['-std=c++17','-O3','-ffast-math','-Wall','-Wextra',
  'tools/bounce.cpp','-o','.cache/'+asset+'-visibility'],{stdio:'inherit'})
execFileSync('.cache/'+asset+'-visibility',['--vehicle',input,out,String(spp),String(jobs)],{stdio:'inherit'})

const source=readFileSync(out)
if(source.byteLength!==pointCount*16)throw Error('Incomplete vehicle light calculation')
const result=new Float32Array(source.buffer,source.byteOffset,4*pointCount)
const packed=Buffer.alloc(4*vertices)
v=0
const byte=x=>Math.round(T.MathUtils.clamp(x,0,1)*255)
for(const mesh of meshes){
  // Store the dominant visible direction in *mesh local* space. The
  // normal matrix of the animated pose will take it back to world space.
  const local=new T.Matrix3().getNormalMatrix(mesh.matrixWorld).invert()
  const count=mesh.geometry.attributes.position.count
  let energy=0
  for(let i=0;i<count;i++){
    n.fromArray(result,v).applyNormalMatrix(local)
    const visible=result[v+3]
    if(!(n.length()>.99&&visible>=0&&visible<=1.000001))throw Error('Invalid vehicle visibility')
    packed[v]=byte(.5+.5*n.x)
    packed[v+1]=byte(.5+.5*n.y)
    packed[v+2]=byte(.5+.5*n.z)
    packed[v+3]=byte(visible)
    energy+=visible
    v+=4
  }
  console.log(mesh.name,(energy/count).toFixed(3))
}
const footprint=Buffer.alloc(ground.width*ground.height)
for(let i=0;i<footprint.length;i++){
  const visible=result[v+4*i+3]
  if(!(visible>=0&&visible<=1.000001))throw Error('Invalid ground visibility')
  footprint[i]=byte(visible)
}
const meta=Buffer.from(JSON.stringify(entries))
const header=Buffer.alloc(12+meta.length)
header.write('VIS2')
header.writeUInt32LE(meta.length,4)
header.writeUInt32LE(spp,8)
meta.copy(header,12)
writeFileSync('.cache/'+asset+'-light.bin',Buffer.concat([header,packed,footprint]))
renameSync('.cache/'+asset+'-light.bin',assetDir+asset+'-light.bin')
