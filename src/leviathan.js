import * as T from 'three'
import {anatomy,carapaceMaterial,v,blue,iron,onyx,scute,pearl,amber,mint} from './carapace.js'
import {seeded} from './structure.js'

const up=v(0,1,0)
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)

// Two-link inverse kinematics. Project the bend direction into the plane
// normal to the target displacement, then intersect the two joint spheres.
export function joint(a,b,pole,r1,r2,out){
  const line=b.clone().sub(a)
  const d=Math.max(.0001,line.length())
  line.multiplyScalar(1/d)
  const along=T.MathUtils.clamp((r1*r1-r2*r2+d*d)/(2*d),0,d)
  const depth=Math.sqrt(Math.max(.001,r1*r1-along*along))
  const tangent=pole.clone().addScaledVector(line,-pole.dot(line)).normalize()
  return out.copy(a).addScaledVector(line,along).addScaledVector(tangent,depth)
}
function segment(mesh,a,b,length){
  const direction=b.clone().sub(a)
  mesh.position.copy(a)
  mesh.scale.y=direction.length()/length
  mesh.quaternion.setFromUnitVectors(up,direction.normalize())
}
function makeLimb(root,skin,kind,length,width,seed){
  const p=anatomy(root,skin,kind,seed)
  const leg=kind.includes('tibia')
  const r=width,l=length
  p.loft([[0,-1.4,0,r*.37],[0,.6,0,r*.86],[0,l*.18,.1,r],[0,l*.34,.4,r*.86],
    [0,l*.63,.28,r*.62],[0,l*.86,0,r*.48],[0,l,0,leg?.24:r*.68],[0,l+.91,0,.11]],iron,15,0,.095)
  if(!leg)p.bulb(0,length,0,r*.72,r*.79,r*.74,onyx,0,10)
  for(let i=0;i<4;i++){
    const h=l*(.06+.174*i),s=r*(1-.136*i)
    p.loft([[0,h,0,s*.84],[0,h+.14*l,0,s*1.12],[0,h+.151*l,0,s*.82]],i%2?blue:scute,12,0,.071)
    p.spine([.1,h,s*.78],[.32,h+.11*l,s*1.29],[.56,h+.21*l,s*1.59],s*.23,pearl)
  }
  return p.finish()
}
function pincers(root,material,s){
  const main=anatomy(root,material,'Sickle palm',17+s)
  main.bulb(0,0,0,8.1,8.6,8,iron)
  main.loft([[0,2,0,8.6,7.8],[5*s,-6,3,8.9,8.5],[8*s,-12,4,6,5],
    [9*s,-18,5,3.5,3],[6*s,-24,6,1.95,1.5],[s,-27,7,.09]],blue,17,0,.066)
  for(let i=0;i<5;i++){
    const a=i*.82
    main.spine([8*s,-4-2.1*i,a],[13*s,-8-2*i,a],[s*(17-1.04*i),-13-1.3*i,a],2-i*.14,scute)
    if(i<3)main.spine([s*6.6,-12-2*i,5],[s*3.2,-14-2*i,5],[s*.63,-15.4-2*i,5],1.15,pearl)
  }
  const base=main.finish()
  const inner=anatomy(base,material,'Articulated thumb',271+s)
  inner.loft([[0,1,0,3.6],[-3.4*s,-5.3,.3,4.4],[-5.2*s,-10.4,.75,3.55],
    [-4.6*s,-14.1,1,2.59],[-3.5*s,-17,1,1.94],[0,-20.8,1,.09]],scute,13,0,.07)
  const tip=inner.finish()
  tip.position.set(-2*s,-4,3)
  return {base,tip}
}

