import {plus,minus} from './shipyard.js'
import {panel,white,zinc,dark,pitch,lead,honey,rubber} from './ship-fittings.js'

const base=-4.5,tau=2*Math.PI
const ash=0x858783,rust=0x934b31,oxide=0x474743,foam=0xe3e1d5
const mustard=0xd2892c,iron=0x48555b,lagging=0x969790,sea=0x3e6466

// Curved steel tanks on concrete skirts, with a shallow conical roof.
// U is the developed length of the shell rather than world X or Z. Every
// course shares the azimuth of the next so that the long welds line up.
export function reservoir(kit,F,m,light,id,x,z,diameter,h,tint){
  const close=x>-100,r=diameter*.5,n=close?52:36
  const y=base+h,yaw=1.44+(id%4)*.157,dir=id%3===0?-1:1
  const point=(angle,v,off=0)=>[x+(r+off)*Math.sin(angle),base+v,z+(r+off)*Math.cos(angle)]
  const v=(j,h,o=0)=>point(tau*j/n,h,o)
  const tube=(c,p,q,r)=>m.pipe(c,p,q,r,r,6)
  function band(color,lo,hi,inset,outset=inset,pitch=.77,style=4,level=1){
    const slope=(inset-outset)/(hi-lo),s=1/Math.hypot(1,slope)
    const normal=j=>[s*Math.sin(tau*j/n),s*slope,s*Math.cos(tau*j/n)]
    for(let i=0;i<n;i++){
      const j=i+1,A=normal(i),B=normal(j)
      const a=i*tau*r/n,b=j*tau*r/n
      m.face(v(i,lo,inset),v(j,lo,inset),v(j,hi,outset),v(i,hi,outset),
        color,pitch,style,level,[A,B,B,A],[[a,0],[b,0],[b,1],[a,1]])
    }
  }
  const stripe=id%5===3?sea:lead
  band(ash,.005,.59,.54,.52,1.4,3)
  band(oxide,.59,.83,.52,.09,0)
  band(iron,.8,1.13,.095,.081,.8,4,.73)
  const height=h-3.81
  for(let j=0;j<4;j++){
    const lo=1.13+j*height/4,hi=lo+height/4
    band(tint,lo,hi,0,0,close?.63:.9,4,.86+((j+id)%4)*.048)
    band(ash,hi-.074,hi+.024,.048,.046,0,4,.74)
  }
  band(tint,h-2.68,h-2.1,0)
  band(stripe,h-2.1,h-1.39,.02)
  band(tint,h-1.39,h-.27,0)
  band(iron,h-.27,h-.17,.08,.29,0)
  band(ash,h-.17,h+.06,.29,.29,1.09)
  band(lagging,h+.06,h+1.11,.29,-r+1.12,1.49)
  m.pipe(iron,[x,y+.98,z],[x,y+1.47,z],1.16,1.22,16,.49,true)
  m.pipe(zinc,[x,y+1.47,z],[x,y+1.68,z],1.28,1.29,16,0,true)
  for(let i=0;i<n;i+=2){
    const a=v(i,h+.047,.09),b=v(i+2,h+.047,.09)
    tube(iron,a,plus(a,[0,1.15,0]),.053)
    for(const dh of [.57,1.11]){
      if(dh<1&&!close)continue
      tube(dh>1?mustard:iron,plus(a,[0,dh,0]),plus(b,[0,dh,0]),dh>1?.054:.032)
    }
    if(i%6===0){
      const p=v(i,h+.26,-2.1),q=plus(p,[0,1.18,0])
      m.pipe(iron,p,q,.21,.21,7,.75)
      m.pipe(foam,q,plus(q,[0,.19,0]),.38,.18,8,0,true)
    }
  }
  const beacon=v(3,h+.67,-r*.61)
  m.pipe(iron,beacon,plus(beacon,[0,1.79,0]),.39,.25,8,.76,true)
  light(0xff2311,beacon[0],y+2.63,beacon[2],.36,.47,.36,5.2)

  // Circular access stair. Inner and outer stringers, steel landings,
  // regular brackets, independent rail posts and a warm service lamp.
  const start=yaw-dir*.65,arc=dir*(h*1.62/(r+.67))
  const stair=(t,u=0,dh=0)=>point(start+arc*t,.12+t*(h-.06)+dh,u+.919)
  const flights=close?14:9
  for(let i=0;i<flights;i++){
    const a=i/flights,b=(i+1)/flights
    const step=close?5:2
    for(let j=0;j<step;j++){
      const lo=a+(b-a)*j/step,hi=a+(b-a)*(j+1)/step,mid=(lo+hi)*.5
      const at=(t,k)=>stair(t,k,(mid-t)*(h-.06))
      const q=[at(lo,-.59),at(lo,.59),at(hi,.59),at(hi,-.59)]
      if(dir<0)q.reverse()
      m.face(...q,lagging,0)
      m.face(q[0],plus(q[0],[0,-.069,0]),plus(q[1],[0,-.069,0]),q[1],iron,0)
    }
    for(const k of [-.604,.604])m.beam(iron,stair(a,k,-.118),stair(b,k,-.118),.087,.291,1.8)
    tube(zinc,stair(a,.59,-.17),stair(a,.59,1.16),.044)
    tube(mustard,stair(a,.59,1.16),stair(b,.59,1.16),.066)
    tube(iron,stair(a,.59,.61),stair(b,.59,.61),.037)
    if(i%2===0&&i>0){
      m.beam(oxide,stair(a,-.93,-1.27),stair(a,.62,-.23),.142,.164)
      m.beam(iron,stair(a,-.93,-.22),stair(a,.59,-.22),.135,.17)
    }
  }
  const top=stair(1)
  const apex=panel(...top,start+arc)
  F.bar(iron,apex,dir*.71,-.051,-.322,1.54,.124,1.921)
  F.rail(apex(-dir*.017,0,.593),apex(dir*1.48,0,.593),1.8,honey,1.16)
  F.rail(apex(dir*1.48,0,.593),apex(dir*1.48,0,-1.19),1.8,honey,1.16)
  tube(dark,apex(dir*1.325,0,.56),apex(dir*1.325,1.92,.56),.052)
  const lamp=apex(dir*1.325,1.88,.37)
  m.box(dark,lamp[0],lamp[1]+.087,lamp[2],.58,.156,.59)
  light(0xfec580,...lamp,.39,.132,.39,3.2)
  kit.lamp(plus(lamp,[0,-.14,0]),[1,.61,.29],6.2,.43)

  const label=yaw-dir*.288
  F.print((u,v,d)=>point(label+u/r,.68*h+v,.066+d),8+((id*3+1)%4),5.48,1.38,.046,8)
  // Lagged transfer pipes, supports and bends down to the pump manifold.
  for(let j=0;j<3;j++){
    const angle=yaw-dir*(.935+j*.057)
    const off=.353+j*.042,d=h+1.36-j*.28
    const elbow=(p,v)=>point(angle,v,p+off)
    m.route(j===1?lead:lagging,[elbow(2.31,.16),elbow(2.31,1.04),elbow(1.86,1.42),
      elbow(.36,1.42),elbow(0,1.79),elbow(0,d-.42),elbow(-.49,d),elbow(-3.4,d),elbow(-3.4,h+.19)],j===1?.145:.214,8)
    for(const dy of [2.54,h*.56,h-.94]){
      m.pipe(iron,elbow(0,dy),elbow(0,dy+.18),.284,.284,7)
      if(j===1)F.bar(iron,panel(...elbow(0,dy),angle),0,-.015,-.195,2.11,.142,.76)
    }
  }
  if(close){
    const ax=panel(...point(yaw,0),yaw)
    F.bar(oxide,ax,0,.72,.25,1.96,1.42,.68)
    F.bar(foam,ax,0,.85,.61,1.69,1.131,.11)
    for(const k of [-1,1]){
      F.bar(dark,ax,.39*k,1.012,.69,.42,.35,.067)
      tube(lead,ax(.39*k,.655,.67),ax(.39*k,.655,.796),.115)
    }
  }
}

