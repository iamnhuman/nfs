import * as T from 'three'
import {source} from './bake-layout.js'
import {gondolas} from './gondola.js'
import {rimLighting,harbourClock,wheelCoat} from './wheel-light.js'
import {patina} from './bridge-materials.js'
import {structure,pt,panel} from './structure.js'

// Original north-quay landmark. Positive local Z faces the approach to the
// first hairpin. The wheel and the suspended cars have separate transforms.
const radius=36, count=36, step=2*Math.PI/count
const sides=[1,-1],red=0xb93828,ink=0x272f33,silver=0xc3c5c4,blue=0x365763
const ivory=0xded4ba,orange=0xcf6234,steelGrey=0x777f89,alum=0xa7b4ba
const amber=[3.67,1.16,.28],cool=[.33,1.77,2.74]
const cycle=560
export const wheelLocation={x:-346,z:-229,y:36,heading:1.08,radius,count,cycle}

function pierSign(){
  return panel(1536,256,(g,w,h)=>{
    g.fillStyle='#18363b';g.fillRect(0,0,w,h)
    g.strokeStyle='#c3c4a7';g.lineWidth=6;g.strokeRect(13,13,w-26,h-26)
    g.textAlign='center';g.font='900 118px sans-serif';g.fillStyle='#f0d19f'
    g.fillText('東 湾 観 覧 車',768,140,980)
    g.font='bold 41px sans-serif';g.fillStyle='#c3d8c9'
    g.fillText('H  A  R  B  O  U  R     •     W  H  E  E  L',768,209,1210)
    for(const cx of [132,w-132]){
      g.beginPath();g.arc(cx,128,72,0,2*Math.PI);g.stroke()
      for(let i=0;i<12;i++){
        g.beginPath();g.moveTo(cx,128);g.lineTo(cx+72*Math.cos(i*Math.PI/6),128+72*Math.sin(i*Math.PI/6));g.stroke()
      }
    }
  },.71)
}

