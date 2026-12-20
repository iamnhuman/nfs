import * as T from 'three'
import {patina} from './bridge-materials.js'
import {panel,pt} from './structure.js'

// A repeated prefabricated steel portal. Small pieces share the highway's
// instance buffers. The clearances and the positions of the stays are real,
// so their shadows also land in the baked, reflected and rear camera views.
function pierPlate(id){
  return panel(384,768,(g,w,h)=>{
    g.fillStyle='#1d3036';g.fillRect(0,0,w,h)
    g.strokeStyle='#bcbeb0';g.lineWidth=7;g.strokeRect(12,12,w-24,h-24)
    g.textAlign='center'
    g.fillStyle='#dece9c';g.font='900 57px sans-serif';g.fillText('東湾大橋',192,97)
    g.fillRect(44,135,296,7)
    g.fillStyle='#e9e3cc';g.font='900 230px Arial';g.fillText('P'+id,192,392,321)
    g.fillStyle='#ec6e32';g.fillRect(19,456,346,103)
    g.fillStyle='#27272a';g.font='900 58px Arial';g.fillText('12.0 m',192,530)
    g.fillStyle='#becccc';g.font='bold 34px Arial';g.fillText('EAST BAY   /   03',192,634)
    for(let j=0;j<12;j++)g.fillRect(49+j*24,680,12,j%5?30:48)
    for(const x of [28,w-28])for(const y of [28,h-28]){
      g.fillStyle='#687570';g.beginPath();g.arc(x,y,9,0,2*Math.PI);g.fill()
    }
  },.09)
}

