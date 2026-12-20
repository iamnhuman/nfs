import * as T from 'three'
import {seeded} from './structure.js'
import {plus,minus,mul,mix} from './shipyard.js'
import {white,zinc,dark,pitch,olive,lead,orange,honey,rubber,panel,frame} from './ship-fittings.js'

const X=43,deck=-1.7,mid=-87.2
const P=(x,h,z)=>[X+x,deck+h,z]
const tau=Math.PI*2
const gum=0x343e41,nickel=0xb9bfba,sea=0x204355,canvas=0xc6c0ae
const bulb=[1,.61,.31],fluor=[.67,.87,1]
const shade=0x659092
const rand=seeded
const ring=(cx,y,cz,w,d,r,k=3)=>frame((x,v)=>P(cx+x,y,cz-v),w,d,r,0,k)
const railPoint=(pt,s,h)=>pt(s,h,.042)

// The sheer rises forward of the last container bay. Above the boot topping
// the flared shoulders form the focsle. Only the deck below the boxes is flat.
function hull(kit,F,light){
  const m=kit.plates('Container ship')
  const frames=[[-109,10.24,.42],[-106.9,12.2,.26],[-103.3,13.12,.12],
    [-98,13.52,0],[-91,13.64,0],[-68,13.64,0],[-43,13.64,0],[-16,13.64,0],
    [9,13.64,0],[33,13.64,0],[53,13.64,0],[58,13.54,0],
    [62,13.21,.12],[68,12.32,.52],[74,10.83,.96],[78,9.2,1.36],
    [82,7.05,1.73],[85,4.95,2.05],[87.8,2.47,2.19],[89.91,.19,2.32]]
  const colors=[pitch,0x65342d,sea,0x19313e,nickel,olive,nickel,0x19313e,sea,0x65342d]
  const profile=([z,w,h])=>[
    [-w*.77,-7.85],[w*.77,-7.85],[w*.952,-5.46],[w,-1.24+h],[w+.08,h-.28],[w,h],
    [-w,h],[-w-.08,h-.28],[-w,h-1.24],[-w*.952,-5.46]
  ].map(([x,y])=>P(x,y,z))
  const cross=frames.map(profile)
  for(let j=1;j<cross.length;j++){
    const a=cross[j-1],b=cross[j]
    for(let i=0;i<a.length;i++){
      const k=(i+1)%a.length
      m.face(a[i],a[k],b[k],b[i],colors[i],i===5?1.24:i===8||i===2?.67:1.52,1)
    }
    for(const i of [5,6]){
      const p=a[i],q=b[i]
      F.rail(p,q,2.34,nickel,1.01)
      m.beam(gum,plus(p,[0,.089,0]),plus(q,[0,.089,0]),.141,.18)
    }
  }
  for(const j of [0,cross.length-1]){
    const edge=j===0?cross[j].slice().reverse():cross[j]
    for(let i=0;i<edge.length;i++)m.face(edge[i],edge[(i+1)%edge.length],P(0,-3,frames[j][0]),P(0,-3,frames[j][0]),sea,1,1)
  }
  for(const s of [-1,1]){
    const side=(z,y=0)=>panel(X+s*13.73,deck+y,z,s*Math.PI/2)
    F.print(side(-83,-2.13),0,11.26,2.63,.088)
    for(const z of [-93,-68,1,43]){
      const pt=side(z)
      for(let j=0;j<12;j++){
        const y=-5.3+j*.28
        F.bar(white,pt,0,y,.086,j%4?.21:.48,.069,.036,0)
      }
      F.bar(white,pt,0,-2.12,.084,.061,.64,.041,0)
    }
    for(let j=0;j<6;j++){
      const z=-66.94+j*24.9
      for(let k=-1;k<=1;k++){
        const x=s*(11.36+Math.abs(k)*.64)
        m.beam(olive,P(x,0,z+k*.19),P(x,4.76,z+k*.19),.136,.166)
      }
      m.box(olive,X+s*11.71,deck+4.64,z,1.39,.21,1.54)
      m.pipe(dark,P(s*11.96,4.7,z),P(s*11.96,6.03,z),.087)
      light(0xffcf78,X+s*11.96,deck+6.09,z,.31,.23,.41,3.2)
      kit.lamp(P(s*12.12,5.92,z),bulb,12,.69,[s*.52,-1,0])
      for(let k=0;k<3;k++)m.beam(zinc,P(s*11.43,.13,z+.14),P(s*11.43,2.36+k*1.1,z+1.53),.063,.065,0)
    }
    // Fairleads, capstans, chocks and lines under catenary sag.
    for(const [z,h,x,to] of [[-102,.17,10,-115],[-73,0,12,-91],[66,.46,10,79],[73,1,8,88]]){
      const pos=(a,y,u)=>P(s*x+a,h+y,z+u)
      m.box(gum,X+s*x,deck+h+.117,z,1.48,.24,2.27)
      for(const k of [-1,1]){
        m.pipe(dark,pos(0,.2,k*.54),pos(0,.92,k*.54),.31,.27,9,.74)
        m.pipe(honey,pos(0,.82,k*.54),pos(0,.98,k*.54),.365,.366,9,0,true)
      }
      if(s>0){
        const a=pos(0,.675,.43),b=[66,-3.88,to]
        const line=[]
        for(let i=0;i<=10;i++){
          const t=i/10
          line.push(plus(mix(a,b,t),[0,-3.41*t*(1-t),0]))
        }
        m.route(0x6a5945,line,.084)
      }
    }
    for(let j=0;j<3;j++)m.pipe(zinc,P(s*(12.04+.24*j),.39,-67),P(s*(12.04+.24*j),.39,56),.086,.086,7)
  }
  const bow=panel(X,deck+1.31,76)
  m.pipe(white,bow(0,0),bow(0,10),.32,.141,12,.63)
  for(const s of [-1,1]){
    m.pipe(gum,bow(s*5,-.32,-2.6),bow(0,7),.095)
    m.pipe(zinc,bow(s*1.4,1.15,-1),bow(s*1.4,4.55,-1),.17,.133)
    m.pipe(white,bow(s*1.4,4.35,-1),bow(s*1.4,4.66,-1),.22,.22,8,0,true)
    m.pipe(rubber,bow(s*4.9,.13,-4.1),bow(s*4.6,1.41,2.05),.199)
    m.box(dark,X+s*5,deck+1.46,74,2.27,1.26,2.07)
    m.pipe(olive,bow(s*3.5,.57,-2),bow(s*6.5,.57,-2),.67,.67,14,.53,true)
    for(let k=0;k<8;k++)m.pipe(zinc,bow(s*(3.81+k*.272),.57,-2),bow(s*(3.95+k*.272),.57,-2),.716,.716,10,0)
  }
  light(0xffd186,X,deck+11.41,76,.43,.39,.43,3.7)
  m.mesh()
}

