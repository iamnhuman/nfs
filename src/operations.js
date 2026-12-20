import * as T from 'three'
import {plus,mix} from './shipyard.js'
import {panel,white,dark,zinc,honey,lead,pitch} from './ship-fittings.js'
import {seeded} from './structure.js'

const tau=2*Math.PI
const green=0x226674,navy=0x213e4b,iron=0x566064
const yellow=[1,.55,.22],blue=[.53,.77,1]

// Give the side elevations the same light and depth as their gables. Each
// opening has its own reveal, far wall, occluded return and reflection normal.
export function operations(kit,F,glass){
  const s=kit.plates('Terminals / suspended cabs, motor houses and freight doors')
  const random=seeded(4725)
  const lintel=(p,w,h,n,lit,type=3)=>{
    const y=h*.5,u=w*.5
    F.bar(navy,p,0,0,.082,w+.29,h+.217,.19,.83)
    for(const side of [-1,1]){
      F.bar(iron,p,0,y*side,.228,w+.206,.094,.249,0)
      F.bar(zinc,p,u*side,0,.224,.116,h,.137,0)
    }
    for(let i=0;i<n;i++){
      const a=i*w/n-u,b=(i+1)*w/n-u
      const f=(lit?.93:.19)*(.69+.58*random()),tone=random()<.6?blue:yellow
      glass.face(p(a,-y,.193),p(b,-y,.193),p(b,y,.193),p(a,y,.193),tone.map(c=>c*f),0,type,random())
      if(i>0)F.bar(zinc,p,a,0,.239,.083,h,.093,0)
    }
  }
  function freight(edge,z,side,roof,lit,bay){
    const actor=panel(edge,0,z,side*Math.PI/2)
    lintel((u,y,r)=>actor(u,y+roof-3.22,r),8.29,1.878,4,lit)
    const p=(u,y,r)=>actor(u,y-4.5,r)
    for(const k of [-1,1]){
      F.bar(navy,p,k*3.35,2.52,.199,.237,5.09,.32,1.83)
      F.bar(honey,p,k*3.35,.85,.415,.32,1.53,.32,0)
      F.bar(iron,p,k*3.35,1.07,.591,.33,.34,.061,0)
      s.beam(iron,p(k*2.82,6.18,.05),p(k*2.82,5.62,.867),.076,.091,0)
    }
    F.bar(iron,p,0,5.62,.49,7.43,.152,1.05,1.48)
    F.bar(white,p,0,5.614,1.037,7.49,.251,.08,1.16)
    if(bay%3===1){
      F.print((a,b,r)=>p(a,b+4.37,r),bay%2?14:15,2.206,.545,.237)
      kit.lamp(p(0,4.96,.77),yellow,14.8,1.9)
    }
    if((bay+1)%3===0){
      const u=3.84
      s.route(zinc,[p(u,.08,1.05),p(u,.775,.481),p(u,roof+2.69,.481),p(u,roof+3.29,.739)],.122)
      for(const y of [1.135,3.65,7.02,roof+2.66])F.bar(navy,p,u,y,.275,.28,.117,.57,0)
    }
  }
  function crane(z,x,y,light){
    for(const dir of [-1,1]){
      const p=panel(110,y+6.44,z+dir*4.45,dir>0?0:Math.PI)
      lintel(p,15.63,1.51,7,true)
      F.vent((a,h,r)=>p(a+4.85,h-2.11,r),3.76,1.37,6)
      F.print((a,h,r)=>p(a-1.46,h-2.19,r),z>65?13:12,7.2,1.82,.132)
      const q=panel(74,y-7.15,z+dir*5.91,-Math.PI/2)
      F.bar(lead,q,0,0,1.01,3.04,1.165,.24,.53)
      F.print(q,z>65?13:12,2.96,.83,1.15)
    }
    const end=panel(101.5,y+5.93,z,-Math.PI/2)
    F.vent(end,4.46,2.36,9)
    F.hatch((a,h,r)=>end(a+3.214,h-1.83,r),5)
    s.box(iron,100.96,y+2.803,z,1.47,.217,9.87,.93)
    F.rail(end(-4.84,-3.02,1.184),end(4.84,-3.02,1.184),1.93,honey)
    // The cab wraps below the trolley. It has a slanted lower windscreen
    // and an overhanging canopy. No light-box occupies its centre.
    const cy=y-3.58,cz=z+5.64
    const at=(u,v,w)=>[x+u,cy+v,cz+w]
    s.box(white,x,cy-1.233,cz,3.67,.623,3.22,.45)
    s.box(honey,x,cy-1.547,cz,3.78,.12,3.33,.64)
    s.box(white,x,cy+1.393,cz,4.08,.556,3.83,.54)
    for(const k of [-1,1]){
      s.beam(navy,at(k*1.742,-1.34,-1.57),at(k*1.875,1.367,-1.733),.119,.124)
      s.beam(navy,at(k*1.742,-1.34,1.57),at(k*1.875,1.367,1.733),.119,.124)
      const a=panel(x+k*1.775,cy,cz,k*Math.PI/2)
      const b=panel(x,cy,cz+k*1.618,k===1?0:Math.PI)
      for(const p of [a,b]){
        const w=p===a?1.608:1.77
        const bottom=i=>p(w*i,-.99,.011),top=i=>p((w+.152)*i,1.21,.122)
        for(let j=0;j<3;j++){
          const u=j*2/3-1,v=(j+1)*2/3-1
          glass.face(bottom(u),bottom(v),top(v),top(u),j===1?[.466,.61,.795]:[.32,.55,.77],0,1,random())
          if(j>0)s.beam(navy,bottom(u),top(u),.107,.103,.89)
        }
        s.beam(iron,top(-1),top(1),.114,.144)
        s.beam(iron,bottom(-1),bottom(1),.114,.121)
        if(p===a)s.pipe(pitch,mix(bottom(.21),top(0),.88),mix(bottom(-.64),top(-.55),.1),.037)
      }
    }
    const lightPos=at(-1.27,-1.66,-.89)
    light(0xffddb3,...lightPos,.72,.154,.61,3)
    kit.lamp(plus(lightPos,[0,-.14,0]),[1,.82,.6],15,.87)
    F.print(panel(x,cy-1.233,cz+1.61),15,1.774,.442,.082)
    F.bar(navy,end,-3.31,1,.32,1.11,1.42,.48)
    F.vent((a,b,r)=>end(a-3.31,b+1,r+.56),1.01,1.267,5)
  }
  function platform(center,edge,side){
    lintel(panel(center,14.92,edge+side*.072,side>0?0:Math.PI),4.25,3.058,3,true,2)
  }
  function terminus(group,end,light){
    const front=panel(end+.9,15.75,5,Math.PI/2)
    const grid=(c,u,y,r,w,h,d)=>F.bar(c,front,u,y,r,w,h,d,.91)
    grid(navy,0,0,.146,12.22,3.16,.33)
    grid(green,0,-1.79,.227,12.9,.35,.56)
    grid(dark,0,1.79,.415,12.94,.26,1.13)
    for(let j=-6;j<=6;j++){
      const u=j*.763
      grid(zinc,u,2.473,.089,.088,1.11,.178)
    }
    for(const k of [-1,1]){
      const u=k*7.37
      F.vent((a,b,r)=>front(a+u,b+.41,r),1.81,2.26,9)
      grid(iron,k*8.61,-.7,.164,.304,6.821,.385)
      grid(green,u,-2.529,.075,2.13,3.36,.158)
      for(let j=-1;j<=1;j++){
        const l=front(4.18*k+1.518*j,1.587,.661)
        light(0xe1f3ff,...l,.17,.112,1.21,1.36)
      }
      s.pipe(zinc,front(k*8.26,2.927,.276),front(k*8.26,-4.663,.276),.133)
      F.rail(front(k*8.33,-2.936,.743),front(k*1.16,-2.936,.743),1.73,zinc,1.014)
      grid(iron,k*4.673,-3.016,.578,7.52,.162,1.18)
      for(let j=1;j<=4;j++){
        grid(dark,k*j*1.78,-3.167,.527,.183,.28,1.238)
        s.beam(zinc,front(k*j*1.78,-4.23),front(k*j*1.78,-3.147,1.12),.104,.16)
      }
      kit.lamp(front(k*4.21,1.41,.708),blue,8.95,1.22,[-.6,-1,0])
    }
    F.vent((a,b,r)=>front(a,b+2.54,r+.14),7.36,.977,5)
    const g=document.createElement('canvas')
    g.width=1536;g.height=384
    const c=g.getContext('2d')
    c.fillStyle='#ecebe2';c.fillRect(0,0,1536,384)
    c.fillStyle='#124759';c.fillRect(0,240,1536,75)
    c.fillStyle='#1e8087';c.fillRect(0,238,1536,9)
    c.fillStyle='#123541';c.textAlign='center'
    const text=(t,x,y,size,bold=700)=>{c.font=bold+' '+size+'px "Hiragino Sans","Yu Gothic",sans-serif';c.fillText(t,x,y)}
    text('湾 岸 ふ 頭',768,150,146,900)
    text('わ ん が ん ふ と う',768,209,46)
    c.fillStyle='#edf5f1'
    text('Wangan-futo',768,302,63,800)
    text('本  牧',174,297,46);text('新  港',1362,297,46)
    for(const k of [-1,1]){
      c.save();c.translate(768+k*680,279);c.scale(k,1);c.beginPath()
      c.moveTo(-21,-23);c.lineTo(21,0);c.lineTo(-21,23);c.lineTo(-11,0);c.fill();c.restore()
    }
    c.fillStyle='#193541'
    text('Honmoku',172,363,34);text('Shinko',1362,363,34)
    c.lineWidth=15;c.strokeStyle='#278186';c.beginPath();c.arc(154,120,91,0,tau);c.stroke()
    text('B',154,102,50,900);text('06',154,180,81,900)
    c.fillStyle='#277d81';c.fillRect(1268,69,186,86)
    c.fillStyle='#eaf4ed';text('港  線',1361,132,53,800)
    const map=new T.CanvasTexture(g);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    const sign=new T.Mesh(new T.PlaneGeometry(12,3),new T.MeshStandardMaterial({
      map,roughness:.46,metalness:.11,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.35
    }))
    sign.name='Station sign'
    sign.rotation.y=Math.PI/2
    sign.position.fromArray(front(0,0,.335))
    group.add(sign)
  }
  return {freight,crane,platform,terminus,finish:()=>s.mesh()}
}
