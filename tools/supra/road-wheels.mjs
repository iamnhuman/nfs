import {v,Y,Z,tau,PI,cos,sin,sides,patch,part,material,joint,lathe,mix,smooth,tube} from './shop.mjs'
import {axle} from './road-profile.mjs'
import {rubberLabel,frontLabel} from './road-materials.mjs'

const rubber=material('TireMaterial',0x26272b,.723)
const stamp=material('Compound',0xf7f7f7,.68,.01,'Road markings')
const alloy=material('RimMaterial',0xc6c8cc,.144,.899)
const machined=material('DiamondCut',0xedeef0,.086,.94)
const rotor=material('CastIron',0x555754,.389,.751)
const bolt=material('BlackOxide',0x191d20,.527,.61)
const shoe=material('Caliper',0x343539,.35,.28)
function tyre(s,half,to,print){
  const axis=v(s,0,0),r=axle.radius,rim=axle.rim
  const shoulder=[[-half+.005,rim],[-half,rim+.029],[-half,r-.033],
    [-half+.004,r-.017],[-half+.011,r-.007],[-half+.022,r-.002]]
  const profile=shoulder.slice()
  for(const sign of [-3,-1,1,3]){
    const x=sign*half*.196
    const h=r-.0021*(x/half)**2
    profile.push([x-.006,h],[x-.004,h-.001],[x-.003,h-.005],[x+.003,h-.005],[x+.004,h-.0005],[x+.006,h])
    if(sign===-1)profile.push([0,r])
  }
  profile.push(...shoulder.reverse().map(([x,y])=>[-x,y]),[-half+.005,rim])
  lathe(to,v(),axis,profile,112)
  patch(print,96,2,(u,t)=>{
    const rad=mix(rim+.036,r-.034,t)
    return v(s*(half+.00053),rad*cos(u*tau),s*rad*sin(u*tau))
  },-1,half<.13?frontLabel:rubberLabel)
  // Fine molded rings around the lettering. The larger grooves are
  // genuinely recessed in the tread, not projected onto the sidewalls.
  for(const radius of [rim+.017,r-.032])
    lathe(to,v(),axis,[[half-.003,radius-.002],[half+.0003,radius],[half-.001,radius+.002]],58)
  // Staggered transverse sipes between the four circumferential channels.
  // Roll their edges down to the recessed rib rather than laying a decal
  // across empty space in the water grooves.
  for(let i=0;i<53;i++)for(const lane of [-1,0,1]){
    const start=tau*(i+(lane!==0?.412:.087))/53
    patch(to,5,4,(u,t)=>{
      const x=half*(lane*.392+.289*(u-.5))
      const a=start+.009*(t-.5)+.018*u+.026*u*u*(lane||1)
      const rad=r-.0021*(x/half)**2-.00009+.0008*sin(t*tau)**2
      return v(s*x,rad*cos(a),s*rad*sin(a))
    },-1)
  }
  for(const side of sides)for(let i=0;i<43;i++){
    const a=tau*i/43+(side+1)*.026
    patch(to,3,2,(t,b)=>{
      const x=mix(half*.697,half-.009,t)
      const u=a+t*.083+.011*b
      const rad=r-.00125-.00774*t**3-.0024*sin(b*PI)
      return v(side*s*x,rad*cos(u),rad*sin(u)*s)
    },-side)
  }
}
function forge(s,half,spokes,edge,disc,fast,caliper){
  const axis=v(s,0,0),f=half-.011,r=axle.rim
  const point=(x,rad,a)=>v(s*x,rad*cos(a),s*rad*sin(a))
  const ring=(to,section,n=52)=>lathe(to,v(),axis,section,n)
  ring(spokes,[[-half+.014,r-.005],[f-.01,r+.003],[f-.004,r+.006],
    [f+.003,r+.006],[f+.007,r+.002],[f+.005,r-.005],[f-.004,r-.009],
    [f-.025,r-.011],[-half+.014,r-.015],[-half+.014,r-.005]],72)
  ring(edge,[[f+.006,r+.003],[f+.008,r],[f+.007,r-.004],[f+.004,r-.005]],88)
  const profile=[[-1,-.77],[-.997,-.273],[-.94,-.111],[-.79,-.014],
    [-.6,.03],[-.393,-.025],[-.135,-.102],[.11,-.102],[.405,-.026],[.602,.03],
    [.804,-.017],[.951,-.111],[1,-.263],[1,-.83],[.76,-1],[-.79,-1],[-1,-.77]]
  // Ten polished, tapered spokes and a separate five-bolt pattern.
  // The rim lip sits further out than the spoke ends, especially at the rear.
  const well=half>.13?.046:.035
  const cx=f-.005-well*.92
  ring(edge,[[f+.004,r-.004],[f+.003,r-.009],[f-.001,r-.012],
    [f-well*.87,r-.013],[f-well,r-.019],[f-well-.003,r-.02]],100)
  for(let i=0;i<axle.spokes;i++){
    const theta=i*tau/axle.spokes+.231
    const at=(t,k,relief)=>{
      const radius=mix(.059,r-.009,t)
      const width=Math.min(.0119+.022*(1-t)**5+.0161*t**7,radius*.315-.001*(1-t)**2)
      // The flange blends into a pair of scallops near each lug. A narrow
      // slot opens back up as the web approaches the outer barrel.
      const hand=i%2?1:-1
      const a=theta+.016*sin(PI*t)+(width*k-.001*hand*(1-t)**2)/radius
      const axial=mix(cx,f-well,smooth(t,-.034,.923))+.0145*sin(t*PI)-.003*t**7+.008*(1-t)**5
      const crown=.003*(1-k*k)*sin(t*PI)+.0018*k*hand*sin(t*PI)
      return point(axial+.025*relief+crown,radius,a)
    }
    patch(spokes,14,profile.length-1,(t,k,j,q)=>at(t,...profile[q]),1,null,null,2)
    for(const side of sides)patch(edge,14,3,(t,u)=>at(t,(.59+.166*u)*side,.041-.028*u),axis)
  }
  for(let i=0;i<5;i++){
    const theta=i*tau/5+PI*.1+.231
    const port=point(cx,.049,theta)
    lathe(edge,port,axis,[[.001,.0149],[.004,.0144],[.004,.0137],[.002,.0126]],24)
    lathe(fast,port,axis,[[.001,.0135],[.004,.0128],[.004,.00001]],18)
    lathe(fast,port,axis,[[.003,.009],[.009,.009],[.011,.0082],[.011,.00001]],6)
    lathe(edge,port,axis,[[.0112,.0048],[.0117,.0043],[.0116,.0037]],12)
    lathe(fast,point(cx,.059,theta+.1*Math.PI),axis,[[.002,.003],[.003,.003],[.003,.0001]],10)
  }
  // The open centre bore sits behind a bright, flat five-lug face.
  ring(spokes,[[-.019,.057],[cx-.011,.076],[cx+.0015,.068],[cx+.002,.027],[cx-.006,.024]],68)
  ring(edge,[[cx-.005,.026],[cx+.002,.027],[cx+.003,.025],[cx+.001,.024]],46)
  ring(fast,[[cx+.001,.0245],[cx-.009,.024],[cx-.011,.00002]],34)
  const d=r-.065
  ring(disc,[[-.02,.055],[.008,.071],[.011,d],[.017,d+.001],[.022,d-.002],
    [.022,.1],[.026,.095],[.026,.052]],52)
  ring(fast,[[.0225,.086],[.03,.085],[.03,.054]],36)
  ring(edge,[[.0223,d-.003],[.0226,d-.002],[.0223,d-.001]],52)
  for(const rr of [.092,d-.024,d-.051])
    ring(disc,[[.0221,rr-.0005],[.02245,rr],[.0221,rr+.0005]],62)
  const valve=point(f-.016,r-.022,-2.89)
  lathe(fast,valve,axis,[[0,.004],[.013,.004],[.014,.003],[.014,.00001]],8)
  lathe(edge,valve,axis,[[.004,.0043],[.006,.0043]],8)
  for(let i=0;i<22;i++){
    const a=tau*i/22
    for(let j=0;j<2;j++)lathe(fast,point(.0216,d-.013-.021*j,a+.047*j),axis,[[0,.003],[.001,.003],[.001,.0001]],6)
  }
  const pad=[[-.023,-.039],[.019,-.042],[.035,-.028],[.041,-.017],[.039,.024],
    [.028,.029],[-.02,.027],[-.023,-.039]]
  patch(caliper,16,pad.length-1,(u,k,j,q)=>{
    const a=1.17+.88*u
    const [x,dr]=pad[q]
    return point(x+.019,d+dr*mix(.725,1,sin(PI*u)),a*s)
  },1,null,null,2)
  const slot=x=>point(.052,d+x,s*1.588)
  tube(caliper,slot(-.031),slot(.008),.016,14,true)
  for(const a of [1.301,1.832]){
    const p=point(.054,d-.006,a*s)
    lathe(caliper,p,axis,[[0,.019],[.005,.018],[.006,.013],[.006,.0001]],14)
    lathe(caliper,p,axis,[[.005,.008],[.007,.007],[.007,.0001]],9)
  }
}
export function wheels(){
  for(const front of [true,false])for(const sign of sides){
    const id=(front?'F':'R')+(sign>0?'R':'L')
    const origin=v(sign*axle.halfTrack,axle.height,front?axle.front:axle.rear)
    const wheel=joint(id+'_Wheel',origin),caliper=joint(id+'_Caliper',origin)
    const piece=(mat,parent=wheel)=>part(parent.name+'_'+mat.name+'_0',mat,parent)
    const half=(front?axle.frontWidth:axle.rearWidth)*.5
    tyre(sign,half,piece(rubber),piece(stamp))
    forge(sign,half,piece(alloy),piece(machined),piece(rotor),piece(bolt),piece(shoe,caliper))
  }
}
