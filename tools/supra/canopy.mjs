import {v,X,Y,Z,patch,mix,levels,hose,sides} from './shop.mjs'
import {main,seal,glass,carbon,sideInk,deckInk,print} from './graphics.mjs'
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
export function canopy(){
  patch(main,62,36,(u,t)=>roof(2*u-1,t),Y,deckInk)
  for(const back of [false,true]){
    const dir=v(0,1,back?1:-1)
    const boundary=back?.856:.952
    const pt=(u,t)=>pane(back,u,t)
    const z=back?hatch:cowl
    patch(glass,levels(-boundary,boundary,48),levels(.041,.952,26),pt,dir)
    for(const [a,b] of [[0,.041],[.952,1]])patch(seal,levels(-1,1,64),levels(a,b,3),pt,dir)
    for(const s of sides){
      patch(main,levels(s*boundary,s,7),26,pt,dir,deckInk)
      bead(seal,levels(0,1,30).map(t=>pt(s*boundary,t)),back?.013:.008)
      // Interior trim on the face of the A/C pillar has its own thickness.
      patch(seal,levels(s*boundary,s,3),26,(u,t)=>pt(u,t).add(v(-s*.013,-.008,back?-.014:.014)),dir)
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
      const offset=p=>p.addScaledVector(dir,.002)
      for(const t of [.223,.715])bead(carbon,levels(.31,.533,14).map(u=>offset(pt(u,t))),.0036)
      for(const u of [.31,.533])bead(carbon,levels(.223,.715,16).map(t=>offset(pt(u,t))),.0036)
      bead(seal,levels(.39,.59,10).map(t=>pt(.328,t).addScaledVector(dir,.006)),.006)
    }
  }
}
