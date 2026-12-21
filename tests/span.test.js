import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {createCanvas} from '@napi-rs/canvas'
import {addGallery,gallery,endGallery} from '../src/gallery.js'
import {filterDistrictLamps} from '../src/emitters.js'
import {Circuit,HALF_WIDTH} from '../src/track.js'
import {LIGHT} from '../src/bake-layout.js'
import {addWaterside} from '../src/waterside.js'
import {addDocks} from '../src/docks.js'
import {addDepot} from '../src/depot.js'
import {addObservatory,wheelLocation} from '../src/observatory.js'
import {distanceFilter} from '../src/visibility.js'
import {structuralLighting} from '../src/structural-light.js'
import {buildHighway} from '../src/highway.js'
import {addGreenery} from '../src/greenery.js'

globalThis.document={createElement:()=>createCanvas(1,1)}
const track=new Circuit()
const maps={concreteNormal:new T.Texture(),concrete:new T.Texture(),bridge:new T.Texture(),shops:new T.Texture(),shutter:new T.Texture(),quay:new T.Texture()}
const unit=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5))

test('arch, drainage, pipework and platforms clear both barriers and leave real sun openings',t=>{
  const scene=new T.Scene()
  const span=addGallery(scene,track,maps)
  span.updateMatrixWorld(true)
  assert.equal(scene.userData.sources.length,22)
  assert.ok(scene.userData.sources.flat().every(Number.isFinite))
  const sun=new T.Vector3(...LIGHT.sun).normalize(),occluders=[]
  const at=new T.Vector3(),matrix=new T.Matrix4(),ray=new T.Ray()
  let gap=Infinity,count=0
  span.traverse(o=>{
    if(!o.isInstancedMesh)return
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,matrix)
      matrix.premultiply(o.matrixWorld)
      assert.ok(matrix.determinant()>0)
      if(o.castShadow)occluders.push(matrix.clone().invert())
      for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5]){
        at.set(x,y,z).applyMatrix4(matrix)
        if(at.y<-.5||at.y>5.3)continue
        count++
        gap=Math.min(gap,track.nearest(at.x,at.z).distance-HALF_WIDTH)
      }
    }
  })
  // Measure the actual shadow field across all three lanes. The roof is
  // deliberately open to the sun, with a dark side and occasional solid bays.
  const localRay=new T.Ray()
  let samples=0,direct=0,changes=0
  for(const lane of [-5.9,0,5.9]){
    let prev
    for(let m=gallery.start;m<endGallery;m+=.5){
      const p=track.at(m,lane)
      ray.origin.set(p.x,.65,p.z)
      ray.direction.copy(sun)
      const hit=occluders.some(inv=>localRay.copy(ray).applyMatrix4(inv).intersectsBox(unit))
      samples++;direct+=Number(!hit)
      if(prev!==undefined&&prev!==hit)changes++
      prev=hit
    }
  }
  t.diagnostic(count+' near-deck samples, '+gap.toFixed(2)+' m to shoulder, '+direct+'/'+samples+' sunlit, '+changes+' transitions')
  assert.ok(count>1200&&gap>.48)
  assert.ok(direct>samples*.2&&direct<samples*.89&&changes>24)
})

test('diffuser assignment preserves solid windows, instance colours and fixture transforms',t=>{
  const scene=new T.Scene()
  addDocks(scene,track,maps)
  addWaterside(scene,track,maps)
  addDepot(scene,maps)
  addGallery(scene,track,maps)
  addObservatory(scene,maps)
  const snapshot=()=>{
    const state=[]
    scene.traverse(o=>{
      if(!o.isInstancedMesh||!o.material.isMeshBasicMaterial)return
      const m=new T.Matrix4(),c=new T.Color()
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,m)
        if(o.instanceColor)o.getColorAt(i,c)
        state.push([...m.elements,...c.toArray()].join(' '))
      }
    })
    return state.sort()
  }
  const before=snapshot()
  const n=filterDistrictLamps(scene)
  assert.deepEqual(snapshot(),before)
  assert.equal(filterDistrictLamps(scene),0)
  let lit=0
  scene.traverse(o=>{
    if(!o.name.endsWith(' / diffusers'))return
    assert.ok(o.material.transparent&&o.material.depthTest&&!o.material.depthWrite)
    assert.equal(o.geometry.type,'PlaneGeometry')
    lit+=o.count
  })
  t.diagnostic(n+' filtered fixtures')
  assert.ok(n>200)
  assert.equal(lit,n)
})

