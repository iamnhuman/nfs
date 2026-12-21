import * as T from 'three'
import {seeded,pt} from './structure.js'
import {tint,red} from './facades.js'
import {towerMaterial} from './tower-material.js'

export const towerLocation=Object.freeze({x:42,z:-330,top:180.22})
const redLead=tint(0xd45329),vermilion=tint(0xed652a),oxide=tint(0x862c1c),seal=tint(0x391d1c)
const ivory=tint(0xffe7c7,.81),bronze=tint(0x86695b),zinc=tint(0x868487),night=tint(0x18212a)
const frost=tint(0xabc5d7),basalt=tint(0x44434a),ash=tint(0xb7ad9e),sodium=tint(0xffad53,2.2)
const skyward=pt(0,1,0),right=pt(1,0,0)
const mix=(a,b,t)=>a.clone().lerp(b,t)
const raise=(p,h)=>pt(p.x,p.y+h,p.z)
const sides=[pt(1,0,0),pt(0,0,-1),pt(-1,0,0),pt(0,0,1)]

// All lengths in metres. A common cross section on both ends of a member
// keeps its light chart rectangular even on a raked leg or a diagonal.
export function broadcastTower(maps,weather,beacon,strikes){
  const positions=[],colors=[],uv=[],style=[],indices=[]
  const rng=seeded(22097)
  function quad(a,b,c,d,col,lighting=false,mode=0){
    if(col===sodium||col===red)mode=2
    const i=positions.length/3
    for(const p of [a,b,c,d]){
      positions.push(p.x,p.y,p.z)
      colors.push(col.r,col.g,col.b)
      style.push(lighting?0:-1,mode)
    }
    const w=mode===1?1:a.distanceTo(b),h=mode===1?1:a.distanceTo(d)
    uv.push(0,0,w,0,w,h,0,h)
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  function member(a,b,w,col,depth=w,lighting=false,mode=0,across){
    const unit=b.clone().sub(a).normalize()
    const e=across||(Math.abs(unit.y)>.91?right:skyward)
    const v=unit.clone().cross(e).normalize()
    const u=v.clone().cross(unit).multiplyScalar(.5*w)
    v.multiplyScalar(.5*depth)
    const ring=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,s])=>p.clone().addScaledVector(u,r).addScaledVector(v,s))
    const bot=ring(a),top=ring(b)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      quad(bot[i],bot[j],top[j],top[i],col,lighting,mode)
    }
    quad(...bot.reverse(),col,false,mode)
    quad(...top,col,false,mode)
  }
  const post=(p,h,w,d,c,lighting=false,mode=0)=>member(p,raise(p,h),w,c,d,lighting,mode)
  const face=(s,x,y,z)=>pt(sides[s].x*x-sides[s].z*z,y,sides[s].z*x+sides[s].x*z)
  const rail=(s,x1,x2,y,z,w,col,d=w,bake=false,mode=0)=>
    member(face(s,x1,y,z),face(s,x2,y,z),w,col,d,bake,mode)
  // The soffit, inclined curtain wall and cap are eight-sided rings.
  // Each glazed bay has an independent lit room and a recessed dark rebate.
  function ring(r,y,bevel){
    const out=[]
    for(let s=0;s<4;s++)out.push(face(s,-r+bevel,y,r),face(s,r-bevel,y,r))
    return out
  }
  function floor(y,h,r,R,b,c,mode=0,bake=false){
    const low=ring(r,y,b),high=ring(R,y+h,b*R/r)
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      quad(low[i],low[j],high[j],high[i],c,bake&&r===R,mode)
    }
  }
  function cornice(y,h,r,b,c,mode=0,bake=false){
    floor(y,h,r,r,b,c,mode,bake)
    for(const upper of [false,true]){
      const rim=ring(r,y+(upper?h:0),b)
      if(!upper)rim.reverse()
      quad(rim[0],rim[1],rim[2],rim[7],c)
      quad(rim[7],rim[2],rim[3],rim[6],c)
      quad(rim[6],rim[3],rim[4],rim[5],c)
    }
  }
  function windows(y,h,r,R,bevel,count,lit,interior){
    const a=ring(r,y,bevel),b=ring(R,y+h,bevel*R/r)
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      const spans=i%2?Math.max(1,Math.round(count*bevel*.71/(r-bevel))):count
      for(let k=0;k<spans;k++){
        const point=(v,t)=>mix(v[i],v[j],t/spans)
        const p=point(a,k),q=point(b,k)
        const warm=rng()<lit ? .37+1.33*rng() : .018+.065*rng()
        quad(p,point(a,k+1),point(b,k+1),q,new T.Color(warm,rng()*.8,rng()*.82),false,1)
        const pier=k%4===0 ? .166 : .073
        member(p,q,pier,k%4===0?interior:night,pier*1.46)
      }
      for(const f of [.16,.83])member(mix(a[i],b[i],f),mix(a[j],b[j],f),.064,night,.135)
    }
  }
  function guard(r,y,b,n){
    const t=ring(r,y,b)
    for(let i=0;i<8;i++){
      const a=t[i],z=t[(i+1)%8]
      for(const h of [.38,.87])member(raise(a,h),raise(z,h),.058,bronze)
      const count=i%2?1:n
      for(let j=0;j<count;j++)post(mix(a,z,j/count),.936,.057,.057,zinc)
    }
  }

  // A harbour concourse on a chamfered concrete caisson. Keep the corners
  // open so every flared foot can be followed down into its own anchor.
  cornice(-5.08,3.57,34.8,4.4,basalt,4,true)
  cornice(-1.49,.64,34.99,4.45,ash,4)
  cornice(-.81,1.16,23.65,5.15,basalt,3)
  windows(.35,4.2,22.81,22.81,5.15,20,.39,zinc)
  cornice(4.57,.64,23.47,5.3,zinc,4,true)
  windows(5.21,2.52,21.57,22.3,5.23,18,.17,bronze)
  cornice(7.76,1.27,23.15,5.3,basalt,3,true)
  cornice(9.07,.47,23.4,5.25,ash)
  guard(22.79,9.54,5.27,13)
  post(pt(0,9.3,0),3.97,16.7,14.8,basalt,true,3)
  for(let s=0;s<4;s++){
    for(let j=-4;j<=4;j++){
      const x=j*4.12
      rail(s,x-.165,x+.165,2.32,23.36,6.23,ash,1.11,true,4)
      rail(s,x-1.64,x+1.64,4.39,23.68,.097,j%4?sodium:ivory,.18)
    }
    rail(s,-9.12,9.12,4.91,25.59,.55,night,5.69,true,3)
    rail(s,-9.15,9.15,5.214,28.37,.26,bronze,.31)
    for(const j of [-1,1]){
      member(face(s,j*8.82,-.81,27.1),face(s,j*8.82,4.71,27.1),.33,bronze,.31)
      rail(s,j*5.22-1.53,j*5.22+1.53,10.45,15.37,1.93,zinc,3.5,false,3)
    }
    rail(s,-11,11,9.94,19.65,.17,night,.45)
    // Stepped footing, hold-down plates and tie rods.
    post(face(s,28.9,-.88,28.9),2.41,8.54,8.54,ash,true,4)
    post(face(s,28.9,1.55,28.9),1.14,7.68,7.68,basalt,true,4)
    post(face(s,28.9,2.71,28.9),.36,7.15,7.15,oxide)
    for(let u=-3;u<=3;u++)for(const v of [-1,1])post(face(s,28.9+.916*u,3.06,28.9+v*3.06),.36,.218,.218,bronze)
  }

