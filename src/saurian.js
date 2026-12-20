import * as T from 'three'
import {anatomy,ocean,iron,onyx,scute,bone,amber,throat,rust} from './osteoderm.js'
import {seeded} from './structure.js'

const muscle=0x5f211d,gum=0x401719
const tan=0x958265,slate=0x485352

// +Z points along the snout. The oral cavity remains open all the way
// back to the hinge, including the soft palate and two rows of teeth.
function cranium(parent,skin){
  const skull=anatomy(parent,skin,'Estuarine skull',937)
  const rand=seeded(219)
  skull.loft([[0,2,-12,1],[0,2,-9,9.5,8],[0,2,-5,12.9,10],[0,2,1,13.1,10.3],
    [0,2,6,11.85,9.8],[0,2,10,10.2,7.7],[0,2,15,8.5,5.7],[0,2,21,7.1,4.36],
    [0,2,25,6.95,4.18],[0,2,27,6,3.48],[0,2,28.7,4.2,2.67],[0,2,29.6,.06]],iron,36,0,.033)
  skull.loft([[0,-4.9,2,3,.4],[0,-4.61,7,10,2.3],[0,-4.41,14,8.5,1.8],
    [0,-3.65,20,7.15,1.49],[0,-2.81,25.3,6.1,1.52],[0,-2,27,3.7,1.02],[0,-1.64,28,.12]],gum,23,0,.013)
  skull.bulb(0,-6.4,5,8.42,4.35,5.2,0x260e0f)
  const lower=anatomy(parent,skin,'Mandible',1702)
  lower.loft([[0,-1,-4,3],[0,-1,1,11.5,5.5],[0,-1,6,10.81,5.15],[0,-1,15,8.86,4],
    [0,-1,21,7.12,3.19],[0,-1,24.21,6,3.49],[0,-1,26.31,3.31,2.6],[0,-1,27,.14]],slate,29,0,.032)
  lower.loft([[0,2.2,0,2],[0,2.2,6,10.23,3.1],[0,2.2,14,8.47,2.27],
    [0,2.2,20,6.23,1.83],[0,2.2,24,5.26,1.44],[0,2.2,26,.21]],muscle,22)
  lower.bulb(0,3.45,12.09,5.84,2.78,9.17,0x922e29)
  for(let i=0;i<5;i++){
    const z=4.8+3*i
    lower.bulb(0,-4.86+i*.37,z,9.14-i*.59,1.92,2.3,throat)
  }
  for(const s of [-1,1]){
    // Paired swept-back brow ridges distinguish a long predatory profile.
    skull.loft([[s*3,6,12,1.7],[s*6.5,8.1,9.61,3.3],[s*7.4,10.36,6,4.64,3.06],
      [s*7.7,12.7,1,4.12,3.32],[s*8.71,14.39,-4.5,3.21,2.85],
      [s*10.18,16.45,-9.1,2.26,1.9],[s*11.5,20.23,-15.9,.16]],scute,16,0,.061)
    skull.spine([s*8.5,12.6,-.4],[s*11,15.8,-9],[s*12.25,20.7,-17.05],1.94,tan)
    skull.bulb(s*10.04,.86,2.96,4.1,7.33,6.75,ocean)
    skull.spine([s*11,-1.9,9],[s*16,2.1,.8],[s*16.7,5.74,-8.89],2.85,scute)
    skull.loft([[s*10,-4.98,4.29,1.14],[s*10.92,-4.33,7,2.19,3.35],
      [s*8.69,-3.55,13.18,2.07,2.9],[s*6.9,-2.49,21,1.81,2.44],
      [s*5.52,-1.29,25.39,1.62,2],[s*2,-.52,28.6,.35]],scute,13)
    skull.bulb(s*9.36,5.21,9.12,3.11,2.64,2.07,onyx)
    skull.bulb(s*10.16,5.41,10.18,1.94,1.22,1.62,amber,3.71,19)
    skull.bulb(s*10.44,5.33,11.6,.43,1.07,.45,onyx)
    skull.bulb(s*10.12,5.85,11.64,.27,.23,.28,0xffe9b2,8)
    skull.loft([[s*5.16,5.99,13.07,.37],[s*7.6,6.23,11.66,1.68],
      [s*10.4,7.23,10.48,1.56],[s*12.5,8.7,6.79,2.31],[s*13.8,9.38,2.31,.12]],slate,13,0,.049)
    skull.spine([s*7.3,3.11,11.73],[s*12.8,3.6,11.53],[s*13.28,6.82,7.92],.96,throat)
    skull.bulb(s*4.76,4.78,24,2.54,1.99,3.14,scute)
    skull.bulb(s*5.33,5.61,25.48,1.41,1.14,1.56,onyx)
    skull.spine([s*3.88,5.85,26.4],[s*3.95,6.79,24.86],[s*6.49,6.12,24.34],.66,slate)
    for(let i=0;i<5;i++){
      const z=12+2.59*i
      skull.bulb(s*(4.93-.42*i),7.48-i*.4,z,1.39,1.22,2.23,i%2===0?slate:scute)
      skull.spine([s*11.4,2.35-i*1.92,1.7-i*.28],[s*(15-i*.46),1.44-i*1.92,-3.88-i*.28],
        [s*(15.27-i*.51),1.13-i*1.94,-10.39-i*.61],1.69,i<2?slate:throat)
    }
    // Teeth are curved toward the throat, staggered as the jaw closes.
    for(let i=0;i<12;i++){
      const z=8.8+i*1.55,x=10.19-.253*i-.057*Math.max(0,i-8)**2
      const y=-5.83+.209*i
      const length=(i===7||i===9?4.41:1.7+rand()*1.49)
      skull.spine([s*x,y,z],[s*(x+.31),y-length*.61,z+.23],[s*(x-.39),y-length,z-.72],i===7?1.14:.82,bone)
      lower.spine([s*(x-.96),3.29,z-.34],[s*(x-.94),4.66,z],[s*(x-1.18),5.09+rand(),z-1.11],.67,bone)
    }
    for(let i=0;i<4;i++){
      const x=1.07+1.54*i,z=27.74-.156*i*i
      skull.spine([s*x,-1.7,z],[s*x,-3.95,z+.39],[s*x*.91,-5.5-rand()*1.02,z-.45],.94,bone)
      lower.spine([s*x,2.71,z-2.55],[s*x,4.13,z-2.6],[s*x*.79,5.34+rand(),z-3.03],.79,bone)
    }
    lower.spine([s*10,-1.25,2.3],[s*11.75,-3.25,3.7],[s*11.71,-5.91,-3.22],2.94,throat)
  }
  const head=skull.finish(),jaw=lower.finish()
  head.add(jaw)
  jaw.position.set(0,-8.43,1)
  return {head,jaw}
}

