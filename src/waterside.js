import * as T from 'three'
import {periodicCoverage} from './coverage.js'
import {tenements} from './tenements.js'
import {arcade} from './arcade.js'
import {source} from './bake-layout.js'
import {pt,structure,rotation,seeded} from './structure.js'

const shops=[
  ['港タイヤ','BAY   •   TIRE',0x65d8fc],
  ['音盤横丁','ANALOG   RECORDS',0xf66356],
  ['汐風らーめん','SHIOKAZE',0xff7e3a],
  ['みなと市場','MINATO   MARKET',0x5cded0],
  ['深夜整備','MIDNIGHT    AUTO',0x91afff],
  ['喫茶みずき','MIZUKI    JAZZ',0xe66596],
  ['東湾酒場','EAST   BAY',0xff4626],
  ['潮見商店','SHIOMI    24H',0x74cffa]
]
const grey=0x575d62, graphite=0x23282b, black=0x111620, rust=0x843018, chalk=0xcec8af
const cases=[0x715b46,0x627577,0xc5b89b,0x465864,0xbcb29e,0x765450]
const iron=0x464246
const blue=[.46,1.37,2.42],amber=[2.52,1.24,.38],red=[3.28,.26,.064]
function makeSigns(){
  const c=document.createElement('canvas')
  c.width=c.height=2048
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  const r=seeded(70832)
  for(const [i,[title,latin,rgb]] of shops.entries()){
    const color='#'+rgb.toString(16).padStart(6,'0')
    for(const vertical of [false,true]){
      g.save()
      const x=vertical?1536+i%4*128:0,y=vertical?1024*Math.floor(i/4):i*256
      const w=vertical?128:1536,h=vertical?1024:256
      g.translate(x,y)
      const paper=!vertical&&(i===6||i===4||i===3)
      g.fillStyle=paper?['#c3aa83','#cc955b','#d9c4a4'][i%3]:i===2||i===6?'#8c1e09':i===3?'#10515b':'#0e111a'
      g.fillRect(0,0,w,h)
      g.shadowColor=paper?'#00000000':color
      g.strokeStyle=paper?'#59371b':color;g.shadowBlur=14;g.lineWidth=5
      if(i%3!==1)g.strokeRect(10,10,w-20,h-20)
      g.fillStyle=paper?(i===4?'#152140':'#661303'):color
      if(vertical){
        const letters=Array.from(title)
        g.font='900 91px sans-serif'
        for(const [j,s] of letters.entries())g.fillText(s,64,120+690*(j+.5)/letters.length,105)
        g.fillStyle='#fff7de';g.font='900 50px Arial';g.fillText(i===3||i===7?'24H':'◉',64,926,100)
        g.fillRect(28,80,72,9)
      }else if(i===1||i===5){
        g.font='italic 900 154px serif';g.fillText(latin,752,123,1290)
        g.fillStyle='#f3ded3'
        for(const x of [64,1472])for(let y=40;y<230;y+=33){
          g.beginPath();g.arc(x,y,7,0,2*Math.PI);g.fill()
        }
      }else if(paper){
        g.font='900 198px serif';g.fillText(Array.from(title).join('  '),769,145,1334)
        g.lineWidth=10;g.strokeRect(36,24,w-72,h-48)
      }else{
        g.font='900 152px sans-serif';g.fillText(title,524,133,948)
        g.fillStyle='#fff2d0';g.font='bold 49px Arial';g.fillText(latin,1243,131,473)
        g.fillRect(1023,64,438,7);g.fillRect(1023,194,438,7)
      }
      g.shadowBlur=0
      for(let i=0;i<w*h/260;i++){
        g.fillStyle=r()<.61?'#09060645':'#ffebb226'
        g.fillRect(w*r(),h*r(),.5+2*r(),1+8*r())
      }
      g.restore()
    }
  }
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  return t
}

