import {axle as gtAxle} from './rolling.js'
import {HALF_WIDTH} from './track.js'

const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
const ramp=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}

// Relative slip at a rear contact, including the velocity of the tyre pivot
// under yaw. Wheel separation and spin come from the selected chassis.
// T is an effective tread-surface temperature, not the bulk carcass.
export function heatContact(wheel,car,sin,cos,dt,wet){
  const axle=car.spec?.axle??gtAxle
  const s=wheel.side,angular=car.yawRate
  const forward=-sin*car.vx-cos*car.vz+angular*axle.halfTrack*s
  const lateral=cos*car.vx-sin*car.vz+angular*axle.rear
  const spin=car.wheelSpin*axle.radius-forward
  const slip=Math.hypot(spin,lateral)
  const force=clamp(2370+105*car.accel+68*s*car.lateralAccel,820,4140)
  const friction=(.94-.29*wet)*force*ramp(.78,4.38,slip)
  const power=slip*friction
  const cooling=.79+.017*car.speed+wet*1.14
  const equilibrium=24+power/(77*cooling)
  wheel.temperature=clamp(equilibrium+(wheel.temperature-equilibrium)*Math.exp(-dt*cooling),24,348)
  wheel.load=force
  wheel.slip=slip
  wheel.scrub=lateral
  wheel.spin=spin
  const abrasion=ramp(2.61,11.3,slip)*ramp(2400,17800,power)
  const thermal=.22+.78*ramp(31,139,wheel.temperature)
  return abrasion*thermal*(1-.43*wet)*clamp(force/2190,.5,1.2)
}

// A sparse particle-in-cell velocity field on an integer, world-aligned
// lattice. Scatter → mass normalisation → pressure solve → gather. Velocity
// is relative to the ambient air. Empty neighbours stay at ambient pressure.
export class WakeGrid {
  constructor(compact=false){
    const n=this.n=compact?32:46,h=compact?8:11
    const size=n*n*h
    this.up=n*n
    this.scale=(n-4)/32
    this.h=h
    this.active=new Uint16Array(size)
    this.count=0
    for(const name of ['mass','u','v','w','div','p','scratch'])this[name]=new Float32Array(size)
    this.delta=[0,1,n,n+1,n*n,n*n+1,n*n+n,n*n+n+1]
  }
  clear(cx,cz){
    const {active,mass,u,v,w,div,p,scratch}=this
    for(let i=0;i<this.count;i++){
      const k=active[i]
      mass[k]=u[k]=v[k]=w[k]=div[k]=p[k]=scratch[k]=0
    }
    this.count=0
    this.x0=Math.floor(cx*this.scale)-this.n/2
    this.z0=Math.floor(cz*this.scale)-this.n/2
  }
  scatter(a,windX,windZ){
    const {n,scale,up,delta,active,mass,u,v,w}=this
    const x=a.x*scale-this.x0,y=a.y*scale+1,z=a.z*scale-this.z0
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z)
    if(i<1||i>=n-2||k<1||k>=n-2||j<1||j>=this.h-2){a.cell=-1;return}
    const x1=x-i,z1=z-k,y1=y-j
    const x0=1-x1,z0=1-z1,y0=1-y1
    const origin=a.cell=i+k*n+j*up
    const f=a.weights
    f[0]=x0*z0*y0;f[1]=x1*z0*y0;f[2]=x0*z1*y0;f[3]=x1*z1*y0
    f[4]=x0*z0*y1;f[5]=x1*z0*y1;f[6]=x0*z1*y1;f[7]=x1*z1*y1
    for(let c=0;c<8;c++){
      const l=origin+delta[c],weight=f[c]
      if(weight<.00001)continue
      if(!mass[l])active[this.count++]=l
      mass[l]+=weight
      u[l]+=weight*(a.vx-windX)
      v[l]+=weight*a.vy
      w[l]+=weight*(a.vz-windZ)
    }
  }
  project(){
    const {n,up,active,count,mass,u,v,w,div}=this
    let p=this.p,q=this.scratch
    for(let i=0;i<count;i++){
      const k=active[i],inverse=1/(mass[k]+.053)
      u[k]*=inverse;v[k]*=inverse;w[k]*=inverse
    }
    // Paired backward divergence and forward gradient. Cell width and
    // time step cancel in this projection of velocity increments.
    for(let i=0;i<count;i++){
      const k=active[i]
      div[k]=(u[k]-u[k-1])+(v[k]-v[k-up])+(w[k]-w[k-n])
    }
    for(let pass=0;pass<8;pass++){
      for(let i=0;i<count;i++){
        const k=active[i]
        q[k]=(p[k+1]+p[k-1]+p[k+up]+p[k-up]+p[k+n]+p[k-n]-div[k])/6
      }
      const tmp=p;p=q;q=tmp
    }
    for(let i=0;i<count;i++){
      const k=active[i]
      u[k]-=p[k+1]-p[k];v[k]-=p[k+up]-p[k];w[k]-=p[k+n]-p[k]
      if(k>=up&&k<2*up&&v[k]<0)v[k]=0
    }
  }
  gather(a,windX,windZ,mix){
    if(a.cell<0)return
    const {delta,u,v,w}=this
    let x=0,y=0,z=0
    for(let d=0;d<8;d++){
      const k=a.cell+delta[d],f=a.weights[d]
      x+=u[k]*f;y+=v[k]*f;z+=w[k]*f
    }
    a.vx+=mix*(windX+x-a.vx)
    a.vy+=mix*(y-a.vy)
    a.vz+=mix*(windZ+z-a.vz)
  }
}

