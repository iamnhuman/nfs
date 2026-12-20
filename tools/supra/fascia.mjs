import {Vector2,ShapeUtils,CatmullRomCurve3} from 'three'
import {v,X,Y,Z,sides,cos,sin,PI,tau,abs,patch,gauss,mix,smooth,levels,times,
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
  path.push(...levels(shoulder(end),.108,40).map(y=>[w,y]),
    ...levels(w,-w,36).map(x=>[x,.108]),
    ...levels(.108,shoulder(end),40).map(y=>[-w,y]))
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

const eyes=[[.311,.457],[.42,.479],[.543,.527],[.724,.571],[.857,.561],[.883,.513],
  [.837,.444],[.744,.418],[.613,.429],[.479,.422],[.36,.428]]
const rears=[[.241,.644],[.36,.678],[.544,.697],[.723,.73],[.847,.709],
  [.866,.654],[.827,.588],[.701,.582],[.544,.621],[.383,.63]]
const brakeDuct=[[.54,.173],[.565,.247],[.638,.333],[.77,.387],[.856,.378],
  [.872,.297],[.839,.165],[.721,.145],[.59,.146]]
const fins=[[.668,.535],[.744,.563],[.819,.528],[.792,.452],[.748,.366],
  [.676,.316],[.644,.362]]
function reflect(s,line){return line.map(([x,y])=>[s*x,y])}
function projectors(s){
  // Six sealed projector barrels per side and a continuous hooked DRL.
  for(let i=0;i<6;i++){
    const x=.483+i*.062,y=.458+.048*smooth(i,0,4)
    const axis=v(s*(.075+.044*i),.019,-1).normalize()
    const p=face(false,x*s,y,.017)
    lathe(optic,p,axis,[[-.034,.026],[.004,.028],[.009,.024],[.008,.02]],24)
    lathe(bolts,p,axis,[[.006,.024],[.01,.023],[.01,.019],[.008,.016]],24)
    lathe(beam,p,axis,[[.008,.016],[.012,.013],[.014,.008],[.015,.0001]],24)
  }
  const blade=reflect(s,[[.339,.453],[.409,.441],[.538,.444],[.67,.452],[.774,.44],[.831,.473],[.857,.527]])
  line(bolts,false,blade,.009,.004)
  line(beam,false,blade,u=>.003+.0036*sin(PI*u)**.7,-.004)
}
function taillights(s){
  const arc=reflect(s,[[.258,.649],[.388,.656],[.526,.666],[.698,.702],[.789,.704],
    [.831,.681],[.824,.638],[.777,.61],[.692,.61],[.57,.638],[.496,.645]])
  line(smoke,true,arc,t=>.012+.011*sin(PI*t),.005,64)
  line(tailLED,true,arc,t=>.0037+.0089*sin(PI*t)**.54,-.008,64)
  const inner=reflect(s,[[.574,.66],[.69,.681],[.775,.678],[.787,.654],[.74,.634],[.645,.64]])
  line(stopLED,true,inner,t=>.004+.008*sin(PI*t),.001)
  for(let i=0;i<13;i++){
    const x=s*(.61+.014*i),y=.664+.012*sin(i*.24)
    const p=face(true,x,y,.002)
    tube(stopLED,p.clone().add(v(0,-.008,-.003)),p.clone().add(v(0,.008,0)),.002,6)
  }
  line(reverse,true,reflect(s,[[.353,.646],[.417,.644],[.487,.64]]),.004,.0003,10)
  for(let i=0;i<5;i++){
    const pos=face(true,s*(.688+.022*i),.416+.016*i,.017)
    const b=pos.clone().add(v(-s*.028,-.029,.007)),c=pos.clone().add(v(s*.017,.029,0))
    tube(dark,b,c,.0045,6)
  }
}
export function fascia(){
  for(const back of [false,true]){
    const holes=[]
    if(!back)holes.push({line:ring([[-.462,.164],[-.4,.28],[-.303,.39],[-.216,.421],
      [.216,.421],[.303,.39],[.4,.28],[.462,.164],[.288,.142],[-.288,.142]],52),depth:.117,mesh:true})
    for(const s of sides){
      holes.push({line:ring(reflect(s,back?rears:eyes),54),depth:.056})
      holes.push({line:ring(reflect(s,back?fins:brakeDuct),40),depth:.085,mesh:true})
    }
    panel(back,holes)
    for(const hole of holes)well(back,hole)
    badge(back,back?.693:.498)
  }
  for(const s of sides){
    projectors(s);taillights(s)
    for(let i=0;i<4;i++){
      const x=(.056+.092*i)*s
      tube(dark,face(false,x,.151,.061),face(false,x,.397-.021*i,.064),.003,6)
    }
    line(skirt,false,reflect(s,[[.484,.15],[.499,.265],[.56,.374],[.644,.401]]),.009,-.006)
  }
  // A continuous shut line joins the lower edges of both tail lamps.
  // The number plate follows a separate recessed mount below the badge.
  for(const s of sides){
    line(seal,true,reflect(s,[[0,.585],[.156,.585],[.275,.595],[.482,.581],
      [.608,.558],[.695,.57],[.843,.582],[.889,.559]]),.0029,-.001)
    line(seal,true,reflect(s,[[.791,.739],[.78,.776],[.741,.82]]),.0025,-.001)
  }
  print('gt',(u,t)=>face(true,.453+.095*u,.473+.047*t,-.005),Z,9,3)
  const mount=(x,y,d)=>v(x,y,2.343-.46*(y-.431)+d)
  patch(carbon,16,4,(u,t)=>mount(.51*u-.255,.429+t*.131,0),Z)
  for(const s of sides){
    patch(seal,6,5,(u,t)=>{
      const y=.43+.13*t
      return mount(s*.255,y,0).lerp(face(true,s*.265,y),u)
    },X.clone().multiplyScalar(s))
    const p=mount(.246*s,.495,.001)
    lathe(bolts,p,Z,[[0,.0048],[.005,.0048],[.005,.0001]],8)
    lathe(seal,p,Z,[[.004,.0025],[.006,.0025],[.006,.0001]],6)
  }
  print('rear',(u,t)=>mount(mix(-.233,.233,u),mix(.441,.546,t),.003),Z,8,2)
  print('tag',(u,t)=>face(false,mix(.22,-.22,u),mix(.24,.322,t),.029),Z.clone().negate(),12,3)
  const eye=face(false,-.432,.326,-.026)
  billet(dark,eye,[.068,.048,.05],.009)
  hose(vermilion,times(24,i=>eye.clone().add(v(.028*cos(i*tau/24),.028*sin(i*tau/24),-.036))),.007,8,0,true)
}
