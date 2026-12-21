import * as T from 'three'
import {body as gtBody,lights as optics} from './gt500.js'
import {HALF_WIDTH} from './track.js'
import {hallWeight} from './depot.js'

const perCar=5
export const maxBounces=2*perCar

// Headlamp cookie and the CPU light transport use one distribution. u and v
// are tangent plane coordinates divided by the cone tangent, both in [-1,1].
export const headlampCone=.557
export function beamPower(u,v){
  const cutoff=1-T.MathUtils.smoothstep(v,.054-.042*u,.142-.042*u)
  return cutoff*(.135+.865*Math.exp(-2.61*u*u-10.84*v*v))
}
export function headlampIntensity(weather){
  return 242+151*weather.night+46*weather.shelter
}

// Quadrature over solid angle. Integrate the individual spots, including
// penumbra and cutoff, before redistributing flux at the first surface hit.
function samples(cols,rows){
  const rays=[],t=Math.tan(headlampCone)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const u=2*(i+.5)/cols-1,v=1.19*(j+.5)/rows-1
    const radius2=u*u+v*v
    if(radius2>=1)continue
    const dome=1/Math.sqrt(1+t*t*radius2)
    const penumbra=T.MathUtils.smoothstep(dome,Math.cos(headlampCone),Math.cos(headlampCone*.6))
    const solidAngle=dome**3*t*t*2*1.19/(cols*rows)
    const flux=beamPower(u,v)*penumbra*solidAngle
    if(flux>.00001)rays.push({u:u*t,v:v*t,flux})
  }
  return rays
}

// An oriented proxy for the other vehicle, with a gap below the rocker.
// Compute its four segments in the same frame as the concrete barriers.
function edge(a,b,normalX,normalZ,low,high,kind){
  return {x:a.x,z:a.z,dx:b.x-a.x,dz:b.z-a.z,normalX,normalZ,low,high,kind}
}
function hull(car,list){
  const body=car.spec?.body??gtBody
  const x=car.x,z=car.z,s=Math.sin(car.heading),c=Math.cos(car.heading)
  const at=(u,v)=>({x:x+c*u+s*v,z:z-s*u+c*v})
  for(const k of [-1,1]){
    list.push(edge(at(body.halfWidth*k,-body.halfLength),at(body.halfWidth*k,body.halfLength),c*k,-s*k,.15,.963,4))
    list.push(edge(at(-body.halfWidth,body.halfLength*k),at(body.halfWidth,body.halfLength*k),s*k,c*k,.15,.93,4))
  }
}

// Keep first moments of position and a second moment for the effective disk
// radius. The near and far pavement, the two rails and the vehicle must
// stay separate so opposing normals never cancel each other out.
class Patch{
  constructor(){this.reset()}
  reset(){this.flux=this.x=this.y=this.z=this.nx=this.ny=this.nz=this.squared=0}
  add(f,x,y,z,nx,ny,nz){
    this.flux+=f
    this.x+=x*f;this.y+=y*f;this.z+=z*f
    this.nx+=nx*f;this.ny+=ny*f;this.nz+=nz*f
    this.squared+=f*(x*x+y*y+z*z)
  }
  store(lights,i,albedo){
    if(this.flux<1e-8)return
    const f=this.flux,x=this.x/f,y=this.y/f,z=this.z/f
    const radius=Math.max(.265,this.squared/f-x*x-y*y-z*z)
    const length=Math.max(1e-8,Math.hypot(this.nx,this.ny,this.nz))
    const a=i*12
    const color=albedo
    // E/pi at the receiver. Both surfaces use a Lambertian diffuse lobe.
    const E=f/(Math.PI*Math.PI)
    lights[a]=x;lights[a+1]=y;lights[a+2]=z;lights[a+3]=radius
    lights[a+4]=this.nx/length;lights[a+5]=this.ny/length;lights[a+6]=this.nz/length
    lights[a+7]=f
    lights[a+8]=color.r*E;lights[a+9]=.855*color.g*E;lights[a+10]=.642*color.b*E
  }
}

const asphalt=new T.Color(.074,.079,.092)
const concrete=new T.Color(.184,.192,.21)
const enamel=new T.Color(.35,.32,.31)

