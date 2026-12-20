// Build the same static world on the CPU. No renderer, DOM or window required.
import * as T from 'three'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {Circuit} from '../src/track.js'
import {LIGHT,charts,AIR} from '../src/bake-layout.js'
import {buildHighway} from '../src/highway.js'
import {addDocks} from '../src/docks.js'
import {makeRoad} from '../src/road.js'
import {addSkyline} from '../src/skyline.js'
import {addDepot} from '../src/depot.js'
import {addWaterside} from '../src/waterside.js'
import {addGallery} from '../src/gallery.js'
import {addObservatory} from '../src/observatory.js'
import {addGreenery,cutout} from '../src/greenery.js'
import {structuralLighting} from '../src/structural-light.js'
import {facadeLayout} from '../src/city-light.js'

const scene=new T.Scene(),track=new Circuit()
globalThis.document={createElement(type){
  if(type!=='canvas') throw Error('Baker only supports paint canvases')
  return createCanvas(1,1)
}}
const maps={}
for(const [key,file] of Object.entries({
  enamel:'enamel-diff.jpg',asphalt:'asphalt_04_diff_2k',concrete:'cracked_concrete_wall_diff_1k',leaves:'quay-leaves-diff.png',
  shutter:'painted_metal_shutter_diff_1k',freight:'freight-diff.jpg',cracks:'asphalt_02_diff_1k',shed:'shed-diff.webp',shops:'shops-diff.webp',office:'office-diff.webp',homes:'homes-diff.webp',quay:'quay-diff.webp',bridge:'salt-diff.webp'
})){
  const image=await loadImage('public/assets/'+(file.includes('.')?file:file+'.jpg'))
  maps[key]=new T.Texture(image)
}
maps.normal=maps.concreteNormal=maps.roughness=new T.Texture()
makeRoad(scene,track,maps)
buildHighway(scene,track,maps,{bake:true})
mkdirSync('.cache',{recursive:true})
addDocks(scene,track,{...maps,recordYard:(header,faces)=>{
  console.log('Quay light charts',header)
  writeFileSync('.cache/yard-charts.bin',Buffer.concat([
    Buffer.from(new Uint32Array(header).buffer),Buffer.from(new Float32Array(faces).buffer)
  ]))
}})
const skyline=addSkyline(scene,null,maps)
addDepot(scene,maps)
const district=addWaterside(scene,track,maps)
addGallery(scene,track,maps)
addObservatory(scene,maps)
addGreenery(scene,track,maps)
const steel=[]
const plan=structuralLighting(scene,(id,p,n)=>steel.push(id,p.x,p.y,p.z,n.x,n.y,n.z))
console.log('Structural lighting',plan)
console.log('Waterside buildings',district.userData.plots)
scene.updateMatrixWorld(true)