// Y, centre of the outer chord, spacing of the inner chord. In profile,
  // the legs flare out continuously into the separate foundation blocks.
  const stations=[
    [2.93,31.36,4.83],[10.3,27.37,4.07],[17.7,23.62,3.45],[25.1,20.21,3.04],
    [32.7,17.14,2.67],[40.1,14.72,2.21],[48.4,12.55,1.81],[56.2,10.8,1.51],
    [63.6,9.42,1.31],[71.6,8.29,1.17],[81.6,7.34,1.05],[88.3,6.79,.87],
    [95.5,6.07,.78],[102.6,5.42,.71],[109.1,4.79,.62],[116.1,4.14,.53],
    [122.2,3.55,.47],[128.7,3.07,.41],[136.7,2.34,.34],[143.6,1.77,.23]
  ]
  for(let s=0;s<4;s++){
    const ptAt=(i,u=0,v=0,sign=1)=>{
      const [y,w,d]=stations[i]
      return face(s,(w-d*u)*sign,y,w-d*v)
    }
    for(let i=0;i<stations.length-1;i++){
      if(i===9||i===16)continue
      const [y,w,d]=stations[i],size=.165+.126*d
      const shell=i===10||i===14||i===17?ivory:vermilion
      const accent=shell===ivory?zinc:oxide
      const a=ptAt(i),b=ptAt(i+1)
      // Built-up four-chord columns with staggered alternating lacing.
      member(a,b,size,shell,size,true)
      if(i<15){
        for(const [u,v] of [[1,0],[1,1],[0,1]]){
          member(ptAt(i,u,v),ptAt(i+1,u,v),size*.67,u===1&&v===1?accent:shell,size*.67,i<7)
        }
        for(const [k,l] of [[[0,0],[1,0]],[[0,1],[0,0]],[[1,0],[1,1]],[[1,1],[0,1]]]){
          if(i>=6&&k[0]+k[1]===2)continue
          const count=i<4?3:i<8?4:5
          for(let m=0;m<count;m++){
            const span=m%2?k:l,other=m%2?l:k
            const start=mix(ptAt(i,...span),ptAt(i+1,...span),m/count)
            const end=mix(ptAt(i,...other),ptAt(i+1,...other),(m+1)/count)
            member(start,end,size*.288,accent,size*.26)
          }
        }
        // A narrow continuous highlight follows the folded outer flange.
        const seam=(p,t)=>p.clone().addScaledVector(sides[s],t*.52)
        member(seam(a,size),seam(b,size),.097,shell,size*1.22,false,0,sides[s])
        post(face(s,w-d*.5,y-.082,w-d*.5),.38,d+size*1.33,d+size*1.33,accent)
        post(face(s,w-d*.5,y+.28,w-d*.5),.126,d+size*1.43,d+size*1.43,shell)
      }
      if(i<4)continue
      const left=ptAt(i,i<15?1:0,0,-1),rightEnd=ptAt(i,i<15?1:0)
      const hiLeft=ptAt(i+1,i<15?1:0,0,-1),hiRight=ptAt(i+1,i<15?1:0)
      const middle=mix(left,rightEnd,.5),knee=mix(hiLeft,hiRight,.5)
      // Paired Warren girders. The bottom chord sits inboard to leave the
      // outer collar unobstructed. Short knee braces support the landings.
      member(left,rightEnd,size*.79,shell,size*.93,true)
      member(raise(left,-size*1.73),raise(rightEnd,-size*1.73),size*.39,accent,size*.53)
      const count=2*Math.max(3,Math.ceil((w-d)/(2.7*size)))
      for(let j=0;j<count;j++)member(raise(mix(left,rightEnd,j/count),j%2?-1.73*size:0),
          raise(mix(left,rightEnd,(j+1)/count),j%2?0:-1.73*size),size*.207,accent)
      const weathervane=i%2===0
      const pivot=weathervane?knee:middle
      const A=weathervane?left:hiLeft,B=weathervane?rightEnd:hiRight
      member(A,pivot,size*.81,shell,size*.66,true)
      member(B,pivot,size*.81,shell,size*.66,true)
      member(middle,knee,size*.32,accent)
      for(const sign of [-1,1]){
        const low=sign<0?left:rightEnd,high=sign<0?hiLeft:hiRight
        const elbow=mix(low,high,weathervane?.72:.28)
        const brace=mix(sign<0?A:B,pivot,.48)
        member(brace,elbow,size*.36,accent,size*.45)
        member(brace,mix(weathervane?high:low,weathervane?knee:middle,.5),size*.31,shell)
      }
      member(raise(pivot,-size*.59),raise(pivot,size*.66),size*2.26,accent,size*1.49)
    }

    // The open spandrel is a second, bowed truss, independent of the legs.
    // The transverse arch is swept back in Z as it rises to the first floor.
    const arch=(u,inset)=>{
      const t=u*Math.PI*.5
      return face(s,(26.58-inset*.57)*Math.sin(t),
        3.3+(26.36-inset*1.97)*Math.cos(t),27.18-(10.47-inset*.14)*Math.cos(t))
    }
    const crossbeam=u=>face(s,26.58*Math.sin(.5*Math.PI*u),32.7,17.14)
    for(let j=-8;j<8;j++){
      const x=j/8,x1=(j+1)/8
      const a=arch(x,0),b=arch(x1,0),c=arch(x,1),d=arch(x1,1)
      member(a,b,.458,redLead,.682,true)
      member(c,d,.326,vermilion,.71,true)
      member(c,a,.171,oxide,.227)
      member(j%2?c:a,j%2?b:d,.201,redLead)
      if(j>=-3&&j<=2){
        const leg=ptAt(4,1,0,j<0?-1:1)
        const end=u=>Math.abs(u)>=.375?leg:crossbeam(u)
        member(a,end(x),.296,redLead)
        member(j<0?end(x):a,j<0?b:end(x1),.232,oxide)
      }
    }
    for(const h of [33.34,63.96,88.83,109.65]){
      const row=stations.findIndex(([y])=>Math.abs(h-y)<1)
      const span=stations[row][1]
      rail(s,-span,span,h,span+.197,.41,bronze,1.09)
      rail(s,-span,span,h+1.04,span+.7,.071,zinc)
      for(let x=-span+.5;x<span;x+=2.45){
        post(face(s,x,h+.16,span+.7),.93,.066,.066,zinc)
        rail(s,x-.247,x+.226,h+.18,span+.59,.22,sodium,.25)
      }
    }
  }

