import {body,axle} from '../../src/gt500.js'
import {v,PI,sin,abs,mix,gauss,fair,smooth} from './shop.mjs'

// Body stations: longitudinal coordinate, shoulder half-breadth, character
// line height, fender ridge, hood/deck height. The broad hood dips between
// two pronounced front arches. The rear deck rolls up into a ducktail.
export const nose=-2.162,tail=2.128,cowl=-.817,hatch=1.431,ledge=.722
const profile=fair([
  [nose,.937,.558,.611,.563],[-2.024,.955,.613,.654,.589],
  [-1.833,.963,.669,.718,.614],[-1.61,.965,.73,.761,.631],
  [-1.392,.965,.748,.783,.641],[-1.207,.962,.722,.767,.648],
  [-1.055,.945,.681,.733,.659],[-.893,.903,.658,.705,.674],
  [-.626,.873,.653,.699,.676],[-.33,.861,.641,.692,.668],
  [.016,.858,.639,.685,.657],[.316,.867,.66,.705,.663],
  [.546,.899,.681,.728,.69],[.787,.942,.72,.762,.698],
  [1.026,.963,.752,.803,.712],[1.295,.965,.776,.837,.739],
  [1.49,.965,.78,.837,.751],[1.754,.959,.765,.807,.753],
  [1.91,.945,.764,.8,.782],[2.05,.921,.783,.825,.825],
  [tail,.894,.758,.823,.876]
])
export const breadth=z=>profile(z,1),shoulder=z=>profile(z,2)
const axis=z=>z<0?axle.front:axle.rear
const wheelInfluence=z=>gauss(z-axis(z),.58)
export function crown(z,x){
  const u=abs(x)/breadth(z)
  const mid=profile(z,4),ridge=profile(z,3)
  const k=smooth(u,.18,.835)
  const belt=smooth(u,.835,1.03)
  const flute=smooth(-z,.83,1.13)*(1-smooth(-z,1.86,2.13))*
    (gauss(u-.612,.022)*.006-gauss(u-.38,.104)*.021)
  return mix(mix(mid,ridge,k),shoulder(z),belt*1.067)+flute
}
// Sweep the leading and trailing edges in plan. Neither wheelbase nor
// arch section is bent by the return around the four corners.
export const faceZ=(back,x)=>back?tail+.188*(1-(x/breadth(tail))**2):
  nose-.242*(1-(x/breadth(nose))**2)
const zAt=(z,x)=>z+(faceZ(z>0,x)-(z>0?tail:nose))*smooth(abs(z),1.8,z>0?tail:-nose)
// Roll the four plan-view corners across the shoulder, fascia and flank.
// The same boundary is evaluated on both sides of each patch seam.
export function rolledEdge(x,y,z,inset,depth){
  const u=Math.max(0,1-inset/.145),t=Math.max(0,1-depth/.112)
  const r=u*u*t*t
  return v(x-Math.sign(x)*.036*r,y,z-Math.sign(z)*.031*r)
}
const endDistance=z=>z>0?tail-z:z-nose
export function upper(x,z){
  const u=Math.min(1,abs(x)/ledge)
  const roofEdge=-.076*(1-u*u)*gauss(z-cowl,.38)+.094*(1-u*u)*gauss(z-hatch,.31)
  return rolledEdge(x,crown(z,x),zAt(z,x)+roofEdge,breadth(z)-abs(x),endDistance(z))
}
export function section(z,y){
  const d=shoulder(z)-y
  const centre=smooth(z,-1.074,-.683)*(1-smooth(z,.665,1.035))
  const skirtShape=.016*gauss(d-.091,.111)-.036*smooth(d,.26,.591)
  const sweep=.349+.105*gauss(z-.77,.54)
  const concave=centre*(.055*gauss(y-sweep,.119)+.014*gauss(y-.497,.17)
    +.122*gauss(z-.63,.278)*gauss(y-.359,.126))
  const ridge=.012*gauss(y-.227-.072*gauss(z-.638,.42),.024)*centre
  const aw=wheelInfluence(z)
  const x=breadth(z)+smooth(d,0,.095)*(skirtShape+ridge-concave+aw*.007)
  return Math.min(x,body.halfWidth-.0062)
}
export function flank(s,z,y){
  const x=section(z,y)
  return rolledEdge(x*s,y,zAt(z,x),0,endDistance(z))
}

// Double-bubble roof, a broad curved windshield and a steeply raked
// fastback. Adjacent surfaces evaluate exactly the same boundary curves.
export function roof(x,t){
  const r=abs(x)
  const crown=.011*gauss(r-.513,.25)-.051*r**5
  return v(x*mix(.58,.555,t),1.139+crown-.041*(2*t-1)**2,
    mix(-.159+.113*r*r,.761-.096*r*r,t))
}
export function pane(back,x,k){
  const start=upper(ledge*x,back?hatch:cowl)
  const end=roof(x,Number(back))
  const p=start.lerp(end,k),bulge=sin(PI*k)
  p.y+=bulge*(back?.022:.017)*(1-.42*x*x)
  p.z+=(back?.01:-.012)*bulge
  p.x+=x*bulge*(back?.026:.021)
  return p
}