const means=new Map()
function mean(tex){
  if(!tex?.image?.width || tex.image.data)return new T.Color(1,1,1)
  if(means.has(tex))return means.get(tex)
  const canvas=createCanvas(32,32),g=canvas.getContext('2d')
  g.drawImage(tex.image,0,0,32,32)
  const pixels=g.getImageData(0,0,32,32).data
  const c=new T.Color(0,0,0),tmp=new T.Color()
  for(let i=0;i<pixels.length;i+=4)c.add(tmp.setRGB(pixels[i]/255,pixels[i+1]/255,pixels[i+2]/255,T.SRGBColorSpace))
  c.multiplyScalar(1/1024)
  means.set(tex,c)
  return c
}
const parts=[],ends=[]
const survey=process.argv.includes('--survey')
const triangles=[],leafUV=[],p=new T.Vector3(),mat=new T.Matrix4(),sample=new T.Color()
scene.traverseVisible(m=>{
  if(!m.isMesh||m.userData.skipBake||m.material.transparent)return
  const material=m.material
  const albedo=material.userData.bakeTint||material.color.clone().multiply(mean(material.map))
  if(material.metalness)albedo.multiplyScalar(1-material.metalness*.75)
  if(m.isReflector)albedo.setRGB(.074,.079,.092)
  const g=m.geometry
  const pos=g.attributes.position, color=g.attributes.color
  const coords=new Float32Array(pos.count*3)
  const a=new T.Color()
  for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
    if(m.isInstancedMesh){m.getMatrixAt(i,mat);mat.premultiply(m.matrixWorld)}
    else mat.copy(m.matrixWorld)
    if(survey){
      const {x,y,z}=p.setFromMatrixPosition(mat)
      const size=p.setFromMatrixScale(mat).toArray()
      const finish=material.userData.lightChart||material.name||material.map?.name||
        (material.userData.structural?'structural light':material.map?'painted':material.isMeshBasicMaterial?'flat lamp':'unmapped')
      parts.push([m.name||m.parent.name||g.type,finish,g.type,x,y,z,...size])
      ends.push((triangles.length+(g.index?.count||pos.count)/3*16)/16)
    }
    a.copy(albedo)
    if(m.instanceColor){m.getColorAt(i,sample);a.multiply(sample)}
    const emission=material.isMeshBasicMaterial?Math.min(1,Math.max(a.r,a.g,a.b)/1.7):material.emissiveIntensity||0
    const e=material.isMeshBasicMaterial?a.clone().multiplyScalar(emission):material.emissive.clone().multiply(mean(material.emissiveMap)).multiplyScalar(emission)
    if(m.userData.lightSource)e.setRGB(0,0,0)
    a.setRGB(Math.min(.83,a.r),Math.min(.83,a.g),Math.min(.83,a.b))
    for(let k=0;k<pos.count;k++)p.fromBufferAttribute(pos,k).applyMatrix4(mat).toArray(coords,k*3)
    for(let k=0;k<(g.index?.count||pos.count);k+=3){
      const v0=g.index?g.index.getX(k):k
      const mask=m.userData.foliage?leafUV.length/6:-1
      for(let j=0;j<3;j++){
        const l=3*(g.index?g.index.getX(k+j):k+j)
        triangles.push(coords[l],coords[l+1],coords[l+2])
        if(mask>=0)leafUV.push(g.attributes.uv.getX(l/3),g.attributes.uv.getY(l/3))
      }
      if(color)sample.fromBufferAttribute(color,v0)
      else sample.setScalar(1)
      triangles.push(a.r*sample.r,a.g*sample.g,a.b*sample.b,e.r*sample.r,e.g*sample.g,e.b*sample.b,mask)
    }
  }
})
const sources=scene.userData.sources||[]
const hdrbytes=Uint8Array.from(readFileSync('public/assets/belfast.hdr'))
const hdr=new HDRLoader().setDataType(T.FloatType).parse(hdrbytes.buffer)
const sky=[]
for(let y=0;y<128;y++)for(let x=0;x<512;x++){
  const a=(y*8*hdr.width+x*4)*4
  sky.push(hdr.data[a],hdr.data[a+1],hdr.data[a+2])
}
const curve=[]
for(const n of [LIGHT.rows,LIGHT.probeRows]){
  for(let i=0;i<n;i++){
    const p=track.at((i+.5)*track.length/n)
    curve.push(p.x,p.z,Math.cos(p.heading),-Math.sin(p.heading))
  }
}
const params=[triangles.length/16,sources.length,LIGHT.width,LIGHT.rows,LIGHT.road,
  LIGHT.probeCols,LIGHT.probeRows,LIGHT.probeHeights.length,charts.length,
  LIGHT.lateral,LIGHT.probeSpan,...LIGHT.sun,...LIGHT.probeHeights,...AIR.shape,...AIR.base,...AIR.span]
mkdirSync('.cache',{recursive:true})
const canopy=maps.leaves.image
const w=canopy.width,h=canopy.height
const surface=createCanvas(w,h).getContext('2d')
surface.drawImage(canopy,0,0)
const rgba=surface.getImageData(0,0,w,h).data
const alpha=Buffer.alloc(w*h)
for(let i=0;i<w*h;i++)alpha[i]=rgba[i*4+3]
const data=[params,curve,charts.flat(2),sources.flat(),sky,triangles,
  [leafUV.length/6,w,h,Math.ceil(255*cutout)],leafUV].map(x=>Buffer.from(new Float32Array(x).buffer))
data.push(alpha)
data.push(Buffer.from(new Float32Array([plan.used,...steel]).buffer))
const faces=[]
const atlas=facadeLayout(skyline,(x,y,w,h,p,u,v)=>faces.push(x,y,w,h,...p,...u,...v))
console.log('City light charts',atlas[2],'texels',atlas[3])
data.push(Buffer.from(new Uint32Array(atlas).buffer),Buffer.from(new Float32Array(faces).buffer))
if(survey){
  // Swept volume of the EMU including a lateral margin. Allow contact
  // solely at the rail heads and the overhead wire on the parallel limits.
  const clearance=new T.Box3(new T.Vector3(-584.7,12.11,3.33),new T.Vector3(-39.3,17.312,6.67))
  const face=new T.Triangle()
  for(let i=0,id=0;i<triangles.length;i+=16){
    face.a.fromArray(triangles,i);face.b.fromArray(triangles,i+3);face.c.fromArray(triangles,i+6)
    if(!clearance.intersectsTriangle(face))continue
    while(id<ends.length&&i/16>=ends[id])id++
    throw Error('Rail corridor crosses '+parts[id].slice(0,3).join(' / '))
  }
  console.log('Rail corridor clear, 545.4 m')
  writeFileSync('.cache/part-ends.bin',new Uint32Array(ends))
  writeFileSync('.cache/part-map.json',JSON.stringify({length:track.length,parts}))
}
writeFileSync(survey?'.cache/route.bin':'.cache/scene.bin',Buffer.concat(data))
console.log('Static triangles',triangles.length/16,'foliage',leafUV.length/6,'lights',sources.length,'charts',charts.length)