function accommodation(kit,F,glazing,light){
  const shell=kit.plates('Shiosai / cut bulkheads and galleries')
  const rnd=rand(65043)
  const floorH=3.16
  // Each table row is a side elevation. Blank spans contain a service
  // trunk, a pair of louvers or a watertight exit, with changing setbacks.
  const arrangements=[
    [['grate',-4.8],['door',-.98],['grate',2.6],['port',5.51]],
    [['port',-5.35],['port',-3.45],['door',.39],['port',3.43],['port',5.48]],
    [['grate',-4.54],['port',-.57],['port',1.55],['door',4.72]],
    [['door',-5.28],['port',-2.87],['port',-.68],['port',1.51],['port',4.53]],
    [['port',-4.62],['door',-2.14],['port',1.77],['port',3.99]]
  ]
  function elevation(pt,width,entries,level){
    const sill=1.205,top=2.097
    const fill=(a,b,y,h)=>{
      if(b-a<.0001||h-y<.0001)return
      shell.face(pt(a,y),pt(b,y),pt(b,h),pt(a,h),white,.149)
    }
    fill(-width*.5,width*.5,0,sill)
    fill(-width*.5,width*.5,top,floorH-.18)
    let cursor=-width*.5
    for(const [type,k] of entries){
      if(type==='port'){
        const w=.93+rnd()*.193,h=top-sill-.12,half=(w+.12)/2
        fill(cursor,k-half,sill,top)
        const port=(a,b,r)=>pt(k+a,(sill+top)/2+b,r)
        const temp=rnd()
        const tint=temp>.75?[1.42,.962,.65]:temp<.23?[.51,.72,.95]:[.079,.106,.12]
        F.window(port,w,h,rnd(),tint)
        cursor=k+half
      }else if(type==='grate'){
        F.vent((u,v,r)=>pt(k+u,1.59+v,r),2.87,1.32,8)
      }else if(type==='door'){
        F.hatch((u,v,r)=>pt(k+u,1.203+v,r),level%3?7:4)
        F.bar(dark,pt,k,2.596,.235,.73,.116,.31)
        const [x,y,z]=pt(k,2.52,.294)
        light(0xffdfac,x,y,z,.47,.079,.235,3.91)
        kit.lamp(pt(k,2.439,.385),level%2?fluor:bulb,5.3,.43)
      }
    }
    fill(cursor,width*.5,sill,top)
    F.bar(olive,pt,0,.113,.023,width,.197,.091,.46)
    F.bar(zinc,pt,0,2.81,.045,width,.089,.113,.61)
    for(const end of [-1,1]){
      const k=(width*.5-.17)*end
      shell.pipe(zinc,pt(k,.02,.126),pt(k,2.98,.126),.092,.092,8,.75)
      for(const y of [.34,1.78,2.53])F.bar(gum,pt,k,y,.133,.24,.052,.277,0)
    }
  }
  for(let level=0;level<5;level++){
    const h=level*floorH
    const w=[17.8,16.91,16.91,15.62,14.78][level]
    const d=[14.49,14.49,14.49,14.06,12.12][level]
    const z=mid+(level===4?.47:0)
    const out=[10.09,10.43,9.95,9.51,10.27][level]
    for(const s of [-1,1]){
      const pt=panel(X+s*w*.5,deck+h,z,s*Math.PI/2)
      elevation(pt,d,arrangements[level],level)
      const front=panel(X,deck+h,z+s*d*.5,s===1?0:Math.PI)
      const layout=s>0?
        [['port',-5.99],['port',-3.85],...(level===1?[['grate',0]]:[['port',-1.17],['port',1.17]]),['port',3.85],['port',5.99]]:
        [['door',-5.66],['grate',-2.54],['grate',1.64],['port',5.48]]
      elevation(front,w,layout,level)
      if(s>0&&level===1)F.print((x,y,r)=>front(x,1.26+y,r),2,5.3,1.16,.29)
      // Rolled fascias and sloping triangular knees under the gallery.
      for(let k=-6;k<=6;k+=3){
        const inner=pt(k,2.44,.014),tip=pt(k,2.977,out-w*.5-.063)
        shell.beam(zinc,inner,tip,.094,.143,.56)
      }
      if(level!==4){
        const q=P(out*s,h+floorH,z-7.72),u=P(out*s,h+floorH,z+7.72)
        F.rail(q,u,1.74,white)
        F.rail(P(-out,h+floorH,z+s*7.72),P(out,h+floorH,z+s*7.72),2.03,white)
      }
      if(level===2||level===3)F.lifeRing((a,b,r)=>pt(5.84+a,.78+b,out-w*.5+r))
    }
    const y=deck+h+floorH
    shell.box(gum,X,y-.156,z,2*out+.11,.147,15.59,.396)
    shell.box(olive,X,y-.047,z,2*out+.24,.093,15.71,.56)
    for(const s of [-1,1]){
      shell.box(white,X+s*(out+.113),y-.128,z,.074,.312,15.76,.47)
      shell.box(white,X,y-.128,z+s*7.861,2*out+.22,.312,.091,.47)
      shell.box(zinc,X+s*(out+.17),y-.236,z,.061,.071,15.82,.82)
    }
  }
  // External dog-leg stairs. Separate treads leave open shadows and two
  // continuous stringers sit behind the handrail, just clear of the rescue boat.
  for(const s of [-1,1])for(let j=1;j<5;j++){
    const forward=j%2?1:-1,h=j*floorH
    const walk=(t,a=0,y=0)=>P(s*(11.03+a),h+floorH*t+y,-90.46+(t-.5)*4.26*forward)
    for(const end of [0,1]){
      const p=walk(end,-.56)
      shell.box(olive,p[0],p[1]-.075,p[2]+(2*end-1)*.57*forward,2.81,.15,1.32,.57)
      F.rail(walk(end,.58),plus(walk(end,.58),[0,0,(2*end-1)*forward*1.18]),1.46)
    }
    for(let step=0;step<15;step++){
      const p=walk((step+.5)/15)
      shell.box(zinc,p[0],p[1],p[2],1.08,.062,.315,1.17)
    }
    for(const k of [-.54,.54]){
      shell.beam(dark,walk(0,k,-.096),walk(1,k,-.096),.097,.18,.63)
      F.rail(walk(0,k),walk(1,k),1.56,k>0?honey:white)
    }
  }
  shell.mesh(true)
}

