import {MeshoptEncoder as encoder} from 'meshoptimizer/encoder'
import {writeFileSync} from 'node:fs'
import {parts,nodes,images,materials} from './shop.mjs'

// Write the authored groups and local pivots directly to binary glTF.
// Index and attribute streams stay independent for the alternative LOD.
export async function pack(path,sceneName='GR_Supra_GT500',source=null){
  await encoder.ready
  const compressed='EXT_meshopt_compression',quantized='KHR_mesh_quantization'
  const doc={asset:{generator:'Bayside GT / body shop',version:'2.0'},
    scene:0,scenes:[{name:sceneName,nodes:[]}],nodes:[],meshes:[],
    materials:[],textures:[],images:[],accessors:[],bufferViews:[],
    buffers:[{byteLength:0},{byteLength:0,extensions:{[compressed]:{fallback:true}}}],
    extensionsUsed:[compressed,quantized],extensionsRequired:[compressed,quantized]}
  if(source){
    doc.asset.generator='Bayside GT / road car conversion'
    doc.asset.extras=source
  }
  const binary=[]
  const size=n=>(n+3)&~3
  function bytes(data){
    const offset=doc.buffers[0].byteLength
    binary.push(data,Buffer.alloc(size(data.length)-data.length))
    doc.buffers[0].byteLength+=size(data.length)
    return {buffer:0,byteOffset:offset,byteLength:data.length}
  }
  function view(item){return doc.bufferViews.push(item)-1}
  for(const [name,buffer] of images){
    const source=doc.images.push({name,bufferView:view(bytes(buffer)),mimeType:'image/png'})-1
    doc.textures.push({source})
  }
  for(const m of materials.values()){
    const pbr={baseColorFactor:[...m.color.toArray(),m.glass?.48:1],
      roughnessFactor:m.rough,metallicFactor:m.metal}
    if(m.map){
      const index=[...images.keys()].indexOf(m.map)
      if(index<0)throw Error('Missing map '+m.map)
      pbr.baseColorTexture={index}
    }
    m.id=doc.materials.push({name:m.name,pbrMetallicRoughness:pbr,
      doubleSided:true,alphaMode:m.glass?'BLEND':m.mask?'MASK':'OPAQUE',
      alphaCutoff:m.mask||undefined,
      emissiveFactor:m.color.toArray().map(k=>k*m.emission)})-1
  }
  function stream(data,stride,componentType,type,count,extra){
    const buf=doc.buffers[1],index=type==='SCALAR'
    const mode=index?'TRIANGLES':'ATTRIBUTES'
    const source=new Uint8Array(data.buffer,data.byteOffset,data.byteLength)
    const encoded=encoder.encodeGltfBuffer(source,count,stride,mode,0)
    const bufferView=view({buffer:1,byteLength:data.byteLength,byteOffset:buf.byteLength,
      target:index?34963:34962,byteStride:index?undefined:stride,
      extensions:{[compressed]:{...bytes(encoded),byteStride:stride,count,mode}}})
    buf.byteLength+=size(data.byteLength)
    return doc.accessors.push({bufferView,componentType,type,count,...extra})-1
  }
  function node(n,parent){
    const list=parent?doc.nodes[parent.id].children:doc.scenes[0].nodes
    list.push(doc.nodes.length)
    return doc.nodes.push(n)-1
  }
  for(const b of nodes.values())b.id=node({name:b.name,translation:b.location.toArray(),
    rotation:[Math.sin(b.tilt/2),0,0,Math.cos(b.tilt/2)],children:[]},b.parent)
  let total=0,vertices=0
  const used=new Set()
  for(const {pos,index,norm,uv,name,mat,parent} of parts){
    if(!index.length)continue
    if(used.has(name))throw Error('Duplicate primitive '+name)
    used.add(name)
    const indices=[],n=pos.length/3
    // Drop zero-area bevel triangles and coincident poles before compression.
    for(let j=0;j<index.length;j+=3){
      const a=index[j]*3,b=index[j+1]*3,c=index[j+2]*3
      const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2]
      const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
      if((y*w-v*z)**2+(z*u-w*x)**2+(x*v-y*u)**2>1.0e-19)indices.push(a/3,b/3,c/3)
    }
    const idx=new Uint32Array(indices)
    const [remap,count]=encoder.reorderMesh(idx,true,true)
    const xyz=new Float32Array(count*3),normal=new Int16Array(count*4)
    // Preserve tiled upholstery UVs and negative UV islands of the original
    // cabin graphics. Atlas coordinates can use normalized unsigned shorts.
    const tiled=mat.map&&uv.some(x=>x<0||x>1)
    const st=tiled?new Float32Array(count*2):new Uint16Array(count*2)
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
    for(let i=0;i<n;i++){
      const j=remap[i]
      if(j>=count)continue
      const l=Math.hypot(norm[i*3],norm[i*3+1],norm[i*3+2])
      if(!Number.isFinite(l)||l<.5)throw Error('Zero normal '+name+' #'+i+' '+pos.slice(3*i,3*i+3))
      for(let k=0;k<3;k++){
        const x=Math.round(pos[3*i+k]*65536)/65536
        xyz[3*j+k]=x
        lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x)
        normal[4*j+k]=Math.round(8191*norm[3*i+k]/l)*4
      }
      for(let k=0;k<2;k++)st[2*j+k]=tiled?Math.round(uv[2*i+k]*65536)/65536:Math.round(uv[2*i+k]*65535)
    }
    const attributes={POSITION:stream(xyz,12,5126,'VEC3',count,{min:lo,max:hi}),
      NORMAL:stream(normal,8,5122,'VEC3',count,{normalized:true})}
    if(mat.map)attributes.TEXCOORD_0=tiled?stream(st,8,5126,'VEC2',count):stream(st,4,5123,'VEC2',count,{normalized:true})
    const ibo=stream(new Uint16Array(idx),2,5123,'SCALAR',idx.length)
    const mesh=doc.meshes.push({name,primitives:[{attributes,indices:ibo,material:mat.id}]})-1
    node({name,mesh},parent)
    vertices+=count;total+=idx.length/3
    if(process.argv.includes('--stats'))console.log(name,count,idx.length/3)
  }
  const meta=Buffer.from(JSON.stringify(doc))
  const json=Buffer.alloc(size(meta.length),32);meta.copy(json)
  const bin=Buffer.concat(binary)
  const head=n=>Buffer.from(new Uint32Array(n).buffer)
  const packed=Buffer.concat([head([0x46546c67,2,28+json.length+bin.length,json.length,0x4e4f534a]),
    json,head([bin.length,0x004e4942]),bin])
  writeFileSync(path,packed)
  console.log(path,doc.meshes.length,'parts,',vertices,'vertices,',total,'triangles,',packed.length,'bytes')
}