export function addObservatory(scene,maps,weather){
  const {x,y,z,heading}=wheelLocation
  const base=new T.Group()
  base.name='North quay / observation wheel'
  base.position.set(x,y,z)
  base.rotation.y=heading
  const wheel=new T.Group()
  wheel.name='Driven rim'
  base.add(wheel)
  const fixed=structure(base,'Passenger pier'),rim=structure(wheel,'Ferris wheel')
  const frame=wheelCoat(weather)
  const hull=patina(new T.MeshStandardMaterial({name:'Station',roughness:.65,metalness:.25}),maps.bridge,1)
  const lamp=new T.MeshBasicMaterial({name:'Rim lamps'})
  const axle=(r,a,z=0)=>pt(Math.sin(a)*r,-Math.cos(a)*r,z)
  const plinth=-39.49
  const box=(c,x,y,z,w,h,d,mat=frame,shadow=false)=>fixed.block(mat,c,x,y,z,w,h,d,undefined,shadow)
  const beam=(c,a,b,w,cast=false)=>fixed.strut(frame,c,a,b,w,0,cast)

  // The deck is above harbour water and is carried on paired concrete piles.
  box(blue,0,plinth-1.2,0,58.4,2.4,32.65,hull,true)
  // A footbridge runs out from the old seawall to the boarding pier.
  box(blue,51.44,plinth-.755,-3,44.48,1.11,6.51,hull,true)
  for(const v of [-6.12,.12]){
    box(ink,51.45,plinth+.843,v,44.5,.139,.132)
    box(silver,51.45,plinth+.397,v,44.5,.095,.098)
    for(let i=0;i<13;i++){
      const u=29.2+i*3.69
      box(ink,u,plinth+.31,v,.127,1.24,.127)
      if(i%3===1){
        beam(ink,pt(u,plinth-5.31,v),pt(u,plinth-.766,v),1.1)
        box(blue,u,plinth+1.99,v,.22,4.38,.22)
        box(amber,u,plinth+4.27,v,.75,.343,.434,lamp)
      }
    }
  }
  for(let j=-4;j<=4;j++)for(const side of sides){
    const p=side*15.4
    beam(ink,pt(j*6.9,plinth-5.32,p),pt(j*6.9,plinth+.88,p),1.98)
    box(silver,j*6.9,plinth+1.2,p,.079,2.27,.091)
    if(j<4)box(amber,j*6.9+3.45,plinth+.64,p,5.57,.136,.171,lamp)
  }
  base.updateMatrix()
  const localLight=(p,axis,color,watts,size)=>
    source(scene,p.applyMatrix4(base.matrix).toArray(),color,watts,size,axis.transformDirection(base.matrix).toArray())
  for(const s of sides){
    box(ink,0,plinth+1.35,s*15.4,55.72,.081,.09)
    box(blue,0,plinth+1.53,s*8.7,24.8,3.06,5.23,hull,true)
    box(ink,0,plinth+3.79,s*8.7,25.4,.381,6.09)
    box(red,0,plinth+4.113,s*8.7,25.71,.373,6.2)
    box(amber,0,plinth+3.522,s*11.43,4,.194,.207,lamp)
    for(let j=-4;j<=4;j++){
      box([1.24,.681,.33],j*2.65,plinth+1.755,s*11.36,2.382,1.89,.111,lamp)
      box(silver,j*2.65+1.24,plinth+1.81,s*11.47,.174,3.72,.196)
      box(ink,j*2.65-.184,plinth+1.755,s*11.438,.079,2.063,.071)
      box(ink,j*2.65,plinth+2.15,s*11.452,2.418,.07,.07)
      box(steelGrey,j*2.65,plinth+.723,s*11.49,2.5,.143,.291)
      if(j%2===0){
        box(ink,j*2.65,plinth+3.27,s*11.95,.858,.27,.51)
        box([1.68,1.082,.495],j*2.65,plinth+3.12,s*11.94,.76,.053,.331,lamp)
        localLight(pt(j*2.65,plinth+2.91,s*11.94),pt(0,-1,.41*s),[1,.578,.251],12.71,.56)
      }
    }
    for(const y of [.11,.37,.59,3.03])box(steelGrey,0,plinth+y,s*11.361,25.04,.09,.127)
    for(let j=-11;j<=11;j++)box(steelGrey,j*1.07,plinth+4.38,s*8.7,.072,.214,6.6)
    for(const k of sides){
      box(blue,15*k,plinth+2.68,s*8.12,2.61,5.36,4.92)
      for(let j=0;j<12;j++)box(steelGrey,15*k,plinth+.4+j*.401,s*10.65,2.39,.188,.134)
      box(ink,15*k,plinth+5.56,s*8.121,2.93,.4,5.38)
      box(ink,18*k,plinth+2.34,s*10.19,1.42,.768,.618)
      const light=pt(18*k,plinth+2.916,s*10.21)
      box(k>0?cool:amber,light.x,light.y-.138,light.z,1.29,.181,.516,lamp)
      localLight(light,pt(-.4*k,1,-.42*s),k>0?[.13,.52,1]:[1,.42,.19],72,.69)
    }
    // Paired tapered trusses carry the stationary bearing. The tips of
    // the inner lacing actually terminate on the second chord.
    for(const k of sides){
      const foot=pt(18*k,plinth+1.45,s*8.07),hub=pt(0,0,s*3.82)
      const heel=pt(23.2*k,plinth+1.59,s*8.07)
      const at=(q,outer=false)=> (outer?heel:foot).clone().lerp(hub,q)
      box(ink,19.82*k,plinth+.87,s*8.07,8.38,1.74,4.12,frame,true)
      box(orange,19.82*k,plinth+1.92,s*8.07,7.821,.531,3.16)
      box(steelGrey,19.82*k,plinth+2.26,s*8.07,7.36,.19,2.92)
      beam(ivory,foot,hub,1.427,true)
      beam(blue,heel,hub,.747)
      for(let j=0;j<8;j++){
        const f=j/8,g=(j+1)/8
        const a=at(f),b=at(g)
        beam(steelGrey,a,a.clone().lerp(b,.058),1.68)
        beam(orange,a.clone().lerp(b,.057),a.clone().lerp(b,.107),1.581)
        beam(alum,at(f,true),at(f+.022,true),.956)
        beam(silver,at(f),at(f,true),.269)
        if(j<7)beam(ivory,at(f,j%2===1),at(g,j%2===0),.27)
        if(j<6){
          const mount=pt(0,.104,s*.771)
          fixed.strut(lamp,k===1?[.046,.75,1.18]:[1.33,.484,.106],
            at(f+.019).add(mount),at(g-.011).add(mount),.145,.146)
          beam(ink,at(f).add(pt(0,0,.77*s)),at(g).add(pt(0,0,.77*s)),.158)
        }
      }
      for(const d of sides)for(let i=0;i<5;i++)
        box(alum,(16.91+i*1.44)*k,plinth+2.39,8.07*s+d*1.084,.204,.244,.204)
    }
    // Bearing access walkway, safety handrails and a central maintenance ladder.
    const u=s*6.45
    beam(blue,pt(-11.4,-24,u),pt(11.4,-24,u),.861)
    box(ink,0,-23.46,u,23.6,.237,1.91)
    for(let j=-7;j<=7;j++)box(silver,j*1.62,-22.91,u+s*.871,.083,1.31,.083)
    for(const y of [-23,-22.39])box(silver,0,y,u+s*.871,22.92,.08,.08)
    for(const k of sides){
      beam(ivory,pt(10.96*k,-23.83,u),pt(0,-4.3,4.49*s),.331)
      beam(steelGrey,pt(k*.424,-23.4,u),pt(k*.424,-4.28,4.45*s),.107)
    }
    for(let j=0;j<41;j++)box(alum,0,-23.1+j*.464,u-.045*s*j,1.05,.092,.127)

    // Bolted crown, concentric bearing races and the fixed clock surround.
    for(const [r,z0,z1,c] of [[5.81,2.96,4.16,blue],[5.63,4.14,4.73,ivory],
      [5.29,4.72,4.91,ink],[5.06,4.9,5.13,steelGrey],[4.54,5.12,5.41,blue]]){
      const cap=new T.Mesh(new T.CylinderGeometry(r,r,z1-z0,72),new T.MeshStandardMaterial({
        color:c,roughness:.46,metalness:.51,emissive:c,emissiveIntensity:.153,name:'Axle / turned bearing'
      }))
      cap.rotation.x=Math.PI/2
      cap.position.z=s*(z0+z1)*.5
      base.add(cap)
    }
    for(let j=0;j<48;j++){
      const a=Math.PI*j/24
      const radial=(r,d=4.85,t=0)=>axle(r,a+t,s*d)
      beam(j%4===0?orange:ink,radial(5.53,4.7),radial(5.53,4.883),.245)
      fixed.strut(lamp,j%4===0?amber:cool,radial(j%4===0?4.66:4.87,5.236),radial(5.21,5.236),.158,.139)
      if(j%2===0){
        fixed.strut(frame,ink,radial(4.52,3.8),radial(6.41,3.52),.21,.47)
        fixed.strut(frame,alum,radial(6.36,3.54),radial(6.36,3.54,Math.PI/12),.126,.217)
      }
    }
    box(ink,0,0,s*5.651,10.01,3.912,.883)
    for(const k of sides){
      box(alum,0,k*1.89,s*6.014,10.19,.139,.24)
      box(blue,k*4.94,0,s*5.973,.175,3.69,.261)
      for(let j=0;j<4;j++)box(alum,0,(2.422+j*.414)*k,s*5.51,6.64-j*.673,.138,.23)
    }
  }
  fixed.block(pierSign(),0xffffff,0,plinth+5.86,10.76,18.7,3.12,.222,undefined,false)
  beam(ink,pt(0,0,-4.53),pt(0,0,4.53),3.44)
  fixed.commit()

  // Radial trusses and the twin races are independent of the cabin frame.
  // The lighting rig sits just beyond the outermost steel on either side.
  for(let i=0;i<count;i++){
    const a=i*step
    rim.strut(frame,ink,axle(radius,a,-2.18),axle(radius,a,2.18),.361)
    rim.strut(frame,blue,axle(32.21,a,-1.87),axle(32.21,a,1.87),.274)
    for(const s of sides){
      const p=(r,t,z=1.91)=>axle(r,a+step*t,z*s)
      for(let k=0;k<2;k++){
        const t=k*.5
        rim.strut(frame,silver,p(36,t),p(36,t+.5),.43)
        rim.strut(frame,blue,p(32.21,t),p(32.21,t+.5),.412)
        rim.strut(frame,ivory,p(32.21,t),p(36,t+.5),.156,.155)
        rim.strut(frame,steelGrey,p(36,t),p(32.21,t+.5),.146,.12)
        rim.strut(frame,ink,p(35.25,t),p(35.25,t+.5),.12,.141)
        rim.strut(frame,orange,p(33.63,t),p(33.63,t+.5),.112,.159)
      }
      rim.strut(frame,blue,p(36,0),p(32.21,0),.261,.322)
      rim.strut(frame,orange,p(36,0,1.678),p(36,0,2.274),.71)
      rim.strut(frame,ink,p(36,0,2.211),p(36,0,2.341),.436)
      rim.strut(frame,ivory,p(3.1,0,2.414),p(32.21,0),.202,.187)
      rim.strut(frame,alum,p(6.79,-4,2.33),p(32.21,0),.093,.112)
      rim.strut(frame,alum,p(6.79,4,2.33),p(32.21,0),.093,.112)
      rim.strut(frame,ivory,p(7.02,0,2.387),p(7.02,1,2.387),.38)
      rim.strut(frame,red,p(8.71,0,2.341),p(8.71,1,2.341),.153,.148)
      rim.strut(frame,steelGrey,p(7.02,0,2.387),p(8.71,1,2.341),.13,.142)
      if(i%3===0)rim.strut(frame,silver,p(32.21,0),p(32.21,1,-1.91),.163)
    }
  }
  rim.commit()
  const lights=rimLighting(wheel,weather,axle,radius,count)
  const clock=harbourClock(base,weather)
  wheel.traverse(o=>{if(o.isInstancedMesh)o.userData.mobile=o.userData.skipBake=true})
  const cabins=gondolas(maps,weather,count,radius)
  base.add(cabins)
  scene.add(base)
  const transform=new T.Matrix4()
  let prev=NaN
  function spin(time){
    clock(time)
    if(time===prev)return
    prev=time
    const angle=2*Math.PI*(time%cycle)/cycle
    lights(time,angle)
    wheel.rotation.z=angle
    // Gravity keeps cars upright. Evaluate directly in play time for pause,
    // reverse replay and jumps rather than integrating a per-frame angle.
    for(let j=0;j<count;j++){
      const a=angle+step*j
      cabins.setMatrixAt(j,transform.makeTranslation(radius*Math.sin(a),-radius*Math.cos(a),0))
    }
    cabins.instanceMatrix.needsUpdate=true
  }
  spin(0)
  return {spin,base,wheel,cabins}
}
