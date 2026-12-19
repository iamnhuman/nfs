import * as T from 'three'

// The source connects the face of a panel and its tiny folded return with
// shared vertices. Their smooth normals can lean nearly sideways at a seam.
// Give broad faces preference over the return, with an angular crease guard.
function paintNormals(g){
  const pos=g.attributes.position,normal=g.attributes.normal
  const index=g.index.array
  const verts=Array.from({length:pos.count},(_,i)=>new T.Vector3().fromBufferAttribute(pos,i))
  const around=verts.map(()=>[]),graph=verts.map(()=>new Set())
  const e1=new T.Vector3(),e2=new T.Vector3()
  for(let k=0;k<index.length;k+=3){
    const a=index[k],b=index[k+1],c=index[k+2]
    const face=new T.Vector3().crossVectors(e1.subVectors(verts[b],verts[a]),e2.subVectors(verts[c],verts[a]))
    const area=face.length()
    if(!area)continue
    face.multiplyScalar(1/area)
    for(let j=0;j<3;j++){
      const i=index[k+j],m=index[k+(j+1)%3],n=index[k+(j+2)%3]
      e1.subVectors(verts[m],verts[i]);e2.subVectors(verts[n],verts[i])
      const angle=Math.atan2(area,e1.dot(e2))
      around[i].push({face,weight:Math.sqrt(area)*angle})
      graph[i].add(m);graph[i].add(n)
    }
  }
  const normals=around.map((ring,i)=>{
    if(!ring.length)return new T.Vector3().fromBufferAttribute(normal,i).normalize()
    const dominant=ring.reduce((best,f)=>f.weight>best.weight?f:best)
    const sum=new T.Vector3()
    for(const {face,weight} of ring){
      const cos=dominant.face.dot(face)
      if(cos>.87)sum.addScaledVector(face,weight*T.MathUtils.smoothstep(cos,.87,.99))
    }
    return sum.normalize()
  })
  const out=new T.Float32BufferAttribute(new Float32Array(normals.length*3),3)
  for(let i=0;i<normals.length;i++){
    const n=normals[i],sum=n.clone()
    for(const j of graph[i]){
      const weight=T.MathUtils.smoothstep(n.dot(normals[j]),.977,.9999)
      sum.addScaledVector(normals[j],weight*.51)
    }
    sum.normalize()
    out.setXYZ(i,sum.x,sum.y,sum.z)
  }
  g.setAttribute('normal',out)
}

// Fit one smooth sheet to each connected pane in the assembled car. This
// prevents a black gasket or a 1 mm edge from reflecting a ceiling strip
// halfway across the window. Geometry, UV coordinates and index lists stay
// identical for the primary and secondary camera passes.
function fit(points){
  const cols=6
  const mat=Array.from({length:cols},()=>new Float64Array(cols+1))
  for(const [x,y,z] of points){
    const row=[1,x,y,x*x,x*y,y*y,z]
    for(let i=0;i<cols;i++)for(let j=0;j<=cols;j++)mat[i][j]+=row[i]*row[j]
  }
  for(let i=0;i<cols;i++){
    mat[i][i]+=1e-8
    const pivot=mat[i][i]
    for(let j=i;j<=cols;j++)mat[i][j]/=pivot
    for(let k=0;k<cols;k++)if(k!==i){
      const f=mat[k][i]
      for(let j=i;j<=cols;j++)mat[k][j]-=f*mat[i][j]
    }
  }
  const [,a,b,c,d,e]=mat.map(row=>row[cols])
  return (x,y)=>[a+2*c*x+d*y,b+d*x+2*e*y]
}

function glassNormals(g,world){
  const pos=g.attributes.position,index=g.index.array
  const ids=new Uint32Array(pos.count).map((_,i)=>i)
  const find=i=>ids[i]===i?i:ids[i]=find(ids[i])
  const positions=Array.from(ids,(_,i)=>new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(world))
  for(let i=0;i<index.length;i+=3){
    const a=find(index[i])
    ids[find(index[i+1])]=a;ids[find(index[i+2])]=a
  }
  const parts=new Map()
  for(let i=0;i<pos.count;i++){
    const key=find(i)
    if(!parts.has(key))parts.set(key,[])
    parts.get(key).push(i)
  }
  const normal=g.attributes.normal
  const out=new T.Float32BufferAttribute(new Float32Array(pos.count*3),3)
  const outside=new T.Float32BufferAttribute(new Float32Array(pos.count),1)
  const toWorld=new T.Matrix3().getNormalMatrix(world),toLocal=toWorld.clone().invert()
  const avg=new T.Vector3(),v=new T.Vector3()
  let sheets=0
  for(const ids of parts.values()){
    const box=new T.Box3().setFromPoints(ids.map(i=>positions[i]))
    const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
    if(size.y<.16||size.z<.32){
      for(const i of ids){
        v.fromBufferAttribute(normal,i)
        out.setXYZ(i,v.x,v.y,v.z)
      }
      continue
    }
    const side=size.x<.5,sign=Math.sign(center.x)
    const coords=i=>{
      const {x,y,z}=positions[i]
      return side?[y-center.y,z-center.z,sign*x]:[x,z-center.z,y]
    }
    const slope=fit(ids.map(coords))
    avg.setScalar(0)
    for(const i of ids)avg.add(v.fromBufferAttribute(normal,i).applyMatrix3(toWorld))
    const exterior=side?avg.x*sign>0:avg.y>0
    if(exterior)sheets++
    for(const i of ids){
      const [du,dv]=slope(...coords(i))
      if(side)v.set(sign,-du,-dv)
      else v.set(-du,1,-dv)
      v.applyMatrix3(toLocal).normalize().multiplyScalar(exterior?1:-1)
      out.setXYZ(i,v.x,v.y,v.z)
      outside.setX(i,exterior?1:0)
    }
  }
  g.setAttribute('normal',out)
  g.setAttribute('outerPane',outside)
  g.userData.exteriorPanes=sheets
}
export function restorePanels(model){
  model.updateWorldMatrix(true,true)
  model.traverse(o=>{
    if(!o.isMesh||!['Primary','Secondary','Windows'].includes(o.material.name))return
    const g=o.geometry
    if(g.userData.normalsRestored)return
    if(o.material.name==='Windows')glassNormals(g,o.matrixWorld)
    else paintNormals(g)
    g.userData.normalsRestored=true
  })
}
