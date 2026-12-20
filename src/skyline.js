import * as T from 'three'
import {cityBatch,cityMaterial,tint,red,amber,ice,steel,charcoal,concrete,white,facade,sign} from './facades.js'
import {seeded} from './structure.js'
import {facadeLight} from './city-light.js'
import {navigationLights} from './emitters.js'

function station({ block }, rand) {
  // Platform and canopy cover the western end of the elevated tracks.
  block(337, 10.25, -95, 18, 1.65, 58, steel)
  block(337, 19.9, -95, 19, 1, 58, charcoal)
  block(337, 20.9, -95, 14, .6, 54, steel)
  block(337, -4.7, -119, 18, 24.6, 10, tint(0xfff2df), facade(2,rand()), steel)
  for (const s of [-1, 1]) {
    block(337+s*6.65, 11.9, -95, 4.7, .63, 58, steel)
    block(337+s*4.65, 12.53, -95, .31, .06, 58, amber)
    block(337+s*6, 19.55, -95, .55, .35, 58, ice)
    block(337+s*8.75, 12.53, -95, .5, 1.3, 58, steel)
    for (let j = 0; j < 6; j++) {
      const z = -68 - 10*j
      block(337+s*6, -4.7, z, 1.55, 15, 1.55, steel)
      block(337+s*8.75, 12.4, z, .5, 7.5, .56, steel)
      block(337+s*8.75, 16.6, z-4.75, .5, .3, 9.5, steel)
    }
  }
  block(337, 19.8, -65.93, 19.2, .27, .36, amber)
}

function broadcastTower(b, beacon) {
  const { block, quad } = b
  const hot = tint(0xff681c, 1.36)
  const rust = tint(0xb23412, .89)
  const whiteHot = tint(0xffe8ce, 2)
  const base = -4.7
  block(0, base, 0, 68, 6, 68, steel)
  block(0, 1.3, 0, 44, 10, 42, charcoal)
  block(0, 9.4, 0, 44.8, .55, 42.8, amber)

  function beam(a, b, size, color) {
    const axis = new T.Vector3().subVectors(b, a).normalize()
    const u = Math.abs(axis.y) > .9 ? new T.Vector3(1,0,0) : new T.Vector3(0,1,0)
    u.cross(axis).normalize()
    const v = new T.Vector3().crossVectors(axis, u)
    const section = p => [[1,1], [-1,1], [-1,-1], [1,-1]].map(([x,y]) =>
      p.clone().addScaledVector(u, x*size/2).addScaledVector(v, y*size/2).toArray())
    const start = section(a), end = section(b)
    for (let i = 0; i < 4; i++) {
      const j = (i+1) % 4
      quad(start[i], start[j], end[j], end[i], color, white, i % 2 ? .55 : 1)
    }
  }
  const rings = [
    [1.3, 30], [13, 24], [24, 19], [33, 15.4], [42, 12.5], [50, 10.5],
    [58, 9], [65, 8], [72, 7], [79, 6.6], [87, 6], [94, 5.6], [101, 5],
    [108, 4.4], [115, 3.8], [122, 3.2], [128, 2.7], [135, 2.1], [142, 1.65],
  ].map(([y,w]) => [[w,w], [-w,w], [-w,-w], [w,-w]].map(([x,z]) => new T.Vector3(x,y,z)))
  for (let i = 1; i < rings.length; i++) {
    const lo = rings[i-1], hi = rings[i]
    const thickness = i < 6 ? .9 : i < 14 ? .55 : .37
    for (let side = 0; side < 4; side++) {
      const j = (side+1) % 4
      beam(lo[side], hi[side], 2.1*thickness, hot)
      beam(hi[side], hi[j], thickness, hot)
      if (i > 2) {
        beam(lo[side], hi[j], thickness, rust)
        beam(lo[j], hi[side], thickness, rust)
      } else {
        const dir = new T.Vector3().subVectors(lo[j], lo[side]).normalize()
        for (const k of [side, j]) {
          const sign = k === side ? 1 : -1
          const p = lo[k].clone().addScaledVector(dir, sign * (i === 1 ? 5 : 9))
          const q = hi[k].clone().addScaledVector(dir, sign * (i === 1 ? 9 : 19))
          beam(p, q, 1.4, hot)
          beam(p, hi[k], thickness, rust)
        }
      }
    }
  }
  for (const [y,w,h] of [[71, 22, 8], [121, 11, 5]]) {
    block(0, y, 0, w, h, w, rust)
    block(0, y+1.4, 0, w+.4, h*.48, w+.4, charcoal)
    for (let j = 0; j < 2; j++) block(0, y+1.6+j*h*.3, 0, w+.6, .86, w+.6, whiteHot)
    block(0, y+h, 0, w+1.4, .94, w+1.4, hot)
    for (const x of [-w/2, w/2]) beacon(x, y+h+1.2, w/2, red)
  }
  for (let i = 0; i < 9; i++) {
    const width = 3.3-.32*i
    block(0, 142+i*4, 0, width, 4, width, i % 2 ? whiteHot : rust)
  }
  block(0, 178, 0, .72, 1.55, .72, rust)
  beacon(0, 180, 0, red)
  beacon(0, 142, 1.8, whiteHot)
}