function bridge(kit,F,windows,light){
  const b=kit.plates('Shiosai / flying bridge and radio deck')
  const y0=15.8,z0=-85.11
  // Inclined, wraparound pilothouse. Recessed corner posts are shared by
  // both adjacent panes. The small windscreen wipers sit outside the rubber.
  const corners=[[10.9,-2.9],[13.03,-1.05],[13.03,3.49],[10.8,4.42],
    [5.22,4.42],[3.99,5.38],[-3.99,5.38],[-5.22,4.42],[-10.8,4.42],
    [-13.03,3.49],[-13.03,-1.05],[-10.9,-2.9]]
  // Walk clockwise in X/-Z for outward faces.
  corners.reverse()
  const band=(amount,y)=>corners.map(([x,z])=>P(x*amount,y+y0,z0+z*amount))
  const sill=band(.98,1.13),head=band(1.014,2.968)
  b.join(white,band(.935,-.06),sill,.197)
  b.join(shade,band(.987,.86),band(.998,1.078),.31)
  b.join(white,head,band(1.021,3.31),.27)
  const centre=P(0,y0+3.31,z0)
  const random=rand(24173)
  for(let i=0;i<corners.length;i++){
    const j=(i+1)%corners.length
    const A=sill[i],B=sill[j],C=head[j],D=head[i]
    const w=Math.hypot(...minus(A,B)),n=Math.max(1,Math.round(w/1.61))
    const at=(u,v,off=0)=>{
      const d=minus(B,A),s=[d[2]*-off/w,0,d[0]*off/w]
      return plus(mix(mix(A,B,u),mix(D,C,u),v),s)
    }
    for(let k=0;k<n;k++){
      const u=k/n,v=(k+1)/n
      windows.face(at(u,0),at(v,0),at(v,1),at(u,1),
        k%5===2?[.66,.787,.856]:[.32,.48,.61],0,1,random())
      b.beam(pitch,at(u,0,.032),at(u,1,.032),.137,.14,.62)
      b.beam(white,at(u,-.014,.084),at(u,1.025,.084),.094,.083,.41)
      if(A[2]>-83&&w>3.21){
        b.pipe(rubber,at((u+v)*.5,1,.043),at(u+.19/n,.36,.069),.023,.023,5)
        b.pipe(rubber,at(u+.13/n,.1,.069),at(u+.21/n,.69,.069),.029,.029,6)
      }
    }
    for(const f of [0,1])b.beam(dark,at(0,f),at(1,f),.099,.17,.79)
    const top=band(1.021,3.31)
    b.face(top[i],top[j],centre,centre,olive,.91)
    F.rail(top[i],top[j],1.97,white,.96)
  }
  b.box(white,X,deck+15.741,z0,26.55,.29,10.41,.69)
  b.box(olive,X,deck+15.84,z0,26.71,.126,10.51,.64)
  b.box(white,X,deck+15.666,z0+5.21,26.7,.368,.182,.52)
  F.print(panel(X,deck+16.29,-79.774),1,7.4,.87,.137)
  // Harbour signal mast with an independent, seekable X-band scanner.
  const mast=-86.93
  for(const s of [-1,1]){
    b.beam(white,P(1.53*s,19.05,mast+.87),P(s*.35,26.28,mast),.194,.213,.81)
    b.beam(zinc,P(1.53*s,19.05,mast-1.18),P(s*.35,26.28,mast),.164,.19,.81)
    b.pipe(dark,P(s*5.95,19.19,mast),P(0,27.65,mast),.037)
    b.pipe(zinc,P(s*10.05,19.2,z0),P(s*10.05,23.82,z0),.069,.038)
    const hn=s>0?0xff3924:0x23e39a
    b.box(dark,X+s*12.79,deck+18.96,z0+3.09,.87,.71,1.02)
    light(hn,X+s*13.17,deck+18.96,z0+3.46,.26,.43,.44,3.22)
    b.pipe(white,P(s*6.4,19.11,z0),P(s*6.4,20.71,z0),.34,.27,10,.63)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/8,beta=(i+1)*Math.PI/8
      const y=t=>21.65-1.173*Math.cos(t)
      const r=t=>Math.max(.018,1.17*Math.sin(t))
      b.pipe(nickel,P(s*6.4,y(a),z0),P(s*6.4,y(beta),z0),r(a),r(beta),16,.87)
    }
    b.pipe(white,P(s*3.6,19.1,z0+.71),P(s*3.6,24.47,z0+.71),.11,.068)
    b.pipe(dark,P(s*3.6,24.45,z0+.71),P(s*3.6,26.79,z0+.71),.034)
  }
  for(let j=0;j<6;j++)b.beam(zinc,P((j%2?1:-1)*(1.46-.16*j),19.41+j*1.13,mast+.46),
    P((j%2?-1:1)*(1.33-.16*j),20.54+j*1.13,mast+.46),.081)
  for(let j=0;j<3;j++){
    const h=22.31+2.46*j
    b.box(white,X,deck+h,mast,8.75-j*2.53,.193,.246)
    for(const s of [-1,1]){
      b.pipe(zinc,P(s*(4-j*1.24),h,mast),P(s*(4-j*1.24),h+.81,mast),.066)
      light(j===2?0xff4322:0xffcf8c,X+s*(4-j*1.24),deck+h+.84,mast,.17,.24,.17,3.7)
    }
  }
  b.pipe(white,P(0,24,mast),P(0,29.74,mast),.172,.094,10,.71)
  light(0xfe3c1e,X,deck+29.89,mast,.37,.363,.37,4.8)
  b.pipe(white,P(0,19.01,-81.48),P(0,22.1,-81.48),.24,.17,12,.6)
  b.mesh()
  const rotor=kit.plates('Shiosai / rotating X-band scanner',new T.MeshStandardMaterial({
    name:'Radome fibreglass',vertexColors:true,roughness:.48,metalness:.19
  }))
  rotor.box(white,0,0,0,3.54,.327,.34)
  rotor.box(gum,0,-.193,0,1.41,.134,.46)
  rotor.box(zinc,0,0,.176,3.19,.129,.025)
  const radar=rotor.mesh()
  radar.userData.skipBake=true
  radar.position.fromArray(P(0,22.3,-81.48))
  return t=>{radar.rotation.y=t*1.91637}
}

