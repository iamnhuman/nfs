// Numerical coverage sweep on the local CGL backend. Only the source under
// test emits white, all other pixels are black. No images or clips are saved.
import * as T from 'three'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {buildHighway} from '../../src/highway.js'
import {Circuit} from '../../src/track.js'
import {pulse} from './stability.mjs'
import {Chase} from '../../src/camera.js'
import {drive} from './driver.mjs'

const arg=(k,f)=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]??f
const mirror=process.argv.includes('--mirror'),occlusion=process.argv.includes('--occlusion')
const raw=process.argv.includes('--raw'),bend=process.argv.includes('--bend')
const w=+arg('w',mirror?846:1280),h=+arg('h',mirror?476:720)
const speed=+arg('speed',40),fps=+arg('fps',60)
const gl=filmContext(w,h)
globalThis.self=globalThis
globalThis.document={createElement:()=>createCanvas(1,1)}
const canvas=createCanvas(w,h)
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(w,h,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const scene=new T.Scene(),track=new Circuit(),camera=new T.PerspectiveCamera(55,w/h,.42,1220)
const stock=new T.Scene(),mask=new T.MeshBasicMaterial({color:0,side:T.DoubleSide})
buildHighway(stock,track,{concrete:new T.Texture(),concreteNormal:new T.Texture()},
  {bake:raw})
const bulbs=stock.children.filter(m=>m.material.isMeshBasicMaterial)
if(occlusion)for(const m of [...stock.children])if(!bulbs.includes(m)){
  m.material=mask;scene.add(m)
}
// Clip the underside of the deck in the reflected view, just as the game's
// oblique projection does. Otherwise all samples hit the concrete slab.
if(mirror&&occlusion)renderer.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),0)]
const pixels=Buffer.alloc(w*h*4)
// In this corner, the projected centre of a far lamp can lie behind
// a bright marker on the inside barrier. Measure that marker directly.
function approach(){
  const poses=[]
  if(bend){
    globalThis.matchMedia=()=>({matches:false})
    const chaseCamera=camera.clone(),chase=new Chase(chaseCamera,canvas,track)
    const wet=Number(+arg('climate',1)===1)
    const {states}=drive(track,wet)
    const normal=new T.Vector3(0,1,0)
    for(let f=0;Math.round(f*120/fps)<states.length;f++){
      const {car,m}=states[Math.round(f*120/fps)]
      if(m>1620)break
      chase.update(car,1/fps,f/fps+4,true,false,null)
      if(m<1510)continue
      const p=chaseCamera.clone()
      if(mirror){
        const dir=p.getWorldDirection(new T.Vector3()).reflect(normal)
        p.up.applyQuaternion(p.quaternion).reflect(normal)
        p.position.reflect(normal)
        p.lookAt(dir.add(p.position))
      }
      poses.push(p)
    }
  }else{
    for(let t=0;t<=150;t+=speed/fps)poses.push(178-t)
  }
  return poses
}
const poses=approach()
const pick=bend?[['inside delineator',.055,.096,-132.02,200.19]]:[
  ['left delineator',.055,.096,-10.64,-36],
  ['right delineator',.055,.096,10.64,-36],
  ['streetlight',1.61,.044,-8.02,-45],
  ['cable marker',.23,.15,11,-32],
  ['pylon line',24,.037,0,-68],
  ['sign lamp',1.19,.082,-7,76]
]
console.log(bend?'Hairpin':'Bridge sweep',w+'x'+h,mirror?'reflection':'primary',occlusion?'with occluders':'isolated',bend?'chase':speed*3.6+' km/h',fps+' Hz')
const vertex=new T.Vector3(),world=new T.Matrix4(),corners=[]
for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5])corners.push(new T.Vector3(x,y,z))
for(const [label,dx,dy,x0,z0] of pick){
  let best=Infinity,chosen=null
  for(const o of bulbs)for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,world)
    const scale=vertex.setFromMatrixScale(world)
    if(Math.abs(scale.x-dx)>.0001||Math.abs(scale.y-dy)>.0001)continue
    const pos=vertex.setFromMatrixPosition(world)
    const d=Math.hypot(pos.x-x0,pos.z-z0)
    if(d<best){best=d;chosen=[o,world.clone()]}
  }
  if(!chosen||best>9)throw Error('Missing '+label)
  const [o,basis]=chosen
  const pos=new T.Vector3().setFromMatrixPosition(basis)
  const old=new T.Matrix4()
  o.getMatrixAt(0,old)
  const count=o.count
  o.setMatrixAt(0,basis)
  o.count=1;o.instanceMatrix.needsUpdate=true;o.frustumCulled=false
  o.material.color.setScalar(1)
  scene.add(o)
  const box=corners.map(p=>p.clone().applyMatrix4(basis))
  const values=[]
  for(const sample of poses){
    let depth=sample
    if(bend){
      camera.copy(sample)
      depth=pos.distanceTo(camera.position)
    }else{
      const x=.39*Math.sin((178-depth)*.041)
      camera.position.set(x,mirror?-2.22:2.22,pos.z+depth)
      camera.lookAt(x+.04,mirror?1:-1,pos.z+depth-32)
    }
    renderer.render(scene,camera)
    const err=gl.frame(pixels,0,1)
    if(err)throw Error('GL error '+err)
    let l=w,r=0,b=h,u=0
    for(const a of box){
      vertex.copy(a).project(camera)
      if(vertex.z< -1||vertex.z>1){l=-1;break}
      const x=(vertex.x+1)*.5*w,y=(vertex.y+1)*.5*h
      l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);u=Math.max(u,y)
    }
    if(l<3||b<3||r>w-3||u>h-3)continue
    let flux=0
    for(let y=Math.floor(b)-3;y<Math.ceil(u)+3;y++)
      for(let x=Math.floor(l)-3;x<Math.ceil(r)+3;x++)flux+=pixels[(x+w*y)*4]
    // Projected solid angle scales with inverse distance squared. Remove
    // this smooth trend before comparing consecutive brightness samples.
    values.push(flux/255*(depth/100)**2)
    if(process.argv.includes('--trace'))console.log(values.length-1,depth.toFixed(2),flux,values.at(-1).toFixed(4),camera.position.toArray().map(x=>x.toFixed(3)).join(','))
  }
  const sum=ar=>ar.reduce((s,v)=>s+v,0)
  const mean=sum(values)/values.length
  const spikes=values.slice(1,-1).map((v,i)=>pulse(values[i],v,values[i+2])/(mean||1)).sort((a,b)=>a-b)
  const dark=values.filter(v=>v===0).length
  const isolated=values.slice(1,-1).filter((v,i)=>v===0&&values[i]>0&&values[i+2]>0).length
  const p95=spikes[Math.floor(.95*spikes.length)]
  console.log(label.padEnd(18),'zero',dark+'/'+values.length,'isolated',isolated,
    'mean',mean.toFixed(3),'p95 pulse',p95.toFixed(3),'peak',spikes.at(-1).toFixed(3))
  if(bend){
    assert.ok(values.length>10&&mean>0,'not enough marker samples')
    assert.equal(isolated,0,'marker vanished for just one frame')
  }else if(!raw&&speed===40&&fps===60&&w===(mirror?846:1280)&&h===(mirror?476:720)){
    assert.ok(values.length>210&&Number.isFinite(mean)&&mean>0,'Incomplete light sweep: '+label)
    assert.equal(dark,0,'Missing light: '+label)
    assert.ok(p95<(occlusion?.18:.085),'Unexpected pulse: '+label)
  }
  scene.remove(o);stock.add(o)
  o.setMatrixAt(0,old);o.count=count
}
