import * as T from 'three'

// Measure sustained pressure. Fast recovery from severe overload is more
// important than waiting for a full 72-frame window at very low frame rates.
export class FrameBudget {
  constructor(){this.clear()}
  clear(){this.frames=this.total=this.slow=0}
  adapt(scale,dt){
    if(dt<=0||dt>.8)return scale
    this.frames++;this.total+=dt
    if(dt>1/25)this.slow++
    const overload=this.frames>=14&&this.slow>=this.frames*.8
    if(!overload&&this.frames<72)return scale
    const fps=this.frames/this.total
    this.clear()
    if(overload)return Math.max(.65,scale-.2)
    if(fps<41)return Math.max(.65,scale-.12)
    if(fps>58)return Math.min(1,scale+.04)
    return scale
  }
}

// MAX_SAMPLES is an upper bound, not a promise for a specific format.
// Ask about the two actual attachments before creating a multisample FBO.
export function sampleCount(renderer,type){
  const gl=renderer.getContext()
  if(!gl.getInternalformatParameter)return 0
  const counts=format=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)||[])
  const color=counts(type===T.HalfFloatType?gl.RGBA16F:gl.RGBA8)
  const depth=counts(gl.DEPTH_COMPONENT24)
  const first=list=>list.filter(n=>n>=2).sort((a,b)=>a-b)[0]
  const samples=first(color)
  // WebGL may promote a request for 2 samples to 4 on both attachments.
  return samples&&samples===first(depth)?2:0
}

// Do not toggle multisampling when a DPR or a dynamic-resolution step
// crosses the budget. Cap the area of the secondary buffer instead.
export function reflectionSize(w,h,quality,small,high,filter){
  const samples=high&&!small&&filter==='MSAA'?2:0
  const scale=samples?Math.min(.66,Math.sqrt(1360000/(w*h))):quality===2?.41:small?.49:.66
  return {w:Math.max(1,Math.ceil(w*scale)),h:Math.max(1,Math.ceil(h*scale)),samples}
}
