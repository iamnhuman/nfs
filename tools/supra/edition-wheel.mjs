import {v,tau,PI,cos,sin,smooth,mix,patch,lathe,hose,levels,tube} from './shop.mjs'
import {axle} from './road-profile.mjs'
import {rubberLabel,frontLabel} from './road-materials.mjs'

// Size the two sections about the same 19 inch bead. Each shoulder has
// its own block spacing. The four water channels run between them.
function roadTyre(side,front,tyre,stamp){
  const radius=front?axle.frontRadius:axle.radius
  const half=.5*(front?axle.frontWidth:axle.rearWidth)
  const bead=axle.rim,axis=v(side,0,0)
  const crown=x=>radius-.0026*(x/half)**2
  const arc=(x,r,a)=>v(side*x,cos(a)*r,side*sin(a)*r)
  const edge=half-.027
  const mid=(bead+radius)*.5-.007
  const flank=r=>half-8.41*(r-mid)**2
  const shoulder=[bead,bead+.009,bead+.014,bead+.021,mid,mid+.014,radius-.037,radius-.032]
    .map(r=>[flank(r),r])
  shoulder.push([half-.007,radius-.021],[half-.015,radius-.012],[edge,crown(edge)-.0049])
  const grooves=[]
  for(const t of [-.555,-.16,.206,.578]){
    const center=half*t
    for(const [d,drop] of [[-.006,0],[-.0045,.0008],[-.0034,.0069],[.0033,.0069],[.0044,.0008],[.0054,0]])
      grooves.push([center+d,crown(center+d)-drop])
    if(t===-.16)grooves.push([0,radius])
  }
  const section=[...shoulder.map(([x,r])=>[-x,r]),[-edge,crown(edge)],...grooves,
    [edge,crown(edge)],...shoulder.slice().reverse(),[-flank(bead),bead]]
  lathe(tyre,v(),axis,section,112)
  for(const sideSign of [-1,1]){
    const count=sideSign<0?44:49
    // Leave a visible return down to the bottom of every transverse cut.
    const xs=[0,.028,.088,.26,.5,.74,.912,.972,1]
    patch(tyre,count*8,6,(_,t,u)=>{
      const i=Math.floor(u/8),f=xs[u%8]
      const a=tau*(i+f+.076*sin((i+f)*tau*15/count))/count+.023*t+.039*sideSign*t*t
      const x=sideSign*(edge+.022*t)
      const groove=.00467*(1-smooth(Math.min(f,1-f),.0,.085))
      const r=crown(edge)-.0024*t-.0158*t**3-groove*(1.-t**5)
      return arc(x,r,a)
    },sideSign,null,null,1)
  }
  // The lettering follows the convex mould face; neither the label nor its
  // raised guard ring touches the sliding contact surface.
  const low=bead+.015,high=radius-.038
  patch(stamp,116,7,(u,t)=>{
    const r=mix(low,high,t)
    return arc(flank(r)+.0006,r,u*tau)
  },-1,front?frontLabel:rubberLabel)
  for(const r of [low-.002,low+.0008,high+.002])
    lathe(tyre,v(),axis,[[flank(r)-.001,r+.001],[flank(r)+.00089,r],[flank(r)-.001,r-.001]],96)
}