function cephalothorax(root,skin){
  const body=anatomy(root,skin,'Carapace',112)
  body.loft([[0,-36,-8,2],[0,-26,-8,14],[0,-13,-5,17,15],[0,1,-3,25,18],
    [0,10,-2,28,19],[0,16,0,24,17],[0,22,0,13],[0,29,2,3]],blue,37,0,.054)
  for(let i=0;i<6;i++){
    const h=-24+i*6
    body.bulb(0,h,h*.28+9,9+i*1.6,6,6.7,iron)
    for(const s of [-1,1]){
      body.spine([s*(5+i*2),h,12+h*.3],[s*(17+i),h+1,9],[s*(19+i*2.8),h+9,-6],3+i*.31,scute)
      body.spine([s*(10+i),h+2,13+h*.28],[s*18,h+4,8],[s*20,h+6,1],.52,mint,1.2)
    }
  }
  for(const s of [-1,1]){
    body.bulb(20*s,10,0,14.1,13,15.3,iron)
    for(let i=0;i<8;i++){
      const z=9-i*3.6
      body.spine([s*20,12,z],[s*(34+i),20,z-3],[s*(39+4*Math.sin(i)),24+i*2.1,z-11],5.2-i*.15,blue)
      body.spine([s*(9+i*.92),16,z],[s*(13+i),23,z-2],[s*(21+i),25+i*2.7,z-3],4.2,iron)
    }
    for(let i=0;i<4;i++)body.spine([s*18,3+i*3,14],[s*24,7+i*3,15],[s*29,10+i*3,8],.63,mint,1.87)
  }
  const thorax=body.finish()
  const skull=anatomy(thorax,skin,'Crowned head',27)
  skull.bulb(0,1,0,19.5,13,17,onyx,0,31)
  skull.loft([[0,-4,16,5.8,3.4],[0,0,9,17,12],[0,4,4,21,16],
    [0,10,-1,19.3,16.7],[0,16,-5,14.8,11.4],[0,19,-9,8,7],[0,21,-13,2]],scute,28,0,.071)
  const rand=seeded(680)
  for(const s of [-1,1]){
    // Shell lips and worn plates sweep from the brow over the parietal ridge.
    for(let i=0;i<6;i++){
      const x=1.46+s*.44+i*2.13
      const low=6.6+.4*i,high=20.6-.75*i
      const front=18.8-.52*i
      skull.loft([[s*x,low,front,.61,.69],[s*(x+1),low+3.74,front-1.95,1.93,1.15],
        [s*(x+1.64),high-2,7.8-.51*i,2.41,1.86],[s*(x+1.8),high,1.63-i,2.54,1.57],
        [s*(x+1.36),high+1.63,-7.78,1.68,1.17],[s*(x+.3),high+5.4-i*.51,-14.46,.04]],i%2?blue:iron,12,0,.057)
      if(i%2===0)skull.spine([s*(x+1),high-1,7.64],[s*(x+2.7),high+3.4,-3.4],[s*(x+1.74),high+7,-11],1.24,scute)
    }
    // The large swept lateral horns form a crescent in silhouette.
    skull.loft([[s*9,4,3,8,8.5],[s*17,9,1,7.1,6.8],[s*23,14,-1,4.7,5.4],
      [s*28,20,-3,3.8,4.2],[s*30,28,-5,2.55,3.1],[s*28,35,-6,1.12],[s*25,39,-4,.07]],iron,19,0,.047)
    for(let i=0;i<5;i++){
      skull.spine([s*(16+i*2.4),9+i*3.9,0],[s*(21+i*2.5),17+i*3.6,-1],
        [s*(21+i*2.23),20+i*4.45,-3],2-i*.27,pearl)
      skull.spine([s*(6+i*1.34),6,17.3-i*.44],[s*(15+i),9,14-i],[s*(18+i*1.8),13+i*2,7-i],2.82,blue)
    }
    skull.spine([s*5,2,18],[s*14,4,18],[s*20,10,11],3,onyx)
    skull.bulb(s*10,1.83,17.43,3.54,1.52,2.06,amber,5.9)
    skull.bulb(s*10,1.77,19.44,.54,1.12,.49,onyx)
    for(let i=0;i<3;i++)skull.bulb(s*(14+i*1.57),2.89+i*1.24,15.64-i*.91,.85,.67,.9,amber,3.7)
    skull.spine([s*13,-3,9],[s*8,-4,24],[s*3,-14,24],4.44,scute)
    for(let i=0;i<6;i++){
      const z=11+2*i
      const x=12.8-.84*i
      skull.spine([s*x,-2.6,z],[s*(x+3.6),-7.7,z+1.3],[s*(x+1.97),-12.7-i*.47,z+3.39],2.54-.22*i,iron)
    }
    for(let i=0;i<21;i++){
      const a=rand(),r=.28+.67*rand()
      const x=25.3+5.1*a+rand()*.52
      skull.bulb(s*x,18.77+a*11,-.17-3.43*a,r,r*.84,r*1.11,i%4===0?pearl:scute,0,8)
    }
    for(let i=0;i<8;i++){
      const x=s*(1+i*1.3)
      skull.spine([x,-2,17-i*.3],[x,-6,19-i*.3],[x*.82,-7-rand()*2.9,18-i*.32],.87,pearl)
    }
  }
  const head=skull.finish()
  head.position.set(0,21,13)
  const lower=anatomy(head,skin,'Lower jaw',36)
  lower.bulb(0,-1.06,6,12.3,4.9,8.2,onyx)
  lower.bulb(0,1.22,8.2,9.6,2.5,5.2,0x682017)
  const tendrils=[]
  for(const s of [-1,1]){
    lower.spine([s*10,0,5],[s*13,-1,12],[s*7,4.8,18],2.46,pearl)
    for(let i=0;i<6;i++){
      const x=s*(.88+i*1.67)
      lower.spine([x,0,12.33-i*.18],[x,2.45,13.98-i*.19],[x*.85,3.13+rand()*1.95,14-i*.29],.82,pearl)
    }
  }
  const jaw=lower.finish()
  jaw.position.set(0,-7.11,7.9)
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const tendril=anatomy(head,skin,'Sensory barbel',i+8)
    const x=side*(2.1+i)
    tendril.spine([0,0,0],[x,-8,7],[-x,-21-i*3.3,12],i===2?1.2:.7,blue)
    const m=tendril.finish()
    m.position.set(side*(10.5+i*1.8),-3,11-i)
    tendrils.push(m)
  }
  return {thorax,head,jaw,tendrils}
}