// Cast slabs sit behind the full length of the coping, with independent
// shores. Wet algae, rust streaks and the waterline are shaded in world space.
export function pier(kit,F,x0,x1,z0,z1){
  const east=x0>0,w=x1-x0,d=z1-z0,x=x0+w/2,z=z0+d/2
  const m=kit.plates((east?'East':'West')+' quay / tide wall, coping and moorings')
  const cuts=Math.round(d/16)
  for(let i=0;i<cuts;i++){
    const a=z0+i*d/cuts,b=z0+(i+1)*d/cuts
    m.face([x0,base,a],[x0,base,b],[x1,base,b],[x1,base,a],ash,2.48,3,.48)
  }
  for(const side of [-1,1]){
    const pt=panel(x+side*w/2,base,z,side*Math.PI/2)
    wall(pt,d,east?side<0:side>0)
    const end=panel(x,base,z+side*d/2,side===1?0:Math.PI)
    if(side===1)wall(end,w,true) // The estuary has stonework on the other bank.
    else m.face(end(-w/2,-4.4),end(w/2,-4.4),end(w/2,0),end(-w/2,0),oxide,2.23,3)
  }
  function wall(at,len,detailed){
    const chunks=Math.round(len/9.12),span=len/chunks
    for(let i=0;i<chunks;i++){
      const u=span*(i-chunks*.5)
      const pt=(a,y,r=0)=>at(u+a,y,r)
      m.face(pt(0,-4.4),pt(span,-4.4),pt(span,-.37),pt(0,-.37),ash,detailed?.6:1.67,3)
      const slab=(c,a,y,r,w,h,d,pitch=1.4,mode=0)=>{
        const p=pt(a,y,r)
        m.block(c,p,minus(pt(a+w,y,r),p),[0,h,0],minus(pt(a,y,r+d),p),pitch,mode)
      }
      slab(ash,span/2,-.22,.11,span-.03,.48,.67,1.24,3)
      slab(iron,span/2,-.58,.092,span-.025,.117,.43,0)
      slab(ash,.12,-2.12,.097,.31,3.45,.31,1.14,3)
      if(!detailed)continue
      if(i%6===3){
        for(const s of [-1,1]){
          const p=.493*s+4.34
          m.route(honey,[pt(p,-3.6,.829),pt(p,.34,.829),pt(p,.64,.56),
            pt(p,.64,-.615),pt(p,.078,-.925),pt(p,0,-.925)],.065,6)
        }
        for(let k=0;k<11;k++)slab(iron,4.34,-.32*k,.82,1.01,.071,.1,0)
        slab(white,2.47,-1.89,.045,.236,2.46,.09)
        for(let j=0;j<8;j++)slab(j%2?lead:dark,2.47,-.861-j*.284,.12,.237,.144,.053,0)
      }else{
        const p=span*.493
        slab(iron,p,-1.62,.38,1.31,1.93,.68)
        slab(rubber,p,-1.71,.84,1.87,2.41,.43,.97)
        for(const s of [-1,1]){
          slab(pitch,p+s*.55,-1.71,1.084,.19,2.38,.088,0)
          m.pipe(iron,pt(p+s*.706,-.69,.863),pt(p+s*1.54,-.42,.25),.056,.056,6)
        }
        slab(i%4===1?white:honey,p,-.222,.481,2.02,.33,.117,0)
        slab(oxide,p,.08,-.76,1.01,.14,.95)
        m.pipe(iron,pt(p,.08,-.76),pt(p,.681,-.76),.299,.285,9,.58)
        m.pipe(mustard,pt(p,.62,-.76),pt(p,.811,-.76),.413,.461,9,0,true)
      }
    }
  }
  m.mesh()
}
