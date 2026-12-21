import * as T from 'three'
import {seeded} from './structure.js'
import {sole} from './pursuit.js'
import {surfaceAt} from './stride.js'
import {seaLevel} from './tug.js'

// Ray from the pad centre to the outside of the last toe it crosses.
// Eject chips from the broken perimeter instead of through the ankle.
function radius(u,v){
  let far=0
  for(const [x,y,a,b] of sole){
    const l=(u/a)**2+(v/b)**2
    const m=u*x/(a*a)+v*y/(b*b),n=(x/a)**2+(y/b)**2-1
    const d=m*m-l*n
    if(d>=0)far=Math.max(far,(m+Math.sqrt(d))/l)
  }
  return far
}
function shale(){
  const ring=[[-.49,-.28],[-.38,.45],[.17,.48],[.52,.014],[.35,-.41],[-.12,-.5]]
  const vertices=[],colours=[]
  const crown=ring.map(([x,z],i)=>[x*.82,.25+.105*Math.sin(i*8.3)+x*.27,z*.87])
  const base=ring.map(([x,z])=>[x,-.44,z])
  function facet(a,b,c,f){
    vertices.push(...a,...b,...c)
    for(const p of [a,b,c]){
      const value=f*(.77+.42*p[1])
      colours.push(value,value*.955,value*.9)
    }
  }
  for(let i=0;i<ring.length;i++){
    const k=(i+1)%ring.length
    facet(crown[i],crown[k],[.14,.49,-.11],.8+i*.09)
    facet(base[k],base[i],[0,-.44,0],.36)
    facet(base[i],base[k],crown[k],1.21)
    facet(base[i],crown[k],crown[i],1.03)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  g.computeVertexNormals()
  return g
}
const up=new T.Vector3(0,1,0),p=new T.Vector3(),q=new T.Quaternion(),spin=new T.Quaternion()
const scale=new T.Vector3(),m=new T.Matrix4()
const gravity=22
function eject(track,hit,count){
  const rand=seeded(Math.round(hit.x*3211+hit.z*7561))
  const pier=hit.base<0,fragments=[]
  for(let i=0;i<count;i++){
    const theta=rand()*Math.PI*2,u=Math.cos(theta),v=Math.sin(theta)
    const r=radius(u,v)*(.86+.22*rand())
    const nx=u*hit.side*hit.c-v*hit.s,nz=-u*hit.side*hit.s-v*hit.c
    const x=hit.x+nx*r,z=hit.z+nz*r
    if(surfaceAt(track,x,z)!==hit.base)continue
    const force=rand(),big=pier?1.22:.52
    const size=big*(.14+.91*(1-force)**2)*(.75+.63*rand())
    const speed=(1.4+7.7*force+rand()*3.1)*(hit.stomp?1.3:1)
    const h=hit.base+(pier?.12+rand()*.54:.045)
    const vy=(1.5+rand()*6.56)*(pier?1.42:1)
    const duration=2*vy/gravity
    const dx=nx*speed*duration,dz=nz*speed*duration
    const bottom=surfaceAt(track,x+dx,z+dz)
    const wet=bottom<hit.base
    const thickness=size*(.15+.4*rand())
    const stone=new T.Color().setScalar((pier?.18:.078)*(.55+rand()*1.84))
    const axis=new T.Vector3(rand()-.5,rand()-.5,rand()-.5).normalize()
    fragments.push({x,h,z,dx,dz,vy,duration,wet,size,thickness,width:size*(.45+.56*rand()),bottom,
      stone,axis,delay:.065*rand(),turn:1.6+rand()*8.6,angle:rand()*6.283})
  }
  return fragments
}

// A bounded instancer for tumbling stone. Impact velocity, gravity, bounce
// and resting orientation are functions of contact age, including on seeks.
export function spall(scene,track,small){
  const per=small?32:72,keep=small?7:13
  const material=new T.MeshStandardMaterial({name:'Broken asphalt / aggregate',
    roughness:.94,metalness:.028,envMapIntensity:.21,vertexColors:true})
  const mesh=new T.InstancedMesh(shale(),material,per*keep)
  mesh.name='Footfalls / aggregate'
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=mesh.visible=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
  const cache=new WeakMap()
  return (hits,count,now,car)=>{
    let used=0,groups=0
    for(let i=count-1;i>=0&&groups<keep;i--){
      const hit=hits[i]
      if(hit.base===seaLevel||now<hit.time)continue
      if(car&&(hit.x-car.x)**2+(hit.z-car.z)**2>360**2)continue
      if(!cache.has(hit))cache.set(hit,eject(track,hit,per))
      groups++
      for(const chip of cache.get(hit)){
        const t=now-hit.time-chip.delay
        if(t<0)continue
        const {x,z,h,vy,duration,thickness,dx,dz,wet}=chip
        const after=t-duration,f=Math.min(1,t/duration)
        const rebound=wet?0:Math.max(0,after*(vy*.21-.5*gravity*after))
        let y=h+vy*t-.5*gravity*t*t
        if(!wet)y=t<duration?y+(chip.bottom-h)*f*f:chip.bottom+rebound
        if(y<seaLevel-.72)continue
        const slide=f*(1.29-.29*f)
        p.set(x+dx*slide,y+thickness*.4,z+dz*slide)
        q.setFromAxisAngle(up,chip.angle+f*1.3)
        q.multiply(spin.setFromAxisAngle(chip.axis,(f-1)*chip.turn+rebound*.85))
        scale.set(chip.size,thickness,chip.width)
        mesh.setMatrixAt(used,m.compose(p,q,scale))
        mesh.setColorAt(used++,chip.stone)
      }
    }
    mesh.count=used
    mesh.visible=used>0
    if(used){
      mesh.instanceMatrix.needsUpdate=true
      mesh.instanceColor.needsUpdate=true
    }
  }
}