// Instant radiosity for the moving headlights. The static bake does not
// contain cars. Trace against the two nearby guardrails cut from the circuit,
// the road and the other car. Return non-negative first-bounce contributions.
export class HeadlampBounce{
  constructor(track,small=false){
    this.track=track
    this.rays=small?samples(8,7):samples(15,12)
    this.patches=Array.from({length:maxBounces},()=>new Patch())
    this.lights=new Float32Array(maxBounces*12)
    this.edges=[]
    this.rails=[]
    for(let i=0;i<track.points.length;i++){
      for(const side of [-1,1]){
        const a=track.at(i*track.step,side*(HALF_WIDTH+.145))
        const b=track.at((i+1)*track.step,side*(HALF_WIDTH+.145))
        const length=Math.hypot(b.x-a.x,b.z-a.z)
        this.rails.push(edge(a,b,side*(b.z-a.z)/length,-side*(b.x-a.x)/length,0,.78,side<0?2:3))
      }
    }
  }
  cast(car,cursor,weather,other,paint,index){
    const {track,edges,rails,rays,patches,lights}=this
    edges.length=0
    const base=Math.floor(cursor.m/track.step),reach=Math.ceil(36/track.step)
    if(other&&Math.hypot(car.x-other.x,car.z-other.z)<31)hull(other,edges)
    for(let k=base-reach;k<=base+reach;k++){
      const start=(k*2+rails.length)%rails.length
      for(let i=start;i<=start+1;i++){
        const e=rails[i]
        if((e.x-car.x)**2+(e.z-car.z)**2<32**2)edges.push(e)
      }
    }
    const c=Math.cos(car.heading),s=Math.sin(car.heading)
    const intensity=headlampIntensity({night:weather.night,shelter:hallWeight(car.x,car.z)})
    for(const side of [-1,1]){
      const [lateral,height,front]=(car.spec?.lights??optics).front
      const x=car.x+lateral*side*c+front*s,z=car.z-lateral*side*s+front*c
      for(const ray of rays){
        const u=ray.u+side*.0318,dx=-s+c*u,dz=-c-s*u,dy=ray.v-.0528
        let t=dy<-.001?-height/dy:30
        let hit=null
        if(t>30)t=30
        for(let j=0;j<edges.length;j++){
          const e=edges[j]
          const cross=dx*e.dz-dz*e.dx
          if(Math.abs(cross)<1e-6)continue
          const a=e.x-x,b=e.z-z
          const d=(a*e.dz-b*e.dx)/cross
          if(d<.015||d>=t)continue
          const f=(a*dz-b*dx)/cross
          if(f<0||f>1)continue
          const y=height+d*dy
          if(y<e.low||y>e.high)continue
          if(dx*e.normalX+dz*e.normalZ>=0)continue
          t=d;hit=e
        }
        if(t>=30)continue
        const dist=t*Math.sqrt(1+u*u+dy*dy)
        // Three's artistic direct falloff is d^-1.77, integrated here
        // against the footprint area that grows with d^2.
        const flux=ray.flux*intensity*dist**.23*(1-(dist/54)**4)**2
        const y=height+t*dy
        if(hit)patches[index+hit.kind].add(flux,x+t*dx,y,z+t*dz,hit.normalX,0,hit.normalZ)
        else {
          const far=T.MathUtils.smoothstep(dist,5,9)
          const energy=flux*(1-.32*weather.wetness)
          patches[index].add(energy*(1-far),x+t*dx,0,z+t*dz,0,1,0)
          patches[index+1].add(energy*far,x+t*dx,0,z+t*dz,0,1,0)
        }
      }
    }
    patches[index].store(lights,index,asphalt)
    patches[index+1].store(lights,index+1,asphalt)
    patches[index+2].store(lights,index+2,concrete)
    patches[index+3].store(lights,index+3,concrete)
    patches[index+4].store(lights,index+4,paint||enamel)
  }
  update(car,cursor,weather,partner,ownColor,partnerColor){
    this.lights.fill(0)
    for(const p of this.patches)p.reset()
    this.cast(car,cursor,weather,partner,partnerColor,0)
    if(partner)this.cast(partner,this.track.nearest(partner.x,partner.z),weather,car,ownColor,perCar)
    return this.lights
  }
}

// The incoming and outgoing cosines are evaluated at the actual fragment,
// so an illuminated road patch cannot light its own coplanar neighbours.
export const reflectedHeadlamps=`
  uniform vec4 bounceLights[${maxBounces*3}];
  vec3 lampBounce(vec3 point,vec3 N){
    vec3 sum=vec3(0.);
    for(int k=0;k<${maxBounces};k++){
      vec4 center=bounceLights[3*k];
      vec4 emit=bounceLights[3*k+1];
      if(emit.w<.00001)continue;
      vec3 d=center.xyz-point;
      float d2=dot(d,d);
      float geom=max(0.,dot(d,N))*max(0.,-dot(d,emit.xyz));
      float weight=(1.-smoothstep(121.,361.,d2))*geom/(max(.02,d2)*(d2+center.w));
      sum+=bounceLights[3*k+2].rgb*weight;
    }
    return sum;
  }
`
