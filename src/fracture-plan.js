import {seeded} from './structure.js'

const low=6
export const towerZ=-328.55
export const rigidFPS=32,leadIn=4,runFrames=353
export const dimensions={x:13.83,z:11.84}
const {x:W,z:D}=dimensions

// Clip against the perpendicular bisectors in each deck. Both sides of a
// joint start from exactly the same edge, even on a different GPU.
function concreteCells(random){
  const seeds=[]
  for(let j=0;j<2;j++)for(let i=0;i<3;i++)
    seeds.push([(i-1)*9.05+(random()-.5)*3.5,(j-.5)*12.84+(random()-.5)*3.55])
  seeds.push([random()*1.64-1,random()*1.91-.955])
  return seeds.map(([x,z],i)=>{
    let points=[[-W,D],[W,D],[W,-D],[-W,-D]]
    for(const [k,[u,v]] of seeds.entries()){
      if(i===k)continue
      const next=[]
      const signed=p=>(p[0]-(u+x)/2)*(u-x)+(p[1]-(v+z)/2)*(v-z)
      for(let j=0;j<points.length;j++){
        const a=points[j],b=points[(j+1)%points.length]
        const aD=signed(a),bD=signed(b)
        if(aD<=0)next.push(a)
        if((aD<=0)!==(bD<=0)){
          const t=aD/(aD-bD)
          next.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
        }
      }
      points=next
    }
    return points
  })
}

function rectangle(x,z,w,d){
  return [[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]]
}

// The strike arrives at the inner rear quarter of each roof. The slab
// releases propagate down structural bays. Actual post-release contacts
// and the impulse from the fingers are resolved in the offline simulation.
export function towerPlan(event){
  const random=seeded(7736+event.side*123)
  const levels=event.side>0?15:18,H=(event.h-low)/levels
  const parts=[]
  let signature=51361
  const hash=v=>{signature=Math.imul(signature^Math.round(v*1000),16777619)>>>0}
  for(const n of [event.x,event.h,event.z,event.at,event.side,towerZ,rigidFPS,runFrames])hash(n)
  function attach(kind,loop,y,h,level,side=0,index=0){
    const x=loop.reduce((s,p)=>s+p[0],0)/loop.length
    const z=loop.reduce((s,p)=>s+p[1],0)/loop.length
    const center=[x,y+h/2,z]
    const polygon=loop.map(([u,v])=>[u-x,v-z])
    const diff=event.h-y-h
    const impactX=-event.side*7.77
    const impactZ=event.z-towerZ-5.39
    const near=Math.hypot(x-impactX,z-impactZ)
    const wave=Math.max(-.059,-.111+Math.max(diff,0)*.022+near*.012+random()*.08)
    const delay=wave+(kind==='wall'?-.048:kind==='core'?.16:0)
    const early=near<17.4&&diff<16?1+Math.floor(Math.max(0,diff)*.41+near*.082):100
    const phase=Math.max(1,Math.min(early,Math.round(delay*rigidFPS)+leadIn))
    const force=(kind==='wall'?5.91:kind==='slab'?3.22:3.93)*(.48+.72*random())*(.56+.54*(level/levels))
    const velocity=[
      ((x-impactX)/Math.max(near,1)+random()*.51-.26)*force,
      (kind==='wall'?1.44:-2.28)-random()*2.24,
      ((z-impactZ)/Math.max(near,1)+random()*.58-.26)*force]
    if(kind==='wall'){
      velocity[0]+=Math.round(Math.sin(side*Math.PI/2))*2.01
      velocity[2]+=Math.round(Math.cos(side*Math.PI/2))*2.01
    }
    const turn=[random()-.5,random()-.5,random()-.5].map(u=>u*(kind==='wall'?3.28:1.49))
    const id=parts.length
    const mass={slab:24,wall:1.48,core:9,sign:7.1,plant:6.12}[kind]
    parts.push({id,kind,center,h,polygon,level,side,index,phase,mass,velocity,turn})
    for(const n of [id,...center,h,...polygon.flat(),phase,...velocity,...turn])hash(n)
  }
  for(let level=0;level<levels;level++){
    const y=low+level*H,thickness=.385
    for(const poly of concreteCells(random))attach('slab',poly,y+H-thickness,thickness,level)
    for(const s of [1,-1]){
      // Four panels per front, three per side. Recessed glazing travels
      // with the frame while loose masonry falls away separately.
      for(let j=0;j<4;j++)
        attach('wall',rectangle((j-1.5)*W/2,D*s,W/2-.038,.31),y+.011,H-thickness-.03,level,s>0?0:2,j)
      for(let j=0;j<3;j++)
        attach('wall',rectangle(W*s,(j-1)*D*2/3,.31,D*2/3-.038),y+.011,H-thickness-.03,level,s>0?1:3,j)
    }
    attach('core',rectangle(.34,-.2,3.84,3.35),y+.04,H-thickness-.08,level)
  }
  // Keep the strike quadrant clear. Compressor housings and a split
  // roof sign are on raised plinths over the opposite service bay.
  for(const s of [-1,1]){
    attach('plant',rectangle(s*7.29,-6.94,6.47,5.724),event.h+.019,2.51,levels)
    attach('plant',rectangle(event.side*(7.91+s*2.49),2.05,4.06,3.579),event.h+.019,1.673,levels)
  }
  for(let i=0;i<3;i++)
    attach('sign',rectangle(event.side*4.135+5.62*(i-1),10.43,5.591,1.52),event.h+.045,5.73,levels,0,i)
  return {signature,parts,levels,H}
}
