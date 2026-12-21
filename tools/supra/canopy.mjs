import {v,X,Y,Z,patch,mix,levels,hose,sides,lathe,basis,sin,cos,tau} from './shop.mjs'
import {main,seal,glass,carbon,dark,bolts,sideInk,deckInk,print} from './graphics.mjs'
import {upper,cowl,hatch,ledge,roof,pane} from './profile.mjs'

function sideGlass(s,u,k){
  const a=pane(false,s,k),b=pane(true,s,k)
  const p=a.clone().lerp(b,u)
  const door=upper(ledge*s,mix(cowl,hatch,u)),rim=roof(s,u)
  const low=pane(false,s,0).lerp(pane(true,s,0),u)
  const high=roof(s,0).lerp(roof(s,1),u)
  return p.addScaledVector(door.sub(low),1-k).addScaledVector(rim.sub(high),k)
}
function bead(to,path,r=.006){hose(to,path,r,8)}

// Cut a pair of radiused extraction slots in the hatch shoulders. The
// return follows the local pitch all the way down to the recessed vanes.
function quarterVent(s,boundary){
  const dir=v(s*.14,1,.48)
  const surface=(x,t)=>pane(true,s*x,t)
  const normal=(x,t)=>{
    const a=surface(x+.001,t).sub(surface(x-.001,t))
    const b=surface(x,t+.001).sub(surface(x,t-.001))
    return a.cross(b).multiplyScalar(s).normalize()
  }
  const lo=.378,hi=.727
  const edge=(sign,t)=>{
    const end=Math.max(0,.025-Math.min(t-lo,hi-t))
    return .839+.032*(.5-t)+sign*(.038+Math.sqrt(Math.max(0,.025**2-end**2)))
  }
  const rows=[...levels(lo,lo+.025,5),...levels(lo+.043,hi-.043,12),...levels(hi-.025,hi,5)]
  for(const [a,b] of [[0,lo],[hi,1]])
    patch(main,levels(boundary,1,19),levels(a,b,14),surface,dir,deckInk,normal)
  for(const sign of sides){
    const coord=(u,t)=>mix(sign<0?boundary:1,edge(sign,t),u)
    patch(main,8,rows,(u,t)=>surface(coord(u,t),t),dir,deckInk,(u,t)=>normal(coord(u,t),t))
  }
  const inset=(x,t,d)=>surface(x,t).addScaledVector(normal(x,t),-d)
  const rim=[...rows.map(t=>[edge(-1,t),t]),
    ...levels(edge(-1,hi),edge(1,hi),5).slice(1,-1).map(x=>[x,hi]),
    ...rows.slice().reverse().map(t=>[edge(1,t),t]),
    ...levels(edge(1,lo),edge(-1,lo),5).slice(1,-1).map(x=>[x,lo])]
  patch(carbon,rim.length,4,(u,t,i)=>inset(...rim[i],.038*t),s,null,null,1)
  hose(seal,rim.map(([x,t])=>surface(x,t)),.003,7,0,true)
  patch(seal,7,rows,(u,t)=>inset(mix(edge(-1,t),edge(1,t),u),t,.038),dir)
  for(const t of [.427,.493,.559,.625,.691]){
    patch(dark,7,2,(u,h)=>inset(.775+.128*u,t-.036*h,.033-.013*h),dir)
  }
}

