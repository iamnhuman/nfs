import {v,X,Z,patch,part,material,lathe,billet,levels,sin,cos,tau,sides,abs,hose} from './shop.mjs'
import {classic} from './road-profile.mjs'
import {paint,trim,steel,metal,emblem,amber,red,pearl as pearlLens,print,sillLabel,bead} from './road-materials.mjs'
import {mounting} from './road-mount.mjs'
import {editionAero} from './edition-aero.mjs'
import {streetKit} from './mk4-trim.mjs'
import {headlamps,tailRings} from './road-lamps.mjs'

function registration(){
  // Plate and two button-head fasteners sit in the recess below the hatch.
  const center=classic?v(0,.605,2.23):v(0,.564,2.086)
  const width=classic?.322:.29,height=width*.478
  const up=v(0,1,classic?.018:-.349).normalize()
  const out=v().crossVectors(X,up)
  const angle=Math.atan2(up.z,up.y)
  const p=(u,t,d=0)=>center.clone().addScaledVector(X,(u-.5)*width)
    .addScaledVector(up,(t-.5)*height).addScaledVector(out,d)
  billet(trim,p(.5,.5,-.006),[width+.012,height+.013,.013],.005,[angle,0,0])
  billet(steel,p(.5,.5),[width+.004,height+.005,.004],.0019,[angle,0,0])
  print('plate',(u,t)=>p(u,t,.0025),out,1)
  for(const x of [.121,.879]){
    lathe(metal,p(x,.817,.0025),out,[[0,.007],[.002,.007],[.003,.005],[.003,.0001]],16)
    lathe(steel,p(x,.817,.0055),out,[[0,.004],[.002,.0036],[.002,.0001]],6)
  }
}

function finalEdition(){
  editionAero()
  const vinyl=part('GR_Rocker',material('GR_Decal',0xffffff,.354,.16,'Road markings'))
  vinyl.mat.mask=.47
  const back=mounting(paint,'z+')
  print('gr',(u,t)=>back(.325+.07*u,.552+.035*t,.0027),Z,8,3)
  for(const s of sides){
    const side=mounting(paint,'x'+(s>0?'+':'-'))
    const out=v(s,0,0)
    patch(vinyl,22,10,(u,t)=>side(.698-s*(u-.5)*.311+.012*(t-.5),.231+.099*t-s*(u-.5)*.112,.0025),out,sillLabel)
    // Both reflectors are seated in the return of the actual quarter
    // panel. Follow the wheel arc and the compound curvature separately.
    for(const [sign,finish] of [[-1,amber],[1,red]]){
      const base=sign>0?.424:.389
      const marker=(u,t,h)=>{
        const y=base+.157*t
        const z=1.235+Math.sqrt(.36**2-(y-.314)**2)+.051+.023*(u-.5)
        return side(sign*z,y,h)
      }
      patch(trim,4,19,(u,t)=>marker(u,t,.002),out)
      patch(finish,5,18,(u,t)=>marker(.09+.82*u,.022+.956*t,.0036+.00065*sin(u*Math.PI)),out)
      for(let i=0;i<25;i++){
        const a=.051+i*.037
        patch(finish,4,2,(u,t)=>marker(.148+.703*u,a+.007*t,.0045+.00033*sin(t*Math.PI)),out)
      }
    }
    // Matte end cap in the hollow exhaust so the silencer cannot show
    // through the bore when the camera lies on its axis.
    lathe(trim,v(s*.51,.258,2.024),Z,[[0,.054],[.008,.046],[.01,.0001]],40)
  }
}
function mk4(){
  const front=mounting(paint,'z-')
  const badge=(x,y,h)=>front(x,.622+y*.616,h)
  const face=v(0,1.3,-1)
  patch(trim,44,7,(u,t)=>badge(.048*t*cos(tau*u),.033*t*sin(tau*u),.002),face,null,null,1)
  for(const [w,h,up] of [[.045,.03,0],[.013,.028,0],[.033,.011,.01]]){
    const path=levels(0,tau,34).slice(0,-1).map(a=>badge(w*cos(a),up+h*sin(a),.005))
    hose(emblem,path,.0023,6,0,true)
  }
  streetKit()
  // The front shut line is just proud of the original bumper seam.
  bead(trim,levels(-.312,.312,48).map(x=>front(x,.658+.0055*(x/.312)**2,.0023)),.00234,6)
  for(const s of sides){
    const side=mounting(paint,'x'+(s>0?'+':'-'))
    const out=v(s,0,0)
    // Clear lens on the return of the stock bumper ahead of the tyre.
    const flash=(q,a,d)=>side(-1.698+.06*q*cos(a),.45+.0185*q*sin(a)+.004*q*cos(a),d+.0028)
    const frame=[[1.11,.001],[1.04,.004],[1,.005],[.88,.005],[.8,.003]]
    patch(metal,42,frame.length-1,(u,t,i,j)=>flash(frame[j][0],u*tau,frame[j][1]),out,null,null,1)
    patch(pearlLens,42,5,(u,t)=>flash(t*.94,u*tau,.004+.0034*(1-t*t)),out,null,null,1)
    for(let i=-8;i<=8;i++){
      const x=.00588*i,z=-1.698+x,r=.015*Math.sqrt(1-(x/.053)**2)
      bead(i===-3||i===-4?amber:metal,levels(-r,r,6).map(y=>side(z,.45+y+x*.069,.0103-.0025*(x/.06)**2)),.00071,5)
    }
    // Rolled intake surround and a shadowed duct ahead of the rear tyre.
    // Keep the intake behind the 25 mm step where the rocker meets
    // the door. Following both sides of that seam folds the dark insert.
    const port=(a,r,d)=>{
      const y=.388+.054*r*sin(a)
      return side(.817+.053*r*cos(a)+.131*(y-.388),y,d)
    }
    const edge=[[1.33,-.0008],[1.26,.0016],[1.13,.0038],[1.02,.0043],[.972,.0035],[.94,.0019]]
    patch(paint,48,edge.length-1,(u,t,i,j)=>port(tau*u,...edge[j]),out,null,null,1)
    patch(trim,48,7,(u,t)=>port(tau*u,.952*t,.0019+.0006*t**3),out,null,null,1)
    for(let i=-5;i<=5;i++){
      const y=.0073*i,x=Math.sqrt(.858**2-(y/.054)**2)
      bead(trim,levels(-x,x,12).map(z=>side(.817+.053*z+.131*y,.388+y,.0035)),.00066,4)
    }

  }
}
export function roadTrim(){
  registration()
  if(classic){mk4();tailRings()}
  else finalEdition()
  headlamps()
}
