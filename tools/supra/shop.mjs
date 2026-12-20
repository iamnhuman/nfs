// Small, offline surface modeller for the GT500. Coordinates are never
// rescaled by a parent. Physics, ray baking and the runtime use the same mesh.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const {cos,sin,PI,abs,sqrt}=Math,tau=PI*2
export const {lerp:mix,clamp,smoothstep:smooth}=T.MathUtils
export const v=(x,y,z)=>new T.Vector3(x,y,z)
export const X=v(1,0,0),Y=v(0,1,0),Z=v(0,0,1),sides=[-1,1]
export const times=(n,create)=>Array.from({length:n},(_,i)=>create(i))
export const levels=(min,max,n)=>times(n+1,i=>mix(min,max,i/n))
export const gauss=(x,w)=>Math.exp(-((x/w)**2))
export const parts=[],nodes=new Map(),materials=new Map(),images=new Map()
export function material(name,hex,rough=.48,metal=0,map=null,emission=0,glass=false){
  const m={name,color:new T.Color(hex),rough,metal,map,emission,glass}
  materials.set(name,m)
  return m
}
export function joint(name,location,tilt=0,parent=null){
  const o={name,location,tilt,parent}
  nodes.set(name,o)
  return o
}

// Shape-preserving Hermite interpolation. Use harmonic slopes at interior
// stations so a flat deck never overshoots at the shoulder of a wheel arch.
export function fair(rows){
  const N=rows.length
  const diff=(i,j)=>(rows[i+1][j]-rows[i][j])/(rows[i+1][0]-rows[i][0])
  const slopes=rows.map((r,i)=>r.map((_,k)=>{
    if(i===0||i===N-1)return diff(i===0?0:i-1,k)
    const a=diff(i-1,k),b=diff(i,k)
    return a*b>0?2*a*b/(a+b):0
  }))
  return (x,j=1)=>{
    let i=0
    while(i<N-2&&x>rows[i+1][0])i++
    const a=rows[i],b=rows[i+1],d=b[0]-a[0],u=clamp((x-a[0])/d,0,1)
    return mix(a[j],b[j],u*u*(3-2*u))+d*u*(1-u)*((1-u)*slopes[i][j]-u*slopes[i+1][j])
  }
}

// Each part is a draw call. Build the fillets, trim, fasteners, etc. with
// independent vertex normals, then batch them into the corresponding finish.
class Part{
  constructor(name,mat,parent){
    this.name=name;this.mat=mat;this.parent=parent
    this.pos=[];this.norm=[];this.uv=[];this.index=[]
    parts.push(this)
  }
  add(pos,index,norm,uv){
    if(this.pos.length/3+pos.length/3>65000){
      this.more??=new Part(this.name+'_more',this.mat,this.parent)
      this.more.add(pos,index,norm,uv)
      return
    }
    const base=this.pos.length/3
    if(!norm){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      g.setIndex(index)
      g.computeVertexNormals()
      norm=g.attributes.normal.array
    }
    for(let i=0;i<pos.length;i+=3){
      this.pos.push(pos[i],pos[i+1],pos[i+2])
      this.norm.push(norm[i],norm[i+1],norm[i+2])
      const k=i/3*2
      this.uv.push(uv?.[k]??.001,uv?.[k+1]??.001)
    }
    for(const id of index)this.index.push(id+base)
  }
}
export const part=(...args)=>new Part(...args)

