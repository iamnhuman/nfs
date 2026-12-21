import {v,Y,Z,patch,fair,mix,abs,sides,levels,smooth,material,part,lathe,sin,cos,tau} from './shop.mjs'
import {trim,carbon,paint,steel} from './road-materials.mjs'
import {mounting} from './road-mount.mjs'

// Outer stations along the bumper. The upper flange seats under the three
// intake returns, with a thinner leading edge and two separate corner fins.
const splitter=fair([
  // arc   x     depth    height
  [0,     0,    2.210, .181],
  [.155, .154,  2.198, .18],
  [.237, .237,  2.179, .179],
  [.34,  .334,  2.144, .178],
  [.437, .425,  2.100, .174],
  [.545, .516,  2.056, .17],
  [.675, .629,  1.992, .163],
  [.772, .703,  1.925, .158],
  [.855, .763,  1.852, .155],
  [.923, .808,  1.787, .152],
  [1.00, .845,  1.722, .15],
  [1.06, .863,  1.660, .148],
  [1.135,.864,  1.577, .145]
])
function edge(u,d,y){
  const r=abs(u),s=Math.sign(u)
  const side=smooth(r,.666,1.1)
  // Relieve the inner return for the 255-section tyre at full lock.
  const relief=.025*smooth(r,1.024,1.135)*smooth(d,.025,.089)
  return v(s*(splitter(r)-d*side),splitter(r,3)+y,-splitter(r,2)+d*(1-.87*side)-relief)
}
// Return on the inner face of the piano-black end plate. It curves
// towards the painted corner. The top edge follows the fin's rising tip.
const returnLine=fair([
  // depth    base    peak    crown
  [1.65,     .845,   .854,   .274],
  [1.665,    .837,   .850,   .271],
  [1.68,     .831,   .845,   .265],
  [1.71,     .819,   .833,   .244],
  [1.745,    .803,   .819,   .21],
  [1.778,    .789,   .801,   .185],
  [1.8,      .777,   .781,   .163],
  [1.826,    .752,   .758,   .154]
])
function closeout(sign){
  const stations=levels(1.65,1.826,23)
  const at=(d,t,u)=>{
    const x=mix(returnLine(d),returnLine(d,2),t)-.034*u
    const h=mix(.134,returnLine(d,3)-.009*u,t)
    return v(x*sign,h,-d)
  }
  patch(trim,stations,6,(d,t)=>at(d,t,0),v(sign,0,0))
  patch(trim,stations,5,(d,u)=>at(d,1,u),Y)
  patch(trim,stations,4,(d,t)=>at(d,t,1),v(-sign,0,0))
  patch(trim,4,6,(u,t)=>at(1.65,t,u),Z)
}
function blade(){
  const curve=levels(-1.135,1.135,144)
  // A folded leading edge, then the angled undertray rising into the
  // rad supports. The duct floors remain visible from near ground level.
  const section=[[.108,-.036],[.061,-.025],[.016,-.016],[.005,-.014],[.001,-.012],
    [0,-.008],[.0006,-.005],[.002,-.003],[.006,-.002],[.013,-.001],[.055,.0004],[.12,.002]]
  patch(carbon,curve,section.map((_,i)=>i),(u,i)=>edge(u,...section[i]),v(0,.15,-1))
  const back=(u,y)=>v(mix(0,.757,abs(u)/1.135)*Math.sign(u),.129+y,-1.605)
  for(const sign of sides){
    closeout(sign)
    const top=sign>0
    patch(trim,curve,4,(u,t)=>edge(u,...section[top?section.length-1:0])
      .lerp(back(u,.009*sign),t),Y.clone().multiplyScalar(sign))
    const span=levels(.736,1.135,48)
    patch(trim,section.length-1,1,(_,t,i)=>edge(sign*1.135,...section[i]).lerp(back(sign*1.135,0),t),Z)
    const pad=(u,t,r)=>{
      const a=smooth(u,.745,1.)
      const drop=.004+.029*a
      return edge(sign*u,.006+t*.073+.002*r,-.009-r*drop+.007*t)
    }
    patch(trim,span,5,(u,t)=>pad(u,t,1),v(0,-1,0))
    patch(trim,span,3,(u,t)=>pad(u,0,t),v(sign,0,-1))
    patch(trim,span,3,(u,t)=>pad(u,1,t),v(-sign,0,1))
    patch(trim,7,3,(u,t)=>pad(1.135,u,t),Z)
  }
}
// Under each corner duct the short skid is separate from both the
// leading carbon edge and the vertical fin at the end of the bumper.
function skid(s){
  // A deeper moulded face hides the inside of the far rim when viewed
  // head on. Set the lower return back from the carbon lip as on the
  // road package. Its front and side edges taper into the floor.
  const cross=[[.046,-.007],[.046,-.043],[.051,-.064],[.057,-.071],
    [.072,-.074],[.16,-.074],[.19,-.067],[.221,-.018],[.046,-.007]]
  const line=levels(.267,.855,60)
  const shoe=(a,i)=>{
    const [depth,drop]=cross[i]
    const k=smooth(a,.267,.35)*(1-smooth(a,.759,.855))
    const lift=.007+.011*smooth(a,.472,.797)
    return edge(s*a,depth+.026*(1-k),-.01+k*drop+lift*smooth(-drop,.009,.065))
  }
  patch(carbon,line,cross.length-1,(a,t,i,j)=>shoe(a,j),v(0,-1,0),null,null,2)
}

function airGuides(){
  // The upper part of each outer grille has a smooth backing. Follow
  // the curve of the original diamond lattice, leaving a real air gap.
  const deflector=part('Upper_Deflectors',material('AirGuide',0x525458,.59,.187,null,.062))
  const front=mounting(paint,'z-')
  for(const s of sides){
    const center=v(.2218*s,.3531,-2.1314),axis=v(.09*s,.067,-1).normalize()
    lathe(trim,center,axis,[[-.003,.0123],[.0004,.0124],[.0006,.0106],[-.001,.0094]],32)
    lathe(steel,center,axis,[[0,.0096],[.0005,.007],[.0006,.0001]],32)
    const eye=(u,q,d)=>front(s*(.654+.0066*cos(tau*u)*q),.388+.0112*sin(tau*u)*q,d)
    patch(trim,36,3,(u,t)=>eye(u,1-.173*t,.001+.0013*sin(t*Math.PI)),v(s,0,-1),null,null,1)

    const guide=(a,r,d)=>{
      const power=x=>Math.sign(x)*abs(x)**.417
      const u=power(cos(a)),b=power(sin(a))
      const x=.522+.151*u*r+.014*(1-b*r)
      const y=.357+.055*b*r-.005*u
      const k=x-.412
      return v(s*x,y,-1.904+.41*k+.45*k*k+d)
    }
    const path=[[1.03,.04],[1.03,.001],[1.0,-.005],[.973,-.006],[.96,-.002],[.958,.009]]
    patch(trim,80,path.length-1,(a,t,i,j)=>guide(tau*a,...path[j]),v(s*.45,0,-1),null,null,1)
    patch(deflector,80,11,(a,r)=>guide(tau*a,.97*r,.006-.003*r*r),v(s*.45,0,-1),null,null,1)
    skid(s)
  }
}

export function editionAero(){
  blade()
  airGuides()
}