const palette=[0xb6dcfa,0xa4c4de,0xf1e2d0,0x8395ab,0xe5e9f6,0xe9c4a4]
const plaster=tint(0x8d8580)
const ink=tint(0x22222d)
const bone=tint(0xcfc4a8)
const gold=tint(0xf4a951,1.9)
const ballast=tint(0x605953)
const ground=-4.7
const styles=[0,1,2,3,4,6,7]
function rooftop(b,x,z,w,d,y,rand,beacon,tower){
  const {block}=b
  const core=1.5+rand()*4
  const u=x+(rand()-.5)*w*.29
  block(u,y,z,w*.39,core,d*.42,steel)
  block(u,y+core,z,w*.42,.32,d*.46,charcoal)
  if(!tower){
    const count=2+Math.floor(rand()*3)
    for(let k=0;k<count;k++){
      const hx=x+(k-(count-1)/2)*2.36
      block(hx,y,z-d*.34,1.85,1.3,2.16,ballast)
      block(hx,y+1.3,z-d*.34,1.62,.19,1.78,charcoal)
    }
    if(rand()<.45){
      const hx=x-w*.31,hz=z+d*.26
      for(const side of [-1,1])block(hx+side*1.16,y,hz,.29,2.15,2.8,charcoal)
      block(hx,y+2.15,hz,3.6,3.42,3.6,plaster,null,steel,1.04)
      block(hx,y+5.57,hz,3.9,.38,3.9,steel,null,steel,1.12)
    }
  }
  if(tower||rand()<.23){
    const base=y+core+.32,h=(tower?7:2)+rand()*12
    block(u,base,z,.65,h*.39,.65,steel)
    block(u,base+h*.39,z,.32,h*.61,.32,ballast)
    beacon(u,base+h+.29,z,red)
    if(tower)for(const s of [-1,1]){
      block(u+1.05*s,base+h*.27,z,1.69,.23,.27,charcoal)
      block(u+1.816*s,base+h*.218,z,.36,2.35,.59,plaster)
    }
  }
}