function envelope(a,from,peak,end,finish){
  return smooth(a,from,peak)*(1-smooth(a,end,finish))
}

// All joints receive an absolute show time, even the secondary movements.
// Seeking the replay therefore gives the same pose as a continuous drive.
export function addLeviathan(root,weather,maps,events){
  const skin=carapaceMaterial(weather,maps.chitin,events)
  const {thorax,head,jaw,tendrils}=cephalothorax(root,skin)
  const legs=[],arms=[]
  const bodyPoint=(x,y,z)=>v(x,y,z).applyQuaternion(thorax.quaternion).add(thorax.position)
  for(const side of [-1,1]){
    for(let row=-1;row<=1;row++){
      const n=154+3*side+row
      legs.push({side,row,
        upper:makeLimb(root,skin,'Walking leg',35,5.1,n),
        lower:makeLimb(root,skin,'Walking tibia',52,4.51,n+8),
        foot:v(-84+side*(row===0?72:55),-5,-359+row*37),
        pole:v(side,1.29,.47*row)})
    }
    arms.push({side,action:events.find(e=>e.side===side),
      upper:makeLimb(root,skin,'Crusher humerus',41,9.49,23+side),
      lower:makeLimb(root,skin,'Crusher forearm',46,7.5,29+side),
      pole:v(side*.88,.52,-.87),...pincers(root,skin,side)})
  }
  const mid=v(0,0,0),wrist=v(0,0,0)
  return function move(t){
    skin.uniforms.tide.value=t
    const breath=Math.sin(t*1.43)
    let yaw=0,lean=0,lift=0,dip=0,roar=0
    for(const event of events){
      const a=t-event.at
      const turn=envelope(a,-3,-1,.32,2.3)
      const rise=envelope(a,-2.4,-.84,-.66,.16)
      const crash=envelope(a,-.62,.16,.74,2.21)
      yaw+=event.side*(.34*turn+.19*crash)
      lean+=event.side*(rise-.85*crash)
      lift+=rise
      dip+=crash
      roar+=envelope(a,-2.3,-1.3,-.43,.82)
    }
    thorax.position.set(-84+Math.sin(t*.61)*3+yaw*9.5,43+1.8*breath+6*lift-12*dip,-357+4*dip)
    thorax.rotation.set(.042*Math.sin(t*.71)+.28*dip-.14*lift,.14+.11*Math.sin(t*.42)+.53*yaw,.164*lean+.022*breath,'YXZ')
    head.rotation.set(-.028-.24*roar+.29*dip+.066*breath,.11*Math.sin(t*.88)+yaw*.72,-.107*lean,'YXZ')
    jaw.rotation.x=.18+.06*Math.sin(t*1.95)+.63*roar
    for(let i=0;i<tendrils.length;i++){
      const k=i%3
      const motion=Math.sin(t*(1+k*.153)+i*1.4)
      tendrils[i].rotation.set(-.16+.13*motion-.46*dip,.12*Math.cos(t+i),motion*.087+lean*.27)
    }
    for(const {side,row,foot,pole,upper,lower} of legs){
      const shoulder=bodyPoint(side*16,-10+row*2,10*row-5)
      joint(shoulder,foot,pole,35,52,mid)
      segment(upper,shoulder,mid,35)
      segment(lower,mid,foot,52)
    }
    for(const {side,action:ev,upper,lower,base,tip,pole} of arms){
      const a=t-ev.at
      const wind=envelope(a,-2.58,-.78,-.64,.035)
      const hit=envelope(a,-.08,.44,.69,2.39)
      const reach=envelope(a,-2.13,-.17,1.1,3.02)
      const swing=envelope(a,-1.86,-.94,-.67,.07)
      const recoil=envelope(a,.1,.66,1,2.8)
      const shoulder=bodyPoint(side*23,9.4,1)
      const sway=Math.sin(t*.8+side*2)
      const idleX=-84+side*(74+4*sway)
      const idleY=44+3*breath+4*sway
      const idleZ=-351+7*Math.sin(side+t*.74)
      wrist.set(T.MathUtils.lerp(idleX,ev.x,reach)+side*(7*wind-3*recoil),
        T.MathUtils.lerp(idleY,ev.h+24,reach)+wind*26-hit*17,
        T.MathUtils.lerp(idleZ,ev.z-6,reach)+recoil*8)
      joint(shoulder,wrist,pole,41,46,mid)
      segment(upper,shoulder,mid,41)
      segment(lower,mid,wrist,46)
      base.position.copy(wrist)
      base.rotation.set(-.55-.08*sway+.54*reach+.22*recoil,side*(.2+.1*sway),side*(-.33+.28*reach+.77*swing),'YXZ')
      tip.rotation.z=-side*(.21+.12*sway+.48*wind-.18*hit)
    }
  }
}
