import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createCanvas} from '@napi-rs/canvas'
import * as T from 'three'
import {addDocks} from '../src/docks.js'
import {Circuit} from '../src/track.js'
import {yardLayout} from '../src/yard-light.js'
import {portGlass} from '../src/port-glass.js'
import {commuter,railMotion} from '../src/rail.js'

globalThis.document={createElement:()=>createCanvas(1,1)}
const data=Uint8Array.from(readFileSync('public/assets/yard-light.bin')).buffer
const scene=new T.Scene(),track=new Circuit()
const maps=Object.fromEntries(['shutter','concrete','enamel','freight','bridge','hdr'].map(key=>[key,new T.Texture()]))
maps.portWindows=portGlass(maps)
let charts
const root=addDocks(scene,track,{...maps,yardLight:data,recordYard:(_,rows)=>{charts=rows}})
const drive=commuter(scene,maps,maps.portWindows)
const train=scene.getObjectByName('Wangan line')
const pieces=root.children.filter(o=>o.geometry?.hasAttribute('profile'))
scene.updateMatrixWorld(true)

test('port charts are unique, surface-locked and match the shipped light data',t=>{
  const header=new Uint32Array(data,0,8)
  const [magic,w,h,n,area,checksum,spp]=header
  assert.deepEqual([...header.slice(0,6)],root.userData.yard)
  assert.equal(magic,0x31594142)
  assert.ok(checksum&&spp>=384&&area>300000)
  assert.equal(charts.length,n*16)
  const occupied=new Uint32Array(w*h),rgba=new Uint8Array(data,32)
  let counted=0,sky=0,electric=0,sun=0,shade=0,soft=0
  for(let i=0;i<n;i++){
    const [x,y,width,height]=charts.slice(16*i,16*i+4)
    assert.ok(x>=0&&y>=0&&width>0&&height>0&&x+width<=w&&y+height<=h)
    for(let v=y;v<y+height;v++)for(let u=x;u<x+width;u++){
      const at=v*w+u,d=4*at,l=4*w*h+d
      assert.equal(occupied[at],0)
      occupied[at]=i+1
      if(rgba[d]+rgba[d+1]+rgba[d+2]>12)sky++
      if(rgba[l]+rgba[l+1]+rgba[l+2]>12)electric++
      const light=rgba[l+3]
      if(light>250)sun++
      else if(light<8)shade++
      else soft++
      counted++
    }
  }
  assert.equal(counted,area)
  assert.ok(sky>200000&&electric>30000&&sun>15000&&shade>100000&&soft>18000)
  // Bilinear samples stay within the four closed half-texel bounds, even
  // at the seam of a cylindrical section or a one-cell strip.
  const visited=new Set()
  for(const m of pieces){
    const uv=m.geometry.getAttribute('yardPixel')
    if(!uv)continue
    for(let i=0;i<uv.count;i+=4){
      if(uv.getX(i)===0)continue
      let owner=0
      for(let j=i;j<i+4;j++){
        const u=uv.getX(j),v=uv.getY(j)
        assert.ok(u%1===.5&&v%1===.5)
        const id=occupied[Math.floor(u)+w*Math.floor(v)]
        assert.ok(id&&(!owner||id===owner))
        owner=id
      }
      assert.ok(!visited.has(owner))
      visited.add(owner)
    }
  }
  assert.equal(visited.size,n)
  t.diagnostic(n+' marine panels / '+area+' texels / '+spp+' spp / '+soft+' penumbra samples')
})

test('geometry signatures separate equal-sized layouts and reject truncated atlases',()=>{
  function sheet(z){
    const s=yardLayout()
    s.chart([0,0,z],[.56,0,z],[.56,2.3,z],[0,2.3,z],.29,[])
    return s
  }
  const a=sheet(0),b=sheet(1)
  const [,w,h]=a.header(),small=new ArrayBuffer(32+8*w*h)
  new Uint32Array(small).set([...a.header(),12,0])
  assert.equal(a.texture(small).image.height,h*2)
  assert.throws(()=>b.texture(small),/не совпадает/)
  assert.throws(()=>a.texture(small.slice(0,-8)),/Неполная/)
})

