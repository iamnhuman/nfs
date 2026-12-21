import * as T from 'three'
import {sole} from './pursuit.js'
import {writeInstance} from './visibility.js'
import {seaLevel} from './tug.js'

const {smoothstep:smooth,clamp}=T.MathUtils
const mix=(x,y,t)=>x+(y-x)*t

// The same oriented sole as the roof collision and the warning on the road.
// d=1 is the contact boundary. The crushed stone spreads just beyond it.
export function soleDistance(hit,x,z){
  const dx=x-hit.x,dz=z-hit.z
  if(dx*dx+dz*dz>625)return Infinity
  const u=(dx*hit.c-dz*hit.s)*hit.side,v=-dx*hit.s-dz*hit.c
  let best=Infinity
  for(const [cx,cy,a,b] of sole)best=Math.min(best,((u-cx)/a)**2+((v-cy)/b)**2)
  return Math.sqrt(best)
}
function hash(x,z){
  const f=Math.sin(78.23*x+19.71*z)*33671.2
  return f-Math.floor(f)
}

function pavement(track,deck,wall){
  const road=deck.geometry.attributes
  const cols=road.position.count/(track.points.length+1)
  const n=track.points.length
  const edge=wall?.geometry.attributes,profile=wall?.userData.parapet
  const rest=edge?.position.array.slice(),palette=edge?.color.array.slice()
  const strength=wall&&new Float32Array(edge.position.count)
  // Only vertices changed by each recent step need undo data. Let the
  // old entries fall out of the replay buffer while retaining the damage.
  const deltas=new WeakMap()
  let bent=false,dented=false,delta
  function punch(i,hit){
    const p=road.position,x=p.getX(i),z=-p.getY(i)
    const d=soleDistance(hit,x,z)
    if(d>1.39)return
    const chip=hash(x,z)
    const f=(1-smooth(d+.18*(chip-.5),.68,1.30))*(hit.stomp?1:.89)
    const value=Math.round(f*255)
    if(value<=road.pressure.array[i])return
    delta.surface.push(i,road.pressure.array[i],p.getZ(i))
    road.pressure.array[i]=value
    // Only the wear course is crushed. Keep the base slab and the
    // driveable lane intact so a near miss does not strand the player.
    const lip=4*f*(1-f)
    p.setZ(i,lip*(.016+.033*chip)-f*f*(.035+.021*chip))
    dented=true
  }
  function buckle(i,hit,nx,nz){
    const k=3*i,x=rest[k],y=rest[k+1],z=rest[k+2]
    const d=soleDistance(hit,x,z)
    if(d>1.38)return
    const h=hash(x,z)
    const f=1-smooth(d+.11*(h-.5),.73,1.29)
    if(f<=strength[i])return
    delta.edge.push(i,strength[i],edge.position.getX(i),edge.position.getY(i),edge.position.getZ(i),
      edge.color.getX(i),edge.color.getY(i),edge.color.getZ(i))
    strength[i]=f
    const shear=f*Math.max(0,y+.21)*(.65+h*.48)
    edge.position.setXYZ(i,x+nx*shear,Math.min(y,mix(y,.054+.13*h,f)),z+nz*shear)
    const shade=1-f*(.72-.25*h)
    edge.color.setXYZ(i,palette[k]*shade,palette[k+1]*shade,palette[k+2]*shade)
    bent=true
  }
  return {
    hit(hit){
      if(hit.base!==0)return
      delta={surface:[],edge:[]}
      const p=track.nearest(hit.x,hit.z)
      const mid=Math.round(p.m/track.step)
      function row(i){
        for(let j=i*cols;j<(i+1)*cols;j++)punch(j,hit)
        if(!wall)return
        const {heading}=track.points[i%n],c=Math.cos(heading),s=Math.sin(heading)
        for(const side of [-1,1]){
          const start=(i+(side<0?0:n+1))*profile
          for(let j=start;j<start+profile;j++)buckle(j,hit,c*side,-s*side)
        }
      }
      const radius=Math.ceil(32/track.step)
      for(let j=-radius;j<=radius;j++){
        const i=(mid+j+n)%n
        row(i)
        if(!i)row(n)
      }
      deltas.set(hit,{surface:Float32Array.from(delta.surface),edge:Float32Array.from(delta.edge)})
      delta=null
    },
    undo(hit){
      const d=deltas.get(hit)
      if(!d)return
      const a=d.surface,b=d.edge
      for(let j=0;j<a.length;j+=3){
        road.pressure.array[a[j]]=a[j+1]
        road.position.setZ(a[j],a[j+2])
        dented=true
      }
      for(let j=0;j<b.length;j+=8){
        const i=b[j]
        strength[i]=b[j+1]
        edge.position.setXYZ(i,b[j+2],b[j+3],b[j+4])
        edge.color.setXYZ(i,b[j+5],b[j+6],b[j+7])
        bent=true
      }
      deltas.delete(hit)
    },
    sync(){
      if(bent){
        edge.position.needsUpdate=edge.color.needsUpdate=true
        wall.geometry.computeVertexNormals()
        bent=false
      }
      if(dented){
        road.position.needsUpdate=road.pressure.needsUpdate=true
        dented=false
      }
    },
    clear(){
      for(let i=0;i<road.position.count;i++)road.position.setZ(i,0)
      road.pressure.array.fill(0)
      dented=true
      if(!wall)return
      strength.fill(0)
      edge.position.array.set(rest)
      edge.color.array.set(palette)
      bent=true
    }
  }
}

