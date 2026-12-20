import {body,axle,exhaust} from '../../src/gt500.js'
import {v,X,Y,Z,sides,abs,PI,tau,cos,sin,sqrt,patch,mix,smooth,levels,times,lathe,
  hose,plate,billet,tube,part,material} from './shop.mjs'
import {main,skirt,seal,bolts,dark,carbon,vermilion,print} from './graphics.mjs'
import {tail,upper,flank} from './profile.mjs'
import {face} from './fascia.mjs'

const mirror=part('SideMirror',material('Silvered',0x75869b,.123,.81))
function wing(){
  // Inverted airfoil with a pressure-side print and a roll at the nose.
  // The mounting blades feed down into two slots below the raised deck.
  const aerofoil=(x,u,s)=>{
    const r=abs(x/.936),thick=.033*Math.sin(.97*PI*u)**.61*(1-.58*u)
    const camber=.039*Math.sin(u*PI)
    return v(x,1.054+u*.076-camber+s*(.0027+thick)+.009*r**4,2.063+.331*u+.029*r**2)
  }
  for(const sign of sides){
    patch(carbon,56,30,(u,t)=>aerofoil(mix(-.936,.936,u),t,sign),Y.clone().multiplyScalar(sign))
    const g=(x,t)=>aerofoil(x,sign>0?1:0,t)
    patch(carbon,56,2,(u,t)=>g(mix(-.936,.936,u),2*t-1),Z.clone().multiplyScalar(sign))
  }
  print('wing',(u,t)=>aerofoil(mix(-.837,.837,u),.967-.708*t,1).addScaledVector(Y,.002),
    Y,52,22)
  const blade=(x,u)=>aerofoil(x,1,1).add(v(0,.0047*u,.0008))
  patch(vermilion,52,1,(u,t)=>blade(mix(-.935,.935,u),t),Z)
  for(const s of sides){
    const a=X.clone().multiplyScalar(s)
    const outline=[[2.017,1.061],[2.055,1.116],[2.118,1.134],[2.427,1.146],[2.46,1.109],
      [2.454,.962],[2.374,.93],[2.269,.941],[2.227,.99],[2.091,1.012]]
    plate(carbon,outline,v(s*.94,0,0),Z,Y,.008,.0015)
    print('race',(u,t)=>v(.945*s,1.004+.119*t,2.307-s*(u-.5)*.133),a,4,3)
    plate(vermilion,[[2.022,1.057],[2.068,1.117],[2.229,1.124],[2.158,1.102],[2.08,1.104]],
      v(s*.9452,0,0),Z,Y,.002,.0004)
    for(const [z,y] of [[2.118,1.056],[2.283,1.072],[2.389,1.106]]){
      lathe(bolts,v(.945*s,y,z),a,[[0,.004],[.002,.005],[.002,.0001]],6)
    }
    const mount=[[2.061,.792],[2.159,.809],[2.189,.966],[2.228,1.008],[2.304,1.047],
      [2.295,1.064],[2.132,1.041],[2.105,1.004],[2.093,.914]]
    plate(carbon,mount,v(.387*s,0,0),Z,Y,.015,.002)
    billet(dark,v(.387*s,.837,2.122),[.044,.023,.15],.006,[-.087,0,0])
    for(const z of [2.077,2.174])
      lathe(bolts,v(.386*s,.852,z),Y,[[0,.008],[.004,.007],[.004,.0001]],8)
  }
}

