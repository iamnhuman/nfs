import {v,patch,levels,cos,sin,tau,mix,gauss,abs,smooth,fair,sides,part,material} from './shop.mjs'
import {mounting} from './road-mount.mjs'
import {paint,trim,steel,metal,pearl,amber,shade} from './road-materials.mjs'

// Fascia fitted over the original air ducts. Depth is measured along
// horizontal sections of the source bumper, including the wheel returns.
//                    top    waist    lip     splitter
const section=fair([
  [0,    2.190, 2.221, 2.219, 2.246],
  [.2,   2.183, 2.215, 2.213, 2.24],
  [.353, 2.170, 2.202, 2.201, 2.231],
  [.462, 2.151, 2.186, 2.186, 2.220],
  [.526, 2.126, 2.169, 2.166, 2.203],
  [.622, 2.066, 2.128, 2.125, 2.168],
  [.689, 2.008, 2.087, 2.079, 2.121],
  [.737, 1.951, 2.041, 2.034, 2.065],
  [.772, 1.900, 1.993, 1.985, 2.008],
  [.804, 1.838, 1.929, 1.927, 1.933],
  [.834, 1.768, 1.848, 1.837, 1.821],
  [.859, 1.692, 1.756, 1.748, 1.705],
  [.873, 1.634, 1.704, 1.701, 1.667],
  [.881, 1.608, 1.646, 1.646, 1.633],
  [.882, 1.589, 1.624, 1.625, 1.626]
])
const pow=(u,p)=>Math.sign(u)*abs(u)**p
const shoe=part('Front_Spats',material('Chin',0x0a0c0f,.238,.286))
const dark=part('Intake_Fins',material('SatinBlack',0x0d0f11,.541,.182))
const depth=(x,y)=>{
  x=abs(x)
  // Leave clearance to the nominal 4.52 m envelope, including the
  // rounded bottom of the folded lip and its two end fences.
  if(y<.24)return mix(section(x,4)-.013*(1-smooth(x,.455,.66)),section(x,3),smooth(y,.178,.234))
  const lower=section(x,3),upper=section(x,1),waist=section(x,2)
  // The side scoop is deepest just inboard of the round pilot duct.
  // Ramp both recesses out before the crease at the top of the bumper.
  const scoop=.027*gauss(x-.678,.119)*gauss(y-.332,.062)*smooth(y,.244,.29)
  const smile=.009*gauss(y-.379,.082)*(1-smooth(x,.432,.531))*smooth(y,.251,.293)
  if(y<=.382)return mix(lower,waist,smooth(y,.24,.382))-scoop-smile
  const t=(y-.382)/.108
  const k=1.-smooth(x,.412,.689)
  const slope=mix(.64,.312,k)
  return mix(waist,upper,t*t*(3-2*t))+.108*slope*t*t*(1-t)-(scoop+smile)*(1-smooth(t,0,.747))
}
const normal=(x,y)=>v(depth(x-.001,y)-depth(x+.001,y),
  depth(x,y-.001)-depth(x,y+.001),-.002)
