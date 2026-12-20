import * as T from 'three'

// Measure sustained pressure. Fast recovery from severe overload is more
// important than waiting for a full 72-frame window at very low frame rates.
export class FrameBudget {
  constructor(){this.clear()}
  clear(){
    this.frames=this.total=this.slow=0
    this.elapsed=this.fast=0
    this.detailed=true
    this.lastUpgrade=-Infinity
    this.recovery=9
  }
  adapt(scale,dt){
    if(dt<=0||dt>.8)return scale
    this.frames++;this.total+=dt
    if(dt>1/25)this.slow++
    const overload=this.frames>=14&&this.slow>=this.frames*.8
    if(!overload&&this.frames<72)return scale
    const seconds=this.total,fps=this.frames/seconds
    this.frames=this.total=this.slow=0
    this.elapsed+=seconds
    const next=overload?Math.max(.65,scale-.2):fps<41?Math.max(.65,scale-.12):
      fps>58?Math.min(1,scale+.04):scale
    // Resolution can recover in small increments. Switching the whole
    // mesh, MSAA and volume profile back at the same threshold produces
    // a visible oscillation on GPUs that only reach 60 Hz in the light pass.
    if(this.detailed&&next<=.71){
      this.detailed=false
      this.fast=0
      // If the trial itself overloaded the GPU, give resolution priority
      // for the next 45 seconds (90 after a second unsuccessful trial).
      this.recovery=this.elapsed-this.lastUpgrade<11?Math.min(90,this.recovery*5):9
    }else if(!this.detailed){
      if(fps>58)this.fast+=seconds
      else if(fps<50)this.fast=0
      if(next>=.87&&fps>58&&this.fast>=this.recovery){
        this.detailed=true
        this.lastUpgrade=this.elapsed
      }
    }
    return next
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
