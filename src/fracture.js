import * as T from 'three'
import {cityBatch,tint,steel,charcoal,concrete,facade,sign,ice} from './facades.js'
import {panel} from './ship-fittings.js'
import {seeded} from './structure.js'
import {animationPalette,breakable} from './impact.js'
import {towerZ,dimensions} from './fracture-plan.js'

const gravel=tint(0xab9b86),basalt=tint(0x292833),steelBlue=tint(0x57697a)
const unit=tint(0xf6ede1),iron=tint(0x4c4441),zinc=tint(0x878889),oxide=tint(0x743729)
const {x:W,z:D}=dimensions
const tau=Math.PI*2
const basis=(p,even)=>{
  const pt=panel(0,0,0,p.side*tau/4)
  const radius=Math.max(...p.polygon.map(q=>Math.abs(q[even?0:1])))
  return [pt,radius]
}

// Floor plans are shared with the solver. Cut edges have matching serrations
// on both sides of a joint. The projecting ends of the rebars become visible
// only after the slab next door has come away.
function slab(b,p,rnd){
  const bottom=[],top=[],h=p.h/2
  const {polygon,center}=p
  for(let i=0;i<polygon.length;i++){
    const [x,z]=polygon[i],[u,v]=polygon[(i+1)%polygon.length]
    const border=Math.abs((x+u)*.5+center[0])>W-.0001||Math.abs((z+v)*.5+center[2])>D-.0001
    const len=Math.hypot(x-u,z-v),steps=border?1:Math.max(2,Math.round(len*.77))
    for(let j=0;j<steps;j++){
      const t=j/steps,a=x+(u-x)*t,c=z+(v-z)*t
      const m=a+center[0],n=c+center[2]
      const rough=j?Math.min(.121,len*.008)*Math.sin(34.84*m+17.113*n):0
      const lo=[a+rough,-h,c+.21*rough],hi=[a-.63*rough,h,c+.91*rough]
      bottom.push(lo);top.push(hi)
    }
    if(!border&&len>3.3&&rnd()>.19){
      const x0=(x+u)*.5,z0=(z+v)*.5
      const s=.56+rnd()*.514
      if(Math.abs(x-u)>.35*len)b.block(x0,-.024,z0,.056,.051,s,oxide)
      else b.block(x0,-.024,z0,s,.051,.056,oxide)
    }
  }
  for(let i=0;i<top.length;i++){
    const k=(i+1)%top.length
    b.quad(bottom[i],bottom[k],top[k],top[i],gravel,concrete,.69+.49*rnd(),.38)
  }
  b.cap(top,[0,h,0],gravel)
  b.cap(bottom.reverse(),[0,-h,0],zinc)
  // Ceiling service channels and a surviving fragment of partition.
  if(rnd()>.45){
    const length=1.16+1.74*rnd()
    b.block(.1,-h-.109,-.1,length,.11,.23,steelBlue)
    b.block(.1,-h-.136,-.1,length*.84,.03,.146,unit)
  }
}

function curtain(b,p,ev,rand){
  const even=p.side%2===0,[at,w]=basis(p,even),half=p.h*.5
  const y0=-half+.14,y1=half-.136
  const u=p.index+(p.side===1||p.side===2?0:1)
  const patch={...facade(ev.side>0?0:2,.416,p.h),bounds:[u*.5,p.level*.2,(u+1)*.5,(p.level+1)*.2]}
  const strip=(x,y,a,d,w,h,z,c)=>b.block(even?x:a,y,even?a:x,even?w:z,h,even?z:w,c,d)
  for(const k of [-1,1]){
    // Black rubber returns at the cut edge, hot-rolled vertical fins and
    // a dark inside surface exposed as glass falls out of its frame.
    const tone=p.index%2?steel:steelBlue
    strip(k*(w-.085),-half,0,null,.17,p.h,.357,tone)
    strip(0,k*(half-.075)-.075,0,null,w*2-.21,.15,.32,steel)
  }
  const pane=(x,v)=>at(x,v,.11)
  b.quad(pane(.12-w,y0),pane(w-.12,y0),pane(w-.12,y1),pane(.12-w,y1),unit,patch,1,.87)
  // The rear of the thin curtain is deliberately a different material.
  b.quad(at(w-.12,y0,-.09),at(.12-w,y0,-.09),at(.12-w,y1,-.09),at(w-.12,y1,-.09),basalt,concrete)
  const s=p.side<2?1:-1
  for(const x of [-.34*w,.34*w])strip(x,y0,.148*s,null,.071,p.h-.28,.089,charcoal)
  strip(0,y1-.215,.166*s,null,w*2-.24,.085,.126,steelBlue)
  if(rand()<.23){
    const r=.74+rand()
    strip(-.12,-half+.247,-.291*s,concrete,r,.43,.48,zinc)
  }
}