// Tessellate a patch with optional analytic normals. Orient it by a reference
// normal at its centre, or supply an explicit winding for closed sections.
export function patch(to,U,V,point,out=Y,tex=null,normal=null,loop=0){
  const us=typeof U==='number'?levels(0,1,U):U
  const vs=typeof V==='number'?levels(0,1,V):V
  const w=us.length-(loop&1?1:0),h=vs.length-(loop&2?1:0)
  const pos=[],index=[],norm=normal?[]:null,uv=[]
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const u=us[i],v=vs[j],p=point(u,v,i,j)
    if(!Number.isFinite(p.x+p.y+p.z))throw Error('Bad vertex '+to.name+' at '+u+' '+v)
    pos.push(p.x,p.y,p.z)
    if(tex)uv.push(...tex(u,v,p))
    if(normal){
      const n=normal(u,v,p).normalize()
      norm.push(n.x,n.y,n.z)
    }
  }
  const rev=typeof out==='number'?out<0:(()=>{
    const i=Math.floor((w-1)/2),j=Math.floor((h-1)/2),a=3*(j*w+i)
    const p=v().fromArray(pos,a)
    return v().fromArray(pos,a+3).sub(p).cross(v().fromArray(pos,a+3*w).sub(p)).dot(out)<0
  })()
  for(let j=0;j<vs.length-1;j++)for(let i=0;i<us.length-1;i++){
    const a=j*w+i,b=j*w+(i+1)%w,c=(j+1)%h*w+i,d=(j+1)%h*w+(i+1)%w
    if(rev)index.push(a,c,b,b,c,d)
    else index.push(a,b,c,b,d,c)
  }
  to.add(pos,index,norm,uv)
}
export function basis(axis,reference){
  const n=axis.clone().normalize()
  const a=(reference|| (abs(n.y)<.95?Y:Z)).clone()
  a.addScaledVector(n,-n.dot(a)).normalize()
  return [a,v().crossVectors(n,a),n]
}
// A cross section is [axial distance, radius] with the outside running
// towards the positive end of the axis. Close a lathe by repeating the lip.
export function lathe(to,center,axis,section,n=48,tex=null){
  const [a,b,c]=basis(axis)
  patch(to,n,section.length-1,(u,vv,i,j)=>{
    const [d,r]=section[j]
    return center.clone().addScaledVector(c,d).addScaledVector(a,cos(tau*u)*r).addScaledVector(b,sin(tau*u)*r)
  },1,tex,null,tex?0:1)
}
export function tube(to,start,end,r,n=12,rolled=false){
  const axis=end.clone().sub(start),d=axis.length()
  const k=Math.min(r*.19,d*.24)
  lathe(to,start,axis,rolled?
    [[0,.00008],[0,r-k],[k*.26,r-k*.18],[k,r],[d-k,r],[d-k*.26,r-k*.18],[d,r-k],[d,.00008]]:
    [[0,r],[d,r]],n)
}

export function hose(to,path,r,n=8,steps=0,closed=false){
  const curve=steps?new T.CatmullRomCurve3(path,closed):null
  const centers=curve?times(steps+(closed?0:1),i=>curve.getPoint(i/steps)):path
  const l=centers.length
  let a
  const frames=centers.map((p,i)=>{
    const prev=centers[(i|| (closed?l:1))-1],next=centers[i+1]||centers[closed?0:i]
    const [e,b]=basis(next.clone().sub(prev),a)
    a=e
    return [e,b]
  })
  patch(to,n,l-1+Number(closed),(u,vv,i,j)=>{
    const f=frames[j],rad=typeof r==='number'?r:r(vv)
    return centers[j].clone().addScaledVector(f[0],cos(u*tau)*rad).addScaledVector(f[1],sin(u*tau)*rad)
  },1,null,null,closed?3:1)
}
export function billet(to,center,dimensions,bevel=.003,rot=null,n=2){
  const d=dimensions,geometry=new RoundedBoxGeometry(d[0],d[1],d[2],n,bevel)
  if(rot)geometry.applyQuaternion(rot.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(...rot)))
  geometry.translate(...center.toArray())
  // This geometry is non-indexed. Retain only unique corners with matching
  // shading normals and strip the degenerate triangles at the eight poles.
  const {position:P,normal:N}=geometry.attributes,used=new Map(),idx=[],pos=[],norm=[]
  for(let i=0;i<P.count;i++){
    const p=v().fromBufferAttribute(P,i),normal=v().fromBufferAttribute(N,i)
    const id=[...p.toArray(),...normal.toArray()].map(c=>Math.round(c*1e6)).join('/')
    if(!used.has(id)){
      used.set(id,used.size);pos.push(...p.toArray());norm.push(...normal.toArray())
    }
    idx.push(used.get(id))
  }
  to.add(pos,idx,norm)
}
// Extruded arbitrary planar outlines for plates, vanes and wing endplates.
export function plate(to,shape,origin,axis0,axis1,thickness,bevel=.001){
  const a=axis0.clone().normalize(),b=axis1.clone().normalize(),c=v().crossVectors(a,b)
  const p=new T.Shape(shape.map(([x,y])=>new T.Vector2(x,y)))
  const geo=new T.ExtrudeGeometry(p,{depth:Math.max(.00001,thickness-2*bevel),steps:1,
    bevelEnabled:bevel>0,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel})
  geo.translate(0,0,-thickness/2+bevel)
  geo.applyMatrix4(new T.Matrix4().makeBasis(a,b,c).setPosition(origin))
  const g=geo.attributes
  to.add(g.position.array,times(g.position.count,i=>i),g.normal.array)
}
