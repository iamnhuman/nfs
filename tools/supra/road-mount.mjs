import {v} from './shop.mjs'

// Orthographic ray cast onto the original triangle surface. The look-up
// table is only used by the offline builder for small conforming fittings.
// For each grid cell keep the triangles overlapping it, not a height field.
export function mounting(panel,face){
  const side=face[1]==='-'?-1:1,axis='xyz'.indexOf(face[0])
  const uAxis=axis===0?2:0,tAxis=axis===1?2:1
  const delta=.05,table=new Map()
  const key=(u,t)=>Math.floor(u/delta)+256*Math.floor(t/delta)
  for(let part=panel;part;part=part.more){
    const P=part.pos,I=part.index
    const e=i=>P[3*i+uAxis]
    const h=i=>P[3*i+tAxis]
    const d=i=>P[3*i+axis]
    for(let j=0;j<I.length;j+=3){
      const i=I[j],a=I[j+1],b=I[j+2]
      const u=e(i),t=h(i),u1=e(a)-u,u2=e(b)-u,t1=h(a)-t,t2=h(b)-t
      const det=u1*t2-t1*u2
      if(Math.abs(det)<1e-12)continue
      const k=d(i),m=(d(a)-k)/det,n=(d(b)-k)/det
      const triangle=[u,t,u1,u2,t1,t2,det,k,m,n,part.norm,i,a,b]
      const x0=Math.min(u,e(a),e(b)),x1=Math.max(u,e(a),e(b))
      const y0=Math.min(t,h(a),h(b)),y1=Math.max(t,h(a),h(b))
      for(let r=Math.floor(y0/delta);r<=Math.floor(y1/delta);r++){
        for(let q=Math.floor(x0/delta);q<=Math.floor(x1/delta);q++){
          const cell=q+256*r
          if(!table.has(cell))table.set(cell,[])
          table.get(cell).push(triangle)
        }
      }
    }
  }
  return (x,y,clearance=0,normal=null)=>{
    let best=-Infinity
    for(const [u,t,u1,u2,t1,t2,det,k,m,n,N,i,v1,v2] of table.get(key(x,y))??[]){
      const a=(x-u)*t2-(y-t)*u2,b=(y-t)*u1-(x-u)*t1
      if(a/det< -1e-7||b/det< -1e-7||(a+b)/det>1.0000001)continue
      const d=side*(k+m*a+n*b)
      if(d<=best)continue
      best=d
      if(normal){
        normal.fromArray(N,i*3).multiplyScalar(1-(a+b)/det)
          .addScaledVector(v().fromArray(N,v1*3),a/det).addScaledVector(v().fromArray(N,v2*3),b/det).normalize()
        if(normal.getComponent(axis)*side<0)normal.negate()
      }
    }
    if(best<=0)throw Error('No surface '+face+' '+x+' '+y)
    return v().setComponent(uAxis,x).setComponent(tAxis,y).setComponent(axis,side*(best+clearance))
  }
}
