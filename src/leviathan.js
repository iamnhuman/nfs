import * as T from 'three'
import {hideMaterial,v} from './osteoderm.js'
import {axialSkeleton,appendages,clawEnd} from './saurian.js'

const up=v(0,1,0)
const {smoothstep:smooth,clamp,lerp}=T.MathUtils
const line=v(),tangent=v(),direction=v()
const envelope=(a,from,peak,end,finish)=>smooth(a,from,peak)*(1-smooth(a,end,finish))

// Two rigid links. A target outside the reach of the chain moves to the
// nearest point on its workspace instead of stretching an elbow or a knee.
export function joint(a,b,pole,r1,r2,out){
  line.subVectors(b,a)
  const d=Math.max(.0001,line.length())
  line.multiplyScalar(1/d)
  const along=(r1*r1-r2*r2+d*d)/(2*d)
  const depth=Math.sqrt(Math.max(0,r1*r1-along*along))
  tangent.copy(pole).addScaledVector(line,-pole.dot(line)).normalize()
  return out.copy(a).addScaledVector(line,along).addScaledVector(tangent,depth)
}
function segment(mesh,a,b){
  mesh.position.copy(a)
  mesh.quaternion.setFromUnitVectors(up,direction.subVectors(b,a).normalize())
}
function pose(upper,lower,a,b,pole,l1,l2,mid){
  direction.subVectors(b,a)
  const d=direction.length()
  if(d>l1+l2-.08||d<Math.abs(l1-l2)+.1)b.copy(a).addScaledVector(direction,clamp(d,Math.abs(l1-l2)+.1,l1+l2-.08)/d)
  joint(a,b,pole,l1,l2,mid)
  segment(upper,a,mid)
  segment(lower,mid,b)
}

export const steps=[
  {side:1,lift:.47,land:2.16,x:-53,z:-345},
  {side:-1,lift:4.46,land:6.15,x:-108,z:-334},
  {side:1,lift:8.2,land:10.44,x:-67,z:-333.5}
]
export function tread(side,t,ankle){
  ankle.set(-85+side*13,-1.71,-363+side*5)
  let swing=0
  for(const step of steps){
    if(step.side!==side||t<step.lift)continue
    const f=smooth(t,step.lift,step.land)
    swing=4*f*(1-f)
    ankle.set(lerp(ankle.x,step.x,f)+side*swing*2.53,-1.71+10.4*swing,lerp(ankle.z,step.z,f))
  }
  return swing
}

