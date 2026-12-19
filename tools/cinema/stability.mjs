import {Matrix4, Vector3} from 'three'

// Compare the raw light output, before video compression. Samples are taken in
// fixed regions during the tail of each static shot (after exposure settles).
const regions={
  1:['Side windows',.165,.35,.53,.445],
  2:['Distant facades',.195,.04,.803,.399],
  3:['Rear window',.453,.519,.55,.60],
  4:['Wet asphalt',.633,.466,.86,.762]
}

// Track a patch on the moving hatch glass. A difference between consecutive
// frames is expected in direct light. Count an isolated pulse only if the
// middle sample lies outside the interval spanned by BOTH adjacent frames.
export function pulse(prev,value,next){
  return Math.max(0,Math.min(prev,next)-value,value-Math.max(prev,next))
}
export function glassMotion(director,w,h,fps){
  if(director.scripted!==false)throw Error('Use --reel=lap for a continuous chase camera')
  let camera,body
  const update=director.frame
  director.frame=function(state){
    camera=state.camera;body=state.toyota.cabinPose
    return update.call(this,state)
  }
  const points=[]
  for(let y=0;y<20;y++){
    const z=1.22+.405*y/19
    for(let x=0;x<80;x++)points.push(new Vector3(-.435+.87*x/79,1.625-.404*z,z))
  }
  let a=new Float32Array(points.length),b=a.slice(),c=a.slice()
  const view=new Matrix4(),point=new Vector3()
  let triples=0,maxCount=0,total=0,maxJump=0,at=0,countAt=0
  const luma=(p,k)=>.2126*p[k]+.7152*p[k+1]+.0722*p[k+2]
  function measure(p,index){
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(body)
    let count=0,aSum=0,bSum=0,cSum=0
    for(let i=0;i<points.length;i++){
      point.copy(points[i]).applyMatrix4(view)
      const x=(point.x*.5+.5)*w-.5,y=(point.y*.5+.5)*h-.5
      if(x<0||x>=w-1||y<0||y>=h-1)throw Error('Glass outside frame at '+index)
      const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy
      const k=4*(ix+w*iy),m=k+4*w
      c[i]=(1-fy)*((1-fx)*luma(p,k)+fx*luma(p,k+4))+fy*((1-fx)*luma(p,m)+fx*luma(p,m+4))
      aSum+=a[i];bSum+=b[i];cSum+=c[i]
      if(pulse(a[i],b[i],c[i])>20)count++
    }
    if(index>=2){
      triples++
      total+=count
      if(count>maxCount){maxCount=count;countAt=(index-1)/fps}
      const jump=pulse(aSum,bSum,cSum)/points.length
      if(jump>maxJump){maxJump=jump;at=(index-1)/fps}
    }
    const old=a;a=b;b=c;c=old
  }
  function report(){
    if(!triples)throw Error('Need three or more frames')
    const pct=n=>(100*n/points.length).toFixed(4)+'%'
    console.log('Hatch glass • '+points.length+' points • '+triples+' triples • peak mean pulse '+
      maxJump.toFixed(3)+' at '+at.toFixed(3)+' s • pulses >20 '+pct(total/triples)+' • peak '+pct(maxCount)+
      ' at '+countAt.toFixed(3)+' s')
    return {triples,maxJump,at,maxCount,countAt,total}
  }
  return {measure,report}
}
export function stability(w,h,span,initial){
  const last=Buffer.alloc(w*h*4)
  let rows=[]
  function report(shot){
    if(rows.length===0)return
    const mean=name=>rows.reduce((s,r)=>s+r[name]/rows.length,0)
    const max=name=>Math.max(...rows.map(r=>r[name]))
    console.log([regions[shot][0],rows.length+' pairs','MAD '+mean('avg').toFixed(3),
      'peak MAD '+max('avg').toFixed(3),'peak |Δ|>10 '+(100*max('change')).toFixed(3)+'%'].join(' • '))
    rows=[]
  }
  return function inspect(pixels,index){
    const shot=initial+Math.floor(index/span)
    const rect=regions[shot]
    if(!rect)return
    if(index%span>=span*.55){
      const [,l,t,r,b]=rect
      let sum=0,large=0,samples=0
      for(let y=Math.floor((1-b)*h);y<Math.floor((1-t)*h);y++){
        for(let x=Math.floor(l*w);x<Math.floor(r*w);x++){
          const off=(x+y*w)*4
          const diff=Math.abs((pixels[off]-last[off])*.2126+(pixels[off+1]-last[off+1])*.7152+
            (pixels[off+2]-last[off+2])*.0722)
          sum+=diff
          if(diff>10)large++
          samples++
        }
      }
      rows.push({avg:sum/samples,change:large/samples})
    }
    pixels.copy(last)
    if(index%span===span-1)report(shot)
  }
}
