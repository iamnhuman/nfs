import * as T from 'three'
import { HALF_WIDTH as W,angleDiff,gantries } from './track.js'
import { source } from './bake-layout.js'
import { roadSigns } from './signs.js'
import { opticalLens } from './emitters.js'
import { medianWear,patina } from './bridge-materials.js'
import { bridgeHardware } from './viaduct.js'

const V = (x,y,z)=>new T.Vector3(x,y,z)
const at = (p, y, side=0, forward=0)=>V(p.x+Math.cos(p.heading)*side-Math.sin(p.heading)*forward,y,p.z-Math.sin(p.heading)*side-Math.cos(p.heading)*forward)
const unitY = V(0,1,0)
const up = V(0,1,0)
const yaw = a=>new T.Quaternion().setFromAxisAngle(up,a)
const metal = (color,roughness=.44,metalness=.52)=>new T.MeshStandardMaterial({color,roughness,metalness})
const light = (color,strength)=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(strength)})

// Group identical construction elements into instance buffers. A bridge has
// thousands of bolts, posts, expansion joints, reflectors and tension cables.
function parts(scene,bake) {
  const box=new T.BoxGeometry(), rod=new T.CylinderGeometry(.5,.5,1,8)
  const lens=new T.PlaneGeometry(1,1)
  const batches = new Map(),units=[]
  // Each assembly retains its own pivot across all the draw batches. A
  // destroyed standard takes the diffuser, fasteners and sign face with it.
  let unit
  function mount(kind,point,heading,side){
    if(bake)return
    unit=kind?{kind,x:point.x,z:point.z,heading,side,pieces:[]}:null
    if(unit)units.push(unit)
  }
  function put(shape,mat,pos,scale,rot,shadow) {
    const key=shape.id+'-'+mat.id+'-'+shadow
    if(!batches.has(key)) batches.set(key,{shape,mat,shadow,matrices:[]})
    const matrix=new T.Matrix4().compose(pos,rot,scale)
    if(unit)matrix.mount=unit
    batches.get(key).matrices.push(matrix)
  }
  return {
    mount,units,put,box:(mat,p,w,h,d,angle=0,cast=false)=>put(box,mat,p,V(w,h,d),yaw(angle),cast),
    beam:(mat,a,b,r,cast=false,depth=0)=>{
      const dir=b.clone().sub(a)
      const size=V(r,dir.length(),depth||r)
      const rot=new T.Quaternion().setFromUnitVectors(unitY,dir.normalize())
      put(depth?box:rod,mat,a.clone().lerp(b,.5),size,rot,cast)
    },
    commit(){
      for(const {mat,shape,matrices,shadow} of batches.values()){
        // Retain the physical boxes in the offline GI scene. In the game
        // each emitter uses an area-filtered diffuser in every camera.
        const lit=!bake&&shape===box&&mat.isMeshBasicMaterial
        const m=new T.InstancedMesh(lit?lens:shape,lit?opticalLens(mat.clone()):mat,matrices.length)
        if(lit)m.renderOrder=-4
        matrices.forEach((matrix,i)=>{
          m.setMatrixAt(i,matrix)
          if(matrix.mount){
            matrix.mount.pieces.push({mesh:m,index:i,rest:matrix,lit})
            delete matrix.mount
          }
        })
        m.castShadow=shadow
        m.receiveShadow=!mat.isMeshBasicMaterial
        scene.add(m)
      }
    }
  }
}