// Printed surfaces share one mesh per atlas, including UV insets for the
// mipmapped sign sheet. The stores themselves have real recessed interiors.
function frontage(group,map,lit,weather){
  const positions=[],texcoords=[],index=[]
  function quad(points,u,v,w,h){
    const k=positions.length/3
    for(const p of points)positions.push(...p.toArray())
    const inset=.006
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]])
      texcoords.push(u+inset+x*(w-inset*2),v+inset+y*(h-inset*2))
    index.push(k,k+1,k+2,k,k+2,k+3)
  }
  function commit(){
    const geom=new T.BufferGeometry()
    geom.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geom.setAttribute('uv',new T.Float32BufferAttribute(texcoords,2))
    geom.setIndex(index)
    const material=new T.MeshBasicMaterial({name:'Shop lights',map,side:T.DoubleSide,
      color:new T.Color().setScalar(lit?3.3:1.83)})
    material.onBeforeCompile=shader=>{
      shader.uniforms.climate=weather.uniform
      shader.fragmentShader='uniform vec4 climate;\n'+shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\ndiffuseColor.rgb*=.47+.53*climate.x;')
    }
    const mesh=new T.Mesh(geom,material)
    mesh.userData.skipBake=true
    group.add(mesh)
  }
  return {quad,commit}
}

