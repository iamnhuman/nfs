import * as T from 'three'
import {bindMinus} from './minus-model.js'
import {hideMaterial} from './osteoderm.js'

const v=(x,y,z)=>new T.Vector3(x,y,z)
const {smoothstep:smooth,clamp,lerp}=T.MathUtils
const line=v(),tangent=v()
const envelope=(a,from,peak,end,finish)=>smooth(a,from,peak)*(1-smooth(a,end,finish))

export function joint(a,b,pole,r1,r2,out){
  line.subVectors(b,a)
  const d=Math.max(.0001,line.length())
  line.multiplyScalar(1/d)
  const along=(r1*r1-r2*r2+d*d)/(2*d)
  const depth=Math.sqrt(Math.max(0,r1*r1-along*along))
  tangent.copy(pole).addScaledVector(line,-pole.dot(line)).normalize()
  return out.copy(a).addScaledVector(line,along).addScaledVector(tangent,depth)
}

// The pier is 4.7 m below road level. The left and right outer toe pads
// really are slightly different on the supplied displaced surface.
export const steps=[
  {side:1,lift:.47,land:2.16,x:-57,z:-342},
  {side:-1,lift:4.46,land:6.15,x:-104.3,z:-341.6},
  {side:1,lift:8.2,land:10.44,x:-69,z:-341.4}
]
export function tread(side,t,ankle){
  const y=(side===1?12.746425:12.63775)-4.7
  ankle.set(-82+side*17,y,-360+side*2)
  let swing=0
  for(const step of steps){
    if(step.side!==side||t<step.lift)continue
    const f=smooth(t,step.lift,step.land)
    swing=4*f*(1-f)
    ankle.set(lerp(ankle.x,step.x,f)+side*swing*2.13,y+7.45*swing,lerp(ankle.z,step.z,f))
  }
  return swing
}

const axis=v(),delta=v(),goal=v(),pivot=v(),turn=new T.Quaternion(),parentQ=new T.Quaternion()
function rotateWorld(bone,q){
  bone.parent.getWorldQuaternion(parentQ)
  bone.quaternion.copy(parentQ.invert()).multiply(q)
}
// The bones have real off-axis pivots. Align each rest link from the supplied
// skeleton (including the slight left-right asymmetry) instead of stretching it.
function pointAt(bone,offset,dir,reference){
  axis.copy(offset).normalize().applyQuaternion(reference)
  turn.setFromUnitVectors(axis,dir.normalize()).multiply(reference)
  rotateWorld(bone,turn)
}
function chain(a,b,c){
  const l1=b.restOffset.length(),l2=c.restOffset.length(),reach=l1+l2-.13
  const mid=v()
  return {
    reach,
    aim(end,pole,ref,wrist){
      a.getWorldPosition(pivot)
      delta.subVectors(end,pivot)
      const len=delta.length()
      goal.copy(pivot).addScaledVector(delta,clamp(len,Math.abs(l1-l2)+.3,reach)/Math.max(len,1e-6))
      joint(pivot,goal,pole,l1,l2,mid)
      pointAt(a,b.restOffset,delta.subVectors(mid,pivot),ref)
      pointAt(b,c.restOffset,delta.subVectors(goal,mid),ref)
      rotateWorld(c,wrist)
    }
  }
}

const rot=(q,x,y,z)=>q.setFromEuler(angles.set(x,y,z,'YXZ'))
const angles=new T.Euler()
function limb(b,s){
  const get=id=>b[id+(s>0?'.L':'.R')]
  const hip=get('leg'),shoulder=get('shoulder'),arm=get('arm'),hand=get('wrist')
  return {s,get,hip,arm,shoulder,hand,
    leg:chain(hip,get('knee'),get('ankle')),ankle:v(),offset:v(),
    reach:chain(arm,get('elbow'),hand),
    // Position of the lowest nail relative to the wrist, in bind space.
    claw:s>0?v(-.06854,-4.52719,6.37501):v(.58244,-3.75912,7.62961)}
}