function highrise(b,x,z,w,d,height,rand,beacon,row){
  const {block}=b
  const variant=Math.floor(rand()*5)
  const bevel=variant===3?Math.min(w,d)*.24:.72+rand()*.92
  const kind=[3,0,2,0,7][variant]
  const paint=tint(palette[Math.floor(rand()*palette.length)],.64+.61*rand())
  const near=row<3
  const steps=variant===0?3:variant===2?1:2
  const cap=variant%2===0?gold:ice
  let y=ground
  const floors=3.16+rand()*.68
  const set=facade(kind,rand(),floors)
  const plinth=Math.max(6,height*(.09+rand()*.12))
  block(x,y,z,w,plinth,d,paint,facade(1,rand(),3.7),charcoal,.64)
  y+=plinth
  for(let i=0;i<=steps;i++){
    const main=i===0
    const h=main?(height-plinth)*(.68+.13*rand()):(height+ground-y)/(steps-i+1)
    block(x,y,z,w+.34,.86,d+.34,ink,null,steel,bevel)
    if(main){w*=.91;d*=.92}
    else {w*=variant===0?.76:.88;d*=.82}
    block(x,y+.86,z,w,h-.86,d,paint,set,charcoal,bevel)
    if(near&&variant===0){
      for(const side of [-1,1]){
        const a=x+side*(w*.5-bevel-1.13)
        block(a,y+.86,z+d*.5+.18,1.23,h-.86,.64,steel)
      }
    }
    y+=h
  }
  // Distinctive illuminated crown separated from the habitable floors.
  if(variant===0||variant===4){
    block(x,y,z,w+.78,.59,d+.78,charcoal,null,steel,bevel)
    y+=.59
    const n=Math.max(5,Math.floor(w/1.44))
    const h=variant===0?5.8:2.6
    block(x,y,z,w*.93,h,d*.93,cap,null,steel,bevel)
    for(let i=0;i<n;i++)block(x+((i+.5)/n-.5)*(w*.89-bevel),y,z+d*.465+.21,.57,h+.77,.66,steel)
    y+=h
    block(x,y,z,w+.56,.64,d+.56,charcoal,null,steel,bevel)
    y+=.64
  }else{
    block(x,y,z,w+.78,1.76,d+.78,cap,{kind:-3,seed:.53/1.76},steel,bevel)
    y+=1.76
  }
  rooftop(b,x,z,w,d,y,rand,beacon,true)
}

function midrise(b,x,z,w,d,height,rand,beacon,row,shore){
  const {block,quad}=b
  const kind=styles[Math.floor(styles.length*rand())]
  const paint=tint(palette[Math.floor(rand()*palette.length)],.61+.58*rand())
  const podium=4.62+rand()*.7
  block(x,ground,z,w,podium,d,paint,facade(3,rand(),4.5),charcoal)
  const base=ground+podium
  block(x,base,z,w+.71,.63,d+.81,steel)
  const h=height-podium-.63
  const cladding=facade(kind,rand(),3.05+rand()*.59)
  const bevel=kind===0||kind===3?1.51:0
  const roof=base+.63+h
  const service=row<2&&rand()<.58
  const tw=service?w-5.15:w
  const middle=service?x-2.575:x
  block(middle,base+.63,z,tw,h,d,paint,cladding,charcoal,bevel)
  if(service){
    const cx=x+w*.5-2.575
    block(cx,base+.63,z-1.27,5.15,h+2.7,d-2.54,paint,facade(5,rand(),4.25),ink)
    block(cx,roof+2.7,z-1.27,5.43,.31,d-2.21,steel)
  }
  block(middle,roof,z,tw+.27,.6,d+.36,charcoal,null,steel,bevel)
  if(row<2){
    const z1=z+d*.5
    if(kind===4||kind===7){
      const ledges=Math.round(h/(cladding.floorHeight*1.03))
      for(let i=1;i<ledges;i++){
        const y=roof-h+h*i/ledges
        block(middle,y,z1+.35,tw+.12,.27,.83,i%2?plaster:steel)
      }
    }
    if(rand()<.44){
      const hw=1.25+rand()*.955
      for(const s of [-1,1])block(middle+s*(tw*.5-1.48),base+.64,z1+.38,.46,h,.93,steel)
      block(middle,base+.34,z1+.74,tw-1.51,.74,hw,rand()<.5?amber:ice,{kind:-3,seed:.14/.74},steel)
    }
  }
  if(row<3)rooftop(b,middle,z,tw,d,roof+.6,rand,beacon,false)
  if(row<2&&tw>13&&rand()<.34){
    const draw=Math.floor(rand()*8),width=Math.min(19,tw*.69),h=width/4
    const u=middle+(rand()-.5)*tw*.18
    const start=roof+1.48,face=z+d*.5+1.08
    for(const s of [-1,1])block(u+s*width*.34,roof+.6,face-1.54,.32,h+1.61,.38,steel)
    block(u,start-.24,face-1.18,width+.48,h+.48,1.18,charcoal)
    quad([u-width*.5,start,face],[u+width*.5,start,face],[u+width*.5,start+h,face],
      [u-width*.5,start+h,face],tint(0xffffff,.65+.18*rand()),sign(draw))
  }
}