// All parts, including lights on the far end of a mast, are transformed
// around the fasteners at the base. Original transforms are never overwritten.
const pivot=new T.Vector3(),axis=new T.Vector3()
const deformation=new T.Matrix4(),other=new T.Matrix4(),result=new T.Matrix4()
function fold(unit,age){
  const {x,z,kind,side,heading,pieces}=unit
  const c=Math.cos(heading),s=Math.sin(heading)
  const tall=kind==='lamp'||kind==='truss'
  const j=hash(x,z)
  const u=smooth(age,0,tall?.41:.18)
  const slide=tall?Math.max(0,age-.24):0
  const y=tall?.5:.1
  const kick=u*(tall?2.95:.65+j*.52)
  axis.set(s,0,c)
  pivot.set(x+c*side*kick,y-9.6*slide*slide,z-s*side*kick)
  const turn=-side*u*(tall?1.14+.33*j:.31+.36*j)
  deformation.makeRotationAxis(axis,turn)
  deformation.multiply(other.makeScale(1,tall?1:1-u*(.78+.14*j),1))
  deformation.multiply(other.makeTranslation(-x,-y,-z))
  deformation.premultiply(other.makeTranslation(pivot.x,pivot.y,pivot.z))
  for(const part of pieces){
    if(part.lit||slide>1.68)result.makeTranslation(x,-110,z)
    else result.multiplyMatrices(deformation,part.rest)
    writeInstance(part.mesh,part.index,result)
  }
}
function fixtures(units){
  const broken=new Map(),moving=new Set()
  return {
    hit(hit){
      if(hit.base!==0)return
      for(const unit of units){
        if(broken.has(unit)||soleDistance(hit,unit.x,unit.z)>1.17)continue
        broken.set(unit,hit.time)
        moving.add(unit)
      }
    },
    animate(now,back){
      if(back)for(const [unit,time] of broken)if(now-time<2)moving.add(unit)
      for(const unit of moving){
        const age=now-broken.get(unit)
        fold(unit,age)
        if(age>=(unit.kind==='lamp'||unit.kind==='truss'?1.94:.18))moving.delete(unit)
      }
    },
    clear(after=-Infinity){
      for(const [unit,t] of broken)if(t>after){
        for(const p of unit.pieces)writeInstance(p.mesh,p.index,p.rest)
        broken.delete(unit)
        moving.delete(unit)
      }
    }
  }
}

