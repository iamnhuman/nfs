import {Vector2,ShapeUtils,CatmullRomCurve3} from 'three'
import {matrix} from './matrix.mjs'
import {v,X,Y,Z,sides,cos,sin,PI,tau,abs,patch,gauss,mix,smooth,levels,times,fair,
  lathe,part,material,hose,tube,billet} from './shop.mjs'
import {main,skirt,seal,bolts,dark,carbon,vermilion,print} from './graphics.mjs'
import {nose,tail,breadth,crown,faceZ,section,shoulder,rolledEdge} from './profile.mjs'

// Front and rear are actual cut panels with rolled edges, recessed light
// buckets, lined brake ducts and radiator apertures. Distances are signed
// from the visible face into the cavity (never a screen-aligned stamp).
export function face(back,x,y,d=0){
  const z=back?tail:nose,w=breadth(z)
  const sign=Math.sign(x),across=abs(x)
  const corner=smooth(across,w-.152,w)
  const span=section(z,Math.min(shoulder(z),y))
  const edge=sign*(across+corner*(span-w))
  const p=back?
    -.034*gauss(y-.54,.083)+.023*gauss(y-.414,.077)-.068*smooth(.386-y,0,.25):
    .045*gauss(x,.245)*gauss(y-.433,.113)-.027*gauss(y-.355,.093)+.014*gauss(y-.133,.04)
  const amount=p*(1-corner)*smooth(crown(z,x)-y,0,.07)
  return rolledEdge(edge,y,faceZ(back,edge)+(back?1:-1)*(amount-d),w-across,0)
}

function panel(back,holes){
  const dir=back?1:-1,end=back?tail:nose,w=breadth(end)
  const path=levels(-w,w,106).map(x=>[x,crown(end,x)])
  const sill=back?.393:.108
  path.push(...levels(shoulder(end),.108,40).map(y=>[w,y]))
  if(back)path.push([.879,.111],[.868,.126],[.858,.35],[.85,.379],[.824,sill])
  const limit=back?.8:w
  path.push(...levels(limit,-limit,40).map(x=>[x,sill]))
  if(back)path.push([-.824,sill],[-.85,.379],[-.858,.35],[-.868,.126],[-.879,.111])
  path.push(...levels(.108,shoulder(end),40).map(y=>[-w,y]))
  const polygon=p=>p.map(([x,y])=>new Vector2(x,y))
  const outer=polygon(path),cuts=holes.map(h=>polygon(h.line))
  const triangles=ShapeUtils.triangulateShape(outer,cuts)
  const points=outer.concat(...cuts)
  const cache=new Map(),idx=[]
  function split(i,j,k,depth){
    const a=points[i],b=points[j],c=points[k]
    const ab=a.distanceToSquared(b),bc=b.distanceToSquared(c),ca=c.distanceToSquared(a)
    if(Math.max(ab,bc,ca)<.032**2||depth>18){
      const winding=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)
      if(winding*dir>0)idx.push(i,j,k)
      else idx.push(i,k,j)
      return
    }
    if(bc>ab&&bc>=ca)[i,j,k]=[j,k,i]
    else if(ca>ab&&ca>=bc)[i,j,k]=[k,i,j]
    const key=Math.min(i,j)*65536+Math.max(i,j)
    if(!cache.has(key))cache.set(key,points.push(points[i].clone().lerp(points[j],.5))-1)
    const mid=cache.get(key)
    split(i,mid,k,depth+1);split(mid,j,k,depth+1)
  }
  for(const t of triangles)split(...t,0)
  const positions=[],normals=[]
  for(const {x,y} of points){
    const p=face(back,x,y)
    const du=face(back,x+.0004,y).sub(face(back,x-.0004,y))
    const dv=face(back,x,y+.0004).sub(face(back,x,y-.0004))
    positions.push(...p.toArray())
    normals.push(...du.cross(dv).normalize().multiplyScalar(dir).toArray())
  }
  main.add(positions,idx,normals)
}

