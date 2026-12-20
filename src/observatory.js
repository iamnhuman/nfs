import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {patina} from './bridge-materials.js'
import {structure,pt,panel,rotation} from './structure.js'

// Original north-quay landmark. Positive local Z faces the approach to the
// first hairpin. The wheel and the suspended cars have separate transforms.
const radius=36, count=36, step=2*Math.PI/count
const sides=[1,-1],red=0xb93828,ink=0x272f33,silver=0xc3c5c4,blue=0x365763
const ivory=0xded4ba,orange=0xcf6234,steelGrey=0x777f89
const amber=[3.67,1.16,.28],cool=[.33,1.77,2.74]
const cycle=560
export const wheelLocation={x:-346,z:-229,y:36,heading:1.08,radius,count,cycle}

function capsule(){
  const pieces=[]
  function block(c,x,y,z,w,h,d){
    const g=new T.BoxGeometry(w,h,d).translate(x,y,z)
    const colors=new Float32Array(g.attributes.position.count*3)
    const color=new T.Color(c)
    for(let k=0;k<colors.length;k+=3)color.toArray(colors,k)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    pieces.push(g)
  }
  // Negative Y is down from the hanger. Windows are inset behind the
  // mullions. An amber strip follows the ceiling rather than the outer rim.
  block(ink,0,-.348,0,.194,.65,1.27)
  block(orange,0,-.727,0,2.49,.33,2.62)
  block(ink,0,-.942,0,2.657,.133,2.79)
  block(0x1e404e,0,-1.658,0,2.312,1.345,2.343)
  block(red,0,-2.511,0,2.423,.425,2.51)
  block(ink,0,-2.801,0,2.109,.22,2.118)
  for(const s of sides){
    for(const dx of [-1.177,0,1.177])block(silver,dx,-1.61,s*1.18,.108,1.404,.129)
    block(ivory,s*1.19,-1.616,0,.124,1.365,.11)
    block(orange,0,-2.267,s*1.242,2.539,.118,.181)
    block(orange,s*1.21,-2.267,0,.169,.118,2.53)
  }
  const body=mergeGeometries(pieces)
  for(const g of pieces)g.dispose()
  return body
}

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

export function addObservatory(scene,maps){
  const {x,y,z,heading}=wheelLocation
  const base=new T.Group()
  base.name='North quay / observation wheel'
  base.position.set(x,y,z)
  base.rotation.y=heading
  const wheel=new T.Group()
  wheel.name='Driven rim'
  base.add(wheel)
  const fixed=structure(base,'Passenger pier'),rim=structure(wheel,'Ferris wheel')
  const frame=new T.MeshStandardMaterial({name:'Powder coat',roughness:.51,metalness:.36})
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
  for(const s of sides){
    box(ink,0,plinth+1.35,s*15.4,55.72,.081,.09)
    box(blue,0,plinth+1.53,s*8.7,24.8,3.06,5.23,hull,true)
    box(ink,0,plinth+3.79,s*8.7,25.4,.381,6.09)
    box(red,0,plinth+4.113,s*8.7,25.71,.373,6.2)
    box(amber,0,plinth+3.522,s*11.43,4,.194,.207,lamp)
    for(let j=-4;j<=4;j++){
      box([1.24,.681,.33],j*2.65,plinth+1.755,s*11.36,2.382,1.89,.111,lamp)
      box(silver,j*2.65+1.24,plinth+1.81,s*11.47,.174,3.72,.196)
    }
    for(const k of sides){
      const foot=pt(18*k,plinth+1.45,s*8.07),hub=pt(0,0,s*3.82)
      box(ink,18*k,plinth+.87,s*8.07,5.88,1.74,4.12,frame,true)
      box(orange,18*k,plinth+1.92,s*8.07,4.122,.531,3.16)
      beam(ivory,foot,hub,1.456,true)
      beam(red,pt(23.2*k,plinth,s*8.07),hub,.604)
      for(let j=0;j<6;j++){
        const f=j/6,g=(j+1)/6
        const a=foot.clone().lerp(hub,f),b=foot.clone().lerp(hub,g)
        beam(ink,a,a.clone().lerp(b,.065),1.741)
        beam(silver,a,pt(a.x+k*5.2*(1-g),b.y,b.z),.266)
      }
    }
    beam(blue,pt(-11.4,-24,s*6.45),pt(11.4,-24,s*6.45),.861)
    // Concentric enamel caps over the journal bearing.
    for(const [r,d,c] of [[8.4,3.57,ink],[7.34,4.52,ivory],[6.44,4.86,red],[2.86,5.37,ink]])
      beam(c,pt(0,0,s*(d-.76)),pt(0,0,s*d),r)
  }
  fixed.block(pierSign(),0xffffff,0,plinth+5.86,10.76,18.7,3.12,.222,undefined,false)
  beam(ink,pt(0,0,-4.53),pt(0,0,4.53),3.44)
  fixed.commit()

  // Inner and outer chords are linked by Warren bracing. Each lamp follows
  // the true chord and has a low-luminance casing behind its emitting face.
  for(let i=0;i<count;i++){
    const a=i*step
    rim.strut(frame,ink,axle(radius,a,-2.14),axle(radius,a,2.14),.355)
    rim.strut(frame,blue,axle(32.21,a,-1.87),axle(32.21,a,1.87),.263)
    for(const s of sides){
      const p=(r,t,z=1.87)=>axle(r,a+step*t,z*s)
      for(let k=0;k<2;k++){
        const t=k*.5
        rim.strut(frame,silver,p(36,t),p(36,t+.5),.451)
        rim.strut(frame,red,p(32.21,t),p(32.21,t+.5),.319)
        rim.strut(frame,ivory,p(32.21,t),p(36,t+.5),.187,.207)
        rim.strut(lamp,i%6<3?amber:cool,p(36,t,2.178),p(36,t+.471,2.178),.175,.177)
      }
      rim.strut(frame,blue,p(36,0),p(32.21,0),.293,.352)
      rim.strut(frame,ivory,p(3.1,0,2.54),p(32.21,0),.183,.187)
      rim.strut(frame,steelGrey,p(4.11,-2,2.54),p(32.21,0),.124,.127)
      rim.strut(frame,red,p(7.36,0),p(7.36,1),.41)
      rim.strut(lamp,amber,p(7.36,0,2.14),p(7.36,.95,2.14),.241,.177)
      if(i%3===0)rim.strut(frame,silver,p(32.21,0),p(32.21,1,-1.87),.163)
    }
  }
  rim.commit()
  // Instance transforms on animated geometry must not be compacted by
  // the static distance filter, whose copy is in rest coordinates.
  wheel.traverse(o=>{if(o.isInstancedMesh)o.userData.mobile=true})
  const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.3,name:'Cable cars'})
  const cabins=new T.InstancedMesh(capsule(),paint,count)
  cabins.name='Passenger gondolas'
  cabins.userData.mobile=true
  cabins.instanceMatrix.setUsage(T.DynamicDrawUsage)
  cabins.boundingSphere=new T.Sphere(new T.Vector3(),radius+3.51)
  base.add(cabins)
  scene.add(base)
  const transform=new T.Matrix4()
  let prev=NaN
  function spin(time){
    if(time===prev)return
    prev=time
    const angle=2*Math.PI*(time%cycle)/cycle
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
