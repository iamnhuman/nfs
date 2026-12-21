// Quantitative native GPU regression on the actual chase camera. Pixel
// readback is used solely to accumulate luminance statistics in memory.
// It does not access an OS screen, create a browser or write media.
import assert from 'node:assert/strict'
import {offscreen} from './offscreen.mjs'
import {picture} from './picture.mjs'
import {vehicle} from '../../src/vehicles.js'
import {glassMotion,mirrorMotion,roadMotion,pulse} from './stability.mjs'

const arg=(k,f)=>process.argv.find(s=>s.startsWith('--'+k+'='))?.split('=')[1]??f
const w=+arg('w',960),h=+arg('h',540),fps=+arg('fps',60),n=+arg('frames',42)
const director=picture('lap',arg,fps)
director.vehicle=vehicle(arg('car','gt500'))
console.log(director.vehicle.name)
const starts=arg('positions','0,.96,3.2,4.18,5.95,9.3,13.2,17,18.13,24.4,31.1,46.6,48.9,57.1,60.7').split(',').map(Number)
const pixels=Buffer.alloc(w*h*4)
const view=director.frame
let jump=false
director.frame=function(state){
  const data=view.call(this,state)
  data.cut||=jump
  return data
}
const {gl,step,renderer}=await offscreen(w,h,director,arg)
const avg=a=>a.reduce((b,c)=>b+c,0)/a.length
const percentile=(a,f)=>a.slice().sort((a,b)=>a-b)[Math.min(a.length-1,Math.floor(a.length*f))]
const mobile=process.argv.includes('--mobile')
console.log(w+'x'+h+' • '+fps+' Hz • climate '+arg('climate',0)+' • '+arg('aa','Авто')+
  ' • quality '+arg('quality',mobile?0:1)+(mobile?' (coarse pointer)':''))
for(const at of starts){
  const light=[],timing=[],whites=[],shadows=[]
  const frame=director.frame
  const hatch=process.argv.includes('--glass')?glassMotion(director,w,h,fps):null
  const road=process.argv.includes('--road')?roadMotion(director,w,h):null
  const lamps=process.argv.includes('--lamps')?mirrorMotion(director,w,h):null
  const lead=15
  for(let i=0;i<n+lead;i++){
    director.index=Math.round(fps*at)+i
    jump=i===0
    const t=performance.now()
    step(1000+director.index*1000/fps)
    assert.equal(renderer.domElement.width,w)
    assert.equal(renderer.domElement.height,h)
    assert.equal(gl.frame(pixels,0,1),0,'GL error')
    if(i<lead)continue
    timing.push(performance.now()-t)
    let sum=0,bright=0,dark=0,count=0
    for(let k=0;k<pixels.length;k+=4*13){
      const luma=.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]
      sum+=luma;bright+=Number(luma>248);dark+=Number(luma<6);count++
    }
    light.push(sum/count)
    whites.push(bright/count)
    shadows.push(dark/count)
    hatch?.measure(pixels,i-lead)
    road?.measure(pixels)
    lamps?.measure(pixels)
  }
  const pulses=light.slice(1,-1).map((v,j)=>pulse(light[j],v,light[j+2]))
  const {m,speed}=director.telemetry[director.index]
  const pct=a=>(100*avg(a)).toFixed(1)+'%'
  console.log(m.toFixed(1).padStart(7)+' m',Math.round(speed*3.6)+' km/h',
    'Y '+avg(light).toFixed(1),'dark '+pct(shadows),'bright '+pct(whites),
    'isolated change p95 / peak '+percentile(pulses,.95).toFixed(3)+' / '+Math.max(...pulses).toFixed(3),
    'render + readback p50 '+percentile(timing,.5).toFixed(1)+' ms')
  assert.ok(Math.min(...light)>6&&Math.max(...light)<244,'extreme exposure at '+m)
  assert.ok(Math.max(...pulses)<16,'large isolated change at '+m)
  const glassStats=hatch?.report(),roadStats=road?.report(),lampStats=lamps?.report()
  // The distance in the summary is the *end* of a segment. Locate the
  // actual peak at the middle frame of its triple, after warm-up.
  if(process.argv.includes('--diagnose')){
    function mark(name,frame){
      const pose=director.telemetry[frame]
      if(pose)console.log(name,'• frame',frame,'•',pose.t.toFixed(3)+' s •',pose.m.toFixed(2)+' m')
    }
    if(hatch){
      const start=Math.round(fps*at)+lead
      if(glassStats.maxJump)mark('Hatch mean',start+Math.round(fps*glassStats.at))
      if(glassStats.maxCount)mark('Hatch area',start+Math.round(fps*glassStats.countAt))
    }
    if(roadStats?.worst)mark('Road area',roadStats.worstFrame)
  }
  if(hatch)assert.ok(glassStats.maxJump<7,'check hatch glass highlights')
  if(road)assert.ok(roadStats.worst<.28,'check road reflection stability')
  if(lamps)assert.ok(lampStats.tail<16,'check reflected lamp stability')
  director.frame=frame
}
