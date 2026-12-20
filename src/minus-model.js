import * as T from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'

// All distances become metres once, on decode. A single bind pose serves the
// main view, the rear mirror, the wet road and the vehicle probe.
export const scale=3.78
const unpack=(dst,i,x,y)=>{
  let u=x/127.5-1,v=y/127.5-1,w=1-Math.abs(u)-Math.abs(v)
  if(w<0)[u,v]=[(1-Math.abs(v))*(u<0?-1:1),(1-Math.abs(u))*(v<0?-1:1)]
  const f=1/Math.hypot(u,v,w)
  dst[i]=u*f;dst[i+1]=v*f;dst[i+2]=w*f
}

export async function readMinus(buffer){
  await MeshoptDecoder.ready
  const [magic,n,hi,lo,bindSize,vSize,hSize,lSize]=new Uint32Array(buffer,0,8)
  if(magic!==0x314d4742||buffer.byteLength!==32+bindSize+vSize+hSize+lSize||
     n>1000000||hi>1600000||lo>hi||!lo)throw Error('Повреждена сетка Годзиллы')
  let offset=32
  function block(length){
    const bytes=new Uint8Array(buffer,offset,length)
    offset+=length
    return bytes
  }
  const hierarchy=JSON.parse(new TextDecoder().decode(block(bindSize)))
  const bytes=new Uint8Array(n*28)
  MeshoptDecoder.decodeVertexBuffer(bytes,n,28,block(vSize))
  const words=new Uint16Array(bytes.buffer),signed=new Int16Array(bytes.buffer)
  const positions=new Float32Array(3*n),normals=new Float32Array(3*n)
  const tangents=new Float32Array(4*n),opens=new Float32Array(3*n)
  const joints=new Uint8Array(4*n),weights=new Uint8Array(4*n),uv=new Uint16Array(n*2)
  const channels=new Uint8Array(2*n)
  for(let i=0;i<n;i++){
    const r=28*i,k=i*14
    for(let j=0;j<3;j++)positions[i*3+j]=signed[k+j]*(scale/800)
    channels[2*i]=bytes[r+6]&7
    channels[2*i+1]=bytes[r+7]
    uv[2*i]=words[k+4];uv[2*i+1]=words[k+5]
    unpack(normals,3*i,bytes[r+12],bytes[r+13])
    unpack(tangents,4*i,bytes[r+14],bytes[r+15])
    tangents[4*i+3]=bytes[r+6]&8?-1:1
    for(let j=0;j<4;j++){
      joints[4*i+j]=bytes[r+16+j]
      weights[4*i+j]=bytes[r+20+j]
    }
    unpack(opens,3*i,bytes[r+24],bytes[r+25])
  }
  const index=(count,size)=>{
    const ids=new Uint32Array(3*count)
    MeshoptDecoder.decodeIndexBuffer(new Uint8Array(ids.buffer),ids.length,4,block(size))
    return new T.BufferAttribute(ids,1)
  }
  const main=index(hi,hSize),compact=index(lo,lSize)
  const attributes={
    position:new T.BufferAttribute(positions,3),normal:new T.BufferAttribute(normals,3),
    comb:new T.BufferAttribute(tangents,4),openAxis:new T.BufferAttribute(opens,3),
    surface:new T.BufferAttribute(channels,2),uv:new T.BufferAttribute(uv,2,true),
    skinIndex:new T.BufferAttribute(joints,4),skinWeight:new T.BufferAttribute(weights,4,true)
  }
  return {main,compact,attributes,hierarchy}
}

// Store each joint in a common +Y-up reference frame. Rotation about the
// imported pivot then has the same meaning across mirrored bones. No Euler
// angles, control scripts or location tracks are inherited from the authoring rig.
export function bindMinus(asset,material,compact=false){
  const {main,attributes,hierarchy}=asset
  const geo=new T.BufferGeometry()
  for(const [k,v] of Object.entries(attributes))geo.setAttribute(k,v)
  geo.setIndex(compact?asset.compact:main)
  const model=new T.SkinnedMesh(geo,material)
  model.name='Godzilla / Minus'
  model.userData.skipBake=true
  const bones=[],byName={}
  for(const [name,parent,x,y,z,u,v,w] of hierarchy){
    const bone=new T.Bone()
    bone.name=name
    bone.rest=new T.Vector3(x,y,z).multiplyScalar(scale)
    bone.tip=new T.Vector3(u,v,w).multiplyScalar(scale).sub(bone.rest)
    bone.position.copy(bone.rest)
    if(parent>=0){
      const owner=bones[parent]
      bone.position.sub(owner.rest)
      owner.add(bone)
    }else model.add(bone)
    bone.restOffset=bone.position.clone()
    bones.push(bone)
    byName[name]=bone
  }
  model.updateMatrixWorld(true)
  const skeleton=new T.Skeleton(bones)
  model.bind(skeleton)
  // A time-invariant envelope for a curling tail. Three's default bounds for
  // skinned meshes otherwise cover only the very first, unposed frame.
  model.boundingSphere=new T.Sphere(new T.Vector3(-95,39,-365),123)
  model.boundingBox=new T.Box3(new T.Vector3(-190,-6,-430),new T.Vector3(-9,109,-293))
  return {model,byName,skeleton}
}