// Bone i is relative to the same undeformed longitudinal coordinate as
// bone i+1. The centre of each section therefore meets the next one even
// at full flexion. All driving curves are sampled at absolute event time.
function spineDriver(skin,torso,head,jaw){
  const local=new T.Quaternion()
  const bones=skin.uniforms.spine.value
  const q=new T.Quaternion(),e=new T.Euler(0,0,0,'YXZ'),at=v(),rest=v(),unit=v(1,1,1)
  return (t,breath,look,yaw,roar,bow)=>{
    // Propagate bends in the world frame. A dipping shoulder must not
    // drive a distant tail section through the apron or into the towers.
    local.copy(torso.quaternion).invert()
    at.set(0,0,0)
    for(let i=0;i<=16;i++){
      const k=i/16
      // The counterweight curves away from the pitching trunk. The
      // travelling wave reaches its tip over two seconds after the pelvis.
      const delay=t-2.52*k
      const theta=.06+2.79*k+.22*yaw*(1-k)+.21*Math.sin(1.02*delay-.5)*(.38+k)
      const pitch=-.62+1.66*k+(.062+.23*k)*Math.sin(delay*1.87-1.3)
      q.setFromEuler(e.set(pitch,theta,.09*Math.sin(delay),'YXZ')).premultiply(local)
      rest.set(0,0,7.2*i).applyQuaternion(q).add(at)
      bones[i].compose(rest,q,unit)
      at.add(direction.set(0,0,-7.2).applyQuaternion(q))
    }
    at.set(0,0,0)
    for(let j=0;j<=6;j++){
      const f=j/6
      const pitch=.28+.82*f-.31*roar+.17*bow+.052*Math.sin(t*1.45-.65*f)
      q.setFromEuler(e.set(pitch,look*f,-.22*look,'YXZ'))
      rest.set(0,-4*j,0).applyQuaternion(q).add(at)
      bones[17+j].compose(rest,q,unit)
      if(j<6)at.add(direction.set(0,4,0).applyQuaternion(q))
    }
    head.position.copy(at)
    head.rotation.set(-.068-.35*roar+.16*bow+.05*breath,
      look+.12*Math.sin(t*.89),-.1*look+.059*Math.cos(.83*t),'YXZ')
    jaw.rotation.x=.048+.033*Math.sin(t*1.71)+.59*roar+.093*bow
  }
}
export function addLeviathan(root,weather,maps,events){
  const skin=hideMaterial(weather,maps.hide,events)
  const {torso,head,jaw}=axialSkeleton(root,skin)
  const {legs,arms}=appendages(root,skin,events)
  const flex=spineDriver(skin,torso,head,jaw)
  const mid=v(),anchor=v(),pole=v(),tip=v(),idle=v()
  const torsoPoint=(x,y,z)=>anchor.set(x,y,z).applyQuaternion(torso.quaternion).add(torso.position)
  // Track the major masses in world space for far-field contact shadows,
  // outside the driver's orthographic shadow map.
  const masses=[
    [torso,0,0,0,14],[torso,0,16,3,16.2],[torso,0,28,5.74,17],
    [head,0,-7,-8,9.5],[head,0,1,1,10.8],[head,0,2,16,6.29],
    [jaw,0,-1,7,6.44],[jaw,0,-1,19,4.01]]
  for(const {s,upper,lower,palm} of arms)
    masses.push([upper,0,6,0,7.3],[lower,0,5,0,5.88],[palm,0,-3,1,4.1],[torso,s*12,0,0,9.05])
  return function move(t){
    skin.uniforms.tide.value=t
    const breath=Math.sin(t*1.43)
    let yaw=0,lean=0,lift=0,dip=0,roar=0,step=0,stamp=0
    for(const ev of events){
      const a=t-ev.at
      const wind=envelope(a,-2.49,-.96,-.68,.07)
      const strike=envelope(a,-.64,.16,.48,1.84)
      yaw+=ev.side*(.61*envelope(a,-2.72,-1.28,.25,2.12)+.2*strike)
      lean+=ev.side*(.72*wind-strike)
      lift+=wind
      dip+=strike
      roar+=envelope(a,-2.36,-1.71,-.67,.14)*(1+.054*Math.sin(a*9.2))
    }
    for(const p of steps){
      step+=envelope(t,p.lift,p.lift+.54,p.land-.65,p.land)
      stamp+=envelope(t,p.land-.23,p.land+.09,p.land+.16,p.land+.73)
    }
    const advance=smooth(t,.37,3.73)*11+smooth(t,4.2,7.7)*11+smooth(t,8.57,12.4)*10
    const lateral=17*envelope(t,1.51,3.5,4.02,6.62)-12*envelope(t,4.91,6.86,8.37,11.3)
    torso.position.set(-84+lateral+1.7*Math.sin(.92*t),30.2+1.14*breath+1.64*step+2.41*lift-4.11*dip-2.32*stamp,-364+advance)
    const heading=.23+.43*yaw+.13*Math.cos(t*.63)
    torso.rotation.set(.108+.152*dip-.119*lift+.03*breath,heading,.148*lean+.032*breath,'YXZ')
    flex(t,breath,.39+.98*yaw,heading,roar,dip)
    for(const {s,upper,lower,foot} of legs){
      const swing=tread(s,t,foot.position)
      foot.rotation.set(.39*swing,s*.21+.14,-s*.073*swing,'YXZ')
      pose(upper,lower,torsoPoint(s*12.2,-1.79,-1.4),foot.position,pole.set(s*.49,.08,1),25,24,mid)
    }
    for(const {s,action:ev,upper,lower,palm} of arms){
      const a=t-ev.at,pre=envelope(a,-2.34,-.87,-.57,.01)
      const reach=envelope(a,-2.07,-.25,.83,2.78)
      const force=envelope(a,0,.46,.75,2.51)
      const sway=Math.sin(t*.79+2*s)
      const shoulder=torsoPoint(s*16.76,28.25,6.12)
      idle.set(s*(8.3+sway*3),-22.3+1.39*sway,17.21+3.9*sway).applyQuaternion(torso.quaternion).add(shoulder)
      palm.rotation.set(-.45+.42*reach-.7*pre+.285*force,s*(.2-.17*reach),s*(-.18+.16*reach+.53*pre),'YXZ')
      tip.fromArray(clawEnd).applyQuaternion(palm.quaternion)
      palm.position.set(ev.x+s*2.6*pre,ev.h-2.16+19.1*pre-13.5*force,ev.z-7.28*pre+4.1*force)
        .sub(tip).lerp(idle,1-reach)
      pose(upper,lower,shoulder,palm.position,pole.set(s*.77,-.32+.81*pre,-.89),25.8,23.3,mid)
    }
    torso.updateWorldMatrix(true,true)
    for(let i=0;i<masses.length;i++){
      const [bone,x,y,z,r]=masses[i]
      if(bone.parent===root&&bone!==torso)bone.updateWorldMatrix(false,false)
      const p=anchor.set(x,y,z).applyMatrix4(bone.matrixWorld)
      skin.uniforms.bulk.value[i].set(p.x,p.y,p.z,r)
    }
  }
}
