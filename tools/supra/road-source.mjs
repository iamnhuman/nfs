// Build input: the unchanged CC BY GLBs used for the Astra orbital scene.
// Keep the authored bodies and their handedness, and move only the rolling
// assemblies onto the simulation pivots. All coordinates below are metres.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {Box3,Matrix3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {classic,donor,body,axle,seat,spec} from './road-profile.mjs'
import {v,X,PI,abs,part,material,joint,images} from './shop.mjs'
import {paint,lacquer,trim,carbon,metal,steel,glass,red,amber,pearl,dipped,tailLight,stop,backup,fog,shade} from './road-materials.mjs'
import {panelNormals,noseNormals} from './panel-normals.mjs'
import {editionWheel} from './edition-wheel.mjs'

const create=(name,id,...args)=>part(name,material(id,...args))
const resin=create('Intake_Screens','MouldedABS',0x292d32,.394,.18)
const redCap=create('Mirror_Caps','Carmine',0xc30d1c,.218,.415)
const binnacle=create('Interior_Housing','Polarizer',0x080b0f,.593,.018)
const alcantara=create('Interior_Ultrasuede','Ultrasuede',0x292a31,.89)
const leather=create('Interior_Leather','Interior',0x202127,.677)
const stitch=create('Interior_Piping','Stitch',classic?0x616268:0xa81821,.69)
const deep=create('Interior_Carpet','Fabric',0x131419,.964)
const mirror=create('Mirror_Glass','Silvering',0x778891,.072,.952)
const running=create('Head_Guides','DaylightLED',0xe1edfd,.134,.21,null,.91)
const amberGlass=create('Front_Outboard','TurnGlass',0xe98a35,.202,.361)
const components=new Map()
const steering=joint('SteeringWheel',v(...seat.steering).sub(v(0,spec.ride??0,0)),seat.tilt)
const wheel=material('TireMaterial',0x202126,.716,.012)
const compound=classic?null:material('Compound',0xfafafa,.736,.01,'Road markings')
const alloy=material('RimMaterial',0x24262a,.347,.66)
const cut=material('DiamondCut',0x474a4f,.263,.76)
const brake=material('CastIron',0x777874,.451,.793)
const shoe=material('Caliper',0xb8070c,.28,.337)
const hubs=new Map()

function attach(parent,finish){
  const key=parent.name+'_'+finish.name+'_0'
  if(!components.has(key))components.set(key,part(key,finish,parent))
  return components.get(key)
}
function sourceImage(input,slot){
  const texture=input.doc.textures[slot]
  if(!texture)throw Error('Unknown road car map '+slot)
  const id='Cabin '+slot
  if(!images.has(id)){
    const image=input.doc.images[texture.source],view=input.doc.bufferViews[image.bufferView]
    const start=input.start+(view.byteOffset??0)
    if(image.mimeType!=='image/png')throw Error('Unexpected map '+image.mimeType)
    images.set(id,input.buf.subarray(start,start+view.byteLength))
  }
  return id
}
function textures(input){
  const tex=(n,idx,color=0xffffff,r=.544,m=.03)=>create('Interior_'+n,n,color,r,m,sourceImage(input,idx))
  return classic?{
    gauges:tex('Dials',1),keys:tex('Switches',6,0xdedbd7),labels:tex('Labels',9,0xbbb7b5),
    trim:tex('Weave',0,0x787a7f,.349,.25)
  }:{
    keys:tex('Switches',1,0xf2f5fa,.287,.25),display:tex('Infotainment',3),panel:tex('Dials',4)
  }
}
function fit90(o,i,c,maps){
  if(i===45||i===46){
    const front=c.z<0,side=Math.sign(c.x)
    const id=(front?'F':'R')+(side<0?'L':'R')+'_Caliper'
    if(!hubs.has(id))hubs.set(id,joint(id,v(side*axle.halfTrack,front?axle.frontRadius:axle.radius,front?axle.front:axle.rear)))
    return attach(hubs.get(id),shoe)
  }
  if(i===35||i===36){
    if(c.y<.168)return trim
    if(c.z< -1.761&&c.y>.218&&c.y<.404&&abs(c.x)<.714)return resin
  }
  if(i===54)return trim // original projector buckets sit behind the six emitters
  if(i===62||i===50&&c.z< -1.5||i===50&&c.z>1.3&&c.z<2.0&&c.y<.45)return deep
  if(i===50&&abs(c.x)>.756&&c.y>.812&&abs(c.z)<.283)return mirror
  if(i===48)return stop
  if(i===47&&c.y<.46)return fog
  if(i===47&&c.y>.65)return stop
  if(i===69||i===68)return c.y>.76?pearl:amberGlass
  if(i===77||i===78){
    if(c.y>.875&&abs(c.x)>.767)return redCap
  }
  if(i===67&&c.x>.22)return binnacle
  if(i===15&&c.z<-.03)return maps.keys
  const mat={
    A90Paint:paint,Alcantara:alcantara,Badges:maps.keys,PianoBlack:lacquer,
    BlackMatt:trim,Carpet:deep,Chrome:metal,GrayChrome:steel,HeadLED:running,
    Leather:leather,BrushedAlloy:metal,Monitor:maps.display,RearReflector:red,
    Screen:maps.panel,Suspension:carbon,Window:glass,AmberLens:amberGlass,
    TailLED:tailLight,Lens:shade,SmokedLens:shade,Projector:dipped
  }[o.material.name]
  return i>=14&&i<=22?attach(steering,mat.mat):mat
}