// Stepped, quarter-ellipse waterfront hotel on the reclaimed island. The
// occupied floors follow the curve in pairs. The lift core is full height.
function headland({block},x,z,rand,beacon) {
  const enamel=tint(0xb7c7c8),glazing=tint(0x73b0c8),lum=tint(0xffcf89,1.12)
  block(x,ground,z,93,7.2,39,steel,facade(5,rand(),3.6),ink,1.5)
  for(let i=0;i<19;i++){
    const span=86*Math.sqrt(1-Math.pow((i+.65)/19,1.61))
    const y=ground+7.2+6.35*i,c=x-43+span*.5
    block(c,y,z,span,5.52,29.4,glazing,facade(0,rand(),2.75),steel,1.1)
    block(c,y+5.52,z,span+1.2,.83,30.7,enamel,null,steel,1.5)
    block(c,y+5.37,z+14.94,span-2,.17,.4,i%4===1?lum:charcoal)
    for(const s of [-1,1])block(x-43+span,y+3.6,z+9.4*s,.45,3.6,.45,ink)
  }
  block(x-45,ground,z,7.2,142,33,enamel,facade(1,rand(),3.2),steel)
  block(x-45,137.3,z,4.5,7.8,30,charcoal)
  block(x-45,145.1,z,1.2,14,1.2,ink)
  beacon(x-45,159.5,z,red)
  for(const s of [-1,1]){
    block(x-45+2.9*s,ground,z+16.85,.76,142,.85,steel)
    block(x-45+2.9*s,35,z+17.28,.36,102,.17,lum)
  }
}

