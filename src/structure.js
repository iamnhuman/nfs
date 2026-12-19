import * as T from 'three'

const cube=new T.BoxGeometry(1,1,1)
const pipe=new T.CylinderGeometry(.5,.5,1,10)
const up=new T.Vector3(0,1,0)
const identity=new T.Quaternion()
export const pt=(x,y,z)=>new T.Vector3(x,y,z)
export const rotation=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'))
export function seeded(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

// Meshes are batched by profile, shader and shadow participation.
// Use true tubes for small silhouettes, including trim and utility conduits.
export function structure(root,label) {
  const batches=new Map()
  const tint=new T.Color()
  const mat4=new T.Matrix4()
  const delta=new T.Vector3(),center=new T.Vector3(),orient=new T.Quaternion()
  const size=new T.Vector3()
  function put(geometry,material,c,p,s,q,casts){
    const id=[geometry.id,material.id,casts].join('/')
    if(!batches.has(id))batches.set(id,{geometry,material,casts,matrices:[],colors:[]})
    const b=batches.get(id)
    const a=Array.isArray(c)?tint.fromArray(c):tint.set(c)
    b.colors.push(a.r,a.g,a.b)
    mat4.compose(p,q,s).toArray(b.matrices,b.matrices.length)
  }
  function block(mat,c,x,y,z,w,h,d,q=identity,casts=true){
    put(cube,mat,c,center.set(x,y,z),size.set(w,h,d),q,casts)
  }
  function strut(mat,c,start,end,width,depth=0,casts=false){
    delta.subVectors(end,start)
    const length=delta.length()
    if(length<.001)return
    put(depth?cube:pipe,mat,c,center.lerpVectors(start,end,.5),
      size.set(width,length,depth||width),orient.setFromUnitVectors(up,delta.normalize()),casts)
  }
  function run(mat,c,points,diameter,casts=false){
    for(let i=1;i<points.length;i++)strut(mat,c,points[i-1],points[i],diameter,0,casts)
  }
  function commit(){
    for(const b of batches.values()){
      const mesh=new T.InstancedMesh(b.geometry,b.material,b.colors.length/3)
      mesh.instanceMatrix.array.set(b.matrices)
      mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(b.colors),3)
      mesh.castShadow=b.casts&&!b.material.transparent&&!b.material.isMeshBasicMaterial
      mesh.receiveShadow=!!b.material.isMeshStandardMaterial
      mesh.name=label+' / '+b.material.name
      if(b.material.isMeshBasicMaterial)mesh.userData.lightSource=true
      root.add(mesh)
    }
  }
  return {block,strut,run,commit}
}

export function panel(w,h,paint,glow=.4){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  paint(canvas.getContext('2d'),w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:glow,roughness:.44})
}