function printed(w,h,draw,glow=.18){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d'),w,h)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:glow,roughness:.53})
}
function barriers(scene,track,maps) {
  const pos=[],uv=[],indices=[],colors=[],bakeUV=[]
  // Continuous chamfered jersey barriers. Use a tiled aggregate texture and
  // shade the contact seam directly in the vertex colors.
  const section=[[0,-.18,.21],[0,.19,.36],[.24,.55,.62],[.29,.78,.76],[.61,.78,1],[.61,-.35,.38]]
  for(const side of [-1,1]){
    for(let i=0;i<=track.points.length;i++){
      const d=i*track.step
      const p=track.at(d)
      for(const [j,[x,y,c]] of section.entries()){
        const pt=at(p,y,(W+x)*side)
        const k=pos.length/3,n=section.length
        pos.push(...pt.toArray())
        uv.push(d/3,(y+x)/2)
        bakeUV.push((side<0?56:60)+T.MathUtils.clamp(y/.78*4,.5,3.5),d/track.length)
        colors.push(c*.84,c*.92,c)
        if(i && j) indices.push(k-n-1,k-1,k,k-n-1,k,k-n)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('bakeUV',new T.Float32BufferAttribute(bakeUV,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({map:maps.concrete,normalMap:maps.concreteNormal,
    vertexColors:true,normalScale:new T.Vector2(.42,.42),side:T.DoubleSide,roughness:.8})
  mat.userData.lightChart='barrier'
  medianWear(mat,maps.bridge,track.length,Math.ceil(track.length/3.7))
  const mesh=new T.Mesh(geo,mat)
  mesh.userData.parapet=section.length
  mesh.castShadow=mesh.receiveShadow=true
  scene.add(mesh)
}

export function buildHighway(scene,track,maps,{bake=false}={}){
  const partsList=parts(scene,bake)
  const {put,box,beam,commit,mount}=partsList
  // Dull zinc and rubber boots retain detail in a low sun. Broad lobes
  // avoid a row of white flashes as the uprights cross the chase camera.
  const steel=metal(0x515b5c,.68,.36),dark=metal(0x252a2d,.71,.27)
  const rust=patina(metal(0xb6482a,.62,.37),maps.bridge,2)
  const cement=patina(metal(0xb0aca3,.81,.03),maps.bridge,0),cable=metal(0x606564,.67,.33)
  const warm=light(0xffbe74,9),cold=light(0x9de3ff,6),red=light(0xff2913,5)
  const amber=light(0xff740e,2.7)
  steel.name='Galvanised highway fittings';dark.name='Carbon steel and rubber'
  cement.name='Pier concrete with formwork and baked light'
  rust.name='Red primer and salt erosion';cable.name='Galvanised stays'
  const hardware=bridgeHardware({box,beam},maps,{steel,dark,rust,warm})
  const signs=roadSigns(scene,partsList,steel,dark)
  barriers(scene,track,maps)
  for(const turn of [359,562,803,1050,1380,1590]){
    const side=Math.sign(angleDiff(track.at(turn+19).heading,track.at(turn-18).heading))
    for(let i=0;i<3;i++){
      const p=track.at(turn-50*(i+1),side*(W+.295))
      mount('panel',p,p.heading,side)
      signs.distance(at(p,1.73),p.heading-side*.18,i)
    }
  }
  mount()
  const timing=printed(1536,162,(c,w,h)=>{
    c.fillStyle='#11171e';c.fillRect(0,0,w,h)
    c.fillStyle='#eee';c.textAlign='center';c.font='italic 900 112px Arial'
    c.fillText('BAYSIDE   GT',768,123)
    for(const x of [38,1183]){
      for(let i=0;i<10;i++){
        c.fillStyle=i%3===0?'#b32914':'#ff5730'
        c.beginPath();c.moveTo(x+i*27,138);c.lineTo(x+19+i*27,138)
        c.lineTo(x+67+i*27,24);c.lineTo(x+48+i*27,24)
        c.closePath();c.fill()
      }
    }
  },.68)
  const depotGate=track.at(-.35)
  for(const side of [-1,1]){
    box(dark,at(depotGate,3.36,11.05*side),.49,6.84,.66,depotGate.heading,true)
    box(amber,at(depotGate,3.34,10.78*side),.062,5.18,.068,depotGate.heading)
  }
  box(dark,at(depotGate,6),22.6,1.93,.57,depotGate.heading,true)
  put(new T.PlaneGeometry(),timing,at(depotGate,6,0,-.318),V(17.61,1.86,1),yaw(depotGate.heading),false)
  // Recessed timing lights. The diffuser faces the approaching car, with
  // a metal sill underneath so it doesn't flash straight down into the hatch.
  const flood=light(0xe7f3ff,3.34)
  const gate=(mat,x,y,z,w,h,d)=>box(mat,at(depotGate,y,x,-z),w,h,d,depotGate.heading)
  for(const y of [5.072,6.932])gate(steel,0,y,.353,22.18,.071,.14)
  for(let i=-2;i<=2;i++){
    const x=i*3.86
    gate(dark,x,5.025,.45,2.22,.182,.224)
    gate(flood,x,5.012,.573,2.07,.06,.03)
    gate(steel,x,4.941,.505,2.27,.037,.348)
    for(const s of [-1,1]){
      gate(steel,x+s*.884,5.096,.41,.08,.198,.217)
      gate(dark,x+s*.52,5.006,.599,.038,.083,.039)
    }
  }
  // Cable tray and service hatches are visible in the rear-view mirror.
  for(const y of [5.28,6.81])gate(steel,0,y,-.341,21.58,.079,.116)
  for(let i=-6;i<=6;i++){
    const x=i*1.66
    gate(steel,x,6,-.353,.082,1.83,.123)
    gate(dark,x+.224,5.66,-.39,.339,.52,.193)
    gate(amber,x+.226,5.781,-.49,.132,.045,.013)
    for(const y of [5.44,6.57])gate(dark,x,y,-.437,.169,.16,.074)
  }
  for(const side of [-1,1]){
    const x=side*9.78
    for(const y of [5.53,6,6.47]){
      gate(steel,x,y,.378,1.08,.338,.152)
      gate(dark,x,y,.47,.982,.282,.12)
      for(let i=-2;i<=2;i++)gate(red,x+i*.18,y,.54,.122,.138,.032)
    }
  }
  for(const side of [-1,1]){
    const marker=side>0?amber:cold
    const lens=bake?marker:marker.clone()
    if(!bake)lens.userData.emittingSide=-side
    const edge=(m,y,off=.45)=>at(track.at(m),y,(W+off)*side)
    const n=Math.ceil(track.length/3.7)
    for(let i=0;i<n;i++){
      const m=track.length*i/n, next=m+track.length/n
      const p=track.at(m)
      const turn=angleDiff(track.at(m+14).heading,track.at(m-14).heading)*side
      const danger=turn>.34
      mount('rail',edge(m,0),p.heading,side)
      box(steel,edge(m,.95),.113,.49,.11,p.heading)
      beam(steel,edge(m,1.13),edge(next,1.13),.101)
      box(dark,edge(m,.37,.11),.046,.77,.033,p.heading)
      if(i%2===0){
        // The glass is in front of the bevel, with a recessed rubber gasket.
        box(dark,edge(m,.67,.244),.086,.152,.362,p.heading)
        box(lens,edge(m,.67,.184),.055,.096,.27,p.heading)
      }
      if(danger && i%2===0){
        signs.bend(edge(m,1.881,.247),p.heading-side*.595,side)
      }
      if((m>480&&m<656)||(m>970&&m<1120)||(m>1330&&m<1480)){
        box(steel,edge(m,1.83),.105,2.48,.072,p.heading)
        for(let j=0;j<6;j++)beam(cable,edge(m,1.41+j*.32),edge(next,1.41+j*.32),.032)
      }
    }
    for(let d=7;d<track.length;d+=32){
      if(d<85||d>track.length-22) continue
      const p=track.at(d)
      const pos=(h,x,f=0)=>at(p,h,side*x,f)
      mount('lamp',pos(0,10.91),p.heading,side)
      box(dark,pos(1.32,10.91),.32,1.29,.32,p.heading)
      box(steel,pos(.83,10.91),.446,.087,.579,p.heading)
      box(steel,pos(1.28,10.74),.034,.55,.238,p.heading)
      box(dark,pos(1.382,10.716),.03,.08,.124,p.heading)
      for(const k of [-1,1])box(steel,pos(.92,10.797,k*.224),.088,.114,.081,p.heading)
      for(const y of [1.95,4.36,7.931])beam(dark,pos(y-.073,10.91),pos(y+.073,10.91),y<2?.36:.237)
      beam(steel,pos(.72,10.91),pos(8.1,10.91),.164,true)
      beam(steel,pos(8.07,10.91),pos(9.18,10.08),.137,true)
      beam(steel,pos(9.16,10.1),pos(9.52,8.27),.13)
      box(dark,pos(9.52,8.04),1.88,.145,.53,p.heading)
      box(steel,pos(9.641,8.18),1.47,.126,.427,p.heading)
      box(dark,pos(9.75,8.493),.68,.097,.326,p.heading)
      for(const k of [-1,1])box(steel,pos(9.472,8.037,k*.249),1.91,.077,.042,p.heading)
      box(warm,pos(9.438,8.02),1.61,.044,.434,p.heading)
      source(scene,pos(9.32,8.02).toArray(),[1,.486,.186],88,.87,[-side*.22*Math.cos(p.heading),-1,side*.22*Math.sin(p.heading)])
      box(rust,pos(1.77,10.912),.203,.42,.199,p.heading)
    }
  }
  mount()
  for(let m=0;m<track.length;m+=6){
    const p=track.at(m+3)
    box(dark,at(p,-1.11),22.1,2.09,9.25,p.heading)
    if(m%36===0){
      box(cement,at(p,-5.68),5.8,7.2,3.6,p.heading)
      box(cement,at(p,-2.78),17,1.48,3.6,p.heading)
    }
  }

  // Gantries with paired destination boards and downlights.
  gantries.forEach((m,i)=>{
    const p=track.at(m),h=p.heading
    const loc=(x,y,z=0)=>at(p,y,x,z)
    for(const s of [-1,1]){
      mount('truss',loc(s*11.11,0),h,s)
      beam(steel,loc(s*11.11,-.1),loc(s*11.11,9),.39,true)
      for(const y of [6.1,8.8])beam(steel,loc(s*11.11,y),loc(0,y),.27,true)
      for(let k=0;k<7;k++)beam(steel,loc(k*1.58*s,k%2?8.8:6.1),loc((k+1)*1.58*s,k%2?6.1:8.8),.098)
      const x=s*4.47
      signs.exit(loc(x,7.54,-.355),h,i+(s===1?1:0))
      for(const offset of [-2.42,2.42]){
        box(steel,loc(x+offset,9.05,-.76),.105,.085,1.16,h)
        box(cold,loc(x+offset,9.018,-1.27),1.19,.082,.29,h)
        source(scene,loc(x+offset,8.909,-1.27).toArray(),[.49,.81,1],13,.53)
      }
      box(red,loc(s*11.11,9.11),.2,.22,.2,h)
    }
  })

  mount()
  // Twin diamond-shaped cable-stayed pylons.
  for(const [id,z] of [37,-70].entries()){
    hardware.portal(z,id)
    for(const k of [-1,1]){
      const leg=(x,y,d=0)=>V(k*x,y,z+d)
      beam(cement,leg(13,-9),leg(13,14),2.25,true,3.7)
      beam(cement,leg(13,13),leg(2.1,54),2.22,true,3.62)
      beam(steel,leg(11.95,13,1.84),leg(1.15,53,1.84),.26)
      // Recessed modular LED strips between the collars. Projecting each
      // section separately also works when the camera is under the pylon.
      for(const face of [-1,1]){
        const point=t=>leg(12.9-10.35*t,14+39*t,face*1.873)
        for(let i=0;i<16;i++)beam(cold,point(i/16),point((i+.973)/16),.099,false,.059)
      }
      box(rust,leg(2.1,54.8),2.26,1.9,3.63)
      box(red,leg(2.1,55.91),.37,.56,.38)
      for(const s of [-1,1])for(let i=0;i<13;i++){
        const y=26+i*2.17
        const top=leg(13-(y-13)*10.9/41,y,s*1.71)
        const base=leg(11.59,.1,s*(9+i*3.63))
        beam(cable,top,base,.114)
        beam(steel,base,base.clone().lerp(top,.087),.28)
        hardware.anchor(base,top,i%3===0)
        if(i%3===0) box(warm,base.clone().lerp(top,.092),.23,.15,.22)
      }
    }
    box(cement,V(0,53,z),5.45,2,3.65)
    box(cement,V(0,14.2,z),26.58,1.28,3.66,0,true)
    for(const s of [-1,1]){
      // The lens is on the lip of the service deck, clear of its uprights.
      box(dark,V(0,13.59,z+s*3.222),24.05,.106,.095)
      box(cold,V(0,13.59,z+s*3.301),24,.037,.036)
    }
  }

  // Rail viaduct crosses the circuit twice, high enough to clear every gantry.
  const endX=-39
  for(let x=-588;x<endX;x+=13){
    box(cement,V(x,11.15,5),13.03,1.6,8.36,0,true)
    // Track gauge and head height match the moving wheelsets. The last
    // 13-metre section continues beneath the western station to the stop.
    for(let i=0;i<17;i++)box(dark,V(x+(i-8)*13/17,11.976,5),.23,.052,2.61)
    for(const s of [-1,1]){
      box(dark,V(x,12.031,5+s*.754),12.988,.074,.146)
      box(steel,V(x,12.083,5+s*.754),12.99,.035,.117)
      box(steel,V(x,12.42,5+s*4.06),13.01,1.16,.19)
      box(dark,V(x,10.31,5+s*3.2),13.03,.37,.46)
      box(amber,V(x,12.39,5+s*4.16),.3,.14,.06)
      beam(dark,V(x,12.5,5+s*3.88),V(x,17.88,5+s*3.88),.104)
    }
    box(dark,V(x,17.84,5),.129,.14,8)
    box(dark,V(x,17.35,5),13.005,.055,.045)
    beam(dark,V(x,17.35,5),V(x,17.84,5),.053)
    for(const s of [-1,1]){
      box(steel,V(x,17.65,5+s*.23),.19,.28,.18)
      beam(steel,V(x,16.51,5+s*3.88),V(x,17.81,5+s*2.51),.113)
    }
    if(track.nearest(x,5).distance>17 && x%26===-3){
      box(cement,V(x,.95,5),2.39,19.18,4.4)
      box(cement,V(x,9.69,5),3.49,1.27,7.6)
    }
  }
  commit()
  return partsList.units
}
