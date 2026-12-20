import * as T from 'three'
import {existsSync,readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {addLeviathan} from '../src/leviathan.js'
import {readMinus} from '../src/minus-model.js'
import {targets} from '../src/harbour.js'
import {Conditions} from '../src/conditions.js'
import {towerPlan,towerZ,rigidFPS,leadIn,runFrames} from '../src/fracture-plan.js'
import {seeded} from '../src/structure.js'

// Regenerate the deck sections from their own procedural recipe and drive
// the kinematic impactors with the same weighted vertices as the game.
const folder='.cache/impacts/'
mkdirSync(folder,{recursive:true})
const monster=await readMinus(Uint8Array.from(readFileSync('public/assets/minus.bin')).buffer)
const root=new T.Group(),events=targets()
const move=addLeviathan(root,new Conditions(),{monster},events)
const model=root.children[0],bones=model.skeleton.bones
const {position,skinIndex,surface}=model.geometry.attributes
const plan=events.map(ev=>{
  const {parts,signature}=towerPlan(ev)
  const suffix=ev.side>0?'.L':'.R',tips=new Map(),p=new T.Vector3(),q=p.clone()
  for(let i=0;i<position.count;i++){
    if(surface.getX(i)!==5)continue
    const name=bones[skinIndex.getX(i)].name
    if(!name.endsWith(suffix))continue
    if(!tips.has(name))tips.set(name,[])
    tips.get(name).push(i)
  }
  if(tips.size!==4)throw Error('Missing tips on '+suffix)
  const origin=new T.Vector3(ev.x,0,towerZ),arm=bones.find(b=>b.name==='wrist'+suffix)
  const path=[]
  for(let frame=0;frame<rigidFPS*2+leadIn;frame++){
    move(ev.at+(frame-leadIn)/rigidFPS)
    const wrist=arm.getWorldPosition(q).sub(origin)
    const points=[[wrist.x,wrist.y,wrist.z,2.17]]
    for(const [,ids] of tips){
      const box=new T.Box3()
      for(const id of ids)box.expandByPoint(model.getVertexPosition(id,p))
      const tip=box.getCenter(p).sub(origin)
      const radius=tip.y-box.min.y
      points.push([...tip.toArray(),radius])
      tip.lerp(wrist,.37)
      points.push([...tip.toArray(),.944])
    }
    path.push(points)
  }
  const fixed=[[[0,1.94,0],[31.58,8.1,26.5]],[[0,-9,-290-towerZ-80],[224,8.6,160]]]
  // Space is intentionally left open beyond the quay. Pieces which cross
  // its edge can fall below the waterline. Account for the neighbouring sheds.
  const r=seeded(3435)
  for(let j=0;j<5;j++){
    const d=9+r()*4,h=9+r()*8,z=-301-d/2-towerZ,x=-116+j*18.6-ev.x
    fixed.push([[x,-4.7+.5*h,z],[17.4,h+.89,d+.27]])
    r();r();r()
  }
  return {parts,path,fixed,signature,side:ev.side,fps:rigidFPS,frames:runFrames,lead:leadIn}
})
const bake=process.env.BLENDER||(['/Applications/Blender.app/Contents/MacOS/Blender','/usr/bin/blender'].find(existsSync)||'blender')
const files=[]
for(const job of plan){
  const location=folder+(job.side>0?'office':'elevator')
  writeFileSync(location+'.json',JSON.stringify(job))
  if(!process.argv.includes('--pack')){
    const ret=spawnSync(bake,['--background','--factory-startup','--disable-autoexec','--python-exit-code','7',
      '--python','tools/impact.py','--',location],{stdio:'inherit'})
    if(ret.error||ret.status!==0)throw ret.error||Error('Solver failed')
  }
  const n=job.parts.length
  const values=new Float32Array(Uint8Array.from(readFileSync(location+'.raw')).buffer)
  if(values.length!==n*runFrames*7)throw Error('Incomplete rigid body cache')
  files.push({values,job})
}
if(!process.argv.includes('--solve')){
  const {pack}=await import('./impact-pack.mjs')
  writeFileSync(folder+'collapse.bin',pack(files))
  renameSync(folder+'collapse.bin','public/assets/collapse.bin')
}
