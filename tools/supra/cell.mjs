import * as T from 'three'
import {cockpitFrame as seat} from '../../src/gt500.js'
import {v,X,Y,Z,sides,sin,cos,tau,PI,abs,patch,lathe,tube,billet,joint,plate,
  hose,levels,times,part,material,mix} from './shop.mjs'
import {steel,trim,crimson,titanium,weave,dark,bolts,carbon,vermilion,seal} from './graphics.mjs'

const felt=part('Interior_Interior_0',material('Interior',0x26282c,.92))
const grey=part('Interior_Monocoque',material('Upholstery',0x393c43,.64))
// Powder-coated tubes and anti-glare monitor glass receive a narrow
// shaft of light through the hatch when the car swings across the sun.
const cage=part('Interior_Cage',material('Rollcage',0x818486,.59,.16))
const yellow=material('SafetyYellow',0xf5b52e,.37)
const safety=part('Interior_Switches',yellow)
const glass=part('Interior_Displays',material('Polarizer',0x071217,.692,.04))
const cyan=material('LitSwitch',0x48daf4,.42,.15,null,.63)

function steering(){
  const hub=joint('SteeringWheel',v(...seat.steering),seat.tilt)
  const active=(name,mat)=>part('Rim_'+name,mat,hub)
  const pad=active('grip',material('SteeringWheel',0x141519,.83))
  const control=active('face',weave),fasteners=active('allen',titanium)
  const buttons=[active('red',crimson),active('blue',cyan),active('rotary',yellow)]
  // A flat-bottomed yoke, open above the digit display. Smooth the link
  // into the thick suede grips where the driver's fingers curl around it.
  const path=[
    [-.157,0,0],[-.153,.064,0],[-.138,.106,0],[-.105,.12,.001],
    [-.061,.121,.001],[0,.124,.001],[.061,.121,.001],[.105,.12,.001],
    [.138,.106,0],[.153,.064,0],[.157,0,0],[.152,-.068,0],
    [.123,-.119,0],[.067,-.128,0],[0,-.128,0],[-.067,-.128,0],[-.123,-.119,0],[-.152,-.068,0]
  ]
  hose(pad,path.map(a=>v(...a)),u=>.016+.0059*Math.max(0,cos(2*tau*(u-.048))),18,105,true)
  const support=[[-.141,.057],[-.109,.061],[-.059,.039],[.059,.039],[.109,.061],[.141,.057],
    [.141,-.024],[.103,-.041],[.063,-.108],[.044,-.128],[-.044,-.128],[-.063,-.108],
    [-.103,-.041],[-.141,-.024]]
  plate(control,support,v(0,0,-.001),X,Y,.024,.003)
  lathe(control,v(0,0,0),Z,[[-.388,.027],[-.352,.032],[-.137,.032],[-.133,.037],[-.123,.037],[-.119,.032],[-.068,.038],[-.056,.04],[-.012,.041]],32)
  for(const s of sides){
    billet(fasteners,v(.103*s,.006,-.031),[.037,.156,.008],.003,[0,.14*s,0],1)
    for(const y of [-.019,.013,.043])for(const x of [.082,.111]){
      const p=v(s*x,y-(x<.1?.015:.004),.011)
      lathe(pad,p,Z,[[0,.012],[.006,.012],[.006,.008]],16)
      lathe(buttons[y>0?(x<.1?0:1):2],p,Z,[[.003,.008],[.009,.008],[.01,.007],[.01,.0001]],14)
    }
    lathe(buttons[s>0?0:1],v(s*.039,-.069,.016),Z,[[0,.018],[.018,.018],[.021,.015],[.021,.0001]],20)
    billet(fasteners,v(.039*s,-.061,.038),[.002,.014,.0015],.0004)
  }
  lathe(pad,v(0,0,.009),Z,[[0,.04],[.008,.036],[.01,.0001]],40)
  for(const [x,y] of [[0,.85],[0,0],[.23,.16]]){
    const rx=x?.004:.014,ry=y>.5?.005:.01
    hose(fasteners,times(30,i=>v(rx*cos(i*tau/30),ry*sin(i*tau/30)+.007*y-.001,.0198)),.001,5,0,true)
  }
  for(let i=0;i<6;i++)lathe(fasteners,v(.027*sin(i*tau/6),.027*cos(i*tau/6),.017),Z,
    [[0,.0032],[.003,.0032],[.003,.0001]],6)
}