function lift(b,p,rand){
  const w=3.84,d=3.35
  b.block(0,-p.h/2,0,w,p.h,d,gravel,concrete,basalt,.14)
  b.block(0,-p.h/2,.51*d,2.136,p.h-.176,.18,steel)
  b.block(0,-p.h/2,.56*d,.073,p.h-.11,.13,charcoal)
  for(let j=0;j<3;j++)b.block((j-1)*.278,-p.h/2,-.54*d,.183+rand()*.04,p.h,.215,oxide)
}

function roof(b,p,ev){
  const h=p.h*.5
  if(p.kind==='sign'){
    const w=2.81,i=p.index
    b.block(0,-h+.991,0,w*1.991,p.h-.991,.491,basalt)
    for(const a of [-1,1]){
      b.block(a*w*.846,-h,-.34,.211,p.h,.221,steelBlue)
      b.block(0,-h+(a>0?p.h-.11:.911),0,2*w,.141,1.137,zinc)
    }
    const patch={...sign(ev.side===1?1:7),bounds:[i/3,0,(i+1)/3,1]}
    b.quad([-w,-h+1.116,.265],[w,-h+1.116,.265],[w,h-.133,.265],[-w,h-.133,.265],unit,patch)
    return
  }
  const [w,d]=p.polygon[1],size=Math.min(d,w)*.718
  b.block(0,-h,0,w*2,p.h-.23,2*d,unit,concrete,zinc,.167)
  for(const k of [-1,1]){
    b.block(0,-h+.185,k*(d+.039),w*1.72,p.h-.535,.092,basalt)
    for(let j=0;j<5;j++)b.block(0,-h+.213+j*(p.h-.61)/5,k*(d+.146),w*1.625,.117,.192,zinc)
  }
  const center=[0,h+.121,0]
  const rim=[]
  for(let i=0;i<14;i++){
    const a=i*tau/14
    rim.push([Math.cos(a)*size,h+.121,-Math.sin(a)*size])
  }
  for(let i=0;i<14;i++){
    const a=rim[i],c=rim[(i+1)%14]
    b.quad([a[0],h-.275,a[2]],[c[0],h-.275,c[2]],c,a,steel)
  }
  b.cap(rim,center,charcoal)
  b.block(0,h+.126,0,2*size,.071,.149,steelBlue)
}

export function demolitionTower(root,ev,material,plan,quay,casters){
  const base=cityBatch(),b=cityBatch()
  const rnd=seeded(4983+ev.side)
  const podium=facade(6,.29,3.46)
  base.block(0,-4.7,0,31,10.1,26,unit,podium,steel,.43)
  base.block(0,5.4,0,31.6,.6,26.6,gravel,concrete)
  base.block(0,4.2,13.2,18,.21,.4,ice)
  for(const s of [-1,1]){
    base.block(15.393*s,-4.7,0,.441,10.16,19.255,steel)
    for(let i=0;i<5;i++){
      base.block((i-2)*7.04,-4.7,s*13.1,.41,10.1,.58,steelBlue)
      base.block((i-2)*7.04,4.787,s*13.174,.759,.437,.704,zinc)
    }
  }
  const foot=base.mesh(breakable(material,null,quay))
  foot.name='Quay podium'
  foot.position.z=towerZ-ev.z
  root.add(foot)
  const palette=animationPalette(plan)
  for(const p of plan.parts){
    if(p.kind==='slab')slab(b,p,rnd)
    else if(p.kind==='wall')curtain(b,p,ev,rnd)
    else if(p.kind==='core')lift(b,p,rnd)
    else roof(b,p,ev)
    b.finishSegment(p.id)
  }
  const shell=b.mesh(breakable(material,palette,quay))
  shell.name='Seismic joints'
  shell.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,26,0),101)
  shell.position.z=foot.position.z
  shell.userData.palette=palette.texture
  root.add(shell)
  casters.push(foot,shell)
  return palette.update
}
