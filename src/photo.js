import * as T from 'three'
import {clamp} from './track.js'
import {get} from './hud.js'
import {confineCamera} from './camera.js'

const stops=[1.2,2,2.8,4,5.6,8,16]

// Live anti-aliasing and still photographs share the centred sampling grid.
export {jitterCamera as jitterPhoto} from './temporal.js'
export class PhotoCamera{
  constructor(canvas,track,invalidate){
    this.track=track
    this.active=false
    this.stop=2
    this.lens=44
    this.bokeh=new T.Vector2()
    canvas.addEventListener('pointerdown',e=>{
      if(!this.active||e.button!==0)return
      canvas.setPointerCapture(e.pointerId)
      this.drag={x:e.clientX,y:e.clientY,id:e.pointerId}
    })
    canvas.addEventListener('pointermove',e=>{
      if(!this.active||this.drag?.id!==e.pointerId)return
      this.orbit+=(this.drag.x-e.clientX)*.0085
      this.pitch=clamp(this.pitch+(e.clientY-this.drag.y)*.005,-.075,1.27)
      this.drag.x=e.clientX;this.drag.y=e.clientY
      invalidate()
    })
    canvas.addEventListener('lostpointercapture',()=>{this.drag=null})
    canvas.addEventListener('wheel',e=>{
      if(!this.active)return
      e.preventDefault()
      this.lens=clamp(this.lens*Math.exp(-.0013*e.deltaY),23,105)
      invalidate()
    },{passive:false})
  }
  begin(car,camera){
    this.drag=null
    this.active=true
    const dx=camera.position.x-car.x,dz=camera.position.z-car.z
    const r=Math.hypot(dx,dz)
    this.orbit=r>2.5?Math.atan2(dx,dz):car.heading-.61
    this.pitch=r>2.5?clamp(Math.atan2(camera.position.y-.68,r),-.075,1.27):.095
  }
  update(car,camera){
    const gauge=35.9/Math.min(1,camera.aspect)
    const distance=6.83/Math.min(1,Math.max(.69,camera.aspect))
    const r=distance*Math.cos(this.pitch),s=Math.sin(this.orbit),c=Math.cos(this.orbit)
    const eye=camera.position
    eye.set(car.x+s*r,.68+Math.sin(this.pitch)*distance,car.z+c*r)
    confineCamera(this.track,eye,car)
    camera.lookAt(car.x,.68,car.z)
    camera.near=.29
    camera.filmGauge=gauge
    camera.setFocalLength(this.lens)
    // Radius of the sensor-plane circle of confusion as a fraction of height.
    const focus=Math.max(.28,Math.hypot(eye.x-car.x,eye.z-car.z,eye.y-.68)-.73)
    const f=this.lens*.001
    this.bokeh.set(focus,.5*f*f/(stops[this.stop]*(focus-f)*camera.getFilmHeight()*.001))
    get('focal').textContent=Math.round(this.lens)+' мм'
    get('aperture').textContent='ƒ/'+stops[this.stop]
  }
  aperture(){this.stop=(this.stop+1)%stops.length}
  zoom(){this.lens=this.lens>=77?25:this.lens+13}
}

// A seven-blade aperture, in scene-linear light. Reject foreground taps that
// would leak through a focused silhouette. This shader runs only while frozen.
export const defocus=`
  uniform vec2 bokeh;
  uniform float bladeRotation;
  vec3 opticalBlur(vec3 sharp,float depth,vec2 uv){
    float radius=min(.035,bokeh.y*abs(1.-bokeh.x/max(.08,depth)));
    if(radius<.00042)return sharp;
    float aperture=clamp(radius/.0011,0.,1.);
    vec2 scale=vec2(radius/screen.x,radius);
    vec3 sum=sharp;float total=1.;
    vec2 dir=vec2(cos(bladeRotation),sin(bladeRotation));
    for(int j=0;j<42;j++){
      float s=(float(j)+.5)/42.;
      float theta=2.399963*float(j)+bladeRotation;
      float shape=.900969/cos(mod(theta,.897598)-.448799);
      vec2 p=uv+dir*sqrt(s)*scale*shape;
      float d=linearZ(p);
      float coverage=1.-smoothstep(.09,.36,(depth-d)/max(.34,depth));
      vec3 tap=sampleFrame(p,clamp(log2(radius*315.),.0,2.21));
      float glint=min(1.25,dot(tap,vec3(.112,.346,.042)));
      float w=coverage*(1.+glint);
      sum+=tap*w;total+=w;
      dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    }
    return mix(sharp,sum/total,aperture);
  }
`
