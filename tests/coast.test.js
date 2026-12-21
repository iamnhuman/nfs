import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createCanvas} from '@napi-rs/canvas'
import {buildHighway} from '../src/highway.js'
import {addDocks} from '../src/docks.js'
import {addSkyline} from '../src/skyline.js'
import {createTide,waveSlopes} from '../src/tide.js'
import {seaLevel,towPath} from '../src/tug.js'
import {surfacePoint} from '../src/swell.js'
import {Circuit,HALF_WIDTH} from '../src/track.js'
import {Conditions} from '../src/conditions.js'

globalThis.document={createElement:()=>createCanvas(1,1)}
const track=new Circuit()
const boards=()=>{
  const group=new T.Group()
  buildHighway(group,track,{bridge:new T.Texture(),concrete:new T.Texture(),concreteNormal:new T.Texture()})
  group.updateMatrixWorld()
  return group.children.filter(o=>o.isInstancedMesh&&o.material.name)
}

test('signage prints stop at the metal lip, with a solid reverse and actual depth',()=>{
  const objects=boards()
  const printed=objects.filter(o=>/^(Bend|Exit|Brake) /.test(o.material.name))
  const shell=objects.find(o=>o.material.name==='Rolled zinc edge and reverse'&&o.geometry.type==='BufferGeometry')
  assert.ok(shell)
  const pt=new T.Vector3(),n=new T.Vector3(),mat=new T.Matrix4()
  let count=0
  for(const mesh of printed){
    const {uv,normal,position}=mesh.geometry.attributes
    assert.equal(mesh.material.side,T.FrontSide)
    assert.ok(uv.array.every(x=>x>=-.000001&&x<=1.000001))
    assert.ok(mesh.material.emissiveIntensity<=.4)
    for(let j=0;j<normal.count;j++){
      assert.ok(normal.getZ(j)>.9999)
      assert.ok(Math.abs(position.getZ(j)-.39)<.0001)
    }
    mesh.getMatrixAt(0,mat)
    pt.setFromMatrixPosition(mat)
    n.set(0,0,1).transformDirection(mat)
    for(const s of [-1,1]){
      const ray=new T.Raycaster(pt.clone().addScaledVector(n,s*.25),n.clone().multiplyScalar(-s),0,.48)
      const hit=ray.intersectObjects([mesh,shell],false)[0]
      assert.ok(hit)
      assert.equal(hit.object.material.name,s>0?mesh.material.name:shell.material.name)
    }
    count+=mesh.count
  }
  assert.equal(printed.length,9)
  assert.equal(shell.count,count)
  assert.ok(count>62)
  assert.equal(printed.filter(o=>o.material.name.startsWith('Exit')).reduce((n,o)=>n+o.count,0),16)
})