// Each plot is built in a shoreline coordinate system in which +Z faces
// the water. Reserve the rail corridor, sun gap and the two demolition plots.
export function addSkyline(scene,weather,maps={},strikes){
  const rand=seeded(43901),cityAtlas={value:null}
  const material=cityMaterial({...maps,cityAtlas},weather,strikes)
  const lights=[],colors=[]
  const districts=new T.Group()
  districts.name='Harbour skyline'
  const stats={towers:0,blocks:0}
  scene.add(districts)
  const apron=cityBatch()
  const dockRand=seeded(3435)
  // A low row of utility buildings makes the ground plane readable under the
  // cranes. Keep the two ends of the apron clear of the collapsing structures.
  for(let i=0;i<5;i++){
    const x=-116+i*18.6
    const depth=9+dockRand()*4
    const h=9+dockRand()*8
    const z=-301-depth*.5
    apron.block(x,ground,z,17.18,h,depth,tint(0xd6dee0),facade(i%2?6:5,dockRand(),3.3),steel,.41)
    apron.block(x,ground+h,z,17.53,.48,depth+.43,steel)
    apron.block(x+2,ground+h+.48,z-1,6.3,2.58,4.7,plaster,concrete,steel)
    for(const k of [-1,1]){
      apron.block(x+5.1*k,ground+h+.48,z+1,.71,dockRand()*6+2.5,.76,steel)
      apron.block(x+5.13*k,ground+.13,-296.7,.182,6.27,.21,steel)
      apron.block(x+5.13*k,ground+6.4,-296.4,.27,.23,1.22,amber)
    }
  }
  const utility=apron.mesh(material)
  utility.name='Quay buildings'
  districts.add(utility)
  for(const [shore,x,z,rotation,length,depth] of [
    ['north',-900,-290,0,1400,260],
    ['west',-475,342,Math.PI/2,587,205],
    ['south',440,342,Math.PI,902,243],
    ['tower',42,-330,0,0,0],
    ['island',516,-476,-Math.PI/2,912,186]
  ]){
    function beacon(u,y,v,c){
      lights.push(x+u*Math.cos(rotation)+v*Math.sin(rotation),y,z-u*Math.sin(rotation)+v*Math.cos(rotation))
      colors.push(c.r,c.g,c.b)
    }
    const chunks=Math.max(1,Math.ceil(length/215)),len=length/chunks
    for(let chunk=0;chunk<chunks;chunk++){
      const batch=cityBatch()
      const {block}=batch
      let from=chunk*len,to=from+len
      if(shore==='tower')broadcastTower(batch,beacon)
      else{
        if(shore==='west'&&from<=337&&to>337)station(batch,rand)
        block((from+to)*.5,-10,-depth/2,len,5.3,depth,bone,concrete,steel)
        block((from+to)*.5,ground,-.77,len,.66,1.54,ballast)
        for(let i=from+9;i<to;i+=32){
          block(i,ground-1.95,.29,.59,2.42,.62,steel)
          block(i,ground,-2.12,.22,5.5,.22,steel)
          block(i,ground+5.5,-1.86,.7,.2,.96,steel)
          beacon(i,ground+5.72,-1.3,amber)
        }
        if(shore==='island'&&from<=281&&to>281){headland(batch,281,-31,rand,beacon);stats.towers++}
        const rows=Math.floor(depth/46)
        const span=(depth-7)/rows
        for(let row=0;row<rows;row++){
          for(let u=from+4;u<to-18;){
            const w=Math.min(to-u-3,18+rand()*29)
            const d=18+rand()*(span-24)
            const px=u+w/2,pz=-7-span*(row+.5)+rand()*2-.96
            const worldX=px+x
            u+=w+4.6+rand()*9
            if(shore==='north'&&Math.abs(worldX-42)<39+w/2&&pz>-111)continue
            if(shore==='north'&&worldX+w/2>-178&&worldX-w/2<9&&pz>-135)continue
            if(shore==='west'&&Math.abs(px-337)<12+w/2&&row<3)continue
            if(shore==='island'&&row===0&&Math.abs(px-281)<51+w*.5)continue
            const sunGap=shore==='north'&&worldX>94&&worldX<273-.35*pz
            const tower=!sunGap&&row>0&&rand()<(row===1?.24:.44)
            let h=tower?68+rand()*92:14+rand()*(row?41:23)
            if(sunGap)h=10+rand()*13
            if(shore==='island'&&Math.abs(px-281)<80)h=Math.min(h,28+rand()*27)
            // Continue the solar corridor to the last block of the skyline.
            // Give its roof plant and aerials headroom below the sunset.
            if(shore==='north'&&pz< -155&&Math.abs(worldX-(186-z-pz)*.53)<w*.5+11)
              h=Math.min(h,(186-z-pz)*.18-27)
            if(shore==='north'&&worldX>-156&&worldX<106)h=Math.min(h,42+rand()*22)
            if(h>62){
              highrise(batch,px,pz,w,d,h,rand,beacon,row)
              stats.towers++
            }else{
              midrise(batch,px,pz,w,d,h,rand,beacon,row,shore)
              stats.blocks++
            }
          }
        }
      }
      const mesh=batch.mesh(material)
      mesh.name='Skyline / '+shore+' / '+chunk
      if(shore==='island')mesh.userData.facadeSpacing=2.65
      mesh.position.set(x,0,z);mesh.rotation.y=rotation
      districts.add(mesh)
    }
  }
  districts.add(navigationLights(lights,colors))
  districts.userData=stats
  if(maps.cityLight)cityAtlas.value=facadeLight(districts,maps.cityLight)
  return districts
}