function splitter(){
  const deck=[[-.955,-1.81],[-.972,-2.235],[-.821,-2.353],[-.422,-2.451],
    [0,-body.halfLength+.002],[.422,-2.451],[.821,-2.353],[.972,-2.235],[.955,-1.81],
    [.56,-1.838],[.52,-.991],[.838,-.963],[.879,.941],[.518,.965],[.518,1.799],
    [.81,1.854],[.786,2.06],[-.786,2.06],[-.81,1.854],[-.518,1.799],[-.518,.965],
    [-.879,.941],[-.838,-.963],[-.52,-.991],[-.56,-1.838]]
  plate(carbon,deck,v(0,.087,0),X,Z,.042,.002)
  // Curved splitter lip and the pairs of dive planes follow the bumper.
  for(const s of sides){
    const a=X.clone().multiplyScalar(s)
    if(s<0)hose(vermilion,deck.slice(0,9).map(([x,z])=>v(x,.078,z+.002)),.004,6)
    for(const row of [0,1]){
      const blade=(u,t)=>{
        const x=.606+.308*u+.081*sin(PI*u)*t
        const z=face(false,s*x,.22).z
        return v(s*Math.min(.974,x),.204+.094*row+.055*u*u+.062*t*u,z-.008-.038*t+.17*u**5)
      }
      patch(carbon,22,7,blade,Y)
      hose(carbon,levels(0,1,24).map(u=>blade(u,1)),.0058,6)
    }
    // Louvered front fender vents bleed pressure out of the wheelhouse.
    for(const start of [-1.79,1.211]){
      patch(seal,16,30,(u,t)=>upper(s*(.704+.146*u),start+.368*t).addScaledVector(Y,.002),Y)
      for(let i=0;i<6;i++){
        const flap=(u,t)=>upper(s*(.699+.154*u),start+i*.059+.053*t)
          .addScaledVector(Y,.003+.016*t*sin(PI*u)**.42)
        patch(carbon,12,4,flap,Y)
        hose(dark,levels(0,1,12).map(u=>flap(u,1)),.0017,6)
      }
    }
    const hood=(u,t)=>upper(s*(.053+(.318+.071*t)*u),mix(-1.776,-1.148,t))
    patch(seal,23,26,(u,t)=>hood(u,t).addScaledVector(Y,.002),Y)
    for(let i=0;i<7;i++){
      const fin=(u,t)=>hood(u,(i+.89*t)/7).addScaledVector(Y,.003+.022*t*sin(PI*u)**.36)
      patch(carbon,23,5,fin,Y)
      hose(dark,levels(0,1,22).map(u=>fin(u,1)),.0023,6)
    }
    // Sculpted side channel. Upper and lower lips converge toward the
    // rear wheel, exposing a separate black undercut and the outlet pipe.
    plate(carbon,[[-.96,.056],[.951,.057],[.944,.144],[.854,.279],[.74,.252],[.389,.141],
      [-.709,.107],[-.897,.163]],v(s*.902,0,0),Z,Y,.128,.0027)
    plate(vermilion,[[-.943,.064],[.931,.064],[.913,.078],[-.923,.078]],
      v(s*.967,0,0),Z,Y,.002,.0003)
    for(let j=0;j<3;j++){
      const fin=[[-.93,.112],[-.696,.124],[-.777,.207],[-.911,.34]]
      plate(carbon,fin.map(([z,y])=>[z+.065*j,y-.017*j]),v((.957-.018*j)*s,0,0),Z,Y,.009,.0017)
    }
    const scoop=(u,t)=>{
      const z=mix(.297+.221*t,.931-.087*t,u)
      const y=mix(.176+.11*u,.383+.245*u,t)
      return flank(s,z,y).addScaledVector(a,.002)
    }
    patch(seal,26,15,scoop,a)
    const edge=(u,t)=>scoop(u,t).lerp(v(.967*s,.215+.294*t,.937-.067*t),u**1.5)
    patch(carbon,27,10,edge,a)
    hose(main,levels(0,1,37).map(u=>edge(u,1)),.008,8)
    hose(vermilion,levels(0,1,27).map(u=>edge(u,0)),.006,8)
  }
  // A heat-blued titanium wastegate and main exhaust at the right sill.
  for(const [z,r] of [[exhaust.z,exhaust.radius],[.667,.026]]){
    const o=v(exhaust.x,exhaust.y,z)
    const a=v(1,.01,exhaust.sweep).normalize()
    lathe(seal,o,a,[[-.098,.002],[-.097,r],[-.003,r],[0,r*.98],[0,.0001]],44)
    lathe(bolts,o,a,[[-.058,r],[.004,r],[.006,r*.907],[.004,r*.876],[-.013,r*.87]],44)
  }
}
function diffuser(){
  // The tunnels flare from the flat floor into a curved extraction lip.
  // The fences trail the throat and tuck back under the body at the sides.
  const board=(u,t)=>{
    const a=abs(u)
    const arch=.033*smooth(a,.095,.32)-.092*smooth(a,.59,.988)
    return v(u*.898,.071+t*t*(.143+arch),1.776+.692*t-.194*a**3)
  }
  patch(carbon,58,23,(u,t)=>board(2*u-1,t),Y.clone().negate())
  for(const s of sides){
    const point=(u,t)=>{
      const h=.339+.082*(1-u**3)-.071*smooth(u,.69,1)
      return face(true,s*(.891*u),mix(.104,h,t),-.007-.016*t)
    }
    patch(skirt,60,17,point,Z)
    hose(carbon,levels(0,1,49).map(u=>point(u,1)),.008,8)
    const bed=(u,t)=>{
      const q=board(s*u,1).lerp(point(u,.97),t)
      q.z-=.033*sin(PI*t)
      return q
    }
    patch(carbon,44,9,bed,Z)
    hose(vermilion,levels(0,1,54).map(u=>board(s*u,1)),.0052,8)
    for(const [x,sweep] of [[.103,.078],[.421,.13],[.731,.197],[.881,.263]]){
      const k=x/.898,q=board(k,1),lip=q.z+.0088
      const shape=[[1.807,.081],[2.033,.064],[lip-sweep,.062],[lip-.049,.095],
        [lip-.006,q.y-.045],[lip,q.y-.011],[lip-.009,q.y+.001],
        [q.z-.085,q.y-.014],[2.076,.116],[1.962,.098]]
      plate(weir,shape,v(x*s,0,0),Z,Y,.013,.0016)
      const side=X.clone().multiplyScalar(s)
      const shoe=v((x+.007)*s,.093,lip-sweep-.025)
      lathe(bolts,shoe,side,[[0,.007],[.003,.006],[.003,.0002]],8)
      lathe(seal,shoe,side,[[.0025,.003],[.0035,.003],[.0035,.0001]],6)
    }
    // Two heat grilles flank the rain light. Horizontal shelves stand
    // proud of the perforated insert, with visible radiused end returns.
    const mesh=(u,t)=>bed(.146+.438*u,.162+.585*t)
      .add(v(0,0,.006+.002*sin(PI*u)))
    print('mesh',mesh,Z,26,6)
    for(let j=0;j<3;j++){
      const lip=(u,t)=>mesh(u,.04+.42*j+.071*t).add(v(0,0,.002+.017*t))
      patch(weir,24,3,lip,Y)
      hose(dark,levels(0,1,26).map(u=>lip(u,1)),.0022,6)
    }
    for(let j=0;j<=5;j++){
      const a=.153+.098*j,p=bed(a,.889)
      lathe(bolts,p,Z,[[0,.0055],[.005,.0055],[.005,.0001]],8)
    }

    // A recessed bank of tapered extraction vanes, flush with the arch.
    const normal=X.clone().multiplyScalar(s)
    const louvre=(u,t)=>{
      const z=1.796+.263*u+.047*t
      const y=mix(.187+.024*u,.548-.053*u,t)
      return flank(s,z,y).addScaledVector(normal,.004)
    }
    patch(seal,24,14,louvre,normal)
    for(let j=0;j<5;j++){
      const blade=(u,t)=>louvre(j*.189+.129*u,.018+.962*t)
        .addScaledVector(normal,.002+(.018-.002*j)*u*sin(PI*t)**.41)
      patch(carbon,4,16,blade,normal)
      hose(dark,levels(0,1,16).map(t=>blade(1,t)),.0027,6)
    }
    const arch=(u,t)=>flank(s,mix(1.784,tail,t),.109+.082*u+.061*t).add(v(s*.004,0,0))
    patch(carbon,8,24,arch,normal)
    for(const [u,t] of [[0,0],[1,0],[1,1],[0,1]])
      lathe(bolts,louvre(u,t),normal,[[0,.004],[.004,.004],[.004,.0001]],8)
  }
  // Rear-facing rain light, glass cover gasket and a woven recovery loop.
  const lamp=v(0,.316,2.413)
  billet(carbon,lamp,[.17,.109,.097],.014)
  billet(dark,lamp.clone().add(v(0,0,.046)),[.146,.081,.01],.004)
  billet(seal,lamp.clone().add(v(0,0,.051)),[.121,.073,.009],.004)
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
    const cell=lamp.clone().add(v((j-2)*.022,(i-1)*.021,.055))
    lathe(rain,cell,Z,[[0,.009],[.003,.0087],[.005,.005],[.006,.0001]],12)
  }
  for(const s of sides)lathe(bolts,lamp.clone().add(v(s*.067,.003,.05)),Z,[[0,.004],[.003,.004],[.003,.0001]],6)
  const eye=v(.597,.319,2.302)
  billet(dark,eye,[.057,.04,.069],.008)
  const sling=(u,t)=>eye.clone().add(v(.019*cos(PI*u)+.014*t,.007-.078*sin(PI*u)**2,.019+.111*sin(PI*u)-.005*t))
  patch(vermilion,34,3,(u,t)=>sling(u,2*t-1),Y)
  for(const k of sides)hose(vermilion,levels(0,1,36).map(u=>sling(u,k)),.0034,6)
}
const weir=part('Fences',material('Underbody',0x161a20,.49,.57))
const rain=part('Rain_Light',material('FogLED',0xf20804,.17,.3,null,.75))
function mirrors(){
  for(const s of sides){
    const base=v(s*.742,.701,-.49),end=v(s*1.002,.805,-.431)
    hose(carbon,[base,v(.81*s,.762,-.474),v(.927*s,.794,-.462),end],u=>.012+.016*(1-u)**2,10,28)
    tube(dark,v(.772*s,.69,-.387),end,.009,8)
    const point=(u,t)=>{
      const k=sin(t*PI/2)
      return v(s*(1.022+.102*k*cos(tau*u)),.837+.051*k*sin(tau*u),-.542+.137*t-.012*k*cos(tau*u))
    }
    patch(carbon,46,13,point,-s,null,null,1)
    patch(mirror,46,5,(u,t)=>point(u,1).lerp(v(1.022*s,.837,-.401),t),Z,null,null,1)
    hose(dark,times(46,i=>point(i/46,1)),.0047,8,0,true)
    hose(vermilion,times(46,i=>point(i/46,.84)),.0041,8,0,true)
  }
}
export function aero(){
  wing();splitter();diffuser();mirrors()
}