function lifeboats(kit,F,windows){
  const m=kit.plates('Shiosai / two enclosed lifeboats and hydraulic davits')
  for(const s of [-1,1]){
    const at=(x,y,u)=>P(s*12.1+x,7.42+y,-83.2+u)
    // The roof rises at the coxswain station, the keel at the bow.
    const rings=[[-3.91,.38,-.07,.46],[-3.48,1.03,-.46,1.05],[-2.5,1.21,-.78,1.29],
      [-1.73,1.245,-.82,1.26],[-1.48,1.245,-.82,.87],[1.35,1.22,-.74,.87],
      [2.51,1.06,-.51,.77],[3.33,.75,-.29,.65],[3.98,.13,-.056,.43]]
    const tones=[0x91391d,0xcd4313,orange,rubber,orange,0xf98735,orange,
      0xf98735,orange,rubber,orange,0xcd4313]
    const profiles=rings.map(([u,w,low,h])=>[
      [-w*.29,low],[w*.29,low],[w*.86,low*.48],[w,.028],[w,.149],[w*.92,h*.467],
      [w*.57,h],[-w*.57,h],[-w*.92,h*.467],[-w,.149],[-w,.028],[-w*.86,low*.48]
    ].map(([x,y])=>at(x,y,u)))
    for(let k=1;k<profiles.length;k++)for(let j=0;j<tones.length;j++){
      const next=(j+1)%tones.length,a=profiles[k-1],b=profiles[k]
      m.face(a[j],a[next],b[next],b[j],tones[j],.271)
    }
    for(const k of [0,profiles.length-1]){
      const a=k?profiles[k]:profiles[k].slice().reverse(),p=at(0,.326,rings[k][0])
      for(let j=0;j<a.length;j++)m.face(a[j],a[(j+1)%a.length],p,p,orange,.56)
    }
    for(const side of [-1,1]){
      for(const u of [-2.64,-1.994,-.857,.117,1.065]){
        const h=u< -1.5?.84:.55,w=u< -1.5?1.147:1.18
        const face=(x,y,r)=>at(side*(w-.81*y+r),h+y,u-side*x)
        const quad=(w,h,d)=>[face(-w,-h,d),face(w,-h,d),face(w,h,d),face(-w,h,d)]
        m.face(...quad(.274,.146,0),pitch,.24)
        windows.face(...quad(.212,.104,.014),[.13,.16,.18],0,1,.64)
      }
      m.route(nickel,[-1.1,0,1.31,2.13].map(z=>at(side*.533,.946,z)),.032)
      m.route(rubber,[-3.3,-2.21,.03,1.8,3.27].map(z=>at(side*(Math.abs(z)>3?1.02:1.239),.06,z)),.057)
    }
    m.box(orange,X+s*12.1,deck+8.386,-83.07,1.015,.135,1.29)
    F.print((u,v,d)=>at(s*(1.26+d),-.168+v,-s*u),3,1.61,.35,.02)
    for(const end of [-2.43,2.36]){
      const leg=(x,y,r=0)=>at(s*x,y,end+r)
      m.beam(white,leg(-1.58,-1.34),leg(-1.62,1.63),.231,.24,.31)
      m.beam(white,leg(-1.62,1.63),leg(.09,2.547),.21,.224,.31)
      m.beam(zinc,leg(-1.51,.65),leg(-.31,2.276),.118,.093,.36)
      m.beam(dark,leg(-1.79,-1.06),leg(.18,-1.06),.31,.197,.44)
      m.beam(rubber,leg(-.51,-.99),leg(-.21,-.59),.215,.212)
      for(const k of [-1,1])m.pipe(gum,leg(0,2.49,k*.039),leg(k*.416,1.15,k*.052),.032)
      m.pipe(dark,leg(.03,2.51,-.146),leg(.03,2.51,.15),.184,.184,10,.37,true)
    }
  }
  m.mesh()
}