test('rotating rim and upright gondolas stay aligned at any replay time and clear the route',t=>{
  const {count,radius,cycle}=wheelLocation,scene=new T.Scene()
  const {spin,base,cabins,wheel}=addObservatory(scene,maps)
  filterDistrictLamps(scene)
  const filter=distanceFilter(scene)
  const mat=new T.Matrix4(),point=new T.Vector3(),suspended=new T.Vector3()
  let minimum=Infinity,travel=0
  const counts=wheel.children.map(o=>o.count)
  for(const time of [0,45,cycle/4,cycle,1,280,.5,0]){
    spin(time)
    scene.updateMatrixWorld(true)
    filter(track.at(time*3),time>1?2:0)
    assert.deepEqual(wheel.children.map(o=>o.count),counts)
    assert.equal(cabins.count,count)
    for(let i=0;i<count;i++){
      const a=i*2*Math.PI/count
      suspended.set(Math.sin(a)*radius,-Math.cos(a)*radius,0).applyMatrix4(wheel.matrixWorld)
      cabins.getMatrixAt(i,mat)
      point.setFromMatrixPosition(mat).applyMatrix4(cabins.matrixWorld)
      assert.ok(point.distanceTo(suspended)<1e-5)
      assert.equal(mat.elements[5],1)
      assert.ok(point.y>=-.00001)
      if(i===0)travel=Math.max(travel,point.y)
    }
  }
  assert.ok(travel>71.9)
  base.traverse(o=>{
    if(!o.isInstancedMesh)return
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld)
      for(const x of [-.5,.5])for(const z of [-.5,.5]){
        point.set(x,0,z).applyMatrix4(mat)
        minimum=Math.min(minimum,track.nearest(point.x,point.z).distance)
      }
    }
  })
  t.diagnostic('Nearest pier or wheel to the route centreline '+minimum.toFixed(2)+' m')
  assert.ok(minimum>HALF_WIDTH+14)
})

test('baked beam surfaces and all culled instances keep the same light coordinates',t=>{
  const scene=bake=>{
    const s=new T.Scene()
    buildHighway(s,track,maps,{bake})
    addGallery(s,track,maps)
    addObservatory(s,maps)
    return s
  }
  const used=new Set()
  const a=structuralLighting(scene(true),(id,p,n)=>{
    assert.ok(id%128>=64&&id>=3072*128&&id<4096*128)
    assert.ok(!used.has(id)&&Math.abs(n.length()-1)<.0001&&Number.isFinite(p.length()))
    used.add(id)
  })
  const group=scene(false)
  filterDistrictLamps(group)
  const b=structuralLighting(group)
  assert.deepEqual(a,b)
  assert.equal(used.size,a.used)
  assert.ok(a.boxes>3000&&a.used>45000)
  const sample=new T.Matrix4(),initial=new Map()
  const indices=()=>{
    const result=new Set()
    group.traverse(o=>{
      if(!o.geometry?.attributes.steelChart)return
      const c=o.geometry.attributes.steelChart
      for(let i=0;i<o.count;i++){
        const start=c.getX(i)+128*c.getY(i)
        const pixels=2+4*c.getW(i)
        assert.ok(start%128+pixels<=128)
        assert.ok(c.getZ(i)<=2&&c.getZ(i)>=0)
        o.getMatrixAt(i,sample)
        if(!initial.has(start))initial.set(start,sample.clone())
        assert.ok(initial.get(start).equals(sample))
        for(let j=start;j<start+pixels;j++)result.add(j)
      }
    })
    return result
  }
  assert.deepEqual(indices(),used)
  const filter=distanceFilter(group)
  let smallest=a.used
  for(const m of [0,405,1360,1420,1724,175]){
    filter(track.at(m),2)
    smallest=Math.min(smallest,indices().size)
  }
  assert.ok(smallest<a.used)
  const data=readFileSync('public/assets/irradiance.bin')
  let sky=0,lamps=0
  for(const id of used){
    sky+=data[32+4*id]
    lamps+=data[32+4*(id+4096*128)]
  }
  assert.ok(sky>200000&&lamps>70000,'Run npm run bake to update the structural light atlas')
  t.diagnostic(a.boxes+' sections / '+used.size+' irradiance samples / '+a.rows+' rows')
})