// Flexible throat and tail share a palette of 24 rigid frames. The weights
// are continuous, including the bands of tiny scales that cross each joint.
export function axialSkeleton(root,skin){
  const trunk=anatomy(root,skin,'Ribcage',137)
  trunk.loft([[0,-12,-3,4.3,7],[0,-7,-2,13.4,13.8],[0,0,-1,18.8,15.6],
    [0,9,1,17.2,16.5],[0,18,3,17.97,17.36],[0,26,5,20.2,17.1],[0,32,6,19.11,14.6],
    [0,37,7,14.28,11.5],[0,41,7.55,8.4,8.3],[0,44,8,2]],ocean,38,0,.042)
  const belly=[]
  for(let j=0;j<17;j++){
    const f=j/16,arch=Math.sin(f*Math.PI)**.64
    for(const [dy,width,shade] of [[0,-.42,.46],[.48,.04,.81],[1.21,.32,1],[2.24,.06,.77]]){
      const y=-7.8+j*2.49+dy
      belly.push([0,y,8.36+6.5*f+3.8*arch,6.85+7.1*arch+width,5.51+width,shade])
    }
  }
  trunk.loft(belly,slate,30,0,.035)
  const rnd=seeded(892)
  for(const s of [-1,1]){
    trunk.bulb(s*12.4,.4,-1,9.35,12.17,13.52,iron)
    trunk.bulb(s*15.72,27.31,3,9.93,10.17,11.58,iron)
    for(let i=0;i<9;i++){
      const y=-3.3+4.25*i
      const width=13+2.34*Math.sin(.43*i)
      for(let j=0;j<6;j++){
        const a=.32+j*.201+.088*rnd()
        const x=s*(width+2.03)*Math.sin(a)
        const z=(16.57-i*.28)*Math.cos(a)+2.07+i*.53
        const size=1.14+rnd()*.93
        trunk.bulb(x,y+2*a+rnd()*.45,z,size,1.97,size*.81,j%3===2?slate:scute,0,8)
      }
      trunk.spine([s*16.93,y,4],[s*(19+i*.28),y+.9,-1],[s*16.4,y+1.65,-9.92],1.8,scute)
    }
    // Raised, interlocking lateral scutes and orange branchial markings.
    for(let j=0;j<4;j++){
      trunk.loft([[s*10,31+j,16,2],[s*15,35.51-j*.02,11-j*3.01,3.69,2.8],
        [s*18.61,36.72-j*.38,6-j*4,3.27],[s*17.4,38.7-j*.42,-1-j*4,.17]],j%2?iron:scute,13)
      trunk.spine([s*13,27+j*2,16-j*.47],[s*23.43,30+j*2,9-j*.87],
        [s*24.58,29.39+j,-2.14-j*2],.85+j*.14,rust)
    }
  }
  const torso=trunk.finish()
  const neck=anatomy(torso,skin,'Flexible neck',23)
  const stations=[]
  for(let i=-2;i<=12;i++){
    const r=12.9-3.17*Math.sin(i*.237)
    stations.push([0,i*2,0,r,r*1.11])
    if(i>=0&&i<11){
      neck.bulb(0,i*2,r*.85,r*.69,2.53,r*.46,i%3===2?slate:throat,0,13)
      for(const s of [-1,1]){
        const x=s*.83*r
        neck.spine([x,i*2,r*.51],[x*1.68,2*i-2,.23*r],[x*1.42,i*2-4.55,-r*.86],1.95,i%3===0?iron:scute)
        if(i>3)neck.spine([x*1.08,i*2,r*.56],[x*1.71,2*i-1.45,.22*r],[x*1.29,i*2-4,-r*.67],.92,rust)
      }
    }
  }
  neck.loft(stations,iron,30,0,.054)
  const throatMesh=neck.finish((x,y)=>17+T.MathUtils.clamp(y/4,0,5.999))
  throatMesh.position.set(0,32,7)
  const skull=cranium(throatMesh,skin)

  const tail=anatomy(torso,skin,'Swimming tail',237)
  const sections=[]
  for(let i=0;i<=48;i++){
    const t=i/48,z=-i*2.4,r=.09+13.4*(1-t)**1.37
    const fin=Math.sin(t*Math.PI)**3
    sections.push([0,0,z,r*.93,r+3.14*fin])
    if(i%2===0&&i<44){
      for(const s of [-1,1]){
        tail.spine([s*r*.76,r*.31,z],[s*r*1.05,r*.39,z-2.8],[s*r*.83,r*.41,z-5.76],r*.19,scute)
        tail.spine([s*r*.67,r*-.24,z],[s*r*1.05,-r*.22,z-1.66],[s*r*.69,-r*.17,z-6.92],r*.12,rust)
      }
    }
  }
  tail.loft(sections,ocean,25,0,.047)
  tail.loft(Array.from({length:17},(_,i)=>[0,1.18+6.1*Math.sin(i*.179),-43-i*4.35,1.7-i*.10,2.8+3.86*Math.sin(i*.225)]),slate,11)
  const stem=tail.finish((x,y,z)=>T.MathUtils.clamp(-z/7.2,0,15.999))
  stem.position.set(0,1,-7)
  return {torso,...skull}
}