function ring(outline,n=32){
  const path=new CatmullRomCurve3(outline.map(([x,y])=>v(x,y,0)),true,'centripetal')
  return times(n,i=>{
    const p=path.getPoint(i/n)
    return [p.x,p.y]
  })
}
function line(to,back,shape,r,d,steps=36){
  const path=new CatmullRomCurve3(shape.map(([x,y])=>v(x,y,0)))
  const pts=levels(0,1,steps).map(t=>{
    const {x,y}=path.getPoint(t)
    return face(back,x,y,d)
  })
  hose(to,pts,r,10)
}
function well(back,{line:curve,depth,mesh}){
  const xy=curve.map(x=>x[0]),yy=curve.map(x=>x[1])
  const L=Math.min(...xy),R=Math.max(...xy),B=Math.min(...yy),A=Math.max(...yy)
  const section=(i,k)=>face(back,curve[i][0],curve[i][1],k)
  const rim=curve.map((_,i)=>section(i,0))
  hose(mesh?skirt:seal,rim,mesh?.009:.0065,8,0,true)
  patch(mesh?carbon:skirt,curve.length,5,(u,t,i)=>section(i,t*depth),1,null,null,1)
  // Concave optics need a fitted backing, rather than a fan from the centre.
  const cut=curve.map(([x,y])=>new Vector2(x,y))
  const pos=[],idx=[],norm=[],uv=[]
  const triangles=ShapeUtils.triangulateShape(cut,[])
  const to=mesh?grilles:seal
  const point=(x,y)=>face(back,x,y,depth-.001)
  for(const [i,j,k] of triangles){
    const a=cut[i],b=cut[j],c=cut[k]
    const wedges=mesh?5:3
    const id=pos.length/3
    for(let m=0;m<=wedges;m++)for(let n=0;n<=wedges;n++){
      const u=m/wedges,t=n/wedges
      const x=mix(mix(a.x,b.x,u),c.x,t),y=mix(mix(a.y,b.y,u),c.y,t)
      pos.push(...point(x,y).toArray());norm.push(0,0,back?1:-1)
      uv.push((4+2040*(x-L)/(R-L))/2048,(984+548*(A-y)/(A-B))/1536)
      if(m&&n){
        const d=id+m*(wedges+1)+n
        if(back)idx.push(d-wedges-2,d-1,d,d-wedges-2,d,d-wedges-1)
        else idx.push(d-wedges-2,d,d-1,d-wedges-2,d-wedges-1,d)
      }
    }
  }
  to.add(pos,idx,norm,uv)
}
const grilles=part('Radiators',material('Perforated',0x8e96a2,.67,.38,'Identification'))
const beam=part('Projectors',material('ProjectorLED',0xf4faff,.09,.07,null,.97))
const tailLED=part('RunningLight',material('TailLED',0xfa0710,.17,.18,null,.97))
const stopLED=part('BrakeLight',material('BrakeLED',0x94000a,.2,.16,null,.43))
const reverse=part('ReverseLight',material('ReverseLED',0xcccccf,.17,.24))
const smoke=part('InnerLenses',material('Ruby',0x6a0012,.18,.49))
const optic=part('Optics',material('OpticalBlack',0x172230,.139,.72))

function badge(back,level){
  const a=back?1:-1
  const p=face(back,0,level,-.012)
  const axis=v(0,.23,a).normalize(),j=v(0,1,-a*.23).normalize()
  const loop=(w,h,y,offset)=>times(44,i=>{
    const t=tau*i/44
    return p.clone().addScaledVector(X,w*cos(t)).addScaledVector(j,y+h*sin(t)).addScaledVector(axis,offset)
  })
  hose(bolts,loop(.062,.039,0,0),.004,8,0,true)
  hose(bolts,loop(.014,.032,-.002,.002),.0031,7,0,true)
  hose(bolts,loop(.048,.014,.014,.0021),.0034,7,0,true)
  patch(skirt,44,3,(u,t)=>p.clone().addScaledVector(X,.062*t*sin(tau*u))
    .addScaledVector(j,.039*t*cos(tau*u)).addScaledVector(axis,-.003),axis,null,null,1)
}

// Closed splines around the narrow GT nose. The inner tips of the covers
// turn in toward the radiator. Use one set of sections for both the cut
// in the fender and the outer polycarbonate so there is no daylight gap.
const eye=fair([
  [.251,.376,.376],[.268,.375,.388],[.35,.383,.405],[.399,.391,.417],
  [.454,.396,.465],[.523,.4,.522],[.608,.407,.544],[.695,.418,.56],
  [.744,.433,.566],[.76,.452,.565],[.773,.481,.556],[.782,.518,.541],[.783,.53,.53]
])
const lensX=t=>mix(.251,.783,.5-.5*cos(PI*t))
const eyes=times(72,i=>{
  const x=lensX(1-abs(i/36-1))
  return [x,eye(x,i<36?1:2)]
})
const rears=[[.238,.67],[.347,.684],[.47,.694],[.596,.704],[.672,.688],
  [.726,.638],[.749,.577],[.722,.566],[.612,.584],[.475,.6],[.359,.605],[.29,.631]]
const brakeDuct=[[.356,.132],[.343,.222],[.331,.291],[.335,.301],
  [.459,.308],[.557,.31],[.59,.304],[.609,.278],[.642,.164],
  [.637,.135],[.612,.129],[.476,.129],[.363,.129]]
const centreDuct=[[0,.365],[.175,.364],[.25,.356],[.282,.338],[.298,.312],
  [.309,.261],[.326,.159],[.324,.136],[.303,.13],[.15,.13],[0,.13]]
