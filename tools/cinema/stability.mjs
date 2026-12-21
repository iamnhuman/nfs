import {DoubleSide, Matrix4, Mesh, MeshBasicMaterial, Raycaster, Vector3} from 'three'
import {pane} from '../supra/profile.mjs'
import {body as chassis} from '../../src/gt500.js'

const width=[-1.13,1.13] // including both mirrors
function carBounds(director){
  const {height,halfLength}=director.vehicle?.body??chassis
  return {heights:[0,height+.02],ends:[-halfLength,halfLength]}
}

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
// Sample the exact packed rear pane, never a generic loft which may land
// on sheet metal or beyond a different generation's quarter-window seal.
function hatchSurface(state){
  if(!state.car.spec||state.car.spec.id==='gt500')return pane
  const geometry=state.toyota.rig.getObjectByName('CarBody_Windows_0').geometry
  const sheet=new Mesh(geometry,new MeshBasicMaterial({side:DoubleSide}))
  const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0))
  return (_,s,t)=>{
    ray.ray.origin.set(s*.47,2,1.003+.754*t)
    const hit=ray.intersectObject(sheet,false)[0]
    if(!hit)throw Error('Missing hatch glass at '+s+', '+t)
    return hit.point
  }
}
export function glassMotion(director,w,h,fps){
  if(director.scripted!==false)throw Error('Use --reel=lap for a continuous chase camera')
  let camera,body
  const update=director.frame
  director.frame=function(state){
    camera=state.camera;body=state.toyota.cabinPose
    if(!points.length){
      const surface=hatchSurface(state)
      for(let y=0;y<20;y++)for(let x=0;x<80;x++)
        points.push(surface(true,-.67+1.34*x/79,.54+.355*y/19))
    }
    return update.call(this,state)
  }
  const points=[]
  let a=new Float32Array(80*20),b=a.slice(),c=a.slice()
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
  const {heights,ends}=carBounds(director)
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
  let count=0,sum=0,flashes=0,frames=0,worst=0,worstFrame=0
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
    for(const x of width)for(const y of heights)for(const z of ends){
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
    if(visible>40){
      frames++
      if(c/visible>worst){worst=c/visible;worstFrame=director.index-1}
    }
  }
  function report(){
    let hits=0
    const p95=hist.findIndex(n=>(hits+=n)>=.95*count)
    if(!frames)throw Error('No road points in the chase view')
    console.log('Road • '+count+' triples • mean pulse '+(sum/count).toFixed(3)+
      ' • p95 '+p95+' • >20 '+(100*flashes/count).toFixed(3)+'% • peak '+(100*worst).toFixed(3)+'%')
    return {count,p95,flashes,worst,worstFrame}
  }
  return {measure,report}
}

