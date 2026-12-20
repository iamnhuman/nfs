import * as T from 'three'
import {metalwork} from './shipyard.js'
import {panel,pitch,white,dark,zinc,rubber} from './ship-fittings.js'
import {seeded} from './structure.js'
import {opticalLens} from './emitters.js'

// Distances in metres. Local X follows the rails. The leading cab finishes
// 4 m short of the terminal wall. A carrier wire touches the middle pan.
const steel=0xbbc3c8,metal=0x879296,skirt=0x4c575c,belt=0x17232e
const orange=0xc04623,teal=0x156c77,cream=0xd6d6c9
const span=19.42,rate=.107,dwell=.164

export function railMotion(t,out={}){
  const phase=t*rate+Math.PI/2
  const leg=Math.floor(phase/Math.PI),s=leg%2===0?1:-1
  const u=(phase-leg*Math.PI-dwell)/(Math.PI-2*dwell)
  const a=Math.PI*Math.min(1,Math.max(0,u))
  out.x=-312-s*243*Math.cos(a)
  out.y=12;out.z=5
  out.speed=u<=0||u>=1?0:243*Math.sin(a)*rate*Math.PI/(Math.PI-2*dwell)
  out.east=.5+.5*s*T.MathUtils.smoothstep(Math.sin(phase-leg*Math.PI),0,Math.sin(dwell*.87))
  return out
}

