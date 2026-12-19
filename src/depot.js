import * as T from 'three'
import {LIGHT,source} from './bake-layout.js'
import {pt,rotation,structure,seeded,panel} from './structure.js'
import {serviceBays} from './workshop.js'

const {lo,hi,side,bay}=LIGHT.hall
const black=0x212529,iron=0x39474b,oxide=0x843829,aqua=0x396762,
  brass=0xb88040,white=0xc6c0a5,alloy=0x949386,ochre=0xe89629
const neutral=[4.75,5.8,6.0],copper=[8.7,2.75,.47],signals=[7.8,.075,.012]

export function hallWeight(x,z) {
  const a=T.MathUtils.smoothstep
  return a(z,lo-8,lo+7)*(1-a(z,hi-7,hi+8))*(1-a(Math.abs(x),side-1,side+4))
}

function directory(){
  return panel(1536,208,(c,w,h)=>{
    c.fillStyle='#152e33';c.fillRect(0,0,w,h)
    c.strokeStyle='#bcc3ae';c.lineWidth=4;c.strokeRect(9,9,w-18,h-18)
    c.fillStyle='#f8ab47';c.fillRect(16,16,202,176)
    c.fillStyle='#132630';c.font='900 161px Arial';c.fillText('07',26,161)
    c.fillStyle='#ecebdd';c.font='700 93px sans-serif';c.fillText('東湾埠頭  荷役上屋',290,106)
    c.font='bold 47px Arial';c.fillText('E A S T   P I E R     /     T R A N S I T   S H E D',298,170)
    c.fillStyle='#f8ab47';c.fillRect(1216,29,4,151)
    c.textAlign='center';c.font='900 93px Arial';c.fillText('↑  ↑',1375,145)
  },.32)
}

function notice(){
  return panel(512,768,(c,w,h)=>{
    c.fillStyle='#e1dfbf';c.fillRect(0,0,w,h)
    c.fillStyle='#c1331c';c.fillRect(12,12,w-24,144)
    c.fillStyle='#fff';c.font='900 90px sans-serif';c.textAlign='center';c.fillText('火気厳禁',256,114)
    c.strokeStyle='#ac301c';c.lineWidth=30;c.beginPath();c.arc(256,383,169,0,Math.PI*2);c.stroke()
    c.fillStyle='#25282e'
    c.beginPath();c.moveTo(252,234);c.bezierCurveTo(385,347,211,340,349,346)
    c.bezierCurveTo(375,583,100,539,171,364);c.bezierCurveTo(175,433,247,339,252,234);c.fill()
    c.beginPath();c.moveTo(130,261);c.lineTo(381,498);c.stroke()
    c.font='bold 37px Arial';c.fillText('NO OPEN FLAMES',256,644)
    c.font='bold 39px sans-serif';c.fillText('関係者以外立入禁止',256,712)
    const r=seeded(127)
    for(let i=0;i<6500;i++){
      c.fillStyle=i%5?'#3e30211f':'#ddd7c24b';c.fillRect(w*r(),h*r(),r()*6,r()*5)
    }
  },.08)
}

