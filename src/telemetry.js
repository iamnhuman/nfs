// Opt-in statistics for the actual device. Never block on outstanding GPU work.
export class Telemetry {
  constructor(renderer,element){
    this.renderer=renderer
    this.element=element
    this.on=false
    this.samples=[]
    this.gpu=null
    this.pending=[]
  }
  toggle(){
    this.on=!this.on
    this.element.hidden=!this.on
    if(!this.renderer.info)return
    this.renderer.info.autoReset=!this.on
    const gl=this.renderer.getContext()
    if(!this.on){
      for(const q of this.pending)gl.deleteQuery(q)
      this.pending=[]
      return
    }
    this.timer=gl.getExtension?.('EXT_disjoint_timer_query_webgl2')
    this.samples=[];this.gpu=null
    this.element.textContent='Замер частоты кадров…'
  }
  begin(){
    if(!this.on||!this.renderer.info)return
    this.renderer.info.reset()
    if(!this.timer)return
    const gl=this.renderer.getContext(),t=this.timer
    const disjoint=gl.getParameter(t.GPU_DISJOINT_EXT)
    while(this.pending.length){
      const q=this.pending[0]
      if(!disjoint&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break
      if(!disjoint){
        const ms=gl.getQueryParameter(q,gl.QUERY_RESULT)*1e-6
        this.gpu=this.gpu===null?ms:.84*this.gpu+.16*ms
      }
      gl.deleteQuery(q);this.pending.shift()
    }
    if(disjoint)this.gpu=null
    if(this.pending.length<5&&!gl.getQuery(t.TIME_ELAPSED_EXT,gl.CURRENT_QUERY)){
      this.current=gl.createQuery()
      if(this.current)gl.beginQuery(t.TIME_ELAPSED_EXT,this.current)
    }
  }
  end(dt,canvas){
    if(!this.on||!this.renderer.info)return
    if(this.current){
      const gl=this.renderer.getContext()
      gl.endQuery(this.timer.TIME_ELAPSED_EXT)
      this.pending.push(this.current);this.current=null
    }
    if(dt<=0||dt>.8){this.samples=[];return}
    this.samples.push(dt)
    const total=this.samples.reduce((a,b)=>a+b,0)
    if(total<.66)return
    const info=this.renderer.info.render
    const gpu=this.gpu===null?'':'  ·  GPU '+this.gpu.toFixed(1)+' мс'
    this.element.textContent=Math.round(this.samples.length/total)+' FPS'+gpu+
      '  ·  '+canvas.width+' × '+canvas.height+'  ·  '+info.calls+' вызовов  ·  '+
      Math.round(info.triangles/1000)+' тыс. треуг.'
    this.samples=[]
  }
}