function dash(){
  // The dash sweeps away from the driver, leaving the bonnet sightline open.
  const cross=[[-.864,.629],[-.792,.647],[-.609,.658],[-.474,.655],[-.36,.627],
    [-.338,.602],[-.335,.548],[-.369,.508],[-.604,.455]]
  const point=(x,i)=>{
    const [z,y]=cross[i]
    return v(x,y-.052*x*x,z+.187*x*x)
  }
  patch(felt,levels(-.734,.734,60),cross.length-1,(x,u,i,j)=>point(x,j),v(0,1,1))
  hose(grey,levels(-.722,.722,55).map(x=>point(x,4)),.003,6)
  // Race display, anodised frame, recessed face and protective hood.
  const p=v(...seat.cluster),tilt=-.215
  billet(carbon,p.clone().add(v(0,-.021,-.044)),[.340,.178,.069],.014,[tilt,0,0])
  billet(glass,p.clone().add(v(0,0,-.011)),[.31,.128,.014],.005,[tilt,0,0])
  billet(felt,p.clone().add(v(0,.077,-.032)),[.362,.019,.111],.008,[.036,0,0])
  for(const s of sides){
    for(const y of [-.058,.059]){
      const a=p.clone().add(v(.154*s,y,-.006-.215*y))
      lathe(bolts,a,Z,[[-.007,.004],[0,.004],[.001,.0001]],6)
    }
    // Vents with individual adjustable vanes and a satin-metal bezel.
    const centre=v(s*.587,.563,-.279)
    lathe(dark,centre,Z,[[-.016,.053],[.029,.056],[.037,.053],[.038,.048],[.013,.047]],40)
    lathe(seal,centre,Z,[[.008,.046],[.011,.0001]],36)
    for(let i=-3;i<=3;i++){
      const x=sqrtRadius(i)
      tube(grey,centre.clone().add(v(-x,i*.012,.026)),centre.clone().add(v(x,i*.012,.022)),.0029,6)
    }
  }
  const control=v(-.03,.481,-.239)
  billet(carbon,control,[.228,.313,.044],.01,[-.238,.187,0])
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const x=(i-1.5)*.049,y=(j-1.5)*.049
    const p=control.clone().add(v(x,y+.012,.026-.24*y-.184*x))
    lathe(dark,p,Z,[[0,.019],[.011,.019],[.014,.017],[.014,.0001]],14)
    const e=p.clone().add(v(.001,.009,.037))
    tube(bolts,p,e,.004,7)
    tube((i+j)%3?vermilion:safety,e,e.clone().add(v(0,.006,.008)),.007,8,true)
  }
  // Telemetry cable and disconnect, plus the overhead rear-view housing.
  hose(seal,[v(.165,.649,-.425),v(.114,.593,-.182),v(.112,.398,-.077),v(.052,.314,-.099)],.008,8,29)
  billet(vermilion,v(.097,.34,-.074),[.049,.026,.041],.005)
  const m=v(...seat.mirror)
  billet(seal,m.clone().add(v(-.003,.003,-.018)),[.207,.067,.032],.010,[.168,.192,0,'YXZ'])
  hose(steelHousing,[m.clone().add(v(-.004,.006,-.021)),m.clone().add(v(-.006,.023,-.041)),
    m.clone().add(v(-.003,.064,-.04)),v(-.058,1.028,-.209),v(-.058,1.031,-.054)],.009,12,21)
}
const steelHousing=part('Interior_Alloy',steel)
const sqrtRadius=i=>Math.sqrt(.046**2-(i*.012)**2)

function protectiveCell(){
  // Sill boxes, front and rear bulkheads and a carbon fibre tub.
  patch(felt,3,2,(u,t)=>v(mix(-.742,.742,u),.128,mix(-.99,1.41,t)),Y)
  for(const s of sides){
    const a=v(s,0,0)
    patch(felt,20,16,(u,t)=>v(s*(.688+.029*t),.11+t*(.561+.069*u),mix(-.862,1.418,u)),a)
    const path=[v(s*.684,.123,-.719),v(s*.661,.668,-.659),v(s*.556,1.019,-.016),
      v(s*.532,1.065,.206),v(s*.51,1.044,.618),v(s*.528,.953,.778),v(s*.66,.21,.886)]
    hose(cage,path,.018,12,53)
    for(const [a,b] of [[v(s*.641,.177,.747),v(s*.644,.641,-.454)],
      [v(.648*s,.208,-.388),v(.647*s,.64,.688)],[v(s*.514,1.034,.689),v(-.542*s,.315,1.242)]]){
      tube(cage,a,b,.018,12)
    }
    hose(seal,[v(.657*s,.62,-.417),v(.629*s,.629,-.289),v(.66*s,.638,-.184)],.011,9,12)
  }
  for(const [z,y,w] of [[-.054,1.031,.546],[.686,1.037,.503],[.823,.554,.61]])
    tube(cage,v(-w,y,z),v(w,y,z),.018,14)
  patch(felt,14,10,(u,t)=>v(.734*(2*u-1),.116+.541*t,-.811+.059*t),Z)
  patch(felt,14,10,(u,t)=>v(.758*(2*u-1),.128+.585*t,1.148+.122*t),Z)
  patch(felt,14,11,(u,t)=>v(.733*(2*u-1),.704+.046*t,1.229+.239*t),Y)
  const cx=seat.eye[0]
  billet(felt,v(cx,.307,.326),[.45,.105,.596],.048)
  patch(grey,36,29,(u,t)=>{
    const q=u*2-1
    return v(cx+.207*q,.279+t*.721,.499+.078*t-.134*q**4)
  },v(0,0,-1))
  for(const s of sides){
    billet(felt,v(cx+s*.176,.904,.473),[.062,.161,.216],.026,[.12,s*.145,0])
    tube(vermilion,v(cx+s*.109,.771,.513),v(cx+s*.083,.534,.838),.017,8)
  }
  // Fire bottle with retained straps, rail, regulator and harness leads.
  const base=v(-.298,.218,.047)
  lathe(vermilion,base,Z,[[0,.001],[.015,.053],[.043,.075],[.38,.075],[.401,.065],
    [.418,.023],[.421,.0001]],32)
  for(const z of [.098,.312])lathe(bolts,base,Z,[[z-.014,.076],[z+.014,.076]],32)
  lathe(dark,base,Z,[[.415,.022],[.473,.022],[.473,.001]],12)
}
export function cockpit(){protectiveCell();steering();dash()}
