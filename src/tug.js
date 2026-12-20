import * as T from 'three'
import {structure,pt} from './structure.js'
import {marineHaze} from './estuary.js'
import {surfacePoint} from './swell.js'

export const seaLevel=-7.5
const steel=0x363e42,orange=0xb13e1c,ivory=0xc1c3b7,glass=0x11232e,rubber=0x15171b
const warm=[3.1,1.54,.53],white=[2.5,2.78,2.9]
const channel=-204

// A constant-time path. The tug rounds the ends of the channel slowly.
// Reconstruct each point of the prop wash from its actual earlier position.
export function towPath(t,out){
  const a=t*.037+1.96,x=Math.cos(a),z=Math.sin(a)
  const speed=Math.hypot(142*z,38*x)
  return out.set(224+142*x,channel+38*z,-142*z/speed,38*x/speed)
}

function hull(group){
  const rings=[
    [-12,2.95,1.84],[-10.7,4.37,1.92],[-6.31,4.72,1.99],[.4,4.94,2.37],[4.87,4.86,2.64],
    [8.43,4.13,3.06],[10.8,3.07,3.56],[12.64,1.4,3.91],[13.1,.05,3.96]]
  const pos=[],color=[],index=[]
  const palette=[0x56302b,0x90321b,0x993519,0x1c3540,0x213d44,0x162629,0x132329,0xb6ada0,0x404345]
  const tint=new T.Color()
  for(let k=0;k<rings.length;k++){
    const [z,r,h]=rings[k]
    const row=[[0,-1.78],[.8*r,-1.32],[.91*r,.32],[.958*r,.41],[.997*r,h-.42],
      [1.052*r,h-.37],[1.052*r,h-.03],[.99*r,h+.12],[0,h+.12]]
    for(let i=0;i<2;i++)for(let j=0;j<row.length;j++){
      pos.push((1-2*i)*row[j][0],row[j][1],z)
      tint.set(palette[j])
      const b=pos.length/3-1,a=b-row.length*2
      color.push(tint.r,tint.g,tint.b)
      if(k&&j){
        if(i)index.push(a-1,b-1,a,a,b-1,b)
        else index.push(a-1,a,b-1,a,b,b-1)
      }
      if(!k&&i&&j)index.push(b-row.length-1,b-1,b,b-row.length-1,b,b-row.length)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setIndex(index);g.computeVertexNormals()
  const boat=new T.Mesh(g,marineHaze(new T.MeshStandardMaterial({name:'Pilot cutter hull',side:T.DoubleSide,
    vertexColors:true,roughness:.52,metalness:.37})))
  group.add(boat)
}

export function addTug(scene){
  const root=new T.Group()
  root.name='Pilot cutter K-18'
  const ship=structure(root,'Cutter')
  const {block,strut,run}=ship
  const m=marineHaze(new T.MeshStandardMaterial({name:'Marine paint',metalness:.21,roughness:.59}))
  const light=new T.MeshBasicMaterial({name:'Mast signals'})
  const box=(c,...a)=>block(m,c,...a)
  const rail=(a,b,r=.079,c=ivory)=>strut(m,c,pt(...a),pt(...b),r)
  const lamp=(c,x,y,z,w=.22,h=.24,d=.21)=>block(light,c,x,y,z,w,h,d)
  hull(root)
  box(orange,0,4.59,1.87,6.13,4.71,9.76)
  box(steel,0,7.13,2.04,7.13,.46,10.51)
  box(ivory,0,8.88,2.17,6.66,3.43,7.65)
  box(glass,0,9.19,2.33,6.87,1.89,7.72)
  box(steel,0,10.31,2.29,7.92,.39,8.37)
  box(ivory,0,10.66,2.29,7.49,.32,8.19)
  box(orange,0,11.05,2,2.7,.57,2.02)
  const tires=[]
  for(const s of [-1,1]){
    box(orange,s*2.12,6.16,-3.8,1.63,6.34,1.43)
    box(rubber,s*2.12,9.69,-3.86,1.73,1.48,1.54)
    rail([s*2.12,10.27,-3.86],[s*2.16,11.54,-4.37],.64,steel)
    for(let i=0;i<5;i++){
      box(ivory,s*3.49,9.22,-1.48+1.9*i,.21,1.96,.16)
      box(ivory,-3.32+i*1.66,9.22,2.33+s*3.88,.22,1.89,.18)
      box(glass,s*3.13,5.29,-1.82+i*1.69,.17,.93,.89)
    }
    for(let i=0;i<5;i++){
      const z=i*3.93-8.1
      for(const q of [-1,1])rail([s*4.82,1.84,z+q*.34],[s*4.21,3.12,z+q*.85],.099,rubber)
      tires.push(new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(s*(4.93-(i===4?.4:0)),1.23,z))
    }
    lamp(warm,s*3.47,9.2,.37,.033,1.62,1.46)
    lamp(warm,s*.81,9.24,6.22,1.34,1.51,.106)
    lamp(s<0?[5,.18,.056]:[.12,4.8,2.41],s*3.55,11.1,3.77,.34,.49,.48)
    for(let i=0;i<8;i++){
      const z=-10.7+i*2.57,h=2.1+Math.max(0,z+4)*.095
      rail([s*4.07,h,z],[s*4.07,h+1.17,z])
    }
    run(m,ivory,[pt(s*4.07,3.27,-10.7),pt(s*4.07,3.27,-4),
      pt(s*4.07,4.34,7.29),pt(s*2.56,4.87,10.64),pt(0,5,12.24)],.11)
    rail([s*2.7,10.52,2.22],[0,14.2,2.29],.124,steel)
    rail([s*1.33,2.06,-8],[s*1.33,3.26,-8],.64,rubber)
    lamp(warm,s*2.65,7.25,-3.29,.76,.17,.22)
  }
  rail([0,11,2.3],[0,17.85,2.3],.18,ivory)
  for(let i=0;i<3;i++)box(ivory,0,12.71+i*1.76,2.29,5.12-i*1.44,.12,.17)
  lamp(white,0,17.99,2.3,.38,.37,.37)
  lamp(white,0,13.61,2.39,.26,.26,.27)
  lamp(warm,0,3.74,-11.27,.32,.31,.24)
  const rings=new T.InstancedMesh(new T.TorusGeometry(.78,.23,6,16),new T.MeshStandardMaterial({color:rubber,roughness:.84}),tires.length)
  tires.forEach((mat,i)=>rings.setMatrixAt(i,mat))
  root.add(rings)
  ship.commit()
  root.traverse(m=>{
    if(!m.isMesh)return
    m.castShadow=m.receiveShadow=false
    m.userData.mobile=m.userData.skipBake=true
  })
  scene.add(root)
  const stations=new T.Group(),buoys=structure(stations,'Moorings')
  const floats=[]
  for(const [i,x] of [49,162,288,394].entries())for(const s of [-1,1]){
    const z=channel+s*(58+3*Math.sin(i))
    floats.push({x,z,point:new T.Vector3()})
    const tint=s===1?0xb8421f:0x32866e
    const lampColor=s===1?[6,.32,.11]:[.17,4.7,2.96]
    const pier=(a,b,r,c)=>buoys.strut(m,c,pt(x,a,z),pt(x,b,z),r)
    pier(-.64,.45,2.04,rubber);pier(.42,.91,1.86,tint);pier(.88,2.16,.77,ivory);pier(2.15,2.91,.86,tint)
    buoys.block(light,lampColor,x,3.03,z,.32,.33,.32)
  }
  buoys.commit()
  stations.position.y=seaLevel
  // Retain the two instanced draws. Move every part of a buoy together
  // from its mooring, without cumulative integration or independent timers.
  const batches=stations.children.map(mesh=>{
    mesh.castShadow=false;mesh.userData.skipBake=mesh.userData.mobile=true
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.computeBoundingSphere();mesh.boundingSphere.radius+=.64
    const parts=[]
    for(let i=0;i<mesh.count;i++){
      const m=new T.Matrix4()
      mesh.getMatrixAt(i,m)
      const [x,y,z]=new T.Vector3().setFromMatrixPosition(m).toArray()
      const anchor=floats.find(f=>Math.hypot(f.x-x,f.z-z)<.01)
      parts.push({m,y,anchor})
    }
    return {mesh,parts}
  })
  scene.add(stations)
  const tow=new T.Vector4(),trail=Array.from({length:7},()=>new T.Vector4())
  const sample=new T.Vector3()
  function cruise(t,rain=0){
    towPath(t,tow)
    for(let i=0;i<trail.length;i++)towPath(t-i*1.86,trail[i])
    // Average the heights under bow, stern and both beams. Short chop
    // moves a buoy appreciably but largely cancels under a 25 m hull.
    const at=(along,right)=>surfacePoint(tow.x+along*tow.z+right*tow.w,
      tow.y+along*tow.w-right*tow.z,t,rain,sample).y
    const fore=at(8,0),aft=at(-8,0),port=at(0,-3.62),starboard=at(0,3.62)
    const heave=.19*(fore+aft+port+starboard)+.24*at(0,0)
    root.position.set(tow.x,seaLevel+heave,tow.y)
    root.rotation.set(Math.atan((aft-fore)/16),Math.atan2(tow.z,tow.w),
      Math.atan((starboard-port)/7.24),'YXZ')
    for(const f of floats)surfacePoint(f.x,f.z,t,rain,f.point)
    for(const {mesh,parts} of batches){
      for(let i=0;i<parts.length;i++){
        const {m,y,anchor}=parts[i],p=anchor.point
        mesh.setMatrixAt(i,m.setPosition(p.x,y+p.y,p.z))
      }
      mesh.instanceMatrix.needsUpdate=true
    }
  }
  cruise(0)
  return {root,stations,tow,trail,cruise}
}