function limb(root,skin,part,side,length,radius,seed){
  const p=anatomy(root,skin,part+' '+side,seed)
  const l=length,r=radius
  const shin=part==='Shin',forearm=part==='Forearm'
  const bulky=part==='Thigh'||part==='Upper arm'
  p.loft([[0,-r*.82,0,r*.12],[0,-r*.54,0,r*.85],[0,0,0,r],
    [0,l*.18,0,r*(bulky?1.12:.96),r*1.02],[0,l*.39,0,r*(shin?.84:.93)],
    [0,l*.63,0,r*(bulky?.78:.62)],[0,l*.82,0,r*.61],[0,l*.94,0,r*.63],
    [0,l,0,r*.69],[0,l+r*.36,0,r*.55],[0,l+r*.6,0,.25]],iron,19,0,.043)
  for(const s of [-1,1]){
    p.loft([[s*r*.53,0,0,r*.42],[s*r*.66,l*.24,0,r*.52,r*.69],
      [s*r*.5,l*.47,0,r*(shin?.32:.47),r*.56],[s*r*.23,l*.69,0,r*.28],
      [s*r*.19,l,0,r*.34]],s===side?ocean:slate,10)
  }
  if(bulky){
    const rnd=seeded(901+seed)
    for(let j=0;j<9;j++)for(let k=0;k<4;k++){
      const a=j*.76+.21*k,t=k*.129,y=l*t
      const f=r*(.97-.25*t)
      const size=r*(.14+.11*rnd())
      p.bulb(Math.cos(a)*f,y+rnd()*.76,Math.sin(a)*f,size,size*1.37,size,j%3===0?slate:iron,0,8)
    }
  }
  if(forearm||shin){
    for(let i=0;i<5;i++){
      const y=1.1+i*l*.154,f=r*(1-i*.094)
      p.loft([[0,y-l*.04,0,f*.87],[0,y+l*.051,0,f*1.12],[0,y+l*.12,0,f*.94]],
        i===1?scute:slate,14,0,.084)
      p.spine([f*.85*side,y,0],[f*1.32*side,y+.04*l,-.3],[f*1.46*side,y+.16*l,-.7],r*.21,scute)
    }
  }
  return p.finish()
}