// A lamp reflection, unlike a patch of asphalt, moves with the viewer.
// Follow the reflected *source* through the actual view projection. Reject
// occlusion by the GT and any ray which misses the paved part of the track.
export function mirrorMotion(director,w,h){
  const {heights,ends}=carBounds(director)
  const frame=director.frame,lights=[],barriers=[]
  let camera,body,track
  const pose=new Matrix4(),vp=new Matrix4(),p=new Vector3(),fwd=new Vector3()
  director.frame=function(state){
    camera=state.camera;body=state.toyota.cabinPose
    track=state.track
    if(!lights.length)state.scene.traverse(o=>{
      if(o.isMesh&&o.material.userData?.lightChart==='barrier')barriers.push(o)
      if(!o.isInstancedMesh||o.material.name!=='Road light • area filter')return
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,pose)
        const source=new Vector3().setFromMatrixPosition(pose.premultiply(o.matrixWorld))
        if(source.y<.5||source.y>12)continue
        source.y*=-1
        lights.push({source,last:-5,patch:source.clone(),eye:new Vector3()})
      }
    })
    return frame.call(this,state)
  }
  let epoch=0
  const light=[],jumps=[]
  let largest=null
  const tap=(b,x,y)=>{
    const k=(x+w*y)*4
    return b[k]*.2126+b[k+1]*.7152+b[k+2]*.0722
  }
  const r=Math.min(8,Math.max(2,Math.round(h*.005)))
  function measure(bytes){
    epoch++
    camera.getWorldDirection(fwd)
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    const eye=camera.position
    let left=1,right=-1,roof=-1
    for(const x of width)for(const y of heights)for(const z of ends){
      p.set(x,y,z).applyMatrix4(body).applyMatrix4(vp)
      left=Math.min(left,p.x);right=Math.max(right,p.x);roof=Math.max(roof,p.y)
    }
    for(const lamp of lights){
      const {source}=lamp
      const t=eye.y/(eye.y-source.y)
      const ray=p.subVectors(source,eye)
      const distance=t*ray.dot(fwd)
      if(distance<5||distance>46)continue
      p.copy(source).applyMatrix4(vp)
      if(Math.abs(p.x)>.93||p.y<-.93||p.y>.5)continue
      if(p.x>left-.026&&p.x<right+.026&&p.y<roof+.026)continue
      const cx=(p.x*.5+.5)*w-.5,cy=(p.y*.5+.5)*h-.5
      p.lerpVectors(eye,source,t)
      if(track.nearest(p.x,p.z).distance>9.18)continue
      let total=0,sum=0
      for(let y=Math.floor(cy)-r;y<=cy+r+1;y++)for(let x=Math.floor(cx)-r;x<=cx+r+1;x++){
        const k=Math.max(0,1-((x-cx)**2+(y-cy)**2)/(r*r))
        total+=k;sum+=tap(bytes,x,y)*k
      }
      const value=sum/total
      if(lamp.last===epoch-1&&lamp.a!==undefined){
        const jump=pulse(lamp.a,lamp.b,value)
        jumps.push(jump)
        if(!largest||jump>largest.jump){
          largest={jump,index:director.index-1,light:source.toArray(),patch:lamp.patch.toArray(),
            eye:lamp.eye.toArray(),xy:[lamp.x,lamp.y],values:[lamp.a,lamp.b,value]}
        }
        light.push(lamp.b)
      }
      lamp.a=lamp.last===epoch-1?lamp.b:undefined
      lamp.b=value
      lamp.last=epoch
      lamp.patch.copy(p);lamp.x=cx;lamp.y=cy
      lamp.eye.copy(eye)
    }
  }
  return {measure,report(){
    if(!lights.length||!light.length)throw Error('No reflected lamp samples')
    jumps.sort((a,b)=>a-b);light.sort((a,b)=>a-b)
    const percentile=(lst,f)=>lst[Math.floor(lst.length*f)]
    const tail=percentile(jumps,.99),peak=jumps.at(-1),high=percentile(light,.95)
    console.log('Reflected lamps • '+light.length+' triples • Y95 '+high.toFixed(2)+
      ' • p99 pulse '+tail.toFixed(2)+' • max '+peak.toFixed(2))
    if(process.argv.includes('--diagnose')){
      // A line of sight can leave the deck on the inside of a hairpin.
      // Check both segments against the real chamfered concrete mesh for
      // the peak frame. Do not drop occluded samples from the statistics.
      const origin=new Vector3(...largest.patch)
      const towardEye=new Vector3(...largest.eye)
      const towardLight=new Vector3(...largest.light)
      towardLight.y*=-1
      const hitAt=end=>{
        const ray=new Raycaster(origin,end.clone().sub(origin).normalize(),.001,end.distanceTo(origin))
        const hit=ray.intersectObjects(barriers,false)[0]
        return hit?{m:track.nearest(hit.point.x,hit.point.z).m,y:hit.point.y}:null
      }
      largest.concrete={toEye:hitAt(towardEye),toLight:hitAt(towardLight)}
      console.log('Largest',JSON.stringify(largest))
    }
    return {tail,peak,high,largest}
  }}
}