test('closed metalwork and opening panels have nonzero area and outward winding',t=>{
  const a=new T.Vector3(),b=a.clone(),c=a.clone(),normal=a.clone()
  let triangles=0
  for(const m of [...pieces,...train.children.filter(o=>o.geometry.hasAttribute('profile'))]){
    const {position:p,normal:n}=m.geometry.attributes,index=m.geometry.index
    for(let k=0;k<index.count;k+=3){
      const u=index.getX(k)
      a.fromBufferAttribute(p,u)
      b.fromBufferAttribute(p,index.getX(k+1)).sub(a)
      c.fromBufferAttribute(p,index.getX(k+2)).sub(a)
      const area=b.cross(c).dot(normal.fromBufferAttribute(n,u))
      if(!(area>1e-9))assert.fail(m.name+' invalid face '+k/3+' at '+a.toArray().join(','))
      triangles++
    }
  }
  assert.ok(triangles>120000)
  t.diagnostic(triangles+' triangles')
})

test('bridge-side gallery has recessed glass, clear seals, a suspended boat and a lit wheelhouse',()=>{
  const eye=(y,z)=>new T.Raycaster(new T.Vector3(0,y,z),new T.Vector3(1,0,0),0,42)
    .intersectObjects(pieces,false)[0]
  const room=eye(6.29,-87.77),wall=eye(6.08,-88.56)
  assert.equal(room.object.material,maps.portWindows)
  assert.ok(Math.abs(room.distance-34.631)<.002)
  assert.ok(room.distance>wall.distance+.08)
  assert.match(wall.object.name,/bulkheads|rails/)
  assert.match(eye(6.29,-85.65).object.name,/lifeboats/)
  assert.match(eye(6.5,-101).object.name,/raked stack/)
  const bridge=eye(16.2,-83.75)
  assert.equal(bridge.object.material,maps.portWindows)
  assert.ok(bridge.face.normal.x<-.9&&bridge.face.normal.y<0)
  assert.equal(bridge.object.geometry.attributes.profile.getX(bridge.face.a),1)
  const radar=root.getObjectByName('Shiosai / rotating X-band scanner')
  root.userData.scan(6)
  const state=radar.quaternion.clone()
  root.userData.scan(7)
  assert.ok(radar.quaternion.angleTo(state)>1)
  root.userData.scan(6)
  assert.ok(radar.quaternion.equals(state))
})

test('train clears the swept corridor, rests on the rails and reverses only while stopped',t=>{
  const box=new T.Box3().setFromObject(train,true)
  assert.ok(box.max.x<29.62&&box.min.x> -29.62&&box.max.z<1.67&&box.min.z> -1.67)
  assert.ok(Math.abs(box.min.y-.1)<.001)
  assert.ok(Math.abs(box.max.y-5.3225)<.006)
  let seconds=0,top=0
  for(let j=0;j<3800;j++){
    const time=j/60,a=drive(time),p=railMotion(time-.0001),q=railMotion(time+.0001)
    assert.ok(Math.abs(a.speed-Math.abs(q.x-p.x)/.0002)<.001)
    assert.ok(a.x+box.min.x> -584.7&&a.x+box.max.x< -39.3)
    assert.ok(a.speed>=0&&a.speed<30)
    if(a.speed>.01)assert.equal(a.east,Number(q.x>p.x))
    if(a.speed===0)seconds+=1/60
    top=Math.max(top,a.speed)
  }
  assert.ok(top>26&&seconds>5.5)
  const state={...drive(2.2)}
  drive(53.09)
  assert.deepEqual(drive(2.2),state)
  t.diagnostic('Top speed '+(top*3.6).toFixed(1)+' km/h')
})
