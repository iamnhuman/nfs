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
    for(const side of sides){
      const local=X.clone().multiplyScalar(side)
      const shoe=v(s*.237+.011*side,0,0)
      plate(weir,[[2.10,.949],[2.128,1.027],[2.227,1.036],[2.196,.989],[2.166,.943]],
        shoe,Z,Y,.006,.0011)
      for(const [z,y] of [[2.135,.975],[2.154,1.013],[2.204,1.022]]){
        const p=shoe.clone().add(v(0,y,z))
        lathe(bolts,p,local,[[.002,.007],[.005,.007],[.005,.0001]],8)
        lathe(seal,p,local,[[.005,.0034],[.006,.0034],[.006,.0001]],6)
      }
    }
    plate(carbon,mount,v(.237*s,0,0),Z,Y,.015,.002)
    billet(dark,v(.237*s,.837,2.122),[.044,.023,.15],.006,[-.087,0,0])
    for(const z of [2.077,2.174])
      lathe(bolts,v(.236*s,.852,z),Y,[[0,.008],[.004,.007],[.004,.0001]],8)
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
    // Each carbon vane wraps around the corner, then kicks up into an
    // end fence. The lower vane sits outside the mouth of the brake duct.
    for(const row of [0,1]){
      const blade=(u,t,b=0)=>{
        const x=mix(row?.763:.641,.914,u)
        const flare=smooth(u,.16,1)
        const rise=(row?.256:.178)+.024*u+.088*u**4
        const p=face(false,s*x,rise,.001+.0027*(1-t))
        const chord=.012+.071*sin(PI*u*.948)**.72
        p.z+=.112*u**5-t*chord
        p.x+=s*t*(.008+.062*flare)
        p.y+=t*(.016*u+.026*flare)+b*.0054
        return p
      }
      patch(carbon,28,6,(u,t)=>blade(u,t,1),Y)
      patch(carbon,28,6,(u,t)=>blade(u,t,-1),Y.clone().negate())
      patch(skirt,28,1,(u,t)=>blade(u,1,2*t-1),Z.clone().negate())
      for(const end of [0,1]){
        patch(weir,6,1,(u,t)=>blade(end,u,2*t-1),a.clone().multiplyScalar(end?1:-1))
      }
      hose(row?dark:vermilion,levels(0,1,28).map(u=>blade(u,1,.77)),.00175,6)
      const fence=(u,t)=>blade(.915+.085*u,t).addScaledVector(Y,.018*t*(u**2))
      patch(carbon,5,8,fence,Y)
      for(const u of [.13,.61,.93]){
        const p=blade(u,.16,1)
        lathe(bolts,p,Y,[[-.001,.0038],[.0013,.0038],[.0016,.0002]],6)
      }
    }
    // Tapered vertical fence closes the outer section of the splitter.
    // A small satin insert lightens the return where the canards attach.
    plate(carbon,[[-2.226,.105],[-2.18,.194],[-2.155,.213],[-2.063,.113],[-2.058,.103]],
      v(s*.953,0,0),Z,Y,.007,.001)
    patch(weir,30,4,(u,t)=>{
      const y=.108+t*(.055+.034*u)
      return face(false,s*(.655+.266*u),y,-.004-.014*(1-t))
    },Z.clone().negate())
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
    // The high rear valance clears the central exit. The floor and the
    // overhanging body have different depths, joined by two straight
    // strakes. In the opening the stays, cooling mesh and crash structure
    // are real geometry, visible through the gap under the tail.
    const top=(u,t)=>{
      const q=face(true,s*.587*u,.393)
      return q.lerp(v(.587*u*s,.361-.012*u,2.414-.083*u*u),t)
    }
    patch(carbon,41,5,top,Y)
    hose(weir,levels(0,1,41).map(u=>top(u,1)),.0073,8)
    const mesh=(u,t)=>v(s*(.002+.801*u),.101+.307*t,2.055-.042*u)
    patch(seal,18,6,mesh,Z)
    print('mesh',(u,t)=>mesh(u,t).addScaledVector(Z,.003),Z,16,5)
    hose(carbon,levels(0,1,54).map(u=>board(s*u,1)),.007,8)
    // Tension rod with clevises, a locking collar and a bolt at each end.
    const source=top(.813,.861),end=board(s*.593,1)
    tube(dark,source,end,.0047,9)
    for(const k of [0,.83]){
      const pin=t=>source.clone().lerp(end,t)
      tube(bolts,pin(k),pin(k+.17),.007,9,true)
      lathe(bolts,pin(k===0?0:1),Z,[[-.006,.009],[.009,.009],[.01,.0001]],6)
    }
    // Boxed exits outboard of the flat tunnel. An open, tapered scarf
    // follows the wheel and is visible at a three-quarter angle.
    const wall=(u,t)=>{
      const p=board(s*(.644+.356*u),1)
      return p.lerp(face(true,s*(.578+.294*u),.409,-.048),t)
    }
    const plateFace=(u,t)=>{
      const x=.573+.292*u
      return v(x*s,.314+.122*t+.012*u,2.347-.133*u+.003*t)
    }
    patch(carbon,18,5,plateFace,Z)
    print('service',(u,t)=>plateFace(s>0?.06+.88*u:.94-.88*u,.222+.563*t).addScaledVector(Z,.0021),Z,9,3)
    hose(vermilion,levels(0,1,18).map(u=>plateFace(u,.026)),.00165,6)
    patch(carbon,18,7,(u,t)=>plateFace(u,1).lerp(face(true,s*(.577+.287*u),.436+.012*u,-.002),t),Y)
    patch(weir,18,5,(u,t)=>plateFace(u,0).lerp(wall(u,.225),t),Y.clone().negate())
    for(const u of [0,1]){
      patch(carbon,7,6,(v,t)=>plateFace(u,t).lerp(
        face(true,s*(.577+.287*u),.317+.119*t+.012*u,-.002),v),X.clone().multiplyScalar(s*(u?1:-1)))
      for(const t of [.095,.9])lathe(bolts,plateFace(.042+.916*u,t),Z,[[0,.0036],[.002,.0036],[.0023,.0001]],7)
    }
    plate(carbon,[[1.842,.11],[2.331,.066],[2.34,.169],[2.345,.422],[2.287,.422],[1.879,.367]],
      v(s*.579,0,0),Z,Y,.011,.002)
    const brace=(u,t)=>{
      const r=board(s*(.65+.343*u),1)
      return r.lerp(plateFace(.05+.95*u,.015),t)
    }
    patch(weir,10,6,(u,t)=>brace(u,t).add(v(0,0,-.184-.044*t)),Z)
    for(const u of [0,.533,1]){
      patch(carbon,16,5,(k,t)=>brace(u,k).add(v(0,0,-.19*t)),X.clone().multiplyScalar(s))
      hose(weir,levels(0,1,16).map(t=>brace(u,t)),.0038,7)
    }
    for(const u of [.071,.46,.86]){
      const p=board(s*u,1)
      lathe(bolts,p,Z,[[0,.0049],[.008,.0049],[.008,.0001]],7)
    }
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
    // Narrow outer carbon returns seal the bottom of the wheel openings.
    patch(carbon,15,4,(u,t)=>face(true,s*(.864+.03*u),.109+.247*t,-.004),Z)
    // The return is closed against the wheel-side fence at oblique views.
    patch(carbon,8,6,(u,t)=>face(true,s*.884,.119+.255*t).lerp(brace(1,.05+.935*t),u),X.clone().multiplyScalar(s))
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
  const lamp=v(0,.293,2.344)
  billet(carbon,lamp,[.17,.109,.097],.014)
  billet(dark,lamp.clone().add(v(0,0,.046)),[.146,.081,.01],.004)
  billet(seal,lamp.clone().add(v(0,0,.051)),[.121,.073,.009],.004)
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
    const cell=lamp.clone().add(v((j-2)*.022,(i-1)*.021,.055))
    lathe(rain,cell,Z,[[0,.009],[.003,.0087],[.005,.005],[.006,.0001]],12)
  }
  for(const s of sides)lathe(bolts,lamp.clone().add(v(s*.067,.003,.05)),Z,[[0,.004],[.003,.004],[.003,.0001]],6)
  const eye=v(.421,.288,2.196)
  billet(dark,eye,[.057,.04,.069],.008)
  const sling=(u,t)=>eye.clone().add(v(.019*cos(PI*u)+.014*t,.007-.078*sin(PI*u)**2,.019+.111*sin(PI*u)-.005*t))
  patch(vermilion,34,3,(u,t)=>sling(u,2*t-1),Y)
  for(const k of sides)hose(vermilion,levels(0,1,36).map(u=>sling(u,k)),.0034,6)
}
const weir=part('Fences',material('Underbody',0x161a20,.49,.57))
const rain=part('Rain_Light',material('FogLED',0xf20804,.17,.3,null,.75))
function mirrors(){
  for(const s of sides){
    // Twin carbon stalks and a flat-backed, rolled rectangular race pod.
    // The lower strut picks up the base of the A-pillar, the return strap
    // ties the inboard corner of the mirror into the front quarter panel.
    const base=v(s*.759,.661,-.693),end=v(s*.889,.755,-.596)
    const arm=(u,t)=>base.clone().lerp(end,u).add(v(.024*s*sin(PI*u),.021*sin(PI*u),
      (.083-.037*u)*(t-.5)))
    for(const edge of sides){
      patch(carbon,12,3,(u,t)=>arm(u,t).addScaledVector(Y,.006*edge),Y.clone().multiplyScalar(edge))
    }
    for(const edge of [0,1])hose(carbon,levels(0,1,16).map(u=>arm(u,edge)),.006,8)
    const strut=v(.919*s,.858,-.582)
    hose(dark,[end,v(.927*s,.769,-.59),strut],.0091,9,15)
    tube(carbon,v(s*.721,.703,-.586),v(.845*s,.842,-.583),.008,9)
    const pow=x=>Math.sign(x)*Math.abs(x)**.535
    const point=(u,t)=>{
      const k=sin(t*PI/2),x=k*pow(cos(tau*u)),y=k*pow(sin(tau*u))
      return v(s*(.891+.078*x+.004*y),.874+.045*y+.006*x,-.667+.117*t-.025*x)
    }
    patch(carbon,36,14,point,-s,null,null,1)
    patch(mirror,36,6,(u,t)=>point(u,1).lerp(v(.891*s,.874,-.541),t),Z,null,null,1)
    hose(skirt,times(36,i=>point(i/36,1)),.004,8,0,true)
    hose(vermilion,times(36,i=>point(i/36,.88)),.0023,8,0,true)
    hose(carbon,times(36,i=>point(i/36,.713)),.00145,6,0,true)
    billet(weir,v(s*.892,.829,-.598),[.101,.011,.047],.003)
    for(const x of [.862,.922])lathe(bolts,v(s*x,.829,-.617),Z.clone().negate(),[[0,.004],[.006,.004],[.006,.0001]],7)
  }
}
export function aero(){
  wing();splitter();diffuser();mirrors()
}