export function bridgeHardware(parts,maps,{steel,dark,rust,warm}){
  const {box,beam}=parts
  const coated=patina(new T.MeshStandardMaterial({name:'Marine enamel',color:0x497a81,roughness:.58,metalness:.32}),maps.bridge,1)
  const black=new T.MeshStandardMaterial({name:'Rubber bellows',color:0x202326,roughness:.76})
  const brass=new T.MeshStandardMaterial({name:'Weathered safety yellow',color:0xb7782c,roughness:.64,metalness:.23})
  const plates=[pierPlate(1),pierPlate(2)]
  const cableBed=(side,z)=>{
    const x=side*11.65
    // Concrete edge of the deck, inspection chase and longitudinal piping.
    box(coated,pt(x,-.31,z),1.54,.71,107,0,true)
    for(const y of [-.593,.028])box(steel,pt(x,y,z),1.71,.094,107)
    for(const k of [1,-1]){
      const a=x+side*(.71+k*.072)
      beam(k===1?rust:dark,pt(a,.19,z-53.5),pt(a,.19,z+53.5),.122)
    }
    for(let i=-15;i<15;i++){
      const t=z+(i+.5)*107/30
      beam(dark,pt(side*10.83,-1.51,t),pt(side*12.38,-.23,t),.28,false,.21)
      box(dark,pt(x+.725*side,.13,t),.49,.34,.134)
    }
  }
  function portal(z,id){
    // Long transverse inspection gallery with rolled edges and drainage.
    for(const sign of [1,-1]){
      const face=z+sign*1.98
      const at=(x,y,off=0)=>pt(x,y,face+off*sign)
      for(const y of [12.55,13.49]){
        box(coated,at(0,y),24.38,.175,.529,0,true)
        box(steel,at(0,y-.087),24.48,.05,.613)
      }
      for(let i=-6;i<=6;i++){
        const x=i*1.98
        box(dark,at(x,13.02),.148,1.18,.24)
        box(coated,at(x,12.596,.225),.366,.343,.168)
        if(i<6)beam(coated,at(x,12.58),at(x+1.98,13.47),.117,true,.121)
      }
      // The top channel catches a thin strip of rim light under the railing.
      box(dark,at(0,13.59,.51),24.06,.095,1.44)
      for(const y of [14.08,14.62])beam(y<14.5?steel:brass,at(-12,y,1.14),at(12,y,1.14),.066)
      for(let x=-12;x<=12;x+=1.5)box(steel,at(x,14.1,1.14),.061,1.11,.061)
      for(let x=-9;x<=9;x+=6){
        box(dark,at(x,12.429,.12),1.43,.153,.321)
        box(warm,at(x,12.329,.174),1.19,.065,.219)
        box(steel,at(x,12.41,-.23),.122,.21,.675)
      }
    }
    for(let i=-5;i<=5;i++)box(dark,pt(i*1.98,13.311,z),.16,.457,3.94,0,true)
    for(const s of [-1,1]){
      const leg=(x,y,off=0)=>pt(x*s,y,z+off)
      cableBed(s,z)
      // Steel plinth, elastomeric bearing, casting seams and post-tension rods.
      box(dark,leg(13,.275),2.68,.55,4.114,0,true)
      box(coated,leg(13,.799),2.535,.502,4.003)
      for(const y of [1.074,5.86,11.61]){
        box(steel,leg(13,y),2.42,.143,3.88)
        box(dark,leg(13,y+.094),2.371,.066,3.836)
      }
      for(const dir of [-1,1]){
        const side=dir*1.948
        box(coated,leg(12.19,7.24,side),.31,12.56,.241,0,true)
        box(rust,leg(13.88,7.24,side),.194,12.55,.211)
        for(let j=0;j<5;j++){
          box(rust,leg(12.18,1.57+j*.79,side+.14*dir),.325,.34,.068)
        }
        for(let j=0;j<8;j++){
          box(steel,leg(12.19,1.49+1.51*j,side+dir*.134),.38,.13,.094)
        }
        box(dark,leg(13.023,6.52,dir*1.949),1.396,2.633,.163)
        box(plates[id],leg(13.023,6.52,dir*2.048),1.317,2.551,.062,dir===1?0:Math.PI)
      }
      // Utility access ladder on the roadway side. A guarded landing
      // connects it to the main service gallery.
      for(const offset of [-.315,.315]){
        beam(steel,leg(11.648,.46,offset),leg(11.648,14.27,offset),.082)
        beam(dark,leg(11.743,1.12,offset+1.124),leg(11.743,12.56,offset+1.124),.17)
      }
      for(let i=0;i<38;i++)beam(steel,leg(11.651,1.01+i*.34,-.312),leg(11.651,1.01+i*.34,.312),.045)
      for(let i=0;i<6;i++){
        const y=1.327+i*2.12
        for(const dx of [-.314,.314])box(dark,leg(11.764,y,dx),.339,.13,.13)
        box(coated,leg(11.754,y,1.1),.32,.149,1.18)
      }
      box(coated,leg(11.36,10.668),1.3,.228,3.09,0,true)
      for(const end of [-1,1]){
        beam(coated,leg(11.84,9.31,end*1.37),leg(10.87,10.57,end*1.37),.144,true,.12)
        box(brass,leg(10.831,11.16,end*1.402),.091,1.12,.091)
        for(const y of [11.25,11.69])beam(brass,leg(10.83,y,end*1.402),leg(11.96,y,end*1.402),.071)
      }
      for(const y of [11.25,11.69])beam(brass,leg(10.83,y,-1.402),leg(10.83,y,1.402),.071)
      // Bronze saddle plates along the high fork and roof aerials.
      for(let k=0;k<5;k++){
        const y=19.17+7.1*k,x=13-(y-13)*10.9/41
        box(coated,leg(x,y),2.58,.42,3.99,0,true)
        box(steel,leg(x,y+.26),2.44,.113,3.895)
      }
      box(dark,leg(2.1,55.78),2.57,.206,3.87)
      beam(steel,leg(1.36,55.75),leg(1.36,59.73),.144)
    }
  }
  function anchor(base,top,lit){
    const axis=top.clone().sub(base),length=axis.length()
    const point=f=>base.clone().addScaledVector(axis,f)
    const ring=(mat,t,d,h)=>beam(mat,point(t-h/(2*length)),point(t+h/(2*length)),d)
    // Anchor plates and conical ferrules. Rings follow the actual stay
    // direction, so their height and pitch vary along the deck.
    box(coated,pt(base.x,.23,base.z),.962,.31,1.029,0,true)
    box(dark,pt(base.x,.407,base.z),.847,.089,.912)
    ring(black,.019,.585,.84)
    ring(steel,.027,.669,.16)
    ring(coated,.038,.471,.444)
    ring(dark,.045,.516,.108)
    ring(rust,.053,.327,.29)
    ring(black,.077,.323,.17)
    ring(steel,.085,.344,.132)
    if(lit)ring(dark,.091,.198,.307)
    for(const side of [-1,1])for(const dz of [-1,1])
      box(steel,pt(base.x+side*.352,.491,base.z+.37*dz),.102,.093,.106)
  }
  return {portal,anchor}
}