function exhaust(kit,F,light){
  const m=kit.plates('Shiosai / raked stack, ventilation and boiler lines')
  const base=-100.24
  const axis=h=>base-.081*h
  const body=(h,w,d)=>ring(1.08,h,axis(h),w,d,1.13,5)
  const shape=[[0,7.6,7.1,olive],[5.38,7.61,7.1,white],[6.14,7.21,6.79,lead],
    [12.42,6.76,6.35,0xb94126],[13.11,6.7,6.29,0xbd3b21],[17.29,6.39,5.98,0x822f22],
    [17.71,6.35,5.94,0x242a2f],[20.15,6.16,5.81,0x151e25],[20.33,6.17,5.81,gum]]
  for(let j=1;j<shape.length;j++){
    const a=shape[j-1],b=shape[j]
    m.join(a[3],body(...a),body(...b),.224)
  }
  const cap=body(...shape.at(-1))
  const centre=P(1.08,20.33,axis(20.33))
  for(let j=0;j<cap.length;j++){
    const a=cap[j],b=cap[(j+1)%cap.length]
    m.face(a,b,centre,centre,rubber,.83)
    m.pipe(dark,a,b,.114)
  }
  const wall=(s,y,t=0)=>panel(X+1.08+s*(3.884-.038*y),deck+y,axis(y)+t,s*Math.PI*.5)
  for(const s of [-1,1]){
    F.vent(wall(s,3.19),4.76,2.61,11)
    for(const h of [7.53,9.1])F.vent(wall(s,h),3.49,1.18,6)
    F.vent(wall(s,18.73),2.96,1.04,6)
    // Two broken white wave strokes are the line's painted funnel mark.
    const pt=wall(s,14.36)
    for(const off of [-.37,.27]){
      const points=[[-1.71,-.1],[-.81,.41],[.03,.36],[.76,-.17],[1.71,-.12]]
      for(let k=1;k<points.length;k++){
        const edge=(j,h)=>pt(points[j][0],points[j][1]+off+h,.143-.038*(points[j][1]+off+h))
        m.face(edge(k-1,-.139),edge(k,-.139),edge(k,.139),edge(k-1,.139),white,0)
      }
    }
    for(let i=0;i<3;i++){
      const x=1.08+s*(4.29+i*.326),z=base+1.61-i*.377
      const c=i===1?honey:zinc
      const path=[P(x,0,z+1.49),P(x,.89,z+.26),P(x,1.48,z),P(x,8.58-i,z),P(x,8.91-i,z-.36),P(x-s*1.58,8.91-i,z-.36)]
      m.route(c,path,.117)
      for(const h of [1.716,3.8,6.15])m.pipe(gum,P(x,h,z),P(x,h+.08,z),.17,.17,8,0,true)
    }
    // Ladder and helical protective hoops beside the trailing edge.
    const x=1.08+s*2.3
    const back=(k,h,d=0)=>P(x+k,h,axis(h)-3.65+.033*h-d)
    for(const k of [-.323,.323])m.pipe(zinc,back(k,0),back(k,21.44),.049)
    for(let j=0;j<51;j++)m.pipe(nickel,back(-.33,.4*j),back(.33,.4*j),.027,.027,5)
    for(let j=0;j<10;j++){
      const path=[]
      for(let k=0;k<9;k++)path.push(back(.409*Math.cos(k*tau/16),3.45+j*1.75,.574*Math.sin(k*tau/16)))
      m.route(lead,path,.033,5)
    }
  }
  for(let i=0;i<4;i++){
    const x=-.11+i%2*2.34,z=axis(20.33)+(i<2?-1.1:1.14),h=22.38-(i%2*.63)-(i<2?.34:0)
    const r=i===0?.82:i===3?.58:.69
    const p=(h,a)=>P(x+Math.cos(a)*r,h,z+Math.sin(a)*r)
    m.pipe(0x333635,P(x,20.26,z),P(x,h,z),r,r,14,.61)
    m.pipe(gum,P(x,h-.43,z),P(x,h-.19,z),r+.091,r+.082,14,0)
    m.pipe(rubber,P(x,h-.11,z),P(x,h+.062,z),r+.039,r+.037,14,0,true)
    for(let j=0;j<6;j++)m.pipe(zinc,p(20.46,j*tau/6),p(h-.56,j*tau/6),.028,.028,5)
  }
  light(0xff3820,X+1.1,deck+20.49,axis(20.33)-2.79,.25,.285,.252,4)
  m.mesh(true)
}