test('all ivy, grass, branches and pier planters stay clear of the drivable surface',t=>{
  const s=new T.Scene()
  const {group,wind}=addGreenery(s,track,{...maps,leaves:new T.Texture()})
  wind(463.58)
  let closest=Infinity,checked=0,triangles=0
  const p=new T.Vector3(),matrix=new T.Matrix4()
  const probe=p=>{
    if(p.y<-.05||p.y>3.7)return
    closest=Math.min(closest,track.nearest(p.x,p.z).distance);checked++
  }
  group.traverse(o=>{
    if(o.userData.foliage){
      const g=o.geometry
      triangles+=g.index.count/3
      assert.equal(o.customDepthMaterial.alphaTest,o.material.alphaTest)
      for(let k=0;k<g.attributes.position.count;k++){
        probe(p.fromBufferAttribute(g.attributes.position,k))
        const u=g.attributes.uv.getX(k),v=g.attributes.uv.getY(k)
        assert.ok(u>0&&u<1&&v>0&&v<1)
      }
    }else if(o.isInstancedMesh){
      for(let k=0;k<o.count;k++){
        o.getMatrixAt(k,matrix)
        for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5])probe(p.set(x,y,z).applyMatrix4(matrix))
      }
    }
  })
  t.diagnostic(triangles+' curved leaf triangles / '+checked+' points / nearest '+closest.toFixed(3)+' m')
  assert.ok(triangles>10000&&closest>HALF_WIDTH+.03)
})

test('panoramic cabins clear the hoop and platform throughout a revolution, clock and lights seek in replay',()=>{
  const state={index:1,uniform:{value:new T.Vector4(1,1,1,0)}}
  const scene=new T.Scene()
  const {spin,base,wheel,cabins}=addObservatory(scene,maps,state)
  const {radius,count,cycle}=wheelLocation
  const g=cabins.geometry
  const pos=g.attributes.position,n=g.attributes.normal
  assert.equal(g.attributes.pod.count,count)
  let smallest=Infinity,outerZ=0
  for(let i=0;i<pos.count;i++){
    smallest=Math.min(smallest,radius-Math.hypot(pos.getX(i),pos.getY(i)))
    outerZ=Math.max(outerZ,Math.abs(pos.getZ(i)))
    if(g.attributes.region.getX(i)===2)assert.ok(pos.getX(i)*n.getX(i)+pos.getZ(i)*n.getZ(i)>1)
  }
  g.computeBoundingBox()
  const span=g.boundingBox.getSize(new T.Vector3())
  assert.ok(smallest>32.21+.137)
  assert.ok(outerZ<1.91-.215)
  assert.ok(g.boundingBox.min.y-radius> -39.49+.23)
  assert.ok(Math.hypot(span.x,span.y)<2*radius*Math.sin(Math.PI/count))
  const led=wheel.getObjectByName('Harbour wheel / sealed radial lights')
  assert.ok(led.material.transparent&&!led.material.depthWrite&&led.count>count*40)
  assert.equal(led.geometry.attributes.wiring.count,led.count)
  const uniforms={}
  led.material.onBeforeCompile({uniforms,vertexShader:'',fragmentShader:''})
  const display=base.getObjectByName('Harbour time')
  const texture=display.material.map
  const read=()=>texture.image.getContext('2d').getImageData(0,0,960,348).data
  spin(17)
  const canvas=read(),phase=uniforms.pierTime.value.clone(),rev=texture.version
  spin(17)
  assert.equal(texture.version,rev)
  spin(80)
  assert.equal(texture.version,rev+1)
  assert.ok(!Buffer.from(canvas).equals(Buffer.from(read())))
  spin(cycle+.2)
  spin(17)
  assert.ok(Buffer.from(canvas).equals(Buffer.from(read())))
  assert.ok(uniforms.pierTime.value.equals(phase))
  state.index=0
  spin(17)
  assert.ok(!Buffer.from(canvas).equals(Buffer.from(read())))
})
