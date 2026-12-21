import * as T from 'three'

// Retain just the triangles on the two feet and the lower legs from the
// active model (including its mobile LOD). Vertices shared by several faces
// are skinned once and only when their ankle is close to a camera query.
export function footClearance(model){
  const {index,attributes:{skinIndex}}=model.geometry
  const feet=['L','R'].map(s=>({
    ankle:model.getObjectByName('ankle.'+s),
    points:[],faces:[],bounds:new T.Box3(),ready:false
  }))
  const parts=model.skeleton.bones.map(({name})=>
    /^(knee|ankle|foot|toe\d*)\.[LR]$/.test(name)?feet[+name.endsWith('R')]:null)
  const points=new Map()
  function vertex(i,foot){
    let p=points.get(i)
    if(!p){
      p=new T.Vector3()
      points.set(i,p)
      foot.points.push({i,p})
    }
    return p
  }
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2)
    const foot=parts[skinIndex.getX(a)]||parts[skinIndex.getX(b)]||parts[skinIndex.getX(c)]
    if(foot)foot.faces.push(new T.Triangle(vertex(a,foot),vertex(b,foot),vertex(c,foot)))
  }
  const boom=new T.Ray(),down=new T.Ray(new T.Vector3(),new T.Vector3(.023,-1,.037).normalize())
  const point=new T.Vector3(),nearest=new T.Vector3()
  function update(foot){
    foot.bounds.makeEmpty()
    for(const {i,p} of foot.points){
      model.getVertexPosition(i,p).applyMatrix4(model.matrixWorld)
      foot.bounds.expandByPoint(p)
    }
    foot.ready=true
  }

  // Return signed free travel along the boom. The down ray also catches
  // a covered cockpit where both ends of the boom are already inside.
  function travel(eye,focus,radius){
    const distance=eye.distanceTo(focus)
    boom.origin.copy(focus)
    boom.direction.subVectors(eye,focus).normalize()
    down.origin.copy(eye)
    let safe=distance+radius,nearSq=radius*radius
    for(const foot of feet){
      point.setFromMatrixPosition(foot.ankle.matrixWorld)
      if(point.distanceToSquared(eye)>(distance+34+radius)**2)continue
      if(!foot.ready)update(foot)
      const box=foot.bounds
      const gap=box.distanceToPoint(eye)
      if(gap>distance+radius)continue
      let n=0
      for(const face of foot.faces){
        const {a,b,c}=face
        if(gap===0&&down.intersectTriangle(a,b,c,false,point))n++
        if(distance&&boom.intersectTriangle(a,b,c,false,point))safe=Math.min(safe,point.distanceTo(focus))
        if(gap<radius){
          face.closestPointToPoint(eye,nearest)
          nearSq=Math.min(nearSq,nearest.distanceToSquared(eye))
        }
      }
      if(n%2&&safe>distance)return -radius
    }
    return Math.min(safe,distance+Math.sqrt(nearSq))-radius
  }
  return {
    begin(){for(const foot of feet)foot.ready=false},
    travel
  }
}