// Exposed elevator rails and offset fire stairs. Each stair has a
  // landing, sloping stringer, treads and return rail on the open side.
  for(const [lo,hi,r,flights] of [[13,71.44,2.57,15],[81.24,121.63,1.27,11]]){
    const H=(hi-lo)/flights
    post(pt(0,lo,0),hi-lo,2*r,2*r,basalt,true,3)
    for(let s=0;s<4;s++){
      for(const sign of [-1,1]){
        post(face(s,sign*(r-.13),lo,r+.085),hi-lo,.22,.247,redLead,true)
        post(face(s,sign*r*.61,lo,r+.158),hi-lo,.106,.136,zinc)
      }
      if(s%2===1){
        for(const x of [-.35,.35])post(face(s,x*r,lo,r+.183),hi-lo,.145,.21,bronze)
        rail(s,-r*.66,r*.66,lo+(hi-lo)*(s===1?.29:.79),r+.55,2.71,redLead,.81,true,3)
        rail(s,-r*.66,r*.66,lo+(hi-lo)*(s===1?.29:.79)+.73,r+.976,.68,ivory,.122)
        continue
      }
      for(let j=0;j<flights;j++){
        const y=lo+j*H,z=r+1.11,u=(j%2?1:-1)*r
        const start=face(s,-u,y,z),end=face(s,u,y+H,z)
        member(start,end,.24,oxide,1.22,false,0,skyward)
        member(raise(start,.89),raise(end,.89),.079,zinc)
        rail(s,u-.42,u+.42,y+H,z,.232,bronze,1.66)
        post(face(s,u,y+H,z),.94,.077,.077,zinc)
        for(let k=1;k<8;k++)member(mix(start,end,k/8),raise(mix(start,end,k/8),.174),r*.27,zinc,1.09,false,0,sides[s])
      }
    }
  }
  function observation(y,r,k){
    const large=k===1
    const b=r*.255
    // Recessed mechanical floor and splayed, ribbed soffit.
    floor(y,1.06*k,.655*r,.772*r,b*.655,seal,3)
    floor(y+1.06*k,1.76*k,.772*r,.971*r,b*.772,bronze,4)
    const first=ring(.709*r,y+.3*k,b*.709),last=ring(.984*r,y+2.81*k,b*.984)
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      const n=i%2?2:large?12:7
      for(let p=0;p<n;p++){
        const a=mix(first[i],first[j],p/n),z=mix(last[i],last[j],p/n)
        member(a,z,.178*k,oxide,.152*k)
        if(p%2===0)member(mix(a,z,.63),mix(a,z,.924),.163*k,sodium,.139*k)
      }
    }
    cornice(y+2.78*k,.55*k,r,b,redLead,0,true)
    cornice(y+3.32*k,.27*k,r*1.003,b,seal)
    const bays=large?16:10
    windows(y+3.6*k,2.31*k,r*.941,r*.996,b*.941,bays,.45,oxide)
    cornice(y+5.93*k,.54*k,r*1.009,b,bronze,3,true)
    windows(y+6.48*k,2.71*k,r*.96,r*1.008,b*.96,bays,.64,bronze)
    cornice(y+9.2*k,.24*k,r*1.021,b,night)
    cornice(y+9.46*k,.654*k,r*1.053,b,redLead,4,true)
    cornice(y+10.13*k,.18*k,r*1.066,b,ivory)
    guard(r*1.02,y+10.31*k,b,large?11:7)
    for(let s=0;s<4;s++){
      const h=y+10.28*k
      for(const sign of [-1,1]){
        const x=r*.683*sign
        member(face(s,x*.888,y+3.3*k,.933*r),face(s,x,y+9.31*k,r*1.01),.32*k,redLead,.44*k)
        post(face(s,x,h,r*.88),1.75*k,.148,.148,bronze)
        if(sign===1&&s%2===0){
          const pos=face(s,x,h+1.74*k,r*.88)
          post(pos,.25,.217,.217,red)
          beacon(pos.x,pos.y+.31,pos.z,red)
        }
        rail(s,x*.77-1.07*k,x*.77+1.07*k,h+.53*k,r*.79,1.22*k,zinc,1.96*k,false,3)
      }
      if(!large)continue
      // Paired dipoles mounted just below the service floor.
      for(const sign of [-1,1]){
        const x=4.9*sign
        post(face(s,x,y-4.14,10.06),6.22,.111,.111,zinc)
        rail(s,x-.28,x+.28,y-1.44,10.21,4.64,ivory,.314)
        for(const h of [-3.5,-1.4,.61])rail(s,x-.114,x+.114,y+h,9.25,.18,redLead,1.65)
      }
    }
  }
  observation(69.84,13.94,1)
  observation(120.54,7.47,.714)

  // Open transmitting head, ceramic collars and alternating mast sections.
  for(let i=0;i<8;i++){
    const y=143.52+i*4.19,r=1.576-i*.167,material=i%2?ivory:vermilion
    for(let s=0;s<4;s++){
      const a=face(s,r,y,r),b=face(s,r-.167,y+4.19,r-.167)
      member(a,b,.181,material)
      member(a,face(s,-r+.167,y+4.19,r-.167),.121,i%2?zinc:oxide)
      rail(s,-r,r,y,r,.166,material)
      if(i>4)continue
      rail(s,-r*.52,r*.52,y+2.1,r+.061,3.26,material,.38,false,3)
      for(const h of [.42,2.02,3.77])rail(s,-r,r,y+h,r+.11,.12,bronze,.25)
    }
    if(i===0||i===3||i===6)cornice(y-.18,.38,r*1.46,r*.33,bronze,3)
    post(pt(0,y,0),4.19,r*.74,r*.74,material)
  }
  post(pt(0,176.91,0),2.91,.297,.297,redLead)
  post(pt(0,179.77,0),.41,.365,.365,red)
  beacon(0,180.22,0,red)
  beacon(0,143.74,2.17,tint(0xffe8bd,2.15))

  const g=new T.BufferGeometry(),count=positions.length/3
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('faceStyle',new T.Float32BufferAttribute(style,2))
  g.setAttribute('facadePixel',new T.BufferAttribute(new Uint16Array(count*2),2))
  g.setIndex(indices)
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,towerMaterial(maps,weather,strikes))
  mesh.name='Skyline / tower / 0'
  mesh.userData.facadeSpacing=1.24
  return mesh
}