// Paired dry-break fittings in the right quarter window. Build the
// mounting flange against the polycarbonate, then machine the rings
// along the actual normal of the window instead of the body X axis.
function couplings(){
  const point=(u,t)=>sideGlass(1,u,t)
  patch(carbon,15,14,(u,t)=>point(.68+.187*u,.118+.709*t).addScaledVector(X,.003),X)
  for(const u of [.742,.813]){
    const centre=point(u,.445)
    const axis=point(u,.45).sub(point(u,.44)).cross(point(u+.004,.445).sub(point(u-.004,.445))).normalize()
    const ring=(to,profile,n=42)=>lathe(to,centre,axis,profile,n)
    ring(seal,[[-.009,.053],[.005,.054],[.009,.052],[.01,.047],[.007,.041]])
    ring(bolts,[[.004,.045],[.011,.047],[.014,.046],[.014,.038],[.01,.034],[.004,.034]])
    ring(dark,[[.007,.036],[.012,.034],[.011,.032],[.004,.031],[.004,.001]])
    ring(seal,[[.006,.028],[.007,.023],[.007,.0001]])
    ring(bolts,[[.005,.0075],[.01,.006],[.01,.001]],12)
    const [a,b]=basis(axis)
    for(let i=0;i<8;i++){
      const p=centre.clone().addScaledVector(a,.0419*cos(tau*i/8)).addScaledVector(b,.0419*sin(tau*i/8))
      lathe(dark,p,axis,[[.013,.0025],[.0146,.0025],[.015,0]],6)
    }
  }
}

export function canopy(){
  patch(main,62,36,(u,t)=>roof(2*u-1,t),Y,deckInk)
  for(const back of [false,true]){
    const dir=v(0,1,back?1:-1)
    const boundary=back?.711:.952
    const pt=(u,t)=>pane(back,u,t)
    const z=back?hatch:cowl
    patch(glass,levels(-boundary,boundary,48),levels(.041,.952,26),pt,dir)
    for(const [a,b] of [[0,.041],[.952,1]])patch(seal,levels(-1,1,64),levels(a,b,3),pt,dir)
    for(const s of sides){
      if(back)quarterVent(s,boundary)
      else patch(main,levels(s*boundary,s,7),26,pt,dir,deckInk)
      bead(seal,levels(0,1,30).map(t=>pt(s*boundary,t)),back?.013:.008)
      // Interior trim on the face of the A/C pillar has its own thickness.
      patch(seal,levels(s*boundary,s,6),26,(u,t)=>pt(u,t).add(v(-s*.013,back?-.049:-.008,back?-.031:.014)),dir)
      bead(carbon,levels(0,1,37).map(t=>pt(s*.979,t)),.015)
    }
    for(const t of [.041,.952])bead(seal,levels(-boundary,boundary,60).map(x=>pt(x,t)),.011)
    bead(seal,levels(-ledge,ledge,64).map(x=>upper(x,z)),.0085)
    // Screen-print strip on the outside of the front polycarbonate pane.
    if(!back)print('wind',(u,t)=>pt(.95-u*1.9,mix(.794,.951,t)).add(v(0,.003,-.004)),dir,48,5)
  }
  for(const s of sides){
    const dir=X.clone().multiplyScalar(s)
    const pt=(u,t)=>sideGlass(s,u,t)
    const spans=[[0,.029,main],[.029,.071,seal],[.071,.67,glass],[.67,.731,carbon],
      [.731,.847,glass],[.847,.873,seal],[.873,1,main]]
    for(const [a,b,to] of spans){
      const n=Math.max(4,Math.ceil((b-a)*62))
      for(const [l,h,p] of [[0,.079,seal],[.079,.94,to],[.94,1,seal]])
        patch(p,levels(a,b,n),levels(l,h,to===glass&&p===to?21:8),pt,dir,p===main?sideInk(s):null)
    }
    for(const t of [.018,.94])bead(seal,levels(0,1,72).map(k=>pt(k,t)),.0113)
    for(const u of [0,.071,.67,.731,.847,1]){
      bead(u===0||u===1?main:seal,levels(0,1,28).map(k=>pt(u,k)),u===0?.014:.007)
    }
    bead(main,levels(0,1,38).map(t=>roof(s,t)),.011)
    // Flush sliding ventilation hatch in the driver's window.
    if(s>0){
      couplings()
      const offset=p=>p.addScaledVector(dir,.002)
      for(const t of [.223,.715])bead(carbon,levels(.31,.533,14).map(u=>offset(pt(u,t))),.0036)
      for(const u of [.31,.533])bead(carbon,levels(.223,.715,16).map(t=>offset(pt(u,t))),.0036)
      bead(seal,levels(.39,.59,10).map(t=>pt(.328,t).addScaledVector(dir,.006)),.006)
    }
  }
}
