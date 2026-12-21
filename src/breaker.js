import * as T from 'three'
import {seaLevel} from './tug.js'
import {rigidFPS,leadIn,towerZ} from './fracture-plan.js'
import {seeded} from './structure.js'

export const rippleCount=4
export const wavelets=()=>Array.from({length:rippleCount},()=>new T.Vector4(0,0,-1,0))

// The first contact is a corner, well before the centre of the slab enters
// the basin. Intersect moving edges with the water plane at sub-frame times.
export function waterEntries(plans,events){
  const contacts=[],q=new T.Quaternion(),p=new T.Vector3(),prev=p.clone()
  for(const [index,{parts,values}] of plans.entries()){
    const e=events[index]
    for(const part of parts){
      const {offset,begin,end,polygon,h}=part
      const radius=Math.max(...polygon.map(([x,z])=>Math.hypot(x,z,h*.5)))
      const limit=256*(seaLevel+radius)
      let low=false
      for(let i=offset;i<=offset+(end-begin)*7;i+=7)if(values[i+1]<limit){low=true;break}
      if(!low)continue
      for(const [x,z] of polygon)for(const side of [-.5,.5]){
        for(let f=begin,i=offset;f<=end;f++,i+=7){
          q.fromArray(values,i+3).normalize()
          p.set(x,h*side,z).applyQuaternion(q)
          p.x+=e.x+values[i]/256
          p.y+=values[i+1]/256
          p.z+=towerZ+values[i+2]/256
          if(f>begin&&prev.y>seaLevel&&p.y<=seaLevel){
            const speed=(prev.y-p.y)*rigidFPS
            const f0=(prev.y-seaLevel)/(prev.y-p.y)
            p.lerp(prev,1-f0)
            if(p.z>-290&&speed>1.4){
              const at=e.at+(f-1+f0-leadIn)/rigidFPS
              const energy=T.MathUtils.clamp(Math.sqrt(part.mass/24)*speed/15,.16,1.32)
              contacts.push({x:p.x,z:p.z,at,energy,part:part.id})
            }
            break
          }
          prev.copy(p)
        }
      }
    }
  }
  const hits=[]
  for(const h of contacts.sort((a,b)=>a.at-b.at)){
    if(hits.some(a=>Math.hypot(a.x-h.x,a.z-h.z)<1.15&&h.at-a.at<.15))continue
    hits.push(h)
  }
  return hits
}

// Circular deep-water packets disperse as they travel. The shader computes
// the gradient analytically, attenuating crests thinner than one pixel.
export const splashWaves=/* glsl */`
  uniform vec4 entries[${rippleCount}];
  void breaker(inout vec2 slope,inout vec3 trail,vec2 p,float footprint,float foamSeed){
    if(entries[0].w<=0.)return;
    for(int i=0;i<${rippleCount};i++){
      vec4 hit=entries[i];
      if(hit.w<=0.)break;
      vec2 r=p-hit.xy;
      float d=length(r),t=hit.z;
      // A walking foot displaces a broad annulus around the ankle. Small
      // falling slabs enter as point sources with energy capped at 1.32.
      float wide=step(1.5,hit.w);
      float center=d-t*3.68-wide*8.85;
      if(center>10.)continue;
      float halfWidth=2.32+t*.69;
      float k=1.72/(1.+.16*t);
      float a=smoothstep(.0,.21,t)*(1.-smoothstep(3.4,7.6,t))*hit.w;
      float packet=exp(-center*center/(halfWidth*halfWidth))*a;
      float crest=sin(k*(d-5.21*t));
      float gradient=packet*.218*crest/sqrt(1.+d*.47);
      slope+=r*(gradient/max(.1,d))*(1.-smoothstep(.42,2.75,k*footprint));
      float wash=exp(-d*d/(6.1+7.62*t+wide*95.))*a*exp(-t*.53);
      trail.x+=smoothstep(.17,.73,foamSeed)*(.86*packet*(.69+.31*crest)+wash);
      trail.y+=packet*.48+wash;
    }
  }
`