test('both banks, the island and the tug participate in the sea view, with no recursive road pass',()=>{
  const scene=new T.Scene(),camera=new T.PerspectiveCamera()
  const weather=new Conditions(),base={conditions:weather.uniform,time:{value:0}}
  const tide=createTide(scene,base,'',false)
  const land=addSkyline(scene,weather),docks=addDocks(scene,track,{shutter:new T.Texture(),freight:new T.Texture()})
  const road=new T.Mesh()
  road.isReflector=true;scene.add(road)
  tide.bind(camera,T.UnsignedByteType)
  assert.equal(tide.mesh.position.y,seaLevel)
  assert.equal(tide.mirror.texture.type,T.UnsignedByteType)
  assert.equal(tide.mirror.texture.generateMipmaps,true)
  assert.ok(tide.mesh.camera.layers.test(tide.mesh.layers)===false)
  assert.ok(!tide.mesh.camera.layers.test(road.layers))
  for(const region of [docks,land,tide.tug.root,tide.tug.stations]){
    region.traverse(o=>{if(o.isMesh)assert.ok(o.layers.test(tide.mesh.camera.layers))})
  }
  assert.ok(land.children.filter(o=>o.name.includes('island')).length>=4)
  const walls=docks.getObjectByName('Quay / loading bays, refrigeration, brick and offices')
  const {uv,normal}=walls.geometry.attributes
  assert.ok(normal.count>128)
  for(let j=0;j<uv.count;j+=4){
    assert.ok(Math.abs(normal.getZ(j))>.999)
    const strip=Math.floor(4*uv.getY(j))
    for(let i=j;i<j+4;i++)assert.equal(Math.floor(4*uv.getY(i)),strip)
  }
  const spectrum=waveSlopes()
  assert.equal(spectrum.generateMipmaps,true)
  for(let j=0;j<4;j++){
    const a=spectrum.image.data.filter((x,i)=>i%4===j)
    assert.ok(a.some(v=>v<72)&&a.some(v=>v>184))
    assert.ok(Math.abs(a.reduce((a,b)=>a+b)/a.length-127.5)<1.4)
  }
  for(const [w,h] of [[1920,1080],[512,944],[9240,3800]]){
    tide.resize(w,h,true)
    assert.ok(tide.mirror.width*tide.mirror.height<640000)
    assert.ok(Math.abs(tide.mirror.width/tide.mirror.height-w/h)<.006)
  }
})
test('the buoys ride the same surface under rain, waves stay oriented and seeking is deterministic',()=>{
  const conditions={value:new T.Vector4()}
  const {tug,update}=createTide(new T.Scene(),{conditions},'',true)
  const signals=tug.stations.children.find(o=>o.count===8)
  const p=new T.Vector3(),dx=p.clone(),dz=p.clone(),center=p.clone(),m=new T.Matrix4()
  const eps=.001
  for(const rain of [0,1]){
    conditions.value.y=rain
    for(let i=0;i<230;i++){
      const t=i*.194
      update(t)
      for(let j=0;j<8;j++){
        const x=[49,162,288,394][j>>1],z=-204+(2*(j%2)-1)*(58+3*Math.sin(j>>1))
        signals.getMatrixAt(j,m)
        center.setFromMatrixPosition(m)
        surfacePoint(x,z,t,rain,p)
        center.y-=3.03
        assert.ok(center.distanceTo(p)<.0001)
        surfacePoint(x+eps,z,t,rain,dx).sub(p).divideScalar(eps)
        surfacePoint(x,z+eps,t,rain,dz).sub(p).divideScalar(eps)
        assert.ok(dx.x*dz.z-dx.z*dz.x>.84,'overturning water surface')
      }
    }
    update(18.75)
    const copy=signals.instanceMatrix.array.slice(),orientation=tug.root.quaternion.clone()
    update(94.6);update(18.75)
    assert.deepEqual(signals.instanceMatrix.array,copy)
    assert.ok(tug.root.quaternion.equals(orientation))
  }
})

test('tug course, heading and prop wash can be reconstructed at a replay time and clear the circuit',()=>{
  const scene=new T.Scene()
  const {tug,update}=createTide(scene,{},'',true)
  const at=new T.Vector4(),next=at.clone()
  let min=Infinity
  for(let t=0;t<171;t+=.23){
    update(t)
    towPath(t,at);towPath(t+.001,next)
    const dx=next.x-at.x,dz=next.y-at.y
    assert.ok((dx*at.z+dz*at.w)/Math.hypot(dx,dz)>.99999)
    assert.ok(at.y> -266&&at.y< -146)
    min=Math.min(min,track.nearest(at.x,at.y).distance)
    assert.ok(tug.root.position.y<seaLevel+.26)
    assert.equal(at.x,tug.root.position.x)
    assert.equal(at.y,tug.root.position.z)
  }
  update(12.1)
  const then=tug.trail.map(v=>v.clone())
  update(75.98);update(12.1)
  assert.ok(min>HALF_WIDTH+30)
  assert.deepEqual(then,tug.trail)
})

test('each bank of amber turn lenses keeps its area and points into the corner',()=>{
  const signs=boards().filter(m=>m.material.name.startsWith('Bend /'))
  assert.equal(signs.length,2)
  for(const {material} of signs){
    const {map}=material
    const ctx=map.image.getContext('2d')
    const pixels=ctx.getImageData(0,0,map.image.width,map.image.height).data
    assert.equal(map.colorSpace,T.SRGBColorSpace)
    assert.equal(map.minFilter,T.LinearMipmapLinearFilter)
    assert.ok(map.generateMipmaps&&map.anisotropy>=4)
    const direction=Number(material.name.split(' / ')[1])
    for(let k=0;k<2;k++){
      const row=[]
      for(let j=0;j<24;j++){
        const y=72+j*16,lit=[]
        for(let i=0;i<24;i++){
          const x=72+(i+k*24)*16
          const idx=(y*map.image.width+x)*4
          if(pixels[idx]>160&&pixels[idx]>pixels[idx+2])lit.push(x)
        }
        assert.equal(lit.length,8)
        row.push(lit.reduce((s,x)=>s+x,0)/lit.length)
      }
      assert.ok((row[12]-row[0])*direction>157)
      assert.equal(row[0],row[23])
    }
  }
})
