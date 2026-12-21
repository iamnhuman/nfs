import {axle} from '../../src/gt500.js'
import {v,X,Y,Z,PI,sin,cos,sides,abs,patch,mix,gauss,smooth,levels,times,hose,lathe} from './shop.mjs'
import {main,skirt,seal,glass,carbon,dark,bolts,sideInk,deckInk,print} from './graphics.mjs'

import {nose,tail,cowl,hatch,ledge,breadth,shoulder,upper,flank} from './profile.mjs'

const etch=(to,points,r=.003)=>hose(to,points,r,7)
const lift=(p,dy)=>p.addScaledVector(Y,dy)
const halfArch=.398
function shoulderPatch(s,from,to,n){
  const a=s>0?X:X.clone().negate()
  patch(main,22,levels(from,to,n),(t,z)=>upper(s*mix(ledge,breadth(z),t),z),Y,deckInk)
  // The side rolls over into the fender through a short nearly vertical lip.
  patch(main,1,levels(from,to,n),(t,z)=>{
    const x=s*breadth(z)
    return upper(x,z).lerp(flank(s,z,shoulder(z)),t)
  },a,sideInk(s))
}
function arches(s,hub){
  const A=X.clone().multiplyScalar(s)
  const cut=t=>[hub-halfArch*cos(PI*t),axle.height+.384*sin(PI*t)]
  const edge=t=>flank(s,...cut(t))
  // Equal angular spacing keeps the lip round where it meets the sill.
  patch(main,74,14,(t,h)=>{
    const [z,y]=cut(t)
    return flank(s,z,mix(y,shoulder(z),h))
  },A,sideInk(s))
  const points=times(75,i=>edge(i/74))
  for(const side of sides)for(let j=1;j<=12;j++){
    const p=flank(s,hub+side*halfArch,mix(axle.height,.108,j/12))
    if(side<0)points.unshift(p)
    else points.push(p)
  }
  patch(skirt,points.length-1,4,(u,t,i)=>{
    const p=points[i].clone()
    p.x*=1-.36*t
    p.y+=.006*sin(PI*t)
    return p
  },Y.clone().negate())
  // Curled lip and inner wheelhouse, separate from the unsprung group.
  etch(skirt,points,.0061)
  const inner=hub<0?.427:.509
  patch(seal,56,2,(u,t)=>v(s*mix(inner,.705,t),.325+.422*sin(u*PI),hub-.429*cos(u*PI)),Y.clone().negate())
  patch(seal,30,8,(u,t)=>v(s*inner,mix(.094,.698,t),hub+mix(-.388,.388,u)),A)
}
function sidesOfBody(s){
  const a=X.clone().multiplyScalar(s)
  const intervals=[[nose,axle.front-halfArch,30],[axle.front+halfArch,axle.rear-halfArch,108],
    [axle.rear+halfArch,tail,32]]
  for(const [start,end,n] of intervals){
    patch(main,levels(start,end,n),34,(z,t)=>flank(s,z,mix(.108,shoulder(z),t)),a,sideInk(s))
    patch(skirt,levels(start,end,n),3,(z,t)=>flank(s,z,.108).lerp(v(.57*s,.089,z),t),Y.clone().negate())
  }
  for(const hub of [axle.front,axle.rear])arches(s,hub)
  // Tight door reveals continue around the tapered air collector.
  const outline=[[-.71,.67],[-.744,.512],[-.716,.338],[-.625,.176],[-.579,.163],
    [.29,.166],[.405,.223],[.696,.572],[.751,.693]]
  for(let j=1;j<outline.length;j++){
    const [a,b]=outline[j-1],[c,d]=outline[j]
    etch(seal,levels(0,1,14).map(k=>flank(s,mix(a,c,k),mix(b,d,k))),.00325)
  }
  const p=flank(s,.482,.607)
  patch(skirt,20,6,(t,h)=>flank(s,p.z+(t-.5)*.159,p.y+(h-.5)*.025*sin(PI*t)**.32)
    .addScaledVector(a,.002),a)
  etch(dark,levels(.425,.541,11).map(z=>flank(s,z,.612).addScaledVector(a,.005)),.006)
  // A recessed fuel filler with a dry-break coupling behind the door.
  if(s<0){
    const p=flank(s,.882,.614).addScaledVector(a,-.009)
    lathe(skirt,p,a,[[-.018,.073],[.001,.075],[.011,.07],[.012,.063],[.002,.057],[.002,.001]],40)
    lathe(bolts,p,a,[[.004,.049],[.014,.049],[.017,.042],[.012,.035],[.012,.001]],36)
    lathe(dark,p,a,[[.015,.033],[.0187,.028],[.017,.001]],12)
    for(let k=0;k<6;k++){
      const q=p.clone().add(v(0,cos(PI*k/3)*.066,sin(PI*k/3)*.066))
      lathe(bolts,q,a,[[.011,.004],[.014,.004],[.014,.0001]],6)
    }
  }
}