// Upward sheets stretch into separate jets and fall back under gravity.
// Adjacent rows have different velocities and release times. The rim and
// tears stay in world space as the car passes the dock.
function crown(scene,entries,weather,small){
  const xyz=[],indices=[],feed=[],rand=seeded(330118)
  const columns=small?76:139,rows=small?6:11
  for(let slot=0;slot<entries.length;slot++){
    const offset=xyz.length/3
    for(let i=0;i<columns;i++){
      const a=2*Math.PI*i/columns,delay=rand()*.074
      const speed=.64+.157*Math.sin(a*7+.27)+.123*Math.sin(a*13)+rand()*.37
      for(let j=0;j<=rows;j++){
        xyz.push(Math.cos(a),j/rows,Math.sin(a))
        feed.push(slot,speed,delay)
        if(j===rows)continue
        const l=offset+i*(rows+1)+j,r=offset+((i+1)%columns)*(rows+1)+j
        indices.push(l,r,l+1,r,r+1,l+1)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('feed',new T.Float32BufferAttribute(feed,3))
  geo.setIndex(indices)
  const mat=new T.ShaderMaterial({
    name:'Sea impact / aerated curtain',side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,
    uniforms:{entries:{value:entries},sky:weather.uniform},
    vertexShader:`
      attribute vec3 feed;
      uniform vec4 entries[${rippleCount}];
      varying vec3 foam;
      varying vec3 pos;
      void main(){
        vec4 contact=entries[int(feed.x)];
        if(contact.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        float h=position.y,t=max(0.,contact.z-feed.z-(1.-h)*.36);
        float v=feed.y*contact.w;
        float y=(4.4+5.6*h)*v*t-4.905*t*t;
        vec2 jet=position.xz*((1.61+2.8*h)*t+.38)*(.46+.54*v);
        jet+=position.xz*(8.72+feed.y-.85)*step(1.5,contact.w);
        pos=vec3(contact.x+jet.x+.48*t*t,${seaLevel}+y,contact.y+jet.y);
        foam=vec3(h,t,v);
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,
    fragmentShader:`
      uniform vec4 sky;
      varying vec3 foam;
      varying vec3 pos;
      void main(){
        if(pos.y<${seaLevel}+.01||pos.z< -289.91)discard;
        float scatter=.5+.5*sin(8.91*foam.z+foam.x*11.);
        float strength=(1.-smoothstep(.44,2.54,foam.y))*smoothstep(.0,.19,foam.y);
        float alpha=(.36+.42*scatter)*(1.-smoothstep(.59,1.,foam.x))*strength;
        vec3 tint=mix(vec3(.51,.64,.72)+vec3(.61,.32,.138)*sky.w,vec3(.053,.084,.114),sky.x);
        gl_FragColor=vec4(tint*(.66+.48*foam.x+.21*scatter),alpha);
      }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.name='Quay / falling spray'
  mesh.frustumCulled=false
  mesh.renderOrder=1
  scene.add(mesh)
  return mesh
}

export function splash(scene,plans,events,weather,small,entries=wavelets()){
  const hits=waterEntries(plans,events)
  const mesh=crown(scene,entries,weather,small)
  return (t,walk,count,now)=>{
    let active=0,above=false
    for(let i=count-1;i>=0&&active<entries.length;i--){
      const step=walk[i],age=now-step.time
      if(age>=7.6)break
      if(age<0||step.base!==seaLevel)continue
      entries[active++].set(step.x,step.z,age,1.62)
      if(age<3.3)above=true
    }
    for(const h of hits){
      if(active===entries.length)break
      const age=t-h.at
      if(age<0||age>=7.6)continue
      entries[active++].set(h.x,h.z,age,h.energy)
      if(age<3.3)above=true
      if(active===entries.length)break
    }
    for(let i=active;i<entries.length;i++)entries[i].set(0,0,-1,0)
    mesh.visible=above
    return active>0
  }
}
