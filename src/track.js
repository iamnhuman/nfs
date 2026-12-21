import {body as gtBody} from './gt500.js'
import { CatmullRomCurve3, Vector3 } from 'three'

// Keep survey distances stable for the baked lighting, track furniture and AI.
// Only race timing wraps at the exposed span, clear of the depot and pylons.
export const GRID = 246
export const farTower=Object.freeze({x:-135,z:-319,h:61})
export const HALF_WIDTH = 10.4
export const gantries=Object.freeze([111,459,562,787,1015,1308,1526,1760])
export const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
export const clamp = (x, min, max) => Math.max(min, Math.min(max, x))

// Track coordinates are metres. The same sampled centreline drives the mesh,
// collision queries, navigation and distance timing.
export class Circuit {
  constructor() {
    const controls = [
      [0,186],[0,75],[0,-72],[0,-105],[-24,-191],[-121,-234],[-191,-216],
      [-218,-158],[-271,-119],[-360,-149],[-424,-104],[-413,-34],[-348,26],
      [-342,82],[-396,161],[-370,250],[-267,299],[-209,277],[-186,209],
      [-126,191],[-90,257],[-39,273],[0,233],
    ]
    const path = new CatmullRomCurve3(controls.map(([x,z])=>new Vector3(x,0,z)), true)
    path.arcLengthDivisions = 8192
    this.length = path.getLength()
    this.points = path.getSpacedPoints(Math.ceil(this.length/1.4))
    this.points.pop()
    this.step = this.length/this.points.length
    this.points.forEach((p,i) => {
      const next = this.points[(i+1)%this.points.length]
      const prev = this.points[(i+this.points.length-1)%this.points.length]
      p.heading = Math.atan2(prev.x-next.x,prev.z-next.z)
      p.dx = next.x-p.x
      p.dz = next.z-p.z
      p.invD2 = 1/(p.dx*p.dx+p.dz*p.dz)
    })
  }

  raceDistance(m,origin=GRID) {
    const d=(m-origin)%this.length
    if(Math.abs(d)<1e-7)return 0
    return d<0?d+this.length:d
  }

  at(m,offset=0) {
    const a = ((m%this.length + this.length)%this.length)/this.step
    const i = Math.floor(a)
    const f = a-i
    const p = this.points[i%this.points.length]
    const next = this.points[(i+1)%this.points.length]
    const h = p.heading + angleDiff(next.heading,p.heading)*f
    return {x:p.x+f*p.dx+Math.cos(h)*offset, z:p.z+f*p.dz-Math.sin(h)*offset, heading:h}
  }

  nearest(x,z) {
    let best = Infinity, idx = 0, fraction = 0
    for(let i=0;i<this.points.length;i++){
      const p=this.points[i]
      const u=x-p.x, v=z-p.z
      if(u*u+v*v>best+4)continue
      const t=clamp((p.dx*u+p.dz*v)*p.invD2,0,1)
      const d=(u-p.dx*t)**2+(v-p.dz*t)**2
      if(d<best){best=d;idx=i;fraction=t}
    }
    const m = (idx+fraction)*this.step
    const p=this.at(m)
    const lateral = (x-p.x)*Math.cos(p.heading)-(z-p.z)*Math.sin(p.heading)
    return {...p, m, distance:Math.sqrt(best), lateral}
  }

  contain(car, p) {
    const body=car.spec?.body??gtBody
    const a = car.heading-p.heading
    const limit=HALF_WIDTH - (Math.abs(Math.cos(a))*body.halfWidth+Math.abs(Math.sin(a))*body.halfLength+.17)
    if(p.distance<=limit)return 0
    const sign=Math.sign(p.lateral)
    const nx=sign*Math.cos(p.heading), nz=-sign*Math.sin(p.heading)
    car.x=p.x+nx*limit
    car.z=p.z+nz*limit
    const impact=Math.max(0,car.vx*nx+car.vz*nz)
    const loss=1-Math.min(.67,impact*.039+.012)
    car.vx=(car.vx-1.18*impact*nx)*loss
    car.vz=(car.vz-1.18*impact*nz)*loss
    // Lean the chassis back along the barrier so a glancing blow is recoverable.
    const tangent = p.heading+(Math.cos(a)<0 ? Math.PI : 0)
    car.heading+=angleDiff(tangent,car.heading)*Math.min(.84,.05+impact*.042)
    return impact
  }
}
