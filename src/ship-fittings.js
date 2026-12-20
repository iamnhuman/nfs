import * as T from 'three'
import {plus,minus,mul,mix} from './shipyard.js'

const steel=0x738082
export const white=0xe3e0d2,zinc=0x9da6a2,dark=0x243038,pitch=0x13222d,olive=0x44756c
export const lead=0xae3e24,orange=0xf96417,honey=0xe9a32d,rubber=0x16191b
const tape=0xffedce
const tau=Math.PI*2
export const degrees=x=>x*Math.PI/180
// Attach a local horizontal, vertical and normal axis to any exterior wall.
export function panel(x,y,z,angle=0){
  const s=Math.sin(angle),c=Math.cos(angle)
  return (u,v,r=0)=>[x+c*u+s*r,y+v,z-s*u+c*r]
}
export function frame(pt,w,h,r,depth,steps=3){
  const p=[]
  for(let j=0;j<4;j++){
    const x=(w*.5-r)*(j===0||j===3?1:-1),y=(h*.5-r)*(j<2?1:-1)
    for(let i=0;i<=steps;i++){
      const a=(j+i/steps)*Math.PI*.5
      p.push(pt(x+r*Math.cos(a),y+r*Math.sin(a),depth))
    }
  }
  return p
}
function film(){
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=2048
  const g=canvas.getContext('2d')
  const label=(t,y,size,c,x=512,w=950,font='bold')=>{
    g.fillStyle=c;g.font=font+' '+size+'px Arial,"Hiragino Sans",sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText(t,x,y,w)
  }
  const white='#efe7ce',navy='#172936',black='#132024',gold='#f6bf4a'
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const print=(row,line,sub,bg,ink)=>{
    rect(0,row*256,1024,256,bg)
    label(line,row*256+96,151,ink)
    label(sub,row*256+202,44,ink,512,948)
  }
  print(0,'S  H  I  O  S  A  I','Y O K O H A M A   •   J A P A N',navy,white)
  print(1,'潮   騒   丸','S  H  I  O  S  A  I      M  A  R  U',white,navy)
  print(2,'NO  SMOKING','火 気 厳 禁      •      SAFETY FIRST',white,'#912f25')
  print(3,'RESCUE  01','SHIOSAI   /   32  PERSONS',gold,black)
  print(4,'CAUTION','RESTRICTED   ACCESS',gold,black)
  print(5,'B   12','VENTILATION   •   ENGINE   ROOM',navy,white)
  print(6,'横浜  46','DECK   OFFICE    /    04',white,navy)
  print(7,'MUSTER  B','非常集合場所      ▶', '#166459',white)
  for(let i=0;i<8;i++){
    const y=i*256,x=1024
    const bg=i<4?'#dae0d6':i<6?'#263943':'#f0b324'
    rect(x,y,1024,256,bg)
    const ink=i<4?navy:i<6?white:black
    label(['TK  04','TK  07','TK  12','TK  16','QC  03','QC  07','50  T','SWL  6.5 T'][i],y+111,172,ink,1536,918)
    label(i<4?'東湾燃料    /    NO   OPEN   FLAMES':i<6?'SHIOMI    •    TERMINAL':'MAXIMUM    WORKING    LOAD',y+220,35,ink,1536,894)
  }
  // Tiny edge wear is attached to the enamel, not to the camera.
  let state=917
  const random=()=>((state=Math.imul(16807,state)>>>0)/4294967296)
  for(let j=0;j<11500;j++)rect(random()*2048,random()*2048,1+random()*5,1+random()*3,'#351c1235')
  for(let j=0;j<8;j++)for(const x of [18,1006,1042,2030])for(const y of [18,238]){
    g.beginPath();g.arc(x,y+256*j,5,0,tau);g.fillStyle='#798383';g.fill()
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshStandardMaterial({name:'Screen printed marine plates',map,vertexColors:true,roughness:.64,metalness:.15})
}

export function fittings(kit,parts,windows){
  const labels=kit.plates('Port / builder plates, warning boards and cargo marks',film())
  const small=(c,a,b,r)=>parts.pipe(c,a,b,r,r,6)
  function print(pt,id,w,h,r=.045,steps=1){
    const left=(id<8?0:.5)+.003,y=.125*(7-id%8)+.003,right=left+.494,top=y+.119
    for(let i=0;i<steps;i++){
      const u=w*(i/steps-.5),v=u+w/steps
      const a=left+(right-left)*i/steps,b=left+(right-left)*(i+1)/steps
      labels.face(pt(u,-h/2,r),pt(v,-h/2,r),pt(v,h/2,r),pt(u,h/2,r),0xffffff,0,0,1,null,
        [[a,y],[b,y],[b,top],[a,top]])
    }
  }
  function bar(c,pt,u,y,r,w,h,d,q=1.4){
    const p=pt(u,y,r)
    parts.block(c,p,minus(pt(u+w,y,r),p),[0,h,0],minus(pt(u,y,r+d),p),q)
  }
  function window(pt,w,h,seed,tint,kind=0){
    const R=Math.min(.15,h*.185,w*.185)
    const outer=frame(pt,w+.22,h+.22,R+.087,.018,2)
    const lip=frame(pt,w+.166,h+.166,R+.068,.089,2)
    const seal=frame(pt,w+.087,h+.087,R+.041,.113,2)
    const pane=frame(pt,w,h,R,-.086,2)
    parts.join(zinc,outer,lip,0);parts.join(white,lip,seal,0)
    parts.join(pitch,seal,pane,0)
    // Curved reveals and a real recess. The corners are filled with
    // separate enamel gussets over the rectangular opening.
    const boundary=frame(pt,w+.252,h+.252,.033,.003,2)
    parts.join(white,boundary,outer,0)
    for(let i=0;i<pane.length;i++){
      const k=(i+1)%pane.length
      const corner=i=>[
        .5+((pane[i][0]-pt(0,0,-.086)[0])*(pt(1,0)[0]-pt(0,0)[0])+
              (pane[i][2]-pt(0,0,-.086)[2])*(pt(1,0)[2]-pt(0,0)[2]))/w,
        .5+(pane[i][1]-pt(0,0)[1])/h
      ]
      const center=pt(0,0,-.086)
      windows.face(pane[i],pane[k],center,center,tint,0,kind,seed,null,[corner(i),corner(k),[.5,.5],[.5,.5]])
    }
    bar(white,pt,0,h*.5+.198,.12,w+.34,.049,.255,.67)
    bar(dark,pt,0,h*.5+.165,.14,w+.205,.014,.166,0)
    if(seed>.81)small(zinc,pt(0,-h*.5,.015),pt(0,h*.5,.015),.022)
  }
  // Tapered watertight dogged door. Outer frame, rubber seal, raised panel,
  // hinge knuckles and a four-spoke dogging wheel with a projecting axle.
  function hatch(pt,id=4){
    const q=frame(pt,1.13,2.16,.165,.008)
    const lip=frame(pt,1.058,2.11,.15,.084)
    const gap=frame(pt,.945,2.014,.125,.092)
    const leaf=frame(pt,.91,1.98,.115,.135)
    parts.join(zinc,q,lip,0);parts.join(dark,lip,gap,0);parts.join(white,gap,leaf,0)
    bar(white,pt,0,0,.095,.91,1.94,.079,.27)
    bar(olive,pt,0,-1.113,.127,1.22,.094,.44)
    for(const h of [-.57,.56]){
      small(dark,pt(-.486,h-.139,.135),pt(-.486,h+.14,.135),.053)
      bar(zinc,pt,-.353,h,.162,.308,.086,.054)
    }
    print((x,y,r)=>pt(x,y+.42,r),id,.666,.167,.14)
    const loop=[]
    for(let j=0;j<=12;j++){
      const a=j*tau/12
      loop.push(pt(.136+.194*Math.cos(a),-.137+.194*Math.sin(a),.274))
      if(j%3===0&&j<12)small(dark,pt(.136,-.137,.247),loop[j],.015)
    }
    parts.route(lead,loop,.026,5)
    small(zinc,pt(.136,-.137,.112),pt(.136,-.137,.28),.049)
    bar(white,pt,0,1.11,.18,1.34,.071,.41)
  }
  function vent(pt,w,h,rows){
    bar(pitch,pt,0,0,.052,w,h,.115,.61)
    for(let i=0;i<rows;i++){
      const y=((i+.5)/rows-.5)*h
      bar(zinc,pt,0,y,.169,w-.12,h*.42/rows,.166,0)
    }
    for(const s of [-1,1]){
      bar(white,pt,s*w*.5,0,.128,.084,h+.076,.27,.82)
      bar(white,pt,0,s*h*.5,.128,w+.08,.08,.27,.82)
    }
    if(w>1.5)bar(steel,pt,0,0,.19,.069,h,.18)
  }
  function rail(a,b,step=1.86,top=white,height=1.045){
    const n=Math.max(1,Math.round(Math.hypot(...minus(b,a))/step))
    const point=(t,h)=>plus(mix(a,b,t),[0,h,0])
    for(let i=0;i<=n;i++)small(zinc,point(i/n,0),point(i/n,height),.031)
    for(const h of [.46*height,height])small(h===height?top:zinc,point(0,h),point(1,h),h===height?.041:.023)
  }
  function lifeRing(pt){
    const point=a=>pt(.36*Math.cos(a),.36*Math.sin(a),.168)
    for(let j=0;j<24;j++)small(j%6<2?tape:orange,point(j*tau/24),point((j+1)*tau/24),.082)
    bar(zinc,pt,0,0,0,.116,.94,.094)
    for(const s of [-1,1])bar(dark,pt,s*.25,-.279,.072,.057,.183,.226)
  }
  return {bar,print,window,lifeRing,hatch,vent,rail,finish:()=>labels.mesh()}
}