const body=(x,y,d=0)=>v(x,y,-depth(x,y)-d)
const bottom=.278,top=.412,low=.286,high=.386
const main=y=>{
  const r=.048
  const offset=Math.max(bottom+r-y,y-top+r,0)
  return .405+.217*(y-.341)+Math.sqrt(Math.max(0,r*r-offset*offset))
}
const opening=(y,sign)=>{
  const k=(2*y-high-low)/(high-low)
  return .717+.014*k+sign*.034*(1+.348*k)*Math.sqrt(Math.max(0,1-k*k))
}
function fascia(s,source){
  // Uninterrupted strips from the lower blade up into the original paint.
  // Both apertures have folded inner walls. Vertices on the seams share
  // the same derivative, including the joins at the outer light recess.
  const flat=x=>()=>x
  const belly=flat(0),corner=y=>.882-.006*smooth(y,.356,.434)
  const panel=(x,y)=>{
    if(y<.452||abs(x)>.864)return body(x,y)
    const p=source(x,y,-.004)
    return body(x,y).lerp(p,smooth(y,.452,.495))
  }
  const normalAt=(x,y)=>{
    const n=normal(x,y).normalize()
    if(y<.425)return n
    const donor=v()
    source(s*Math.min(.864,abs(x)),Math.max(y,.448),0,donor)
    return n.lerp(donor,smooth(y,.425,.46))
  }
  const strip=(ys,from,to,n)=>{
    const x=(u,y)=>s*mix(from(y),to(y),u)
    patch(paint,n,ys,(u,y)=>panel(x(u,y),y),-s,null,(u,y)=>normalAt(x(u,y),y))
  }
  const row=(a,b,n)=>levels(a,b,n).map(y=>mix(a,b,.5-.5*cos(Math.PI*(y-a)/(b-a))))
  const a=row(.24,bottom,6),b=row(bottom,low,5),c=row(low,high,19),d=row(high,top,8),e=row(top,.499,12)
  strip(a,belly,corner,45)
  strip(b,main,corner,33)
  strip(c,main,y=>opening(y,-1),14)
  strip(c,y=>opening(y,1),corner,16)
  strip(d,main,corner,33)
  strip(e,belly,corner,82)
  // Thin rolled returns at the leading edge. Paint only the front 6 mm,
  // then continue the duct in the black textured finish of the radiator.
  const wall=(path,normal)=>{
    const rim=[[0,0],[.002,-.0004],[.004,-.0019],[.0056,-.004],[.006,-.007]]
    const duct=[[.006,-.007],[.0065,-.012],[.0055,-.039],[.005,-.091]]
    for(const [to,folds] of [[paint,rim],[dark,duct]]){
      patch(to,path.length-1,folds.length-1,(u,t,i,j)=>{
        const [x,y,nx,ny]=path[i],[shift,z]=folds[j]
        return body(s*(x+nx*shift),y+ny*shift,z)
      },normal)
    }
  }
  const side=[...b.slice(0,-1),...c.slice(0,-1),...d]
  wall(side.map((y,i)=>{
    const j=Math.min(side.length-1,i+1),k=Math.max(0,i-1)
    const dx=main(side[j])-main(side[k]),dy=side[j]-side[k]
    const inv=1/Math.hypot(dx,dy)
    return [main(y),y,-dy*inv,dx*inv]
  }),v(-s,0,0))
  for(const sign of sides){
    const y=sign>0?bottom:top
    wall(levels(0,main(y),31).map(x=>[x,y,0,sign]),v(0,sign,0))
  }
  // Small rounded vertical duct under the sidelight.
  for(const sign of sides){
    patch(paint,5,c,(t,y)=>body(s*(opening(y,sign)-sign*.003*t),y,-.011*t*t),-s*sign)
    patch(trim,6,c,(t,y)=>body(s*mix(opening(y,sign)-sign*.0027,opening(y,0),t),y,-.01-.011*t),-s*sign)
  }
  // Separate black lower blade and folded lip.
  const blade=[[.24,0],[.239,.002],[.234,.0025],[.231,0],[.212,-.001],
    [.174,-.002],[.157,.002],[.149,.008],[.145,.008],[.137,.003],[.137,-.106]]
  patch(shoe,82,blade.length-1,(u,t,i,j)=>{
    const [y,d]=blade[j]
    // The lower chin rises slightly in the middle. Turn the foot under
    // at the wheel opening and keep a sharper edge at the two canards.
    const x=u*.882,flank=smooth(x,.303,.409)*(1-smooth(x,.601,.774))
    const drop=smooth(.239-y,0,.081)
    const p=body(x*s,y,d*(1-.92*smooth(u,.948,1))+.013*flank*drop)
    p.y+=drop*(.002-.013*flank-.007*smooth(x,.64,.809))
    return p
  },s)
  // End fences hook into the separate corner spats below the slots.
  const wedge=[[.398,.144],[.406,.196],[.413,.208],[.438,.211],[.479,.205],
    [.527,.181],[.544,.155],[.536,.144],[.398,.144]]
  const wedgePoint=(i,h,shift=0)=>{
    const [x,y]=wedge[i]
    return body(s*mix(.452,x,h),mix(.176,y,h),.011+shift)
  }
  patch(trim,wedge.length-1,6,(a,t,i)=>wedgePoint(i,t),v(0,0,-1))
  patch(shoe,wedge.length-1,4,(a,t,i)=>wedgePoint(i,1+.167*t,.002*sin(t*Math.PI)-.014*t),v(s,.4,-1))
  // Recessed LED/indicator housing follows the bumper instead of floating
  // on an independent planar mount.
  const point=(x,y,z)=>body(x*s,y,z)
  const outward=v(s*.53,0,-1)
  const edge=(to,w,h,d,section)=>{
    patch(to,56,section.length-1,(u,t,i,j)=>{
      const [r,z]=section[j]
      return point(.679+w*r*pow(cos(tau*u),.509),.401+h*r*pow(sin(tau*u),.519),z+d)
    },outward,null,null,1)
  }
  edge(trim,.079,.03,0,[[1.09,-.004],[1.085,.004],[1.03,.008],[.938,.008],[.92,.005]])
  edge(steel,.08,.03,.008,[[1,.001],[.96,.002],[.925,.002],[.9,-.001]])
  edge(pearl,.078,.03,.007,[[.925,0],[.883,.004],[.721,.006],[0,.006]])
  for(let i=-19;i<=19;i++){
    const x=.679+.00356*i,dy=.0238*(1-(abs(i)/22)**4)**.55
    const lens=i>=4&&i<=7?amber:i===-9||i===10?pearl:metal
    for(let j=0;j<3;j++){
      patch(lens,3,4,(u,t)=>point(x+(u-.5)*.00341,.401+(2*(j+t)/3-1)*dy,
        .0142+.0014*sin(u*Math.PI)+.0016*sin(t*Math.PI)),outward)
    }
  }
  edge(shade,.078,.03,.016,[[.98,-.006],[.966,.001],[.87,.003],[.71,.004],[.28,.005],[0,.005]])
  for(const i of sides){
    const screw=(a,r,d)=>point(.679+i*.06+.0045*r*cos(a),.401+.0049*r*sin(a),d)
    patch(steel,14,3,(u,t)=>screw(u*tau,t,.0206),outward,null,null,1)
    patch(metal,12,3,(u,t)=>screw(u*tau,.83*t,.0209+.0011*(1-t)),outward,null,null,1)
  }
}
function sill(s){
  // The original kit has an additional slit at the bottom. The cap spans
  // it, with a continuous rolled return into the existing side skirt.
  const crest=fair([
    // longitudinal, rolled foot, ridge, joint, seam
    [-.919, .874,.869,.864,.861],[-.891,.897,.897,.896,.891],
    [-.828,.9,.898,.893,.882],[-.678,.9,.896,.878,.86],
    [-.507,.901,.897,.873,.845],[-.253,.906,.906,.88,.855],
    [0,.913,.916,.89,.866],[.251,.921,.923,.901,.876],
    [.414,.926,.929,.911,.883],[.564,.931,.934,.921,.892],
    [.68,.937,.939,.931,.903],[.758,.94,.941,.934,.914],
    [.852,.939,.94,.935,.923],[.91,.937,.936,.933,.921],[.943,.916,.918,.915,.91]
  ])
  // Sweep the whole rocker, including the step below the door, as a
  // continuous rolled profile. Curve its top edge up to the round intake.
  const path=[...levels(-.919,-.808,9),...levels(-.795,.574,49),
    ...levels(.589,.943,36)]
  const surfaces=path.map(z=>{
    const flare=smooth(z,.549,.734)
    const h=crest(z,4)+.006*smooth(.92-z,.036,.25)*smooth(z,.4,.59)
    return fair([
      [0,.816,.168],[.07,crest(z)-.008,.124],[.1,crest(z)-.002,.129],
      [.16,crest(z)+.0009,.142],[.289,crest(z,2)+.002,.182],
      [.451,crest(z,2)+.0007,.221],[.59,crest(z,3)+.007,.257],
      [.698,crest(z,3)+.001,.271],[.784,h+.013,.287],[.842,h+.005,.297],
      [.896,h,.303+flare*.067],[.942,h-.001,.31+flare*.134],
      [.974,h-.003,.311+flare*.155],[1,h-.021,.313+flare*.166]
    ])
  })
  const cap=(z,t,i)=>{
    const wall=surfaces[i]
    return v(s*wall(t),wall(t,2),z+.011*smooth(-z,.868,.919)*(1-smooth(t,.04,.712)))
  }
  patch(paint,path,36,cap,v(s,0,0))
  for(const end of [-1,1]){
    const i=end<0?0:path.length-1,z=path[i]
    patch(paint,2,36,(u,t)=>cap(z,t,i).lerp(v(s*.811,.15+.113*t,z-.013*end),u),v(0,0,end))
  }
}
// The top plane and both swept supports share a single airfoil section.
// Vary its chord, edge radius and inclination around the arch. Conform
// the mounting flange to the compound curvature of the unchanged hatch.
function hoop(){
  const hatch=mounting(paint,'y+')
  const loft=fair([
    // run    |x|      y      leading  trailing  thickness   roll
    [0,      .597,   .938,    1.661,   2.012,     .049,       82],
    [.018,   .601,   .954,    1.68,    2.006,     .047,       81],
    [.051,   .608,   .985,    1.724,   1.982,     .043,       82],
    [.112,   .617,  1.043,    1.761,   1.962,     .039,       83],
    [.151,   .621,  1.081,    1.773,   1.956,     .038,       82],
    [.175,   .62,   1.104,    1.781,   1.955,     .037,       68],
    [.203,   .606,  1.13,     1.792,   1.958,     .033,       42],
    [.237,   .577,  1.148,    1.804,   1.964,     .029,       19],
    [.297,   .52,   1.157,    1.811,   1.975,     .027,        6],
    [.437,   .38,   1.164,    1.822,   1.992,     .026,        2],
    [.63,    .187,  1.168,    1.83,    2.012,     .024,        1],
    [.817,    0,    1.169,    1.832,   2.014,     .024,        0]
  ])
  const wing=(k,t,base=0)=>{
    const p=.817-abs(k)
    const a=tau*t,d=.5-.5*cos(a)
    const shape=sin(a)*(1.19-.6*d)*loft(p,5)
    const q=loft(p,6)*tau/360
    const x=Math.sign(k)*(loft(p)+shape*sin(q))
    const z=mix(loft(p,3),loft(p,4),d)
    let y=loft(p,2)+shape*cos(q)+.012*(d-.5)*smooth(p,.12,.24)
    if(p<.09)y+=(hatch(x,z).y-.94+base)*(1-smooth(p,0,.09))
    return v(x,y,z)
  }
  const stops=[...levels(0,.29,29),...levels(.31,.817,25)].map(p=>.817-p)
  patch(paint,[...stops.slice(0,-1).map(k=>-k),...stops.reverse()],40,
    (k,t)=>wing(k,t,-.005),v(0,1,0),null,null,2)
  for(const s of sides){
    patch(trim,44,2,(u,t)=>wing(s*(.817-.007*t),u,-.003),v(s,0,0),null,null,1)
  }
}
export function streetKit(){
  hoop()
  const source=mounting(paint,'z-')
  for(const s of sides){fascia(s,source);sill(s)}
  // The factory central bar separates two *open* channels. A curved
  // leading edge avoids a flat stripe across the middle of the opening.
  const bar=[[-.012,-.031],[-.012,-.012],[-.011,-.008],[-.01,-.006],[-.008,-.004],
    [.006,-.0035],[.009,-.0045],[.011,-.007],[.012,-.016],[.012,-.04]]
  patch(paint,64,bar.length-1,(u,t,i,j)=>{
    const x=(u-.5)*.915
    const [h,d]=bar[j],y=.346+h+.009*x*x
    return body(x,y,d)
  },v(0,0,-1))
  // Keep the radiator ahead of the original tuner crosspiece, even in
  // the oblique view where the two horizontal channels nearly coincide.
  const inset=(x,y,recess=0)=>body(x,y,-.018-recess)
  patch(dark,48,8,(u,t)=>inset((u-.5)*.949,.258+.164*t,.007),v(0,0,-1))
  for(let j=0;j<23;j++){
    const y=.263+.0069*j
    patch(dark,32,2,(u,t)=>inset((u-.5)*.923,y+t*.0026,.005*t),v(0,0,-1))
  }
  for(let i=-9;i<=9;i++){
    const x=.044*i
    patch(dark,2,8,(u,t)=>inset(x+.002*(u-.5),.269+.145*t,-.003+.003*u),v(0,0,-1))
  }
}