function utilities(kit,F,light){
  const m=kit.plates('Shiosai / cargo derrick and deck services')
  for(const s of [-1,1]){
    const p=(x,y,z)=>P(s*x,y,z)
    const x=9.43
    // Cable trays and hydraulic lines turn around the engine casing.
    for(let j=0;j<4;j++){
      const y=1.16+j*.32
      m.route(j===2?lead:j===1?honey:zinc,[p(x,y,-94.66),p(x,y,-99.4),
        p(x-.71,y,-100.2),p(5.25,y,-100.2),p(4.7,y,-99.61),p(4.7,y,-97.21)],.102)
    }
    for(let i=0;i<3;i++){
      const z=-98.87+i*1.94
      m.box(dark,X+x*s,deck+.48,z,.42,.96,.24)
      m.box(zinc,X+x*s,deck+1.56,z,.14,1.76,.13)
    }
    // Inflatable life rafts stowed in GRP canisters above the aft davits.
    for(let i=0;i<3;i++){
      const z=-104.39+1.18*i
      m.pipe(white,p(10.31,1.19,z),p(12.31,1.19,z),.434,.434,12,.63,true)
      for(const k of [10.81,11.85]){
        m.pipe(gum,p(k,1.19,z),p(k+.078,1.19,z),.462,.462,10,0)
        m.beam(dark,p(k,0,z+.28),p(k,.94,z-.18),.124)
        m.beam(dark,p(k,0,z-.28),p(k,.94,z+.18),.124)
      }
    }
    // Watch lamps facing back at the bulkhead.
    const post=p(12.7,3.73,-96.46)
    m.pipe(white,p(12.7,0,-96.46),post,.09,.071)
    m.box(dark,...post,.58,.32,.51)
    const bulbAt=plus(post,[-s*.25,-.123,.21])
    light(0xf3c984,...bulbAt,.23,.134,.31,4)
    kit.lamp(plus(bulbAt,[-s*.15,-.08,0]),bulb,13,.58,[-s,-.71,.45])
  }
  const crane=(x,y,z)=>P(-8.34+x,y,-73.22+z)
  m.pipe(olive,crane(0,0,0),crane(0,5.12,0),.816,.66,16,.33)
  m.pipe(white,crane(0,4.68,0),crane(0,5.42,0),.825,.825,16,.32,true)
  m.box(honey,...crane(0,6.04,0),1.44,1.38,1.74,.32)
  m.beam(honey,crane(-.2,6.48,0),crane(6.31,9.28,.34),.71,.77,.404)
  m.beam(dark,crane(6.01,9.14,.34),crane(10.76,10.67,.67),.52,.47,.44)
  m.pipe(gum,crane(.36,5.27,.51),crane(4.67,8.09,.63),.19)
  m.pipe(zinc,crane(4.67,8.09,.63),crane(6.11,9.39,.66),.109)
  for(const s of [-1,1])m.pipe(pitch,crane(10.66+s*.09,10.63,.68),crane(10.66+s*.087,6.29,.68),.032)
  m.pipe(honey,crane(10.66,6.11,.44),crane(10.66,6.11,.92),.29,.29,10,0,true)
  F.print(panel(X-8.36,deck+6.1,-72.34),15,1.28,.32,.018)
  m.mesh()
}

export function freighter(kit,F,windows,light){
  hull(kit,F,light)
  accommodation(kit,F,windows,light)
  lifeboats(kit,F,windows)
  exhaust(kit,F,light)
  utilities(kit,F,light)
  return bridge(kit,F,windows,light)
}
