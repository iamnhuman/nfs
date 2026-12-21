import {Vector3,MathUtils} from 'three'

// Split hard edges in the artist's charts before baking. The position buffer
// is read-only. A shared vertex at a panel return can have two reflection
// normals, while vertices at the two sides of a UV seam can share a normal.
export function panelNormals(points,original,idx,hard,paint){
  const corners=Array.from({length:points.length},()=>[])
  const remap=[],norm=[],ids=[],sums=[],lookup=new Map()
  const a=new Vector3(),b=new Vector3(),face=new Vector3()
  const {smoothstep}=MathUtils
  for(let i=0;i<idx.length;i+=3){
    const centre=points[idx[i]]
    a.subVectors(points[idx[i+1]],centre)
    b.subVectors(points[idx[i+2]],centre)
    face.crossVectors(a,b)
    const area=face.length()
    if(area<1e-11)continue
    face.divideScalar(area)
    for(let j=0;j<3;j++){
      const k=idx[i+j],p=points[k]
      // A sharp return belongs to a new normal fan, not the outer skin.
      let id=corners[k].find(n=>!hard||sums[n].dot(face)>.81*sums[n].length())
      if(id===undefined){
        id=remap.push(k)-1
        corners[k].push(id)
        sums.push(new Vector3())
        norm.push(original[k].clone())
      }
      a.subVectors(points[idx[i+(j+1)%3]],p)
      b.subVectors(points[idx[i+(j+2)%3]],p)
      const angle=Math.atan2(area,a.dot(b))
      sums[id].addScaledVector(face,angle*Math.sqrt(area))
      ids.push(id)
    }
  }
  for(let i=0;i<remap.length;i++){
    const p=points[remap[i]],n=norm[i],f=sums[i]
    f.normalize()
    if(!f.lengthSq())f.copy(n)
    if(hard&&corners[remap[i]].length>1||n.lengthSq()<.01)n.copy(f)
    else n.lerp(f,(hard?.84:.74)*smoothstep(f.dot(n),.32,.82))
    n.normalize()
    const k=[p.x,p.y,p.z].map(x=>Math.round(x*1e6)).join(',')
    if(!lookup.has(k))lookup.set(k,[])
    lookup.get(k).push(i)
  }
  for(const group of lookup.values()){
    if(group.length<2)continue
    for(const id of group){
      a.set(0,0,0)
      for(const j of group)if(norm[id].dot(norm[j])>.982)a.add(norm[j])
      sums[id].copy(a).normalize()
    }
    for(const id of group)norm[id].copy(sums[id])
  }
  if(paint){
    // Bilateral normal filtering within a single sheet, never across shut
    // lines or between an intake's throat and the painted lip.
    const w=new Float32Array(norm.length)
    for(const sum of sums)sum.set(0,0,0)
    for(let i=0;i<ids.length;i+=3)for(let j=0;j<3;j++){
      const u=ids[i+j],v=ids[i+(j+1)%3]
      const weight=smoothstep(norm[u].dot(norm[v]),.95,.996)
      sums[u].addScaledVector(norm[v],weight)
      sums[v].addScaledVector(norm[u],weight)
      w[u]+=weight;w[v]+=weight
    }
    for(let j=0;j<norm.length;j++)norm[j].addScaledVector(sums[j],.66/Math.max(2,w[j])).normalize()
  }
  return {ids,norm,remap}
}

// The long, narrow triangles around the bonnet shut line of the A90
// produce two straight bands across the centre of the nose in raking
// light. Relax the reflection normals on that sheet only. Work in the
// existing split charts, so the return above each grille stays sharp.
export function noseNormals(points,{ids,norm,remap},ride){
  const {smoothstep}=MathUtils
  const around=new Map()
  for(let i=0;i<remap.length;i++){
    const p=points[remap[i]]
    if(p.z< -1.38&&p.y+ride>.451&&Math.abs(p.x)<.652)around.set(i,new Set())
  }
  for(let i=0;i<ids.length;i+=3)for(let j=0;j<3;j++){
    const here=around.get(ids[i+j])
    if(here)here.add(ids[i+(j+1)%3]).add(ids[i+(j+2)%3])
  }
  const scratch=new Map()
  for(const [i] of around)scratch.set(i,new Vector3())
  for(let step=0;step<6;step++){
    for(const [i,fan] of around){
      const p=points[remap[i]],n=norm[i]
      const w=.83*smoothstep(p.y+ride,.46,.528)*(1-smoothstep(p.z,-1.715,-1.398))*
        (1-smoothstep(Math.abs(p.x),.474,.652))*smoothstep(n.y,.161,.426)*(1-smoothstep(n.z,-.155,.18))
      const sum=scratch.get(i).set(0,0,0)
      let total=0
      for(const j of fan){
        const scale=smoothstep(n.dot(norm[j]),.624,.92)*smoothstep(p.distanceTo(points[remap[j]]),.002,.038)
        sum.addScaledVector(norm[j],scale)
        total+=scale
      }
      if(total>.015)sum.normalize().lerp(n,1-w).normalize()
      else sum.copy(n)
    }
    for(const [i,n] of scratch)norm[i].copy(n)
  }
  // Coincident edges on either side of the shut line can be in
  // disconnected fans. Blend nearly parallel normals by physical distance
  // on the crowned panel, weighting by triangle area rather than density.
  const cover=[],area=new Float32Array(norm.length)
  const a=new Vector3(),b=new Vector3()
  for(let i=0;i<ids.length;i+=3){
    const x=ids[i],y=ids[i+1],z=ids[i+2],p=points[remap[x]]
    const size=a.subVectors(points[remap[y]],p).cross(b.subVectors(points[remap[z]],p)).length()
    area[x]+=size;area[y]+=size;area[z]+=size
  }
  for(const [i] of around){
    const p=points[remap[i]]
    if(p.y+ride>.53&&norm[i].y>.5&&norm[i].z<-.06)cover.push(i)
  }
  const r2=.094**2
  scratch.clear()
  const sum=new Vector3()
  for(const i of cover){
    const p=points[remap[i]],n=norm[i]
    const w=smoothstep(p.y+ride,.608,.703)*(1-smoothstep(p.z,-1.864,-1.59))*
      (1-smoothstep(Math.abs(p.x),.311,.56))*smoothstep(n.y,.648,.885)
    if(!w)continue
    sum.set(0,0,0)
    for(const j of cover){
      const d=p.distanceToSquared(points[remap[j]])
      if(d>=r2)continue
      sum.addScaledVector(norm[j],smoothstep(n.dot(norm[j]),.938,.991)*(1-d/r2)**2*Math.sqrt(area[j]))
    }
    if(sum.lengthSq()>1e-10)scratch.set(i,n.clone().lerp(sum.normalize(),w).normalize())
  }
  for(const [i,n] of scratch)norm[i].copy(n)
}
