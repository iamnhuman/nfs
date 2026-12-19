import * as T from 'three'
import {pt,rotation,seeded} from './structure.js'
import {source} from './bake-layout.js'

// In the depot, the surviving bays between the portal frames serve as pits.
// All tools and exposed wire stay behind the jersey barrier.
export function serviceBays(scene,root,{block,strut,run},steel,lit){
  const rng=seeded(8960)
  const rubber=new T.MeshStandardMaterial({name:'Tyre stock',roughness:.91,metalness:.02})
  const paint=new T.MeshStandardMaterial({name:'Tool steel',roughness:.52,metalness:.39})
  const crates=new T.MeshStandardMaterial({name:'Wooden pallets',roughness:.82})
  for(const mat of [rubber,paint,crates])mat.userData.lightChart='props'
  const graphite=0x192024,red=0xa8261c,alloy=0xa19d8e,chrome=0xbcbcac,cream=0xc7b997
  const shell=[red,0x1b514b,0x344969,0x82422a]
  // Grooved tread, shoulder radius and a hollow centre, with a distinct
  // bead on both sides. One shared index and instance buffer for the lot.
  const profile=[
    [.201,-.078],[.203,-.097],[.213,-.103],[.228,-.098],[.267,-.109],
    [.289,-.104],[.309,-.084],[.315,-.058],[.306,-.053],[.315,-.048],
    [.315,-.006],[.306,-.001],[.315,.004],[.315,.049],[.306,.054],
    [.315,.059],[.309,.084],[.289,.104],[.267,.109],[.228,.098],
    [.213,.103],[.203,.097],[.201,.078],[.291,.065],[.291,-.065],[.201,-.078]
  ]
  const tyreGeo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24)
  const tyres=[]
  const dark=new T.Color()
  function tyre(x,y,z,turn,standing=false){
    const r=rotation(standing?Math.PI/2:0,turn,0)
    const matrix=new T.Matrix4().compose(pt(x,y,z),r,pt(1,1,1))
    tyres.push([matrix,.012+rng()*.013])
  }
  const plans=[[-1,106,1],[-1,122,2],[-1,146,3],[-1,162,0],[-1,178,2],[-1,194,1],
    [1,114,2],[1,130,0],[1,138,3],[1,154,1],[1,170,2],[1,186,0]]
  for(const [s,z0,k] of plans){
    const body=shell[k]
    const local=(x,y,z)=>pt(s*(12.22-x),y,z0+s*z)
    const box=(m,c,x,y,z,w,h,d,cast=false,tilt=0)=>{
      const p=local(x,y,z)
      block(m,c,p.x,p.y,p.z,w,h,d,tilt?rotation(0,tilt,0):undefined,cast)
    }
    const trim=(...a)=>box(paint,...a)
    const rod=(a,b,d,c=graphite)=>strut(paint,c,local(...a),local(...b),d)
    if(k===0||k===2){
      // A rolling tool cabinet, with some drawers left open.
      trim(body,0,.676,-.81,.75,1.1,1.67,true)
      trim(graphite,.38,.693,-.81,.02,1.02,1.53)
      trim(alloy,0,1.245,-.81,.86,.074,1.736)
      for(let i=0;i<7;i++){
        const shift=rng()<.17?.05+.23*rng():0
        const y=1.093-i*.138
        trim(body,.334+shift,y,-.81,.15,.124,1.483)
        trim(chrome,.422+shift,y+.048,-.81,.026,.022,1.42)
      }
      for(const a of [-1,1])for(const b of [-1,1])
        box(rubber,graphite,.29*a,.06,-.81+.63*b,.11,.142,.099)
      // Aerosol cans, cap, paper-wrapped filter and handle of a small vice.
      for(let j=0;j<4;j++){
        const z=-1.406+j*.156
        rod([.19,1.28,z],[.19,1.53,z],.096,[cream,red,0x335361,alloy][j])
        rod([.19,1.52,z],[.19,1.57,z],.049,j%2?graphite:red)
      }
      trim(0x873026,.18,1.371,-.32,.33,.207,.243)
      rod([.32,1.367,-.32],[.522,1.367,-.32],.053,alloy)
      rod([.52,1.214,-.14],[.52,1.491,-.451],.023,chrome)
      // Anglepoise lamps on alternating banks illuminate the metal worktops.
      const shade=k===0?[1,.47,.224]:[.461,.89,1]
      rod([-.286,1.28,-1.44],[-.44,1.97,-1.44],.036)
      rod([-.44,1.97,-1.44],[.22,2.11,-1.05],.036)
      trim(graphite,.212,2.087,-1.046,.24,.153,.566,true)
      box(lit,shade.map(c=>c*5.72),.212,2.004,-1.046,.211,.029,.519)
      source(scene,local(.212,1.95,-1.046).toArray(),shade,11.2,.37,[-s*.54,-1,.03])
    }else{
      // Two thin shelves of bagged parts with cross-braced angle irons.
      for(const h of [.248,.947,1.642,2.332])
        trim(0x506063,-.15,h,-.77,.89,.066,1.91,true)
      for(const x of [.264,-.559])for(const z of [-1.68,.145])
        trim(0x5a625b,x,1.212,z,.055,2.39,.056,true)
      rod([-.565,.22,-1.61],[-.565,2.315,.136],.031)
      rod([-.565,.22,.136],[-.565,2.315,-1.61],.031)
      for(let row=0;row<3;row++)for(let col=0;col<3;col++){
        if(rng()<.19)continue
        const h=.219+rng()*.313,y=.291+.693*row+h*.5,z=-1.354+.592*col
        const shift=rng()*.114
        box(crates,rng()<.52?0x8c6747:0xb38958,-.174+shift,y,z,.598,h,.537,true)
        box(crates,cream,.129+shift,y,z,.013,h,.053)
        trim(cream,.133+shift,y+.037,z+.116,.012,.081,.129)
      }
    }
    // A weathered pallet prevents the stacked tyres sitting in standing water.
    for(let j=0;j<3;j++)box(crates,0x69492f,-.083,.034,.73+j*.824,1.03,.122,.132)
    for(let j=0;j<6;j++)box(crates,j%2?0x8b6b47:0x745536,-.084,.126,.673+j*.331,1.03,.073,.282)
    if(k===1){
      for(let j=0;j<6;j++){
        const p=local(-.097,.485,.936+.216*j)
        tyre(p.x,p.y,p.z,0,true)
      }
    }else{
      for(const z of [1.043,1.806]){
        const count=3+Math.floor(rng()*5)
        for(let j=0;j<count;j++){
          const p=local(-.06+.069*rng(),.271+j*.216,z+.056*rng())
          tyre(p.x,p.y,p.z,rng()*.25)
        }
      }
    }
    // A flexible air line coils on a hook, then droops towards the floor.
    const hook=local(-.04,2.32,-2.174)
    const hose=[]
    for(let j=0;j<=72;j++){
      const t=j*Math.PI/12
      hose.push(pt(hook.x+s*.0022*j,hook.y-.47+.475*Math.cos(t),hook.z+.288*Math.sin(t)))
    }
    hose.push(local(.189,1.16,-1.89),local(.31,.67,-1.78),local(.34,.21,-1.62))
    run(steel,k%2?0x91361b:0x222729,hose,.029)
    rod([-.91,2.336,-2.174],[.26,2.336,-2.174],.067,alloy)
  }
  const stack=new T.InstancedMesh(tyreGeo,rubber,tyres.length)
  stack.name='Service / spare tyres'
  tyres.forEach(([matrix,value],i)=>{stack.setMatrixAt(i,matrix);stack.setColorAt(i,dark.setScalar(value))})
  stack.castShadow=stack.receiveShadow=true
  // Preserve the footprint and hollow centre in reflections and shadows.
  // Distant stacks use a thinner index list in the same vertex buffer.
  const coarse=[],rings=[0,2,4,7,15,18,20,22,24,25],stride=profile.length
  for(let i=0;i<24;i+=2)for(let j=1;j<rings.length;j++){
    const a=i*stride+rings[j-1],b=a+2*stride
    const c=(i+2)*stride+rings[j],d=c-2*stride
    coarse.push(a,b,d,c,d,b)
  }
  const fine=tyreGeo.index,simple=new T.Uint16BufferAttribute(coarse,1)
  stack.onBeforeRender=(_renderer,_scene,camera)=>{
    const p=camera.position
    tyreGeo.index=Math.abs(p.x)>48||p.z<59||p.z>249||p.y<0||camera.parent?.isCubeCamera?simple:fine
  }
  stack.onBeforeShadow=()=>{tyreGeo.index=simple}
  stack.onAfterRender=stack.onAfterShadow=()=>{tyreGeo.index=fine}
  root.add(stack)
}
