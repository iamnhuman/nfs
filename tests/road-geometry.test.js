import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Euler,Raycaster,Vector3} from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {a90,a80,gt500} from '../src/vehicles.js'
import {suspensionTravel} from '../src/supra.js'
import {glassPoint,wipe,windscreens} from '../src/windscreen.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
async function open(path){
  const file=Uint8Array.from(readFileSync(path)).buffer
  const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(file,'')
  gltf.scene.updateMatrixWorld(true)
  return gltf
}
const key=p=>[p.x,p.y,p.z].map(x=>Math.round(x*65536)).join('/')
const outDir=process.env.ROAD_OUT||'public/assets/'
for(const [spec,paint,glass,ground,axis] of [
  [a90,'A90Paint','Window',.00016689,.02265703],
  [a80,'esta80','esta80_glass',.00940404,-.02918754]
]){
  test(spec.id+' preserves body panels and glazing under one uniform scale, excluding the bolt-on Varis wing',async t=>{
    const {scene:original}=await open('art/cars/'+spec.id+'.glb')
    const {scene,asset}=await open(outDir+spec.id+'.glb')
    original.rotation.y=Math.PI
    original.updateMatrixWorld(true)
    const limits=new Box3().setFromObject(original,true)
    const factor=spec.body.length/(limits.max.z-limits.min.z)
    assert.ok(Math.abs(factor-asset.extras.scale)<1e-9)
    // Compare in body coordinates. The only additional transform between
    // the two cars is the new ride height above the wheel contact patches.
    const rise=spec===a90?.0625:0
    assert.equal(asset.extras.ride??0,rise)
    assert.equal(spec.ride??0,rise)
    assert.ok(asset.extras.license.includes('CC-BY'))
    const bodyKeys=new Set(),glassKeys=new Set()
    const p=new Vector3(),offset=new Vector3(0,ground,axis)
    scene.traverse(o=>{
      if(!o.isMesh)return
      const target=o.material.name==='Windows'?glassKeys:
        ['Carmine','Primary','Secondary'].includes(o.material.name)?bodyKeys:null
      if(!target)return
      const pos=o.geometry.attributes.position
      for(let j=0;j<pos.count;j++)
        target.add(key(p.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld)))
    })
    const samples=new Set()
    let missing=0,worst=0
    original.traverse(o=>{
      if(!o.isMesh)return
      // Accessory swap. The original hatch underneath still has to match.
      if(spec===a80&&o.name==='esta80_wing_varis_esta80_0')return
      const target=o.material.name===glass?glassKeys:o.material.name===paint?bodyKeys:null
      if(!target)return
      const pos=o.geometry.attributes.position
      for(let j=0;j<pos.count;j++){
        p.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld).sub(offset).multiplyScalar(factor)
        p.y+=rise
        const hash=key(p)
        if(samples.has(hash))continue
        samples.add(hash)
        if(!target.has(hash))missing++
        else worst=Math.max(worst,p.distanceTo(p.clone().multiplyScalar(65536).round().divideScalar(65536)))
      }
    })
    assert.ok(samples.size>8000)
    assert.equal(missing,0,'source vertices displaced or removed')
    assert.ok(worst<.000014)
    t.diagnostic(samples.size+' unique points. Largest quantization error '+(worst*1000).toFixed(5)+' mm.')
  })
}

for(const spec of [a90,a80]){
  test(spec.id+' wiper sweep sits on its own windshield and the driver sees the road',async t=>{
    const {scene}=await open(outDir+spec.id+'.glb')
    const pane=windscreens[spec.id],windows=scene.getObjectByName('CarBody_Windows_0')
    windows.material.side=DoubleSide
    const ray=new Raycaster(),forward=new Vector3(0,0,-1)
    ray.set(new Vector3(...spec.cockpitFrame.eye),forward)
    const first=ray.intersectObject(scene,true)[0]
    assert.equal(first?.object.name,windows.name)
    const direction=new Vector3(0,-Math.sqrt(.75),.5)
    let max=0,sum=0,count=0
    for(const [x0,s0] of wipe.axes)for(let i=0;i<=36;i++)for(let j=0;j<=8;j++){
      const angle=wipe.low+wipe.range*i/36
      const radius=wipe.start+(wipe.end-wipe.start)*j/8
      const x=pane.hand*(x0-radius*Math.cos(angle)),s=s0+radius*Math.sin(angle)
      const p=glassPoint(new Vector3(),x,s,.05,pane)
      ray.set(p,direction)
      const hit=ray.intersectObject(windows,false)[0]
      assert.ok(hit,'blade leaves the glass at '+x+' / '+s)
      const error=Math.abs(hit.distance-.05)
      max=Math.max(error,max)
      sum+=error**2;count++
    }
    const rms=Math.sqrt(sum/count)
    t.diagnostic('RMS '+(rms*1000).toFixed(3)+' mm, maximum '+(max*1000).toFixed(3)+' mm')
    assert.ok(max<.0025&&rms<.0007)
  })
}