// A pre-war bonded shed reused as a street circuit. Thirteen riveted steel
// portals, side-lit trusses, a travelling crane and a narrow maintenance deck.
export function addDepot(scene,maps){
  const depot=new T.Group()
  depot.name='East Pier • Transit Shed 07'
  const parts=structure(depot,'Transit shed')
  const {block:b,strut,run,commit}=parts
  const r=seeded(1248)
  const standard=(name,roughness,metalness)=>new T.MeshStandardMaterial({name,roughness,metalness})
  const steel=standard('Oxidized metal',.59,.48)
  const surface=standard('Painted concrete',.85,.01)
  const glass=standard('Glazing',.21,.38)
  Object.assign(glass,{transparent:true,opacity:.24,depthWrite:false})
  const lit=new T.MeshBasicMaterial({name:'Luminous tubes'})
  const label=directory(),warning=notice()
  const board=panel(512,192,(c,w,h)=>{
    c.fillStyle='#1c191a';c.fillRect(0,0,w,h)
    c.strokeStyle='#eda23d';c.lineWidth=6;c.strokeRect(12,12,w-24,h-24)
    c.fillStyle='#efa538';c.font='bold 117px Arial';c.textAlign='center';c.fillText('12.5 t',256,134)
  },.13)
  // Tileable wear on the structural profile is sampled in world space in GLSL.
  steel.userData.wear='paint'
  surface.userData.wear='masonry'
  steel.userData.lightChart=surface.userData.lightChart='hall'
  for(const s of [-1,1]){
    const x=side*s
    const yTurn=rotation(0,-s*Math.PI/2,0)
    const beam=(a,end,w,d=0,cast=false,c=iron)=>strut(steel,c,a,end,w,d,cast)
    const plate=(c,x,y,z,w,h,d,q,cast=false)=>b(steel,c,x,y,z,w,h,d,q,cast)
    // Quay foundation, concrete skirting with old paint, roof clerestory.
    b(surface,0x686c66,s*12.13,-.55,154,3.38,1.04,104)
    b(surface,0x716958,x+s*.21,1.04,154,.42,2.08,104)
    b(surface,0xb5ad96,x+s*.21,11.33,154,.42,1.66,104)
    b(surface,0x304e51,x-s*.03,.93,154,.045,1.51,104)
    plate(ochre,x-s*.062,1.78,154,.024,.073,104)
    plate(black,x-s*.045,2.12,154,.33,.115,104)
    // Central ridge at 16.5m. Steel purlins stand proud of the fascia.
    const slope=rotation(0,0,-s*Math.atan2(4.7,13.6))
    for(let k=0;k<10;k++){
      const f=(k+.5)/10
      b(steel,k%3?0x51534f:0x564e43,s*(1-f)*13.6,11.967+4.7*f,154,1.466,.15,104,slope)
      plate(iron,s*(1-f)*13.6,11.74+4.7*f,154,.19,.19,104,slope,true)
    }
    b(steel,black,x-s*.08,10.49,154,.42,.26,104)
    b(steel,aqua,x-s*.41,8.58,154,.74,.32,104)
    plate(brass,x-s*.91,8.53,154,.34,.055,104)
    for(let z=lo;z<=hi;z+=bay){
      // I-section uprights with cleats, base pads and flange bolts.
      const u=x-s*.53
      b(steel,iron,u,5.94,z,1.04,11.88,.16)
      for(const dx of [-.52,.52]){
        b(steel,aqua,u+dx,5.83,z,.097,11.66,.58)
        plate(0x56655b,u+dx-s*.055,5.67,z,.05,11.24,.05)
      }
      b(surface,0x898574,u,.448,z,1.58,.895,1.34)
      plate(oxide,u,.927,z,1.38,.134,.98)
      for(const y of [1.3,5.36,8.49,11.17]){
        plate(0x46524d,u-s*.615,y,z,.11,.62,.59)
        for(const dz of [-.196,.196])for(const dy of [-.176,.176])
          plate(alloy,u-s*.691,y+dy,z+dz,.07,.058,.058)
      }
      const foot=pt(x-s*.83,8.9,z)
      beam(foot,pt(s*8.98,11.68,z),.31,.31,true)
      beam(pt(x,11.68,z),pt(0,16.38,z),.35,.38,true)
      beam(pt(x,11.56,z),pt(0,11.56,z),.23,.22,true)
      for(let j=0;j<9;j++){
        const link=n=>pt(s*(side-n*1.51),n%2?11.5+.517*n:11.58,z)
        beam(link(j),link(j+1),.13,.14,true)
        if(j%2)beam(link(j),pt(link(j).x,11.64,z),.068,.074,true)
      }
      if(z===hi)break
      const mid=z+4, isDoor=s<0 && [118,134,166,182].includes(z)
      // Window transoms and mullions cast shadows across the actual road.
      const sill=isDoor?6.62:2.18
      for(let m=1;m<7;m++)b(steel,iron,x,(10.48+sill)/2,z+m*bay/7,.14,10.48-sill,.069)
      for(let m=1;m<=5;m++)if(2.18+1.385*m>=sill)
        b(steel,iron,x,2.18+1.385*m,mid,.14,.064,8)
      if(isDoor){
        b(steel,0x827562,x+s*.09,4.35,mid,.22,4.51,7.86)
        for(let j=0;j<25;j++)plate(0x413e38,x-s*.043,2.24+.175*j,mid,.058,.043,7.72)
        plate(oxide,x-s*.07,6.6,mid,.42,.43,7.84)
      }
      for(let n=0;n<7;n++)for(let m=0;m<6;m++){
        const y=2.873+1.385*m
        if(y<sill||r()<.26)continue
        const a=r()
        b(glass,a<.25?0x93ada6:a<.7?0x789292:0xc5cdab,x+s*.075,y,z+(n+.5)*bay/7,.022,1.318,1.08,undefined,false)
      }
      if(z%24===6){
        beam(pt(x-s*.1,2.18,z),pt(x-s*.1,10.43,z+8),.096,.09,true)
        beam(pt(x-s*.1,2.18,z+8),pt(x-s*.1,10.43,z),.096,.09,true)
      }
      if((z-lo)%16===0){
        b(warning,0xffffff,u-s*.73,3.6,z,.644,.967,.027,yTurn,false)
        plate(iron,u-s*.94,5.66,z,.57,.16,1.38)
        b(lit,copper,u-s*1.176,5.54,z,.195,.124,1.174,undefined,false)
        source(scene,[u-s*1.198,5.39,z],[1,.414,.108],31,.61,[-s*.65,-1,0])
      }
      // Aged parallel steam mains with couplings, risers and conduit.
      for(let n=0;n<3;n++){
        const y=2.53+.313*n
        beam(pt(x-s*1.23,y,z),pt(x-s*1.23,y,z+bay),.153-.03*n,0,true,[oxide,black,alloy][n])
        for(const off of [.42,4,7.38])beam(pt(x-s*1.23,y,z+off),pt(x-s*1.23,y,z+off+.083),.218-.03*n,0,false,brass)
      }
      if(r()<.42){
        const dx=x-s*1.34
        run(steel,oxide,[pt(dx,2.52,z+.6),pt(dx,2.79,z+.3),pt(dx,6.36,z+.3),pt(dx,6.65,z+1),
          pt(dx,6.65,z+6.76),pt(dx,6.27,z+7.15),pt(dx,2.55,z+7.15)],.118)
        plate(black,dx,4.65,z+.3,.45,.77,.62)
        b(lit,signals,dx-s*.233,4.82,z+.3,.018,.032,.273,undefined,false)
      }
      for(let k=0;k<2;k++){
        const wire=[]
        const slack=.33+r()*.8
        for(let i=0;i<=8;i++)wire.push(pt(x-s*(1.46+k*.11),7.74-slack*Math.sin(i/8*Math.PI),z+i))
        run(steel,black,wire,.048)
      }
      for(const d of [-2,2]){
        const cx=s*6.88,cz=mid+d
        const dead=r()<.13
        beam(pt(cx,11.59,cz),pt(cx,9.39,cz),.049)
        plate(iron,cx,9.39,cz,.44,.17,2.77,undefined,true)
        b(lit,dead?0x575c5c:neutral,cx,9.276,cz,.33,.077,2.56,undefined,false)
        if(!dead)source(scene,[cx,9.125,cz],[.56,.787,1],26,1.24)
      }
      // Raised catwalk outside lane clearance. Orange edge and rail.
      plate(iron,s*11.97,7.145,mid,2.11,.119,8,undefined,true)
      plate(0x9e4e24,s*10.93,7.23,mid,.074,.173,8)
      for(const y of [7.77,8.3])beam(pt(10.91*s,y,z),pt(10.91*s,y,z+8),.058,0,false,ochre)
      for(let j=0;j<4;j++)plate(0xbd7335,s*10.91,7.78,z+j*2,.063,1.12,.067)
    }
    for(let j=0;j<8;j++){
      const z=lo+4+j*13
      b(surface,0x665e5a,s*12,-4.4,z,2.12,8.65,2.22)
    }
  }
  // Two heavy bridge cranes spanning the road.
  for(const z of [126,178]){
    for(const dz of [-1.27,1.27]){
      b(steel,0xb34f21,0,9.34,z+dz,25.73,1.174,.47)
      for(const y of [8.74,9.93])b(steel,0xdb7929,0,y,z+dz,25.97,.131,.74)
      for(let j=-12;j<=12;j++)b(steel,0x873714,j,9.34,z+dz,.072,1.06,.69,undefined,false)
    }
    const cart=z===126?-7.64:9.06
    b(steel,0x503829,cart,10.19,z,3.76,.92,3.56)
    b(steel,0xe49532,cart,8.426,z,2.45,.56,2.66)
    for(const s of [-1,1]){
      strut(steel,black,pt(cart+s*.33,8.3,z),pt(cart+s*.21,6.81,z),.056)
      b(lit,signals,cart+s*.98,8.11,z+1.22,.143,.113,.143,undefined,false)
    }
    b(steel,ochre,cart,6.71,z,.79,.6,.55)
    b(board,0xffffff,cart,9.38,z+1.67,2.41,.92,.043,undefined,false)
  }
  b(label,0xffffff,-.32,8.1,180,11.78,1.589,.115)
  for(const x of [-5,0,5]){
    b(steel,black,x,8.41,179.68,.113,1.94,.077)
    b(lit,neutral,x,8.964,180.106,1.2,.055,.095,undefined,false)
  }
  serviceBays(scene,depot,parts,steel,lit)
  commit()
  scene.add(depot)
  return depot
}