const ignore80=new Set([
  0,1,2,3,4,102,103, // duplicate fasteners and suspension for the old wheel package
  19,20,21,22,23,24,25, // unused 1:30 duplicate cabin under the tunnel
  32, // Varis wing, replaced by the rounded one-piece arch
  36,37,38,98,100, // replaced bumper lenses and fender indicators
  41,43,44,45,46, // accessory projectors inside the original black housing
  109,110,111,112,113,114, // duplicate inserts and static gauge needles
  134,135,137 // aftermarket crossed lamps and inlet lettering
])
function fit80(o,i,c,maps){
  if(i===6)return binnacle
  if(i===115)return maps.gauges
  if(i===76||i===77)return stop
  if(i===47)return abs(c.x)<.324?pearl:abs(c.x)>.536?amber:red
  if(i===50)return tailLight
  if(i===51)return backup
  if(i===52)return amber
  if(i===54||i===53)return steel
  if(i===55)return carbon
  if(i===48||i===136||i===133)return shade
  if(i===7||i===61||i===82)return leather
  if(i===58)return trim
  if(i===57)return trim
  if(i===116||i===117||i===60)return i===116?maps.labels:maps.keys
  const mat={
    esta80:paint,esta80_carbon:maps.trim,esta80_glass:glass,esta80_glass_dark:lacquer,
    esta80_glass_clear:shade,esta80_rubber:trim,esta80_black2:trim,esta80_plastic:trim,
    esta80_chrome:metal,esta80_taillight:red,esta80_boot:deep,esta80_mats:deep,
    esta80_interior:leather,esta80_seats:alcantara,esta80_backface:deep,
    esta80_nobumper:carbon,esta80_coupe:carbon,RRpbrChrome:metal,RRpbrMatteBlack:trim,
    RRpbrGlossBlack:lacquer,mirror,sdd_leather:leather,sdd_stitch:stitch,
    sdd_mesh:steel,headlight_matte:trim,'.002':steel,'.003':trim,'.004':deep
  }[o.material.name]
  return i>=28&&i<=31?attach(steering,mat.mat):mat
}

// The A80 donor frame includes stationary wheel tubs for a different
// wheel and suspension package. Only retire panels inside the new
// liners. Leave the exterior fender roll and all glass intact.
function insideTub(p){
  const front=p.z<0
  const hub=front?axle.front:axle.rear
  const x=abs(p.x)
  return x>(front?.388:.534)&&x<.797&&
    Math.hypot(Math.max(0,p.y-axle.radius),p.z-hub)<axle.radius+.066
}