const rate=30,step=1/rate
const frameAt=t=>Math.floor(t*rate+.000001)
const recordSize=6

// A trajectory belongs to the emission record, not to the visible instance
// slot. The latter can wrap several times during a single 12-second replay.
export class TireFlow {
  constructor(batch,compact=false){
    this.grid=new WakeGrid(compact)
    this.batch=batch
    this.archive=new Array(batch.logSize)
    this.packets=Array.from({length:batch.capacity},()=>({weights:new Float32Array(8)}))
    this.active=new Uint16Array(batch.capacity)
    this.windX=1;this.windZ=.26
    batch.born=(slot,record)=>this.birth(slot,record)
    this.reset()
  }
  reset(){
    for(const a of this.packets)a.end=-1
    this.grid.clear(0,0)
    this.tick=this.count=0
  }
  birth(slot,record){
    const values=this.batch.buffer.array,i=12*slot,a=this.packets[slot]
    if(values[i+3]<=0){a.end=-1;return}
    const start=a.start=values[i+11]
    a.end=start+values[i+7]
    a.x=values[i];a.y=values[i+1];a.z=values[i+2]
    a.vx=values[i+4];a.vy=values[i+5];a.vz=values[i+6]
    a.heat=clamp(.28+values[i+8]*1.48,.33,1.21)
    a.seed=values[i+9]
    const row=this.archive[record]??={history:new Float32Array(96*recordSize)}
    row.first=frameAt(start);row.n=0
    a.row=row
  }
  // The air field follows the vehicle, while packets use world coordinates
  // throughout. Outside the local pressure grid the wake mixes into the wind.
  advance(now,car,weather,road){
    const axle=car.spec?.axle??gtAxle
    const last=frameAt(now)
    const sin=Math.sin(car.heading),cos=Math.cos(car.heading)
    const ux=road?Math.cos(road.heading):0,uz=road?-Math.sin(road.heading):0
    const rain=weather?.rain||0,shelter=weather?.shelter||0
    const {grid,packets,active}=this
    // An empty scene costs no pressure sweeps. Clamp long discontinuities
    // to the maximum lifetime of a hot parcel.
    this.tick=Math.max(this.tick,last-96)
    while(this.tick<last){
      const time=++this.tick*step
      const x=car.x-car.vx*(now-time),z=car.z-car.vz*(now-time)
      const gust=(1-.91*shelter)*(1+.71*rain)
      const windX=(this.windX+.27*Math.sin(time*.74+z*.038))*gust
      const windZ=(this.windZ+.28*Math.sin(time*.84-x*.043))*gust
      let count=0
      grid.clear(x,z)
      for(let i=0;i<packets.length;i++){
        const a=packets[i]
        if(a.end<=time||a.start>=time)continue
        const dt=a.dt=Math.min(step,time-a.start)
        active[count++]=i
        // Drift first. A display sample extrapolated up to the next solve
        // and the corresponding simulated position meet exactly at the tick.
        a.x+=dt*a.vx;a.y+=dt*a.vy;a.z+=dt*a.vz
        if(a.y<.089){a.y=.089;a.vy=Math.max(a.vy,0)}
        const rx=a.x-x,rz=a.z-z,along=sin*rx+cos*rz,across=cos*rx-sin*rz
        const behind=along-axle.rear
        if(road&&a.y<.84&&Math.abs(behind)<10){
          const side=(a.x-road.x)*ux+(a.z-road.z)*uz
          if(Math.abs(side)>HALF_WIDTH-.075){
            const depth=side-clamp(side,-HALF_WIDTH+.075,HALF_WIDTH-.075)
            const vn=a.vx*ux+a.vz*uz
            a.x-=depth*ux;a.z-=depth*uz
            if(vn*side>0){
              a.vx-=1.14*vn*ux;a.vz-=1.14*vn*uz
              a.vy+=.48*Math.abs(vn)
            }
          }
        }
        if(behind>-.46&&behind<.95&&Math.abs(across)<.87&&a.y<1.07){
          const shift=(across<0?-1:1)*(.877-Math.abs(across))
          a.x+=cos*shift;a.z-=sin*shift
        }
        const age=time-a.start
        const flow=car.speed*.124*Math.exp(-1.92*age)*clamp(1-Math.abs(across)*.162)
        const damping=1-Math.exp(-dt*(1.35+rain*.49))
        const fade=Math.exp(-dt*(1.22+rain*.58))
        a.heat*=fade
        // A divergence-free cross wind and two counter-rotating vortices
        // shed from the rear corners. Opposite sides lift the centre wake.
        const phi=.94*time+.46*a.z+.31*a.y
        const psi=.7*time+.62*a.x-.35*a.y
        let cross=0,lift=0
        if(behind>0&&behind<18&&Math.abs(across)<5){
          const strength=Math.min(7,car.speed*.236)*Math.exp(-.16*behind)*ramp(0,1.42,behind)
          const dy=a.y-.58-.028*behind
          for(let s=-1;s<=1;s+=2){
            const dx=across-s*(.96+.072*behind)
            const circulation=-s*strength/(.49+dx*dx+dy*dy)
            cross-=dy*circulation;lift+=dx*circulation
          }
        }
        a.vx+=(windX-sin*flow+.41*Math.sin(phi)-a.vx)*damping+dt*cos*cross
        a.vz+=(windZ-cos*flow+.4*Math.cos(psi)-a.vz)*damping-dt*sin*cross
        a.vy+=dt*(4.38*a.heat+.57+.59*Math.sin(psi+phi)+lift-1.18*a.vy)
        grid.scatter(a,windX,windZ)
      }
      if(count)grid.project()
      for(let i=0;i<count;i++){
        const a=packets[active[i]],row=a.row
        grid.gather(a,windX,windZ,1-Math.exp(-4.8*a.dt))
        const k=(this.tick-row.first-1)*recordSize,history=row.history
        if(k<0||k>=history.length)continue
        row.n=this.tick-row.first
        history[k]=a.x;history[k+1]=a.y;history[k+2]=a.z
        history[k+3]=a.vx;history[k+4]=a.vy;history[k+5]=a.vz
      }
    }
    this.present(now,false)
  }
  // Sample the same drift on either side of a seek, without rewinding the
  // pressure solver or disturbing any of the live vehicle state.
  present(now,playback){
    const {buffer,mesh,selected,log}=this.batch
    const count=mesh.geometry.instanceCount,data=buffer.array,tick=frameAt(now)
    this.count=0
    for(let i=0;i<count;i++){
      const k=i*12
      if(data[k+3]<=0||now-data[k+11]>=data[k+7]||now<data[k+11]-.0001)continue
      const record=playback?selected[count-1-i]:i
      const row=playback?this.archive[record]:this.packets[i].row
      if(!row)continue
      const n=clamp(tick-row.first,0,row.n)
      const src=n?row.history:playback?log:data
      const j=n?(n-1)*recordSize:record*12
      const dt=Math.max(0,now-(n?(row.first+n)*step:data[k+11]))
      if(!n&&!playback){
        const a=this.packets[i]
        data[k]=a.x+dt*a.vx;data[k+1]=a.y+dt*a.vy;data[k+2]=a.z+dt*a.vz
      }else{
        data[k]=src[j]+dt*src[j+3+(n?0:1)]
        data[k+1]=src[j+1]+dt*src[j+4+(n?0:1)]
        data[k+2]=src[j+2]+dt*src[j+5+(n?0:1)]
      }
      this.count++
    }
    if(this.count){
      buffer.clearUpdateRanges()
      buffer.addUpdateRange(0,count*12)
      buffer.needsUpdate=true
    }
  }
}