// The small quayside stores between the collapsing towers and the water
// share one facade draw. Deform only the struck bays, including roof plant.
function warehouses(mesh){
  const {position,segment,color,faceStyle}=mesh.geometry.attributes
  const rest=position.array.slice(),palette=color.array.slice(),style=faceStyle.array.slice()
  const blocks=mesh.userData.sheds.map(o=>({...o,vertices:[],hit:null,settled:false}))
  for(let i=0;i<position.count;i++)blocks[segment.getX(i)].vertices.push(i)
  const dirty=()=>{
    position.needsUpdate=color.needsUpdate=faceStyle.needsUpdate=true
    mesh.geometry.computeVertexNormals()
  }
  return {
    hit(hit){
      if(hit.base===seaLevel)return
      for(const b of blocks){
        if(b.hit)continue
        const x=clamp(hit.x,b.x-8.59,b.x+8.59),z=clamp(hit.z,b.z-b.depth/2,b.z+b.depth/2)
        if(soleDistance(hit,x,z)<1.09)b.hit=hit
      }
    },
    animate(now,back){
      let changed=false
      for(const b of blocks){
        if(!b.hit||b.settled&&!back)continue
        const age=now-b.hit.time
        b.settled=age>=.78
        for(const i of b.vertices){
          const k=3*i,x=rest[k],z=rest[k+2],h=rest[k+1]+4.7
          const noise=hash(x,z),away=Math.hypot(b.hit.x-x,b.hit.z-z)
          const f=smooth(age,.005*away,.38+.013*away)
          const shift=f*h*(.095+.22*noise)
          const level=h*mix(1,.045+.09*noise,f)
          position.setXYZ(i,x+shift*(x>b.hit.x?1:-1),level-4.7,z+shift*(z>b.hit.z?1:-1))
          const dark=1-.79*f
          color.setXYZ(i,palette[k]*dark,palette[k+1]*dark,palette[k+2]*dark)
          faceStyle.setX(i,f>.11?-2:style[i*2])
        }
        changed=true
      }
      if(changed)dirty()
    },
    clear(after=-Infinity){
      let changed=false
      for(const b of blocks)if(b.hit&&b.hit.time>after){
        b.hit=null
        b.settled=false
        for(const i of b.vertices){
          const k=3*i
          position.setXYZ(i,rest[k],rest[k+1],rest[k+2])
          color.setXYZ(i,palette[k],palette[k+1],palette[k+2])
          faceStyle.setX(i,style[2*i])
        }
        changed=true
      }
      if(changed)dirty()
    }
  }
}

// A contact belongs to the simulation, not a render frame. Rewind can
// remove a future hit, and a restart swaps the journal even at equal times.
export function footfalls(scene,track,road,units){
  let wall,stores
  scene.traverse(o=>{
    if(o.userData.parapet)wall=o
    if(o.userData.sheds)stores=o
  })
  const surface=pavement(track,road,wall)
  const parts=[fixtures(units)]
  if(stores)parts.push(warehouses(stores))
  let journal=null,count=0,first=null,last=null,previous=-Infinity
  return function show(hits,now){
    const back=now<previous
    if(journal&&journal!==hits){
      surface.clear()
      for(const p of parts)p.clear()
      count=0
    }else if(hits&&first!==hits[0]&&last){
      // The fixed-step journal discarded its oldest entries. Those hits
      // predate the rewind window, but their imprints stay on the circuit.
      count=hits.indexOf(last)+1
    }
    if(count&&now<hits[count-1].time){
      while(count&&now<hits[count-1].time)surface.undo(hits[--count])
      for(const p of parts)p.clear(now)
    }
    journal=hits
    first=hits?.[0]
    while(hits&&count<hits.length&&hits[count].time<=now){
      const hit=hits[count++]
      surface.hit(hit)
      for(const p of parts)p.hit(hit)
    }
    last=count?hits[count-1]:null
    surface.sync()
    for(const p of parts)p.animate(now,back)
    previous=now
    return count
  }
}