function stainless(texture){
  const mat=new T.MeshStandardMaterial({name:'Rolled stainless railcar',vertexColors:true,metalness:.57,roughness:.415})
  mat.customProgramCacheKey=()=> 'local-rail-skin'
  mat.onBeforeCompile=shader=>{
    shader.uniforms.trainFilm={value:texture}
    shader.vertexShader='varying vec3 stock;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nstock=position;')
    shader.fragmentShader='uniform sampler2D trainFilm;varying vec3 stock;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 enamel=texture2D(trainFilm,vec2(stock.x+stock.z,stock.y)*vec2(.165,.258)).rgb;
        float scuff=.78+.34*clamp(enamel.g,0.,1.);
        float runoff=mix(.56,1.,smoothstep(.55,1.36,stock.y+.26*enamel.r));
        diffuseColor.rgb*=scuff*runoff;
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.146*(1.-scuff)+.39*(1.-runoff),.29,.81);
      `)
  }
  return mat
}

function destinations(train){
  const paper=document.createElement('canvas')
  paper.width=1024;paper.height=256
  const c=paper.getContext('2d')
  for(const s of [-1,1]){
    const y=s===1?0:128
    c.fillStyle='#0d161a';c.fillRect(0,y,1024,128)
    c.fillStyle='#1a655f';c.fillRect(12,y+7,306,114)
    c.font='bold 76px "Hiragino Sans",sans-serif';c.textAlign='center'
    c.fillStyle='#deeed6';c.fillText('各 停',166,y+92)
    c.fillStyle='#ffb868';c.fillText(s===1?'湾 岸 ふ 頭':'海 浜 公 園',652,y+78)
    c.font='bold 29px Arial';c.fillText(s===1?'W A N G A N   F U T O':'K A I H I N   K O E N',652,y+118)
    for(let i=0;i<128;i+=5){
      c.fillStyle='#13161944';c.fillRect(0,y+i,1024,1.11)
    }
  }
  const map=new T.CanvasTexture(paper)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  map.repeat.set(1,.483);map.offset.y=.509
  const board=metalwork(train,'Wangan / destination blinds',new T.MeshBasicMaterial({
    name:'Station names',map,color:new T.Color(1.26,1.1,.89)
  }))
  return {board,map}
}

export function commuter(scene,maps,glass){
  const train=new T.Group()
  train.name='Wangan line'
  const m=metalwork(train,'Wangan / three-car EMU',stainless(maps.enamel))
  const win=metalwork(train,'Wangan / passengers and driving cabs',glass)
  const {board,map}=destinations(train)
  const rnd=seeded(8320)
  const lights=[]
  const card=(target,p,u,y,d,w,h,col,id=0,factor=1)=>{
    const a=u-w*.5,b=u+w*.5,c=y-h*.5,e=y+h*.5
    target.face(p(a,c,d),p(b,c,d),p(b,e,d),p(a,e,d),col,0,id,factor)
  }
  const strip=(p,u,y,d,w,h,col)=>card(m,p,u,y,d,w,h,col)
  function runningGear(x){
    for(const k of [-1,1]){
      const j=x+6.48*k
      m.box(pitch,j,.539,0,3.28,.46,1.862)
      for(const s of [-1,1]){
        const p=j+s*1.039
        m.pipe(rubber,[p,.524,-.928],[p,.524,.928],.387,.387,12,0,true)
        for(const face of [-1,1]){
          m.pipe(skirt,[p,.524,.69*face],[p,.524,.824*face],.424,.424,16,0,true)
          m.box(metal,p,.524,face*.998,.46,.355,.14)
          m.box(skirt,p,.73,face*1.071,.51,.142,.193)
        }
        m.box(dark,j,.597,s*.912,3.05,.19,.15)
      }
    }
    for(let k=0;k<6;k++){
      const c=x+(k-2.5)*1.518
      m.box(k%3?skirt:dark,c,.489,0,1.403,.565,2.32)
      for(const side of [-1,1]){
        for(let i=0;i<3;i++)m.box(iron,c,.366+.096*i,side*1.179,1.248,.054,.069)
      }
    }
  }
  const iron=0x323c44
  for(const id of [-1,0,1]){
    const x=id*span
    runningGear(x)
    m.box(iron,x,.82,0,18.96,.286,2.75)
    m.face([x-9.491,3.774,.913],[x+9.491,3.774,.913],[x+9.491,3.774,-.913],[x-9.491,3.774,-.913],metal)
    for(const side of [-1,1]){
      const p=panel(x,0,0,side===1?0:Math.PI)
      const path=[[.762,1.312,skirt],[.997,1.49,metal],[1.822,1.499,steel],
        [2.984,1.499,belt],[3.231,1.474,steel],[3.49,1.356,steel],
        [3.683,1.123,zinc],[3.774,.913,metal]]
      for(let i=1;i<path.length;i++){
        const [y,d,c]=path[i-1],[h,o]=path[i]
        m.face(p(-9.491,y,d),p(9.491,y,d),p(9.491,h,o),p(-9.491,h,o),c)
      }
      const end=panel(x+side*9.491,0,0,side*Math.PI*.5)
      for(let i=1;i<path.length;i++){
        const [h,d]=path[i-1],[k,e]=path[i]
        m.face(end(-d,h),end(d,h),end(e,k),end(-e,k),i===3?pitch:steel)
      }
      strip(p,0,1.464,1.516,18.986,.267,teal)
      strip(p,0,1.678,1.516,18.989,.069,orange)
      strip(p,0,3.11,1.506,18.99,.063,orange)
      for(let j=0;j<3;j++)m.beam(zinc,p(-9.49,1.032+j*.09,1.493),p(9.49,1.032+j*.09,1.493),.036,.03)
      for(const gap of [-6,0,6]){
        strip(p,gap,2.004,1.542,1.59,2.243,pitch)
        for(const s of [-1,1]){
          const dx=gap+.385*s
          strip(p,dx,2.004,1.559,.731,2.185,steel)
          strip(p,dx,1.47,1.57,.732,.261,teal)
          strip(p,dx,2.416,1.576,.548,.992,rubber)
          card(win,p,dx,2.416,1.585,.476,.893,[1.26,1.28,1.046],2,rnd())
          strip(p,dx+.176*s,1.81,1.589,.165,.069,skirt)
        }
        m.beam(pitch,p(gap-.843,.912,1.54),p(gap+.843,.912,1.54),.056,.158)
      }
      for(const j of [-1,1])for(let k=0;k<3;k++){
        const u=j*(1.557+k*1.452)
        card(win,p,u,2.408,1.521,1.337,.996,[1.35,1.37,1.22],2,rnd())
        strip(p,u,2.727,1.534,1.338,.032,dark)
        m.beam(metal,p(u-.727,1.81,1.52),p(u-.727,2.99,1.52),.054,.055)
      }
      for(const k of [-1,1]){
        const cab=k*side===id,u=7.94*k
        card(win,p,u,2.398,1.518,cab?1.78:2,.988,cab?[.45,.56,.88]:[1.3,1.1,.93],cab?1:2,rnd())
        if(cab)strip(p,u+.122,2.4,1.537,.082,1.11,dark)
        card(board,p,u,3.11,1.536,1.918,.246,white)
      }
      m.beam(skirt,p(-9.441,3.369,1.462),p(9.441,3.369,1.462),.076,.067)
      // Narrow gangway bellows connect the cars without coincident end panels.
      if(id*side!==1){
        m.box(iron,x+9.6005*side,2.19,0,.219,2.49,2.329)
        for(let i=0;i<3;i++)m.box(rubber,x+side*(9.526+i*.063),2.198,0,.032,2.513,2.481)
        continue
      }
      const front=end
      const q=(u,y,r=0)=>front(u,y,r+.072-.134*(y-1.84))
      strip(front,0,1.246,.082,2.951,.911,teal)
      strip(front,0,1.615,.097,2.955,.08,orange)
      strip(q,0,2.509,.165,2.951,1.675,pitch)
      card(win,q,0,2.376,.203,2.663,1.155,[.43,.56,.622],1,rnd())
      strip(q,0,2.387,.221,.071,1.25,dark)
      card(board,q,0,3.157,.246,2.076,.269,cream)
      for(const k of [-1,1]){
        m.pipe(rubber,q(.47*k,1.811,.241),q(1.08*k,2.52,.245),.043)
        const center=front(k,1.224,.2)
        m.box(pitch,...center,.196,.413,.692)
        lights.push([side,front(k,1.237,.312)])
        m.beam(white,q(k*1.455,1.622,.175),q(k*1.373,3.26,.175),.129,.134)
      }
      m.box(iron,x+side*9.693,.67,0,.487,.356,2.568)
      m.box(pitch,x+side*9.814,.621,0,.525,.381,.527)
      m.box(metal,x+side*9.274,3.482,0,.491,.445,2.596)
    }
    for(const s of [-1,1]){
      const u=x+3.239*s
      m.box(metal,u,3.964,0,3.844,.439,1.949)
      m.box(zinc,u,4.195,0,3.568,.118,1.812)
      for(let j=-6;j<=6;j++)m.box(iron,u+j*.244,4.254,0,.124,.043,1.526)
    }
  }
  // A pair of articulated single-arm pantographs, connected to the contact wire.
  for(const sign of [-1,1]){
    const base=sign*7.63
    m.box(skirt,base,3.897,0,2.328,.246,1.859)
    for(const k of [-1,1]){
      const start=[base-sign*.611,4.006,.591*k],elbow=[base+sign*.831,4.648,.472*k]
      m.beam(orange,start,elbow,.083,.11)
      m.beam(skirt,elbow,[base-sign*.5,5.263,.558*k],.087,.098)
    }
    m.box(dark,base-sign*.5,5.273,0,.21,.093,1.93)
  }
  m.mesh();win.mesh();board.mesh()
  const lenses=new T.InstancedMesh(new T.PlaneGeometry(),opticalLens(new T.MeshBasicMaterial()),lights.length)
  lenses.name='Wangan / driving lights'
  lenses.renderOrder=-4
  for(const [i,[,v]] of lights.entries())lenses.setMatrixAt(i,new T.Matrix4().makeScale(.109,.186,.54).setPosition(...v))
  train.add(lenses);scene.add(train)
  const motion={},tone=new T.Color(),red=new T.Color(3.08,.09,.027),lamp=new T.Color(2.88,2.815,2.4)
  let last=-1
  return t=>{
    railMotion(t,motion)
    train.position.set(motion.x,motion.y,motion.z)
    if(last!==motion.east){
      for(const [i,[dir]] of lights.entries())lenses.setColorAt(i,tone.copy(red).lerp(lamp,dir>0?motion.east:1-motion.east))
      lenses.instanceColor.needsUpdate=true
      map.offset.y=motion.east<.5?.008:.509
      last=motion.east
    }
    return motion
  }
}