function paw(root,skin,s){
  const p=anatomy(root,skin,'Planted foot '+s,810+s)
  p.bulb(0,.26,2.2,6.42,3.25,8.12,iron)
  for(let j=-1;j<=1;j++){
    const d=13.9-2.09*Math.abs(j)
    p.loft([[j*2,.4,1,3],[j*3.54,.24,6,2.88,2.64],[j*4.24,-.42,9,2.77,1.96],
      [j*4.88,-.45,d,2.08,1.64]],slate)
    p.spine([j*4.88,-.39,d-.87],[j*5.17,.19,d+3.45],[j*5.41,-2.67,d+5.12],1.85,tan)
  }
  p.spine([s*4.71,1.96,0],[s*9.26,2.56,-1.83],[s*9.58,-.29,-4.95],1.53,bone)
  return p.finish()
}

export const clawEnd=[0,-15.72,3.12]
function hand(root,skin,s){
  const p=anatomy(root,skin,'Grasping hand '+s,921+s)
  p.loft([[0,3.73,0,.42],[0,.43,0,4.51,4.3],[0,-3.87,1,6.52,3.82],
    [0,-6.38,1.78,6.57,3.3],[0,-8.14,2,4.72,1.63],[0,-8.36,2,1]],iron,20)
  p.spine([-s*3,-2.1,1],[-s*7.3,-3.14,5],[-s*5.87,-7.75,7.18],2.47,throat)
  p.spine([-s*6.12,-5.94,6.31],[-s*6.6,-8.04,8.29],[-s*3.43,-10.85,8.6],1.23,tan)
  for(let i=-1;i<=1;i++){
    const y=-11.8+Math.abs(i)*1.38
    p.loft([[i*3.27,-3.4,1.41,1.78],[i*4.38,-6.2,1.36,2.46],[i*4.74,-8.7,1.74,1.94],
      [i*4.62,y,2.06,1.64],[i*4.33,y-.76,1.97,1.18]],i===1?ocean:slate,13)
    p.bulb(i*4.59,-6.2,.29,1.92,2.38,1.44,scute)
    p.spine([i*4.53,y+.46,2],[i*4.77,y-2.98,1.06],i?[i*3.56,y-3.78,4.39]:clawEnd,1.67,bone)
  }
  return p.finish()
}

export function appendages(root,skin,events){
  const legs=[],arms=[]
  for(const s of [-1,1]){
    legs.push({s,
      upper:limb(root,skin,'Thigh',s,25,10.87,31+s),
      lower:limb(root,skin,'Shin',s,24,7.49,18+s),
      foot:paw(root,skin,s)})
    arms.push({s,action:events.find(ev=>ev.side===s),
      upper:limb(root,skin,'Upper arm',s,25.8,8.37,73+s),
      lower:limb(root,skin,'Forearm',s,23.3,6.41,65+s),
      palm:hand(root,skin,s)})
  }
  return {legs,arms}
}