// A material can span both front wheels and part of the scenery-facing
// cabin. Partition by complete triangles, never slice a panel in half.
function copyMesh(o,index,scale,maps){
  const g=o.geometry,vertices=g.attributes.position,ns=g.attributes.normal,uv=g.attributes.uv
  const transform=new Matrix3().getNormalMatrix(o.matrixWorld)
  const batches=new Map(),points=[],normals=[],seen=new Set(),keys=[],locations=new Map()
  for(let i=0;i<vertices.count;i++){
    const p=v().fromBufferAttribute(vertices,i).applyMatrix4(o.matrixWorld)
    p.y-=donor.ground;p.z-=donor.originZ;p.multiplyScalar(scale)
    points.push(p)
    const key=p.toArray().join(',')
    if(!locations.has(key))locations.set(key,locations.size)
    keys.push(locations.get(key))
    normals.push(v().fromBufferAttribute(ns,i).applyNormalMatrix(transform))
  }
  const c=v()
  for(let i=0;i<g.index.count;i+=3){
    const a=g.index.getX(i),b=g.index.getX(i+1),d=g.index.getX(i+2)
    const signature=[keys[a],keys[b],keys[d]].sort((a,b)=>a-b).join(',')
    if(seen.has(signature))continue
    seen.add(signature)
    c.copy(points[a]).add(points[b]).add(points[d]).multiplyScalar(1/3)
    // Keep the single moulded upper flange and its vertical corner fins.
    // Remove only the buried returns and detached triangles originally
    // belonging to the old, deeper splitter. Input order is hash-checked.
    if(!classic){
      if(index===30&&c.z< -1.56&&c.y<.202)continue
      if(index===36&&c.z< -1.6&&c.y<.19)continue
      if(index===35&&i>=7368*3&&i<7401*3)continue
    }
    if(classic&&index===101&&(insideTub(points[a])||insideTub(points[b])||insideTub(points[d])))continue
    const to=(classic?fit80:fit90)(o,index,c,maps)
    if(!to)throw Error('Unassigned material on '+o.name+' #'+index)
    if(!batches.has(to))batches.set(to,[])
    batches.get(to).push(a,b,d)
  }
  for(const [to,tris] of batches){
    const coat=to===paint||to===redCap,hard=to===glass||to===shade||coat&&!classic
    const {remap,norm,ids}=hard||coat?panelNormals(points,normals,tris,hard,coat):compact(tris,normals)
    if(!classic&&to===paint)noseNormals(points,{ids,norm,remap},spec.ride)
    const coords=[],normal=[],tex=[]
    const hub=to.parent&&to.parent!==steering
    for(let i=0;i<remap.length;i++){
      const j=remap[i],p=points[j].clone(),n=norm[i]
      if(to===mirror&&abs(p.x)>.76&&abs(n.z)>.765){
        // A slight optical crown on the exterior silvering breaks up the
        // reflected horizon. Retain the glass boundary and housing.
        const offset=v(p.x-Math.sign(p.x)*(classic?.91:.861),p.y-(classic?.939:.912),0)
        n.addScaledVector(offset,Math.sign(n.z)*.935).normalize()
      }
      if(hub){
        const right=to.parent.location.x>0,front=to.parent.location.z<0
        p.x-=(right?1:-1)*(front?.723949:.737659)
        p.y-=front?.315463:.314674
        p.z-=front?-1.234817:1.234817
      }else if(to.parent===steering){
        p.sub(steering.location).applyAxisAngle(X,-seat.tilt)
        n.applyAxisAngle(X,-seat.tilt)
      }
      coords.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z)
      if(to.mat.map&&uv)tex.push(uv.getX(j),uv.getY(j))
    }
    if(classic&&index===35&&to===paint)twoTone(coords,ids,normal,i=>coords[3*i+1]-.237)
    else if(!classic&&index===80&&to===paint)twoTone(coords,ids,normal,i=>{
      const [x,y,z]=[coords[i*3],coords[i*3+1],coords[i*3+2]]
      return Math.max(2.011-.86*x*x-z,.903-.31*x*x-y,abs(x)-.44)
    })
    else to.add(coords,ids,normal,tex)
  }
}
// Split at the Mk4 bumper seam or the A90 ducktail. Only edges crossed by
// the paint boundary gain vertices. Each new point lies on the source edge.
function twoTone(coords,ids,normals,boundary){
  for(const [finish,sign] of [[paint,1],[lacquer,-1]]){
    const pos=[],norm=[],index=[],used=new Map()
    function corner(a,b=a){
      const key=a===b?a:Math.min(a,b)+'/'+Math.max(a,b)
      if(used.has(key))return used.get(key)
      const t=a===b?0:boundary(a)/(boundary(a)-boundary(b))
      const p=v().fromArray(coords,a*3).lerp(v().fromArray(coords,b*3),t)
      const n=v().fromArray(normals,a*3).lerp(v().fromArray(normals,b*3),t).normalize()
      const i=pos.length/3
      used.set(key,i);pos.push(...p.toArray());norm.push(...n.toArray())
      return i
    }
    for(let i=0;i<ids.length;i+=3){
      const polygon=[]
      for(let j=0;j<3;j++){
        const a=ids[i+j],b=ids[i+(j+1)%3]
        if(boundary(a)*sign>=0)polygon.push(corner(a))
        if(boundary(a)*boundary(b)<0)polygon.push(corner(a,b))
      }
      for(let j=2;j<polygon.length;j++)index.push(polygon[0],polygon[j-1],polygon[j])
    }
    finish.add(pos,index,norm)
  }
}
function compact(tris,normals){
  const order=new Map(),remap=[],norm=[]
  const ids=tris.map(k=>{
    if(!order.has(k)){
      norm.push(normals[k].clone());order.set(k,remap.push(k)-1)
    }
    return order.get(k)
  })
  return {ids,remap,norm}
}
export async function transplant(){
  const buf=readFileSync('art/cars/'+spec.id+'.glb')
  if(createHash('sha256').update(buf).digest('hex')!==donor.key)throw Error('Different source. Review the material and joint mapping first.')
  const jsonLength=buf.readUInt32LE(12)
  const doc=JSON.parse(buf.subarray(20,20+jsonLength))
  const maps=textures({buf,doc,start:28+jsonLength})
  if(classic)maps.keys.mat.mask=.39
  globalThis.self=globalThis
  globalThis.createImageBitmap=async()=>({width:1,height:1})
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(buf).buffer,'')
  scene.rotation.y=PI;scene.updateMatrixWorld(true)
  const bounds=new Box3().setFromObject(scene,true)
  const scale=body.length/(bounds.max.z-bounds.min.z)
  let i=0
  scene.traverse(o=>{
    if(!o.isMesh)return
    const id=i++
    if(classic&&(ignore80.has(id)||/^(esta80_wheel_|wheel_pl|3_Wheel)/.test(o.name)))return
    if(!classic&&(id===29||id===65||id<=13))return
    copyMesh(o,id,scale,maps)
  })
  if(!classic)for(const [id,caliper] of hubs){
    const hub=joint(id.replace('_Caliper','_Wheel'),caliper.location.clone())
    editionWheel(Math.sign(hub.location.x),hub.location.z<0,{
      spider:attach(hub,alloy),cut:attach(hub,cut),rotor:attach(hub,brake),
      bright:attach(hub,metal.mat),tyre:attach(hub,wheel),sidewall:attach(hub,compound)
    })
  }
  return {...doc.asset.extras,scale,ride:spec.ride??0,changes:'Bayside GT: uniform scale, corrected normals, material and lamp splits, new trim, cabin and wheel rig, visibility bake.'}
}