const fins=[[.602,.49],[.625,.555],[.753,.538],[.788,.495],[.787,.432],
  [.684,.426],[.603,.44]]
const covers=part('Head_Lens',material('LampGlass',0x324458,.118,.16,null,0,true))
const lenses=part('Head_Quartz',material('LensQuartz',0x35465b,.08,.38))
const guides=part('Head_Guide',material('DaylightLED',0xc2d3de,.24,.51,null,.15))
function reflect(s,line){return line.map(([x,y])=>[s*x,y])}
function projectors(s){
  // Three high-power modules above a bank of three unlit reflector cups.
  // Keep their spacing in chassis coordinates, with the bezel seated on
  // the swept surface. A single bowed lens closes this entire recess.
  const bank={inside:optic,bezel:dark,reflector:bolts,crystal:lenses,diode:beam,flood:true}
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=.551+.073*i,y=.497+.0126*i-.051*j
    const mount=(u,t,d)=>face(false,s*(x+u),y+t+u*.146,.006-d)
    matrix(mount,bank,.0334,j?.0227:.0244,j===0)
  }
  patch(covers,36,8,(u,t)=>{
    const x=lensX(u),y=mix(eye(x,1),eye(x,2),t)
    return face(false,s*x,y,-.0007-.0067*sin(PI*t)*sin(PI*u))
  },Z.clone().negate(),null,(u,t,p)=>{
    const du=face(false,p.x+.0001,p.y).sub(face(false,p.x-.0001,p.y))
    const dy=face(false,p.x,p.y+.0001).sub(face(false,p.x,p.y-.0001))
    return dy.cross(du).normalize().addScaledVector(Y,(t-.5)*.36*sin(PI*u))
  })
  const blade=reflect(s,[[.272,.383],[.339,.391],[.473,.405],[.604,.416],
    [.702,.429],[.741,.445],[.761,.482],[.769,.522]])
  line(dark,false,blade,.007,.006,52)
  line(guides,false,blade,u=>.0007+.00265*sin(PI*u)**.54,.0003,52)
  for(let index=0;index<3;index++){
    const x=.741+.008*index
    line(bolts,false,reflect(s,[[x-.007,.47+.009*index],[x,.497+.01*index],
      [x-.001,.537+.003*index]]),.0011,.014,9)
  }
}
function cooling(){
  // Removable nose brace, central lifting point and low crossbeam, all
  // recessed into an open duct behind the paint-coloured divider.
  const forward=Z.clone().negate()
  for(const s of sides){
    const inlet=(x,y,k=.052)=>face(false,s*x,y,k)
    for(const [x,y] of [[.095,.358],[.225,.354],[.294,.322]]){
      tube(skirt,inlet(x+.014,.133),inlet(x,y),.003,7)
    }
    tube(skirt,inlet(0,.19),inlet(.33,.188),.009,8)
    tube(dark,inlet(.009,.232,.072),inlet(.317,.242,.07),.005,8)
    tube(dark,inlet(.343,.292,.029),inlet(.628,.137,.031),.0028,8)
    tube(skirt,inlet(.062,.216,.033),inlet(.059,.138,.031),.0062,8)
    const latch=inlet(.086,.221,.02)
    lathe(bolts,latch,forward,[[-.006,.0055],[.001,.0048],[.002,.0001]],7)
    // Eyebrow trim and the swept dark recess behind the central oval.
    patch(skirt,20,6,(u,t)=>inlet(.167*u,mix(.42+.003*u+.055*u**4,
      .495-.016*u,t),-.0031),forward)
    line(dark,false,reflect(s,[[0,.419],[.074,.422],[.123,.437],[.163,.471]]),.0022,-.004)
    print('tag',(u,t)=>{
      const x=.391+.28*(s>0?1-u:u)
      return inlet(x,.33+.046*t+.052*(x-.391),-.0021)
    },forward,18,3)
    const anchor=inlet(.705,.365,-.003)
    lathe(skirt,anchor,forward,[[-.006,.011],[.002,.011],[.003,.0001]],14)
    lathe(bolts,anchor,forward,[[.003,.005],[.005,.005],[.005,.0001]],6)
  }
  billet(skirt,face(false,0,.204,.05),[.114,.154,.067],.008)
  billet(dark,face(false,0,.231,.029),[.187,.033,.036],.007)
  const hook=face(false,0,.179,.008)
  billet(skirt,hook,[.058,.039,.033],.005)
  hose(vermilion,times(28,i=>hook.clone().add(v(.023*cos(i*tau/28),
    .0075*sin(i*tau/28),-.019-.011*sin(i*tau/28)))),.0046,8,0,true)
}
function taillights(s){
  // A pointed guide in the hatch and a separate closed light pipe over
  // the outer brake reflector, both within a swept smoked recess.
  const guide=reflect(s,[[.287,.658],[.349,.653],[.417,.652],[.452,.66]])
  line(smoke,true,guide,t=>.006+.006*sin(PI*t),.007)
  line(tailLED,true,guide,t=>.002+.0041*sin(PI*t)**.53,-.0007)
  const blade=[[.478,.658],[.543,.67],[.625,.679],[.663,.667],
    [.699,.628],[.707,.593],[.667,.596],[.598,.611],[.524,.625]]
  const edge=ring(reflect(s,blade),74)
  const loop=d=>edge.map(([x,y])=>face(true,x,y,d))
  hose(smoke,loop(.006),.0162,9,0,true)
  hose(tailLED,loop(-.006),.0094,10,0,true)
  line(stopLED,true,reflect(s,[[.517,.652],[.565,.65],[.632,.656],[.679,.627]]),t=>.0008+.008*sin(PI*t),.011)
  for(let i=0;i<12;i++){
    const x=s*(.579+.009*i),y=.635-.013*smooth(i,6,11)
    const p=face(true,x,y,.008)
    tube(stopLED,p.clone().add(v(-s*.001,-.003,-.003)),p.clone().add(v(s*.003,.01,0)),.00225,6)
  }
  line(reverse,true,reflect(s,[[.354,.623],[.406,.622],[.454,.622]]),.003,.003,10)
  // The lamp bucket terminates in a dark tapered air curtain below the
  // painted shoulder. A fine carrier rib sweeps round the outer corner.
  patch(skirt,20,6,(u,t)=>{
    const x=mix(.612+.14*t,.685+.125*t,u)
    const y=mix(.685-.067*u,.469-.076*u,t)
    return face(true,x*s,y,-.0021-.0016*sin(PI*t))
  },Z)
  line(seal,true,reflect(s,[[.674,.687],[.72,.65],[.757,.564],[.784,.471],[.812,.408]]),.0037,-.004)
}
export function fascia(){
  for(const back of [false,true]){
    const holes=[]
    if(!back)holes.push({
      line:ring([...centreDuct,...reflect(-1,centreDuct.slice(1,-1).reverse())],80),
      depth:.122,mesh:true
    })
    for(const s of sides){
      holes.push({line:back?ring(reflect(s,rears),54):reflect(s,eyes),depth:.059})
      holes.push({line:ring(reflect(s,back?fins:brakeDuct),40),depth:.085,mesh:true})
    }
    panel(back,holes)
    for(const hole of holes)well(back,hole)
    badge(back,back?.735:.468)
  }
  cooling()
  for(const s of sides){projectors(s);taillights(s)}
  // Sharp central ducktail above the oval. Front and rear are actually
  // printed on the chassis, with a fine seal under the boot lid.
  const mount=(x,y,d=0)=>v(x,y,2.349-.363*(y-.398)+d)
  for(const s of sides){
    line(seal,true,reflect(s,[[0,.653],[.159,.661],[.239,.672]]),.0023,-.002)
    line(seal,true,reflect(s,[[.234,.669],[.375,.69],[.549,.711],[.614,.709],
      [.693,.68],[.749,.578],[.791,.474]]),.0027,-.001)
    line(seal,true,reflect(s,[[.615,.71],[.603,.773],[.631,.834]]),.0022,-.001)
    const fillet=(u,t)=>{
      const x=s*(.272-.013*t),y=.394+.157*t
      return mount(x,y).lerp(face(true,x*1.18,y,-.003),u)
    }
    patch(carbon,8,6,fillet,Z)
    const p=mount(.251*s,.478,.001)
    lathe(bolts,p,Z,[[0,.0048],[.005,.0048],[.005,.0001]],8)
    lathe(seal,p,Z,[[.004,.0025],[.006,.0025],[.006,.0001]],6)
    const shelf=(u,t)=>{
      const x=s*mix(.293,.593,u)
      return face(true,x,.396+.015*t,-.007-.052*(1.-t)*sin(PI*u))
    }
    patch(skirt,22,3,shelf,Z)
    line(carbon,true,reflect(s,[[.035,.576],[.265,.565],[.461,.548],[.567,.519],[.592,.479],
      [.593,.398]]),.0043,-.002)
  }
  patch(carbon,16,5,(u,t)=>mount((u-.5)*(.544-.026*t),.394+t*.157),Z)
  print('rear',(u,t)=>mount(mix(-.242,.242,u),mix(.414,.533,t),.0031),Z,10,2)
  print('gt',(u,t)=>face(true,.356+.114*u,.441+.059*t,-.004),Z,8,3)
  print('race',(u,t)=>face(true,-.5+.107*u,.421+.098*t,-.004),Z,8,4)
}