// The matte black forged wheel uses a thin ten-spoke web and an inset
// centre. Its caliper still comes from the source model.
export function editionWheel(side,front,{spider,cut,bright,rotor,sidewall,tyre}){
  const axis=v(side,0,0),r=axle.rim,cap=front?.095:.094
  const p=(a,r,t)=>v(a*side,r*cos(t),side*r*sin(t))
  const ring=(m,profile,n=72)=>lathe(m,v(),axis,profile,n)
  roadTyre(side,front,tyre,sidewall)
  const lip=front?.119:.129
  ring(spider,[[-lip,r-.004],[.002-lip,r+.004],[lip-.004,r+.006],[lip,r+.006],
    [lip+.003,r+.004],[lip+.003,r-.002],[lip+.001,r-.008],[lip-.009,r-.011],
    [-.062,r-.012],[-.099,r-.017],[-lip,r-.013],[-lip,r-.004]],96)
  ring(cut,[[lip+.002,r+.004],[lip+.0035,r+.003],[lip+.0036,r+.001],
    [lip+.002,r-.001]],96)
  // The outer face has a narrow machined chamfer, the return a deep web.
  // Alternating offsets leave space for the five recessed lug seats.
  const profile=[[-1,-.87],[-1,-.25],[-.87,-.062],[-.69,-.024],[-.37,-.009],
    [.375,-.009],[.71,-.028],[.928,-.083],[1,-.38],[1,-.911],[.84,-1],[-.78,-1]]
  const n=axle.spokes
  for(let i=0;i<n;i++){
    const mirror=(i&1)?-1:1
    const theta=tau*i/n
    const spoke=(u,k,d)=>{
      const rad=mix(.034,r-.005,u)
      const width=.0067+.0101*(1-u)**2.32+.0025*u**9
      const angle=theta+(width*k+mirror*(.0061*(1-u)+.0067*sin(PI*u)))/rad
      const ridge=.0035*(1-k*k)*sin(PI*u)+.0027*mirror*k
      const lateral=cap-.01+(lip-cap+.007)*smooth(u,-.06,1.12)+.015*sin(PI*u)+ridge
      return p(lateral+d*(.021+.009*u),rad,angle)
    }
    patch(spider,17,profile.length,(u,t,x,j)=>spoke(u,...profile[j]),1,null,null,2)
    patch(cut,18,2,(u,t)=>spoke(u,mirror*(.8-.495*t),-.013-.013*(1-t)),axis)
    // A raised rib ends just short of the rim where the spoke flares.
    const rib=u=>spoke(.19+.798*u,.02,.002)
    hose(cut,levels(0,1,15).map(rib),u=>.00036+.00068*sin(PI*u),5)
    // Thin flanges turn the sides of the blades inward at the hub.
    const relief=(u,t)=>spoke(.113+.569*u,-mirror*(.947-.11*t),-.119-.44*t)
    patch(cut,13,3,relief,p(0,1,theta-mirror*PI/2))
    if(i%2===0){
      const a=theta+PI/n
      patch(spider,12,5,(u,t)=>{
        const h=sin(u*PI)
        return p(cap-.015-.006*t-.004*h,.06+.011*t+.016*h,a+(u-.5)*.55)
      },axis)
      const root=p(cap-.029,.049,a)
      lathe(spider,root,axis,[[0,.0001],[0,.009],[.010,.01],[.017,.012],[.02,.016],[.015,.017]],22)
      lathe(cut,root,axis,[[.003,.0082],[.016,.0082],[.017,.0064],[.017,.0001]],6)
    }
  }
  ring(spider,[[.016,.054],[cap-.024,.068],[cap-.019,.061],[cap-.015,.038],
    [cap,.032],[cap,.024],[cap-.002,.004]],52)
  ring(cut,[[cap-.001,.033],[cap+.001,.033],[cap+.001,.029],[cap,.028]],44)
  ring(bright,[[cap+.001,.028],[cap+.002,.027],[cap+.002,.026]],44)
  for(const [w,h,y] of [[.021,.014,0],[.0051,.012,0],[.016,.005,.004]]){
    const pts=levels(0,tau,22).slice(0,-1).map(a=>v(side*(cap+.002),h*sin(a)+y,w*cos(a)))
    hose(bright,pts,.001,6,0,true)
  }
  const rad=front?.172:.165
  ring(rotor,[[-.023,.07],[-.02,rad-.003],[-.018,rad],[.009,rad],
    [.012,rad-.002],[.012,.094],[.017,.087],[.021,.062],[.016,.043]],84)
  ring(spider,[[.012,.097],[.014,.094],[.022,.083],[.022,.041]],52)
  for(const rr of [.101,.136,rad-.006])
    ring(cut,[[.0118,rr-.00085],[.0122,rr],[.0118,rr+.00085]],72)
  for(let i=0;i<12;i++)lathe(cut,p(.022,.078,tau*i/12),axis,
    [[0,.004],[.002,.004],[.002,.0001]],6)
  const stem=p(lip-.021,r-.004,-.317)
  tube(spider,stem,p(lip-.018,r-.024,-.317),.0044,9,true)
  tube(cut,p(lip-.018,r-.017,-.317),p(lip-.018,r-.026,-.317),.0046,9,true)
}