// The GT hood is stamped around two tapered ducts. Split the deck at the
// lips, leaving open space for a recessed ramp with real side walls. Both
// surfaces use the same coordinates and the same plan-view paint UVs.
function extractors(s){
  const leading=-1.794,trailing=-1.137
  const left=t=>.102+.163*t+.018*t*t
  const right=t=>.231+.057*t+.013*t*t
  const top=(x,z)=>upper(s*x,z)
  const normal=(u,t,p)=>{
    const z=mix(leading,trailing,t)
    const du=upper(p.x+.0005,z).sub(upper(p.x-.0005,z))
    return upper(p.x,z+.0005).sub(upper(p.x,z-.0005)).cross(du)
  }
  const rim=(u,t)=>top(mix(left(t),right(t),u),mix(leading,trailing,t))
  patch(main,15,36,(u,t)=>top(left(t)*u,mix(leading,trailing,t)),Y,deckInk,normal)
  patch(main,25,36,(u,t)=>top(mix(right(t),ledge,u),mix(leading,trailing,t)),Y,deckInk,normal)
  const floor=(u,t)=>lift(rim(u,t),-.004-.066*Math.pow(1-t,1.42)-.007*sin(PI*u))
  patch(carbon,12,36,floor,Y)
  patch(seal,12,4,(u,t)=>floor(u,0).lerp(rim(u,0),t),Z)
  patch(carbon,12,2,(u,t)=>floor(u,1).lerp(rim(u,1),t),Z.clone().negate())
  // A reverse intake lip stands up at the outer side, with a rolled
  // carbon edge and an exposed mounting rivet at each end.
  for(const k of [0,1]){
    const out=X.clone().multiplyScalar(s*(k?1:-1))
    const high=t=>lift(rim(k,t),.002+(k?.092:.009)*smooth(t,0,.142)*(1-smooth(t,.202,1)))
    patch(skirt,36,5,(t,u)=>floor(k,t).lerp(high(t),u),out.clone().negate())
    const lip=(t,u)=>rim(k,t).lerp(high(t),u).addScaledVector(X,s*(k?1:-1)*(.008-.0054*u))
    patch(main,36,5,lip,out,deckInk)
    patch(carbon,36,1,(t,u)=>high(t).lerp(lip(t,1),u),Y)
    hose(skirt,levels(0,1,36).map(high),.0024,6)
    for(const a of [.015,.949])
      lathe(bolts,lip(a,.4),Y,[[-.002,.003],[.003,.003],[.003,.0001]],7)
  }
  const grille=(u,t)=>floor(u,t).addScaledVector(Y,.0014)
  print('mesh',grille,Y,13,29)
  for(const t of [.105,.206,.308]){
    const blade=u=>lift(floor(u,t),.003+.004*sin(PI*u))
    hose(skirt,levels(0,1,12).map(blade),.0025,6)
  }
}
export function shell(){
  for(const s of sides){
    shoulderPatch(s,nose,tail,213)
    extractors(s)
    for(const [from,to,n] of [[nose,-1.794,23],[-1.137,cowl,24],[hatch,tail,53]]){
      patch(main,40,levels(from,to,n),(t,z)=>upper(s*ledge*t,z),Y,deckInk)
    }
    sidesOfBody(s)
    // Hood cut line and two flush race latches per side.
    etch(seal,levels(-2.114,-.815,92).map(z=>upper(s*(.563+.099*smooth(z,nose,-.96)),z)),.0032)
    for(const z of [-1.956,-1.052]){
      const p=lift(upper(s*.528,z),.003)
      lathe(skirt,p,Y,[[-.005,.027],[.005,.029],[.006,.023],[.006,.0001]],24)
      lathe(bolts,p,Y,[[.005,.016],[.009,.015],[.009,.0001]],20)
      etch(dark,[p.clone().add(v(-.009,.01,0)),p.clone().add(v(.009,.01,0))],.0024)
    }
    etch(seal,levels(hatch,tail-.043,43).map(z=>upper(s*(.693-.117*smooth(z,hatch,tail)),z)),.0031)
    // Rear kick-up, then the thin carbon trailing return.
    patch(carbon,46,5,(t,h)=>{
      const x=.621*s*t,p=upper(x,tail)
      return p.add(v(0,.023*h-.001,.028*h))
    },Y)
    etch(carbon,levels(0,.621,52).map(x=>upper(x*s,tail).add(v(0,.021,.027))),.0041)
  }
  etch(seal,levels(-.569,.569,61).map(x=>upper(x,-2.114)),.0037)
}
