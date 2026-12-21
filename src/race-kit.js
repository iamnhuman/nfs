import * as T from 'three'
import {glassPoint} from './windscreen.js'

// The single centre-mounted GT sweep has its own travel. Pivots and
// distances are in the same raked coordinate system as the rain shader.
export const blade={s:.051,from:.087,to:.602,arc:1.384}
export function racePoint(p,r,angle,h=0){
  return glassPoint(p,Math.sin(angle)*r,blade.s+Math.cos(angle)*r,h)
}

// One draw for the rubber extrusion, its articulated shoe, the drive arm
// and the roof radios. The parked and moving poses use the same linkage.
export function raceKit(parent){
  const coords=[],colors=[],indices=[],moving=[]
  const finish=new T.MeshStandardMaterial({vertexColors:true,metalness:.38,roughness:.42})
  const rubber=new T.Color(0x101317),paint=new T.Color(0x22252b),steel=new T.Color(0x868987)
  const z=Math.sqrt(.75),p=new T.Vector3()
  function rings(n,count,generate){
    const start=coords.length/3
    for(let i=0;i<count;i++)for(let j=0;j<n;j++){
      const theta=2*Math.PI*j/n
      const color=generate(i,Math.sin(theta),Math.cos(theta))
      colors.push(color.r,color.g,color.b)
      if(!i)continue
      const a=start+n*(i-1)+j,b=start+n*(i-1)+(j+1)%n
      indices.push(a,b,b+n,a,b+n,a+n)
    }
  }
  // The long narrow aerial and the shorter data link screw into separate
  // rubber isolators. Their seats follow the double bubble of the roof.
  for(const [x,y,d,height] of [[-.128,1.142,.294,.144],[.108,1.137,.438,.093]]){
    const profile=[[-.005,.015],[.003,.016],[.005,.014],[.006,.01],[.009,.009],
      [.011,.009],[.012,.006],[.044,.0047],[.047,.0029],[height-.003,.00196],[height,.001],[height,0]]
    rings(12,profile.length,(i,s,c)=>{
      const [h,r]=profile[i]
      coords.push(x+r*s,y+h,d+r*c+.038*h)
      return i===4||i===5?steel:i<4?rubber:paint
    })
  }
  const link=(profile,color)=>{
    rings(10,profile.length,(i,s,c)=>{
      const [r,h,w,t=w]=profile[i]
      moving.push({at:coords.length,r,h:h+t*c,side:-w*s})
      coords.push(0,0,0)
      return color
    })
  }
  const {from,to}=blade
  link(Array.from({length:25},(_,i)=>[from+(to-from)*i/24,.007,i===0||i===24?.002:.0068,.005]),rubber)
  link([[.158,.009,.003],[.177,.016,.004],[.263,.019,.004],[.32,.021,.005],
    [.379,.021,.005],[.493,.014,.004],[.516,.008,.002]],paint)
  link([[.003,.013,.013],[.022,.022,.014],[.093,.031,.011],[.211,.033,.006],
    [.317,.031,.006],[.35,.026,.005]],paint)
  link([[.312,.022,0],[.314,.022,.011],[.351,.025,.01],[.356,.024,.002]],rubber)
  link([[.331,.034,.002],[.334,.035,.004],[.338,.035,.003]],steel)
  const geometry=new T.BufferGeometry()
  const position=new T.Float32BufferAttribute(coords,3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',position)
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.98,-.2),1.11)
  const mesh=new T.Mesh(geometry,finish)
  mesh.name='Race radio and centre wiper'
  parent.add(mesh)
  let last
  function sweep(phase,wet){
    const angle=wet?blade.arc*Math.sin(phase):0
    if(last===angle)return
    last=angle
    const x=Math.cos(angle),y=Math.sin(angle)
    for(const {at,r,h,side} of moving){
      racePoint(p,r,angle,h)
      position.setXYZ(at/3,p.x+x*side,p.y-.5*y*side,p.z-z*y*side)
    }
    position.needsUpdate=true
    geometry.computeVertexNormals()
  }
  sweep(0,false)
  return {sweep,dispose(){mesh.removeFromParent();geometry.dispose();finish.dispose()}}
}
