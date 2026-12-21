import {axle} from '../../src/gt500.js'
import {v,Y,X,PI,tau,sin,cos,patch,lathe,tube,mix,sides,times,
  part,material,joint,hose,smooth,levels} from './shop.mjs'
import {titanium,steel,crimson,trim,tyreGraphic} from './graphics.mjs'

const tire=material('TireMaterial',0x232427,.72)
const casting=material('RimMaterial',0x36383a,.334,.78)
const rubberPrint=material('Compound',0xeeeeef,.76,0,'Identification')
const heat=material('Ceramic',0x454445,.495,.63)
const pad=material('Caliper',0xb82c14,.33,.43)

function tyre(s,half,tread,letters){
  const axis=v(s,0,0),o=v(),r=axle.radius
  const section=[
    [-half+.015,.228],[-half+.005,.246],[-half,.304],
    [-half+.006,.331],[-half+.012,.34],[-half+.022,.347],[-half+.034,.349]
  ]
  for(const at of [-.083,-.029,.029,.083]){
    const outer=r-.0022*(at/.12)**2
    section.push([at-.007,outer],[at-.004,outer-.001],[at-.003,outer-.0045],
      [at+.003,outer-.0045],[at+.004,outer-.001],[at+.007,outer])
    if(at===-.029)section.push([0,r])
  }
  section.push([half-.034,.349],[half-.022,.347],[half-.012,.34],[half-.006,.331],
    [half-.003,.326],[half-.004,.322],[half-.001,.321],[half,.317],[half-.001,.312],
    [half-.002,.274],[half-.005,.253],[half-.004,.248],[half-.008,.242],
    [half-.016,.234],[half-.015,.228],section[0])
  lathe(tread,o,axis,section,112)
  // Lettering follows the convex sidewall and rotates with the carcass.
  patch(letters,144,2,(u,t)=>{
    const r=.267+.044*t,theta=u*tau
    return v(s*(half-.0005+.001*t),r*cos(theta),-s*r*sin(theta))
  },1,tyreGraphic)
  // Swept rain grooves at the edges of the contact band. Each strip has
  // two feathered ends so even a near-static wheel shows the chamfer.
  for(let i=0;i<62;i++)for(const side of sides){
    const angle=i*tau/62+side*.012
    patch(tread,4,2,(u,b)=>{
      const x=mix(.093,half-.013,u)
      const a=angle+.061*u+.011*(b-.5)
      const rad=.3489-.0072*u**4-.0039*sin(PI*b)
      return v(side*s*x,rad*cos(a),rad*sin(a)*s)
    },side)
  }
}
function rim(s,half,spokes,hub,locks,disc){
  const o=v(),axis=v(s,0,0),f=half-.013
  const point=(x,r,a)=>v(x*s,r*cos(a),s*r*sin(a))
  lathe(spokes,o,axis,[[-.125,.227],[f-.006,.231],[f-.003,.237],
    [f+.002,.238],[f+.006,.234],[f+.006,.228],[f,.223],[f-.019,.221],
    [f-.026,.215],[-.124,.212],[-.125,.227]],96)
  lathe(hub,o,axis,[[f+.003,.229],[f+.0064,.232],[f+.0064,.228]],96)
  for(let j=0;j<axle.spokes;j++){
    const phase=j*tau/axle.spokes
    // Profile of a forged, concave split spoke. The raised edges, web and
    // milled recess are one section instead of overlapping coplanar strips.
    const profile=[[-1,-.85],[-.97,-.17],[-.83,-.028],[-.72,0],
      [-.52,-.062],[-.36,-.21],[.36,-.21],[.52,-.062],[.72,0],
      [.83,-.028],[.97,-.17],[1,-.85],[.77,-1],[-.77,-1],[-1,-.85]]
    patch(spokes,12,profile.length-1,(t,u,i,k)=>{
      const [b,c]=profile[k],r=mix(.045,.224,t)
      const w=.0089+.0053*(1-t)**3+.0041*t**6
      const bend=.042*sin(PI*t)-.017*t
      const a=phase+b*w/r+bend
      const x=.036+(f-.045)*smooth(t,.03,.947)+.013*sin(PI*t)+.032*c
      return point(x,r,a)
    },-1,null,null,2)
    // Forged bridge between rim ends of adjacent spokes.
    patch(spokes,7,5,(t,u)=>point(f-.023-.019*u,.215-.043*t,phase+.049+.237*t),1)
    const angle=phase+PI/axle.spokes
    lathe(locks,point(.043,.046,angle),axis,[[0,.0055],[.007,.0056],[.008,.0002]],6)
  }
  lathe(spokes,o,axis,[[0,.055],[.028,.058],[.047,.054],[.051,.047],[.051,.038],[.042,.027]],48)
  lathe(hub,o,axis,[[.046,.036],[.056,.035],[.06,.031],[.057,.028]],44)
  lathe(locks,o,axis,[[.055,.031],[.089,.03],[.094,.025],[.094,.01]],6)
  lathe(hub,o,axis,[[.093,.018],[.104,.017],[.107,.013],[.103,.012],[.103,.001]],24)
  // Vented disc and the bell spin with the hub, unlike the caliper.
  lathe(disc,o,axis,[[-.041,.198],[-.012,.198],[-.009,.196],[-.009,.098],[-.006,.089],
    [-.006,.063],[-.033,.058],[-.038,.16],[-.041,.198]],72)
  lathe(spokes,o,axis,[[-.018,.096],[.001,.098],[.012,.088],[.012,.024]],56)
  for(let i=0;i<14;i++){
    lathe(hub,point(.009,.08,i*tau/14),axis,[[0,.005],[.007,.005],[.007,.0005]],6)
    const angle=tau*i/14
    for(let j=0;j<2;j++){
      const arc=levels(0,1,5).map(t=>point(-.0087,.118+.068*t,angle+t*.155+.193*j))
      hose(spokes,arc,.0019,4)
    }
  }
}
function brake(s,front,caliper,bolts){
  const angle=front?.5:-.5,arc=t=>PI*angle+(t-.5)*1.126
  const p=(x,rad,a)=>v(x*s,rad*cos(a),rad*sin(a))
  const rails=[[-.073,.15],[-.071,.196],[-.059,.207],[.007,.207],[.013,.202],[.017,.185],
    [.017,.141],[.008,.138],[-.004,.153],[-.008,.175],[-.057,.175],[-.073,.15]]
  patch(caliper,18,rails.length-1,(t,k,i,j)=>{
    const [x,r]=rails[j]
    return p(x,r-.008*cos(t*tau),arc(t))
  },X.clone().multiplyScalar(s),null,null,2)
  const n=front?3:2
  for(let j=0;j<n;j++){
    const a=arc((.5+j)/n)
    lathe(caliper,p(.012,.162,a),X.clone().multiplyScalar(s),[[0,.025],[.009,.023],[.01,.0002]],14)
  }
  for(const u of [.18,.82]){
    lathe(bolts,p(.013,.187,arc(u)),v(s,0,0),[[0,.007],[.013,.007],[.013,.0002]],6)
  }
}
export function wheels(){
  for(const front of [true,false])for(const s of sides){
    const name=(front?'F':'R')+(s>0?'R':'L')
    const location=v(s*axle.halfTrack,axle.height,front?axle.front:axle.rear)
    const wheel=joint(name+'_Wheel',location)
    const caliper=joint(name+'_Caliper',location)
    const piece=(mat,group=wheel)=>part(group.name+'_'+mat.name+'_0',mat,group)
    const half=(front?axle.frontWidth:axle.rearWidth)*.5
    tyre(s,half,piece(tire),piece(rubberPrint))
    rim(s,half,piece(casting),piece(titanium),piece(crimson),piece(heat))
    brake(s,front,piece(pad,caliper),piece(steel,caliper))
  }
}
