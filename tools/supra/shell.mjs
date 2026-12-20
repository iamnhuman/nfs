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
  patch(seal,56,2,(u,t)=>v(s*mix(.5,.71,t),.315+.406*sin(u*PI),hub-.412*cos(u*PI)),Y.clone().negate())
  patch(seal,30,8,(u,t)=>v(s*.509,mix(.094,.697,t),hub+mix(-.376,.376,u)),A)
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

export function shell(){
  for(const s of sides){
    shoulderPatch(s,nose,tail,213)
    for(const [from,to,n] of [[nose,cowl,72],[hatch,tail,53]]){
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
      const x=.858*s*t,p=upper(x,tail)
      return p.add(v(0,.013*h-.002,.021*h))
    },Y)
    etch(carbon,levels(0,.858,52).map(x=>upper(x*s,tail).add(v(0,.009,.019))),.0056)
  }
  etch(seal,levels(-.569,.569,61).map(x=>upper(x,-2.114)),.0037)
}
