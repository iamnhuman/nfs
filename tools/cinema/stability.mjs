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

// World-locked points on the complete driving ribbon. Limit the sample
// to visible side strips, away from the silhouette of the chase car and
// the road edges. A three-frame extremum is a proxy for sparkle; a real
// reflected highlight passing over a wet patch can also produce one.
export function roadMotion(director,w,h){
  let camera,track,body
  const previous=director.frame
  director.frame=function(state){
    camera=state.camera;track=state.track;body=state.toyota.cabinPose
    return previous.call(this,state)
  }
  const vp=new Matrix4(),point=new Vector3(),forward=new Vector3()
  const samples=[],sides=[-8.44,-7.93,-7.14,-6.38,-5.69,-4.96,-4.13,-3.5,3.5,4.13,4.96,5.69,6.38,7.14,7.93,8.44]
  // Only initialise the footprint of the selected shot. Fixed station ids
  // survive the finish seam and all camera turns. An epoch excludes samples
  // that went out of view, including the first two frames after re-entry.
  let interval=0,stations=0,epoch=0
  function row(i){
    const m=i*interval
    return sides.map(side=>{
      const {x,z}=track.at(m,side)
      return {pos:new Vector3(x,.01,z),a:-1,b:-1,seen:-1}
    })
  }
  const luma=(p,i)=>p[i]*.2126+p[i+1]*.7152+p[i+2]*.0722
  const hist=new Uint32Array(256)
  let count=0,sum=0,flashes=0,frames=0,worst=0
  function measure(bytes){
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    let visible=0,c=0
    if(!stations){
      stations=Math.ceil(track.length/.26)
      interval=track.length/stations
    }
    epoch++
    const index=Math.floor(track.nearest(camera.position.x,camera.position.z).m/interval)
    camera.getWorldDirection(forward)
    // The horizon moves up as the suspension and camera pitch change.
    // Exclude the projected hull, rather than assuming the same screen
    // rectangle through every bend and under every bridge.
    let left=1,right=-1,roof=-1
    for(const x of [-.98,.98])for(const y of [0,1.39])for(const z of [-2.11,2.11]){
      point.set(x,y,z).applyMatrix4(body).applyMatrix4(vp)
      left=Math.min(left,point.x)
      right=Math.max(right,point.x)
      roof=Math.max(roof,point.y)
    }
    for(let j=-8;j<=216;j++){
      const id=(index+j+stations)%stations
      for(const sample of (samples[id]??=row(id))){
        const p=sample.pos
        const z=point.subVectors(p,camera.position).dot(forward)
        if(z<9||z>31)continue
        point.copy(p).applyMatrix4(vp)
        if(Math.abs(point.x)>.94||point.y<-.93||point.y>.54)continue
        if(point.x>left-.026&&point.x<right+.026&&point.y<roof+.026)continue
        const x=(point.x*.5+.5)*w-.5,y=(point.y*.5+.5)*h-.5
        const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy
        const a=(ix+w*iy)*4,b=a+w*4
        const light=(1-fy)*((1-fx)*luma(bytes,a)+fx*luma(bytes,a+4))+
          fy*((1-fx)*luma(bytes,b)+fx*luma(bytes,b+4))
        const n=sample.a<0||sample.seen!==epoch-1?-1:pulse(sample.a,sample.b,light)
        sample.a=sample.seen===epoch-1?sample.b:-1
        sample.b=light
        sample.seen=epoch
        if(n<0)continue
        hist[Math.round(n)]++
        count++;sum+=n;visible++
        if(n>20){flashes++;c++}
      }
    }
    if(visible>40){frames++;worst=Math.max(worst,c/visible)}
  }
  function report(){
    let hits=0
    const p95=hist.findIndex(n=>(hits+=n)>=.95*count)
    if(!frames)throw Error('No road points in the chase view')
    console.log('Road • '+count+' triples • mean pulse '+(sum/count).toFixed(3)+
      ' • p95 '+p95+' • >20 '+(100*flashes/count).toFixed(3)+'% • peak '+(100*worst).toFixed(3)+'%')
    return {count,p95,flashes,worst}
  }
  return {measure,report}
}
