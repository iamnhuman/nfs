import {v,part,material,lathe,patch,tau,cos,sin,sides,mix,basis} from './shop.mjs'
import {classic} from './road-profile.mjs'
import {trim,metal,steel,pearl,backup,tailLight,dipped,shade,amber,red} from './road-materials.mjs'
import {matrix} from './matrix.mjs'
import {mounting} from './road-mount.mjs'

const lens=part('Lens_Crystal',material('LensQuartz',0x344253,.097,.42))
const bright=part('Head_Bowls',material('Aluminized',0xd9dfe2,classic?.082:.149,classic?.918:.82,null,classic?.038:0))
const doubleFilament=classic?part('Twin_Filaments',material('TwinStop',0xe21c12,.15,.22,null,.41)):null
const objects={bezel:steel,inside:trim,reflector:bright,crystal:lens,diode:dipped}
function grLamp(s,front){
  for(let j=0;j<2;j++){
    for(let i=0;i<3;i++){
      const cx=.534+i*.063+.009*j
      const cy=.569+i*.006+.035*j
      // Recess each projector behind the compound curvature of the cover.
      const center=front(cx*s,cy)
      const derivative=(x,y)=>(front(s*(cx+x),cy+y).z-front(s*(cx-x),cy-y).z)/.012
      const dx=derivative(.006,0),dy=derivative(0,.006)
      const at=(x,y,d)=>v(s*(cx+x),cy+y,center.z+.029+x*dx*.71+y*dy*.52-d)
      matrix(at,objects,.024,.015,j===0)
    }
  }
}

function triple(s){
  // Three separate lamp wells, the first with a fluted high beam reflector.
  for(const [i,[x,y,z,r]] of [
    [.455,.616,-1.956,.058],[.564,.61,-1.935,.0465],[.666,.615,-1.857,.05]
  ].entries()){
    const p=v(s*x,y,z),axis=v(s*(.105+i*.137),.268,-1).normalize()
    const ring=(part,profile,n=44)=>lathe(part,p,axis,profile.map(([d,q])=>[d*r,q*r]),n)
    ring(trim,[[-.24,1.08],[.21,1.083],[.23,.964],[.09,.962],[-.18,.84]])
    ring(bright,[[.183,1.016],[.22,1.045],[.267,1.023],[.281,.96],[.229,.911],[.193,.903]])
    ring(metal,[[.184,.994],[.274,.962],[.27,.929],[.23,.9]])
    const [a,b]=basis(axis)
    const point=(angle,radius,d)=>p.clone().addScaledVector(axis,r*d)
      .addScaledVector(a,r*radius*cos(angle)).addScaledVector(b,r*radius*sin(angle))
    // Rolled edge and fluted barrel around the outer two convex lenses.
    // The scallops let a soft light break into short, distinct reflections.
    if(i>0){
      patch(bright,96,7,(u,t)=>{
        const a=u*tau,scallop=.013*cos(24*a)*sin(Math.PI*t)
        return point(a,.968+.064*sin(t*Math.PI)+scallop,.145-.424*t)
      },1,null,null,1)
      ring(bright,[[.157,1.033],[.202,1.067],[.235,1.04],[.24,1.005]],56)
    }
    if(i===0){
      // Facets break up the reflected environment, with a smooth lower
      // collector and a recessed filament behind the central cup.
      patch(bright,96,15,(u,t)=>{
        const angle=u*tau,q=mix(.143,.91,t)
        const scallop=.013*cos(angle*12)*sin(t*Math.PI)
        const facets=.009*sin(9*angle+t*.8)*Math.max(0,cos(angle))*t
        return point(angle,q,-.257+.446*q*q+scallop+facets)
      },axis,null,null,1)
      ring(steel,[[-.172,.193],[-.131,.209],[-.042,.182],[.007,.147]])
      ring(dipped,[[-.008,.141],[.07,.115],[.084,.097],[.096,.004],[.096,0]],24)
    }else{
      ring(bright,[[-.12,.53],[.13,.616],[.191,.669],[.217,.69],[.247,.758],[.185,.796],[.12,.856],[.199,.935]])
      ring(trim,[[.219,.736],[.229,.67],[.217,.588],[.204,.582]])
      ring(lens,[[.19,.641],[.207,.61],[.255,.508],[.287,.4],[.315,.257],[.33,.1],[.331,0]])
      ring(bright,[[.205,.633],[.239,.638],[.249,.591],[.236,.579]],36)
      ring(i===1?steel:dipped,[[.309,.185],[.324,.16],[.346,.116],[.355,.04],[.356,0]],28)
    }
    ring(shade,[[.201,.938],[.261,.897],[.34,.71],[.374,.51],[.415,.29],[.425,0]])
  }
}
export function headlamps(){
  const front=classic?null:mounting(shade,'z-')
  for(const side of sides)classic?triple(side):grLamp(side,front)
}

export function tailRings(){
  // Recessed, stepped lenses in the four original Mk4 rear housings.
  // The two middle brake optics brighten independently of the running rings.
  for(const s of sides)for(const [i,[x,z,r,tilt]] of [
    [.268,2.151,.0405,.122],[.375,2.138,.044,.194],
    [.480,2.116,.043,.259],[.574,2.087,.0378,.334]
  ].entries()){
    const center=v(x*s,i===3?.815:.818,z),out=v(tilt*s,.251,1).normalize()
    const twin=i===1||i===2
    const optic=twin?doubleFilament:i===0?backup:amber
    const filter=i===0?pearl:i===3?amber:red
    const ring=(part,section,n=40)=>lathe(part,center,out,section.map(([d,q])=>[d,q*r]),n)
    ring(steel,[[-.011,1.15],[-.002,1.15],[.0003,1.091],[-.0015,.985]])
    ring(filter,[[-.008,1.06],[.0006,1.044],[.002,.965],[.0008,.853],[-.003,.813]])
    // Expose the low-power filament around the brighter stop-light core.
    // The donor's tail bulb lies behind an opaque insert in this assembly.
    if(twin)ring(tailLight,[[.001,.956],[.0026,.921],[.0027,.823],[.0023,.774],[.0007,.756]],48)
    ring(optic,[[-.001,.849],[.0006,.781],[.001,.453],[.0006,.265],[.002,.004],[.002,0]])
    for(let j=0;j<5;j++){
      const q=.209+.117*j
      ring(filter,[[.001,q-.036],[.002,q],[.001,q+.034]],36)
    }
  }
}