export function addLeviathan(root,weather,maps,events,compact=false){
  const skin=hideMaterial(weather,maps,events)
  const {model,byName:b}=bindMinus(maps.monster,skin,compact)
  root.add(model)
  const pelvis=b.lowerbody
  const tail=Array.from({length:16},(_,j)=>b[j?'tail'+(j+1):'tail'])
  const arms=[limb(b,1),limb(b,-1)]
  const poseQ=new T.Quaternion(),reference=new T.Quaternion()
  const a=v(),pole=v(),wrist=v(),idle=v()
  const masses=[
    [pelvis,0,0,-2,13.8],[b.upperbody2,0,2,0,13.2],[b.upperbody4,0,0,0,13.1],
    [b.neck,0,2,0,9.3],[b.neck2,0,1,0,7.2],[b.head,0,0,4.6,5.05],
    [b.head,0,-1.67,9,3.03],[b.jaw,0,-2.1,4,2.95]]
  for(const {s,get} of arms)masses.push([get('arm'),s*2,-4,0,4.8],
    [get('elbow'),0,-1,3,4.1],[get('wrist'),0,-1,2,2.4],[get('leg'),s*3,-5,0,10.1])

  function harbourPose(t){
    const ui=skin.uniforms
    ui.tide.value=t
    const breath=Math.sin(t*1.43),turning=Math.sin(t*.87-.5)
    let yaw=0,lean=0,lift=0,dip=0,roar=0,step=0,stamp=0,curl=0
    for(const ev of events){
      const p=t-ev.at
      const wind=envelope(p,-2.49,-.96,-.68,.07)
      const strike=envelope(p,-.64,.16,.48,1.84)
      yaw+=ev.side*(.72*envelope(p,-2.72,-1.28,.25,2.12)+.2*strike)
      lean+=ev.side*(.72*wind-strike)
      lift+=wind
      dip+=strike
      roar+=envelope(p,-2.36,-1.71,-.67,.14)*(1+.054*Math.sin(p*9.2))
      curl+=ev.side*envelope(p,-1.94,-.7,-.23,1.42)
    }
    for(const p of steps){
      step+=envelope(t,p.lift,p.lift+.54,p.land-.65,p.land)
      stamp+=envelope(t,p.land-.23,p.land+.09,p.land+.16,p.land+.73)
    }
    // The shorter release between the second hit and the final step turns
    // the ridgeline toward the bridge before the head follows the car.
    const release=envelope(t,7.58,8.41,8.97,10.31)
    roar+=release*.87
    const advance=smooth(t,.37,3.73)*10.4+smooth(t,4.2,7.7)*9.2+smooth(t,8.57,12.4)*3.3
    const lateral=9.5*envelope(t,1.1,3.45,4.02,6.27)-7.8*envelope(t,4.94,6.86,8.37,11.3)
    const heading=.078+.163*yaw+.044*Math.cos(t*.63)
    pelvis.rotation.set(.035*dip-.024*lift+.008*breath,heading,.04*lean+.009*breath,'YXZ')
    const x=-82+lateral+.76*Math.sin(.92*t),z=-362+advance
    let height=38.38+.45*breath+.83*step+1.57*lift-3.32*dip-1.9*stamp
    // Lower the sacrum when a stride would over-extend either planted leg.
    // A smooth minimum prevents a snap as the load transfers between feet.
    for(const limb of arms){
      const {s,ankle,hip,leg}=limb
      limb.swing=tread(s,t,ankle)
      a.copy(hip.restOffset).applyQuaternion(pelvis.quaternion)
      const horizontal=(a.x+x-ankle.x)**2+(a.z+z-ankle.z)**2
      const max=ankle.y+Math.sqrt(Math.max(.01,leg.reach**2-horizontal))-a.y
      height=.5*(height+max-Math.hypot(height-max,.98))
    }
    pelvis.position.set(x,height,z).sub(pelvis.parent.rest)
    for(const {s,leg,swing,ankle} of arms){
      rot(poseQ,.156*swing,s*.079,-s*.045*swing)
      leg.aim(ankle,pole.set(s*.59,.035,1),pelvis.quaternion,poseQ)
    }

    // Weight rolls from the pelvis through the chest before the neck catches
    // up. Each layer is evaluated at absolute time for arbitrary replay seeks.
    const bend=.194*dip-.162*lift+.024*breath+.037*stamp
    const roll=.175*lean+.026*turning
    const twist=.486*yaw+.083*turning+.087-.475*release
    for(let j=0;j<4;j++){
      const part=b[j?'upperbody'+(j+1):'upperbody'],f=.16+.06*j
      part.rotation.set(f*bend,f*twist,f*roll,'YXZ')
    }
    const look=.153+.167*yaw+.108*Math.sin(.951*t-.58)-.25*release
    b.neck.rotation.set(-.121*roar+.052*dip+.018*breath,look*.37,-.21*roll,'YXZ')
    b.neck2.rotation.set(-.112*roar+.064*dip+.024*Math.sin(1.36*t-.42),look*.31,-.224*roll,'YXZ')
    b.head.rotation.set(.124-.205*roar+.053*dip+.047*Math.sin(t*.95),look*.32-.19*yaw,
      .038*Math.sin(.89*t)-.081*curl,'YXZ')
    b.jaw.rotation.x=.021+.031*Math.sin(t*1.85)+.564*roar+.062*dip
    b.tongue.rotation.x=-.156*roar+.027*Math.sin(3.6*t)
    b.tongue2.rotation.x=-.18*roar+.075*Math.sin(5.12*t)
    const blink=envelope(t,.69,.78,.815,.96)+envelope(t,4.06,4.15,4.21,4.38)+
      envelope(t,7.34,7.41,7.46,7.61)+envelope(t%6.79,5.04,5.11,5.16,5.3)
    ui.roar.value=roar
    for(const {s,get,reach,arm,shoulder,claw} of arms){
      const ev=events[s>0?0:1],p=t-ev.at
      const wind=envelope(p,-2.04,-.78,-.59,.005)
      const strike=envelope(p,-2.42,-.23,.58,2.67)
      const force=envelope(p,.0,.38,.64,1.95)
      const sway=Math.sin(t*.79+2*s)
      get('eye').rotation.set(.083+.034*turning,-s*.092-.13*curl,0)
      get('eyelid').rotation.x=.48*blink+.056*dip
      get('eyelid2').rotation.x=-.29*blink
      get('eyebrow').rotation.z=-s*(.078+.155*roar)
      get('eyebrow2').rotation.z=-s*.075*dip
      shoulder.rotation.set(-.21*wind,.32*s*strike,.255*s*wind-.13*s*force,'YXZ')
      arm.getWorldPosition(a)
      shoulder.getWorldQuaternion(reference)
      idle.set(s*(8.68+sway*1.72),-14.47+1.42*sway,10.91+2.3*sway).applyQuaternion(reference).add(a)
      // A power stroke hooks the inner roof edge. The flexing finger bones
      // close on the follow-through, once the panel has started to shear.
      rot(poseQ,.056+.4*strike-.49*wind+.279*force,s*(.13+.514*strike),s*(-.12+.28*wind))
      wrist.set(ev.x-s*7.75-s*8.2*wind,ev.h-1.28+19.8*wind-10.6*force,ev.z-6.6-9.4*wind+1.8*force)
        .sub(a.copy(claw).applyQuaternion(poseQ)).lerp(idle,1-strike)
      pole.set(s*.92,-.44+.91*wind,-.73)
      reach.aim(wrist,pole,reference,poseQ)
      const grip=.087*(1-strike)+.36*force-.102*wind
      for(const finger of ['fore','middle','third']){
        get(finger+'1').rotation.x=grip
        get(finger+'2').rotation.z=-s*grip*.61
      }
      get('thumb').rotation.y=s*grip*.75
    }

    // The sixteen imported tail pivots follow a delayed travelling wave.
    // Apply in a gravity frame so a low shoulder never drives the tip into
    // the quay. Dorsals remain attached to their own authored parent bones.
    for(let i=0;i<tail.length;i++){
      const k=i/15,delay=t-2.37*k
      const theta=.083+3.67*k+.074*Math.sin(delay*1.38-.5)+.13*yaw*(1-k)
      const clearance=(1.-smooth(k,.17,.47))*Math.max(0,39.35-height)*.0308
      const pitch=.046+clearance+.62*k*k+(.022+.12*k)*Math.sin(delay*1.87-1.3)+.039*stamp
      rotateWorld(tail[i],rot(poseQ,pitch,theta,.052*Math.sin(delay),'YXZ'))
    }
    for(let j=1;j<16;j++){
      const plate=b[j===1?'spine':'spine'+j]
      if(plate)plate.rotation.x=-(.022+.066*roar)*Math.sin(2.12*t-j*.35)
    }
  }
  // Run the supplied skeleton, using the same knee lengths, planted ankles,
  // finger joints and delayed tail as the harbour attack. In particular the
  // model root stays at the origin for the depth and velocity passes.
  // Reach constraints are evaluated in world space, after the transition
  // from the quayside take. Never blend solved knees: that moves the sole
  // even if the two animations share exactly the same planted ankle.
  function brace(p){
    const {feet}=p
    let x=pelvis.position.x+pelvis.parent.rest.x,z=pelvis.position.z+pelvis.parent.rest.z
    let height=pelvis.position.y+pelvis.parent.rest.y
    for(let i=0;i<2;i++){
      const f=feet[i],{s,ankle,hip,offset}=arms[i]
      ankle.set(f.x,f.y+(s===1?12.746425:12.63775),f.z)
      offset.copy(hip.restOffset).applyQuaternion(pelvis.quaternion)
    }
    // Place both hips within reach at the same time. A wide lunge can
    // put the two supports further apart than two normal strides, so
    // favour their midpoint smoothly as the available slack runs out.
    const [left,right]=arms
    const lx=left.ankle.x-left.offset.x,lz=left.ankle.z-left.offset.z
    const rx=right.ankle.x-right.offset.x,rz=right.ankle.z-right.offset.z
    const mx=(lx+rx)*.5,mz=(lz+rz)*.5
    const slack=Math.max(.001,24.8-.5*Math.hypot(lx-rx,lz-rz))
    const w=(1-envelope(p.t,-1.24,-.53,.55,1.21))*slack/Math.hypot(slack,x-mx,z-mz)
    x=lerp(mx,x,w)
    z=lerp(mz,z,w)
    for(let i=0;i<2;i++){
      const {ankle,offset,leg}=arms[i],f=feet[i]
      const r2=(x+offset.x-ankle.x)**2+(z+offset.z-ankle.z)**2
      const limit=ankle.y+Math.sqrt(Math.max(.01,leg.reach**2-r2))-offset.y
      height+=.5*(limit-height-Math.hypot(height-limit,.91))*(1-smooth(f.swing,0,.55))
    }
    pelvis.position.set(x,height,z).sub(pelvis.parent.rest)
    rot(reference,0,p.heading+Math.PI,0)
    for(let i=0;i<2;i++){
      const f=feet[i],{s,leg,ankle}=arms[i]
      rot(poseQ,f.pitch,f.heading+Math.PI,-s*.042*f.swing)
      leg.aim(ankle,pole.set(s*.56,.056,1).applyQuaternion(reference),pelvis.quaternion,poseQ)
    }
  }
  function running(p){
    const {x,z,stride,feet,side,lift,weight,reach,time,lean,attention}=p
    const yaw=p.heading+Math.PI
    const beat=Math.cos(stride),roll=Math.sin(stride)
    const wind=lift*side,impact=weight*side
    const effort=.5+.5*Math.sin(3.64*time+.12)
    const breath=Math.sin(time*2.21)
    const roar=.81*envelope(p.intro,0,.47,.92,2.11)+.77*envelope(p.t,-1.43,-.83,-.26,.24)
    const open=.16+.74*roar+.072*effort
    skin.uniforms.roar.value=open
    skin.uniforms.tide.value=time
    pelvis.rotation.set(.073+.035*lift+.051*weight,
      yaw+.107*beat+.104*wind,lean+.048*roll-.067*wind+.061*impact,'YXZ')
    const ground=(feet[0].sole+feet[1].sole)*.5
    const height=39.8-1.73*Math.cos(stride*2)+.34*breath+2.2*lift-4.8*weight+.77*ground
    pelvis.position.set(x,height,z).sub(pelvis.parent.rest)
    const twist=-.234*beat-.172*wind+.163*impact
    const pitch=.253+.038*roll-.14*lift+.233*weight+.027*effort
    for(let i=0;i<4;i++){
      const q=.16+.06*i
      b[i?'upperbody'+(i+1):'upperbody'].rotation.set(q*pitch,q*twist,
        q*(-.095*roll+lean*.42-.126*wind+.105*impact),'YXZ')
    }
    const look=attention*.82+beat*.13+wind*.07-.094*impact
    const chin=.48+.087*reach-.41*roar+.057*breath
    b.neck.rotation.set(chin*.29,look*.37,.029*roll,'YXZ')
    b.neck2.rotation.set(chin*.32,look*.37,-lean*.46,'YXZ')
    b.head.rotation.set(chin*.39,look*.26,-lean*.38-.061*wind,'YXZ')
    b.jaw.rotation.x=.042+open*.565
    b.tongue.rotation.x=-.08-open*.11+.043*Math.sin(5.1*time)
    b.tongue2.rotation.x=-open*.19+.077*Math.sin(6.5*time)
    const blink=envelope(time%5.13,1.52,1.63,1.66,1.8)
    for(const {s,get,arm,shoulder,reach:chain} of arms){
      const stroke=s*(beat*.87+roll*.28+.89*wind-.37*impact)
      get('eye').rotation.set(.164+.063*reach,-s*.076+.13*look,0)
      get('eyelid').rotation.x=.48*blink+.061*weight
      get('eyelid2').rotation.x=-.29*blink
      get('eyebrow').rotation.z=-s*(.17+.06*roar)
      get('eyebrow2').rotation.z=-s*.057*weight
      shoulder.rotation.set(-.154*stroke,-s*.19*stroke,s*(.079+.154*lift),'YXZ')
      arm.getWorldPosition(a)
      rot(reference,.034,yaw+.092*stroke,lean)
      wrist.set(s*(8.89+2.7*lift),-13.1+4.1*stroke+2.48*lift,10.5+7.72*stroke)
        .applyQuaternion(reference).add(a)
      rot(poseQ,.215-.18*stroke,yaw-s*(.26+.128*stroke),-.187*s)
      pole.set(s*.82,-.49,-.79).applyQuaternion(reference)
      chain.aim(wrist,pole,reference,poseQ)
      const grip=.17+.091*weight+.084*stroke
      for(const finger of ['fore','middle','third']){
        get(finger+'1').rotation.x=grip
        get(finger+'2').rotation.z=-s*grip*.61
      }
      get('thumb').rotation.y=s*grip*.75
    }
    for(let i=0;i<tail.length;i++){
      const k=i/15,delay=time-2.55*k
      const swing=(.156+.39*k)*Math.sin(2.08*delay-.3)+lean*(1+3*k)
      const clearance=(1-smooth(k,.14,.53))*Math.max(0,43.7-height)*.029
      rotateWorld(tail[i],rot(poseQ,.105+clearance+.24*k*k+.083*Math.sin(delay*2.5),
        yaw+swing,.057*Math.sin(delay)))
    }
    for(let j=1;j<16;j++){
      const plate=b[j===1?'spine':'spine'+j]
      if(plate)plate.rotation.x=-(.039+.047*roar)*Math.sin(3.29*time-j*.38)
    }
  }
  const bones=model.skeleton.bones
  const before=bones.map(()=>new T.Quaternion())
  const previousRoot=v()
  return function move(t,run=null){
    const ui=skin.uniforms
    if(!run||run.blend<1)harbourPose(t)
    if(run){
      const mix=run.blend,oldRoar=ui.roar.value
      if(mix<1){
        previousRoot.copy(pelvis.position)
        for(let i=0;i<bones.length;i++)before[i].copy(bones[i].quaternion)
      }
      running(run)
      if(mix<1){
        pelvis.position.lerp(previousRoot,1-mix)
        for(let i=0;i<bones.length;i++)bones[i].quaternion.slerp(before[i],1-mix)
        ui.roar.value=lerp(oldRoar,ui.roar.value,mix)
      }
      brace(run)
      model.boundingSphere.center.set(run.x,43,run.z)
      model.boundingSphere.radius=165
    }else{
      model.boundingSphere.center.set(-95,39,-365)
      model.boundingSphere.radius=123
    }
    root.updateWorldMatrix(true,true)
    for(let i=0;i<masses.length;i++){
      const [bone,u,h,w,r]=masses[i]
      a.set(u,h,w).applyMatrix4(bone.matrixWorld)
      ui.bulk.value[i].set(a.x,a.y,a.z,r)
    }
  }
}