function cladding(){
  const m=new T.MeshStandardMaterial({name:'Salt-stained cladding',metalness:.08,roughness:.73})
  m.onBeforeCompile=function(shader){
    shader.uniforms.pitting={value:m.userData.surface}
    shader.vertexShader='varying vec3 facadePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nfacadePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader=periodicCoverage+'uniform sampler2D pitting; varying vec3 facadePos;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 pos=vec2(facadePos.x+.71*facadePos.z,facadePos.y);
        float g=texture2D(pitting,pos*vec2(.22,.114)).g;
        float drip=texture2D(pitting,pos*vec2(.334,.019)).g;
        vec2 joints=pos*vec2(3.74,6.2);
        float line=jointGrid(joints,fwidth(joints),.086,.055);
        diffuseColor.rgb*=clamp(.44+g*.84+drip*.28,.34,1.21)*(1.-.25*line);
      `)
  }
  return m
}

function plan(track){
  const plots=[]
  // Keep plots clear of the elevated tracks, their foundations and the road.
  for(const [start,end] of [[830,958],[1034,1141]]){
    for(const side of [1,-1]){
      let prior
      for(let m=start;m<=end;m+=.5){
        const pos=track.at(m,side*16.3)
        if(prior&&Math.hypot(pos.x-prior.x,pos.z-prior.z)<10.83)continue
        const heading=pos.heading-side*Math.PI/2
        const c=Math.cos(heading),s=Math.sin(heading)
        const local=(x,y,z)=>pt(pos.x+x*c+z*s,y,pos.z+z*c-x*s)
        let clear=true
        for(const x of [-4.8,4.8])for(const z of [-8,2.1]){
          const p=local(x,0,z)
          if(Math.abs(p.z-5)<8.8||track.nearest(p.x,p.z).distance<12.9)clear=false
        }
        if(!clear)continue
        plots.push({side,m,pos,local,heading})
        prior=pos
      }
    }
  }
  return plots
}

export function addWaterside(scene,track,maps,weather){
  const group=new T.Group()
  group.name='West quay / commercial district'
  const {block,strut,run,commit}=structure(group,'West quay')
  const walls=cladding()
  walls.userData.surface=maps.concrete
  const metal=new T.MeshStandardMaterial({name:'Shutters and ducts',roughness:.53,metalness:.46})
  const panes=new T.MeshStandardMaterial({name:'Storefront glass',color:0x96c8dd,
    metalness:.7,roughness:.18,transparent:true,depthWrite:false,opacity:.145})
  const lights=new T.MeshBasicMaterial({name:'Western district tubes'})
  const rooms=frontage(group,maps.shops,false,weather),signs=frontage(group,makeSigns(),true,weather)
  const rand=seeded(232314)
  const facades=tenements(group,maps,weather,scene)
  const pole=new Map()
  const plots=plan(track)
  for(const [j,{m,local:p,side,heading}] of plots.entries()){
    const q=rotation(0,heading,0)
    const box=(mat,c,x,y,z,w,h,d,shadow=false,tilt=q)=>{
      const r=p(x,y,z)
      block(mat,c,r.x,r.y,r.z,w,h,d,tilt,shadow)
    }
    const trim=(...a)=>box(metal,...a)
    const tube=(...a)=>box(lights,...a)
    const at=(x,y,z,w,h)=>[p(x-w/2,y-h/2,z),p(x+w/2,y-h/2,z),p(x+w/2,y+h/2,z),p(x-w/2,y+h/2,z)]
    const floors=1+Math.floor(rand()**1.7*5.49),h=5+3*floors
    const clr=cases[Math.floor(rand()*cases.length)]
    const kind=(j*3+Math.floor(j/4))%8
    const neon=shops[kind][2]
    const tint=new T.Color(neon).multiplyScalar(3).toArray()
    const sky=[Math.sin(heading),-.43,Math.cos(heading)]
    // Concrete quay, pale curb, steps and a recessed shop beneath a balcony.
    box(walls,0x64615c,0,-4.13,-2.22,11.77,8.54,14.42,true)
    box(walls,0xa29d8b,0,.14,4.93,11.7,.28,.2)
    box(walls,clr,0,h*.5,-4.38,9.26,h,6.4,true)
    box(walls,clr,0,(h+3.4)/2,-.49,9.25,h-3.4,1.44,true)
    for(const dir of [-1,1]){
      box(walls,clr,dir*4.21,1.82,-.48,.84,3.29,1.45,true)
      trim(iron,dir*3.56,1.8,.08,.128,3.16,.24)
    }
    box(walls,0xb9b5a8,0,h+.175,-3.6,9.56,.35,8.2,true)
    box(walls,grey,1.74,h+.87,-2.6,2.4,1.47,3.3,true)
    const tile=kind%4
    rooms.quad(at(-1.16,1.898,-1.155,5.32,3.14),tile%2*.5,Math.floor(tile/2)*.5,.5,.5)
    // Service door, a narrow roll-down shutter, rails and a push bar.
    trim(graphite,2.67,1.79,-.28,2.67,3.22,.45)
    const shutter=rand()>.45
    if(shutter){
      for(let k=0;k<23;k++)trim(grey,2.57,.36+.135*k,-.044,2.13,.105,.076)
      trim(chalk,2.56,2.5,.05,.72,.29,.038)
    }else{
      tube(tile===2?amber:blue,2.54,1.74,-.038,1.88,2.72,.04)
      for(const x of [1.61,2.54,3.47])trim(graphite,x,1.76,.01,.08,3.,.08)
      for(const y of [.42,1.07,2.69])trim(graphite,2.54,y,.019,2,.08,.113)
      trim(chalk,2.67,1.43,.14,.038,.71,.036)
    }
    for(let k=0;k<4;k++)trim(graphite,-3.74+1.74*k,1.84,.05,.061,3.18,.092)
    for(const y of [.39,2.82,3.31])trim(graphite,-1.1,y,.042,5.25,.065,.092)
    box(panes,0x829ba1,-1.111,1.86,-.027,5.21,3,.036)
    trim(graphite,-1.1,3.23,-.38,5.25,.055,1.51)
    tube(tile>=2?amber:blue,-1.1,3.18,-.41,3.84,.048,.079)
    // Narrow striped awning and two independent, edge-lit sign boards.
    const canopy=rotation(.211,heading,0)
    trim(neon,0,3.503,.91,8.12,.143,1.86,true,canopy)
    for(let k=-4;k<=4;k++)trim(0xd2c6a8,k*.92,3.584,.91,.179,.019,1.837,false,canopy)
    trim(neon,0,3.15,1.806,8.164,.31,.055)
    const offset=[.12,0,-1.23,0,-.8,.42,0,-.22][kind]
    const width=[7.87,8.8,5.82,8.65,6.73,6.46,7.1,8][kind]
    const size=[1.12,1.4,1.16,1.25,1.03,1.82,1.47,1.19][kind]
    const mount=3.75+.5*size+(kind===5?.38:0)
    trim(graphite,offset,mount,.511,width+.17,size+.12,.372,true)
    signs.quad(at(offset,mount,.715,width,size),0,1-(kind+1)*.125,.75,.125)
    if(kind%2===1)tube(tint,offset,mount-size*.5-.085,.652,width,.062,.069)
    if(kind===5||kind===1)for(let i=0;i<24;i++)
      tube(amber,offset+width*((i+.5)/24-.5),mount+size*.5+.06,.703,.066,.082,.071)
    source(scene,p(0,3.07,1.94).toArray(),new T.Color(neon).toArray(),73,2.24,sky)
    if(rand()>.18){
      const board=4.13+(kind%3)*.96+(j%2)*.45
      const u=side*4.174,y=Math.min(5.33+board*.5+rand()*1.55,h+.8),z=1.48
      for(const dy of [-.36*board,.36*board])trim(grey,u,y+dy,.7,.16,.16,1.73)
      trim(graphite,u,y,z,.28,board,1.033,true)
      for(const dir of [-1,1]){
        const X=u+.151*dir
        const dh=.483*board
        const vertices=[p(X,y-dh,z+.468*dir),p(X,y-dh,z-.468*dir),
          p(X,y+dh,z-.468*dir),p(X,y+dh,z+.468*dir)]
        signs.quad(vertices,.75+.0625*(kind%4),.5-.5*Math.floor(kind/4),.0625,.5)
      }
      tube(tint,u,y,z+.523,.113,board*.959,.053)
      source(scene,p(u,y,z+.64).toArray(),new T.Color(neon).toArray(),63,1.65,sky)
    }
    facades.dress({j,p,h,trim,tube,iron,grey,side,strut,metal})
    for(let n=0;n<floors;n++){
      const y=6.54+3*n
      const terrace=n%2===0
      for(const x of [-4.337,4.193])trim(graphite,x,y,.293,.074,2.98,.074)
      trim(iron,0,y-1.173,.323,8.73,.117,.179)
      if(terrace){
        box(walls,0x7e8178,0,y-1.09,.73,9.27,.184,1.37)
        for(let k=-10;k<=10;k++)trim(iron,.44*k,y-.568,1.336,.042,1.03,.041)
        trim(iron,0,y-.113,1.336,9.12,.082,.078)
        trim(0xbcb8ac,2.79,y-.66,.89,1.18,.73,.61)
        for(let k=0;k<7;k++)trim(iron,2.79,y-.4-.083*k,1.206,.89,.036,.03)
      }
    }
    // Street poles, insulators and wires spanning adjoining plots.
    strut(metal,grey,p(-4.3,.12,2.91),p(-4.3,10.54,2.91),.219,0,true)
    for(const y of [7.914,9.641])trim(iron,-4.3,y,2.91,.1,.16,2.428)
    const prev=pole.get(side)
    if(prev&&m-prev.m<19){
      for(let k=0;k<4;k++){
        const z=2.023+(k%2)*1.783,y=k<2?7.975:9.72
        const wire=[]
        for(let a=0;a<=6;a++){
          const b=prev.p(-4.3,y,z).lerp(p(-4.3,y,z),a/6)
          b.y-=Math.sin(a*Math.PI/6)*(.45+k*.091)
          wire.push(b)
        }
        run(metal,black,wire,.031)
      }
    }
    pole.set(side,{p,m})
    // A drinks machine with recessed selection buttons.
    if(j%3===1){
      trim(rand()>.42?rust:chalk,3.25,1.14,1.08,1.26,1.86,.86)
      tube([.4,.48,.53],3.25,1.51,1.529,1.12,.952,.025)
      trim(black,3.19,.49,1.519,.69,.186,.05)
      for(let y=1.18;y<1.96;y+=.253){
        trim(black,3.25,y-.105,1.558,1.13,.048,.05)
        for(let x=2.77;x<3.77;x+=.14){
          tube(rand()<.45?amber:rand()<.53?red:blue,x,y,1.555,.083,.146,.047)
          tube(blue,x,y-.105,1.584,.064,.013,.012)
        }
      }
    }
  }
  arcade(scene,group,track,weather,{block,strut},metal,lights)
  commit();rooms.commit();signs.commit();facades.commit()
  group.userData.plots=plots.length
  scene.add(group)
  return group
}