// Sample the actual painted arch edges, liners and sealing lips against a
// swept tyre with a 17 mm rounded shoulder. Mechanical parts inside the
// barrel (uprights, brake mounts) are outside the tread annulus.
for(const spec of [a90,a80,gt500]){
  test(spec.id+' tyre clearance through combined steering, pitch and roll',async t=>{
    const {scene}=await open(outDir+spec.asset+'.glb')
    const {axle}=spec
    const rotation=new Euler(),projected=new Vector3()
    const corners=[]
    for(const lateralAccel of [-25,0,25])for(const accel of [-24,0,16]){
      suspensionTravel(rotation.set(0,0,0),{lateralAccel,accel},spec,1)
      corners.push(rotation.clone())
    }
    let min=Infinity,closest,probes=0
    for(const front of [true,false]){
      const hub=front?axle.front:axle.rear
      const span=(front?axle.frontWidth:axle.rearWidth)*.5
      const radius=front?axle.frontRadius??axle.radius:axle.radius
      const angles=Array.from({length:front?21:1},(_,i)=>{
        const a=front?(i-10)*.064:0
        return [Math.sin(a),Math.cos(a)]
      })
      const p=new Vector3()
      scene.traverse(o=>{
        if(!o.isMesh||!(/^(Primary|Secondary|Seal)$/.test(o.material.name)||o.name==='Arch_Liners'||o.name==='Engine_Covers'||o.material.name==='Underbody'))return
        const points=o.geometry.attributes.position
        for(let i=0;i<points.count;i++){
          p.fromBufferAttribute(points,i).applyMatrix4(o.matrixWorld)
          if(Math.abs(p.x)<.385||Math.abs(p.z-hub)>.43||p.y>.8)continue
          for(const orientation of corners){
            projected.copy(p).applyEuler(orientation)
            const dx=projected.x-Math.sign(p.x)*axle.halfTrack
            const dy=projected.y-radius,dz=projected.z-hub
            for(const [s,c] of angles){
              const x=Math.abs(dx*c-dz*s)-span
              const r=Math.sqrt(dy*dy+(dz*c+dx*s)**2)
              const y=r-radius
              const bevel=.017
              const distance=x> -bevel&&y> -bevel?Math.hypot(x+bevel,y+bevel)-bevel:Math.max(x,y)
              const gap=Math.max(distance,axle.rim-.005-r)
              if(gap<min){min=gap;closest=o.name}
              probes++
            }
          }
        }
      })
    }
    assert.ok(probes>100000)
    assert.ok(min>0,closest+' inside tyre at '+min+' m')
    t.diagnostic(probes+' vertex checks, minimum sampled gap '+(min*1000).toFixed(2)+' mm at '+closest)
  })
}

test('A80 has an open, curved factory-style hoop with two swept uprights',async()=>{
  const {scene}=await open(outDir+'a80.glb')
  const paint=[]
  scene.traverse(o=>{
    if(o.isMesh&&o.material.name==='Primary'){
      o.material.side=DoubleSide
      paint.push(o)
    }
  })
  const ray=new Raycaster(),down=new Vector3(0,-1,0)
  function heights(x,z=1.954){
    ray.set(new Vector3(x,1.6,z),down)
    return ray.intersectObjects(paint,false).map(hit=>hit.point.y)
  }
  const crown=heights(.01)[0]
  assert.ok(crown>1.17&&crown<1.2)
  for(const sign of [-1,1]){
    const [top,under,deck]=heights(sign*.25)
    assert.ok(top<crown&&top-under>.02&&top-under<.04)
    assert.ok(under-deck>.15)
    assert.ok(heights(sign*.625)[0]<crown-.03)
    // The tapered trailing edge lies behind the main section. Sample
    // the leading section too, so a thin horizontal strip cannot pass.
    const [high,low]=heights(sign*.25,1.895)
    assert.ok(high-low>.04&&high-low<.05)
    // Between the hatch and airfoil the sides have to enclose a clear gap.
    for(const y of [.96,1.024,1.09,1.13]){
      ray.set(new Vector3(sign, y,1.9),new Vector3(-sign,0,0))
      const outside=ray.intersectObjects(paint,false)[0].point.x*sign
      assert.ok(outside>.6&&outside<.66)
    }
  }
})

test('A90 crown reflects a continuous highlight across the bonnet centreline',async t=>{
  const {scene}=await open(outDir+'a90.glb')
  const panel=scene.getObjectByName('CarBody_Primary_0')
  const ray=new Raycaster(new Vector3(),new Vector3(0,0,1),0,.64)
  let peak=0,pairs=0
  // Sample rows above and below the bonnet seam. Skip the air gap
  // itself. A mirror seam in a continuous panel would split a highlight
  // into two thin stripes even when the vertex positions coincide.
  for(const y of [.691,.697,.703,.709,.714,.728]){
    let previous=null
    for(let i=-72;i<=72;i++){
      ray.ray.origin.set(i*.003,y,-2.41)
      const hit=ray.intersectObject(panel,false)[0]
      if(!hit){previous=null;continue}
      const n=hit.normal.transformDirection(panel.matrixWorld)
      if(previous){
        peak=Math.max(peak,previous.angleTo(n)*180/Math.PI)
        pairs++
      }
      previous=n
    }
  }
  assert.ok(pairs>850,'Unexpected gaps on the upper bumper')
  assert.ok(peak<1,'Discontinuous painted surface, '+peak+' degrees over 3 mm')
  t.diagnostic(pairs+' normal pairs, peak '+peak.toFixed(3)+' degrees per 3 mm')
})
