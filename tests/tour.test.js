import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {body,axle} from '../src/gt500.js'
import {Circuit} from '../src/track.js'
import {TourCamera} from '../src/tour.js'
import {drive} from '../tools/cinema/driver.mjs'

const track=new Circuit()
// Bumper corners, side mirrors, roof and contact patches in chassis space.
const hull=[]
for(const side of [-1,1]){
  for(const [z,x,y] of [[-body.halfLength,0,.067],[-2.23,.971,.107],
    [2.32,.721,.721],[2.45,.944,1.149],[2.43,.46,.064],[body.halfLength,.111,.233],
    [-.432,1.128,.837],[.869,.898,.699],[.351,.298,body.height],
    [-1.39,.791,.769],[1.38,.833,.836],[1.79,.966,.31]])hull.push([x*side,y,z])
  for(const z of [axle.front,axle.rear])hull.push([axle.halfTrack*side,-.016,z])
}

for(const wet of [0,1])test('live tour keeps the driving line clear at every cut, rain '+wet,()=>{
  const {states}=drive(track,wet)
  for(const aspect of [16/9,1,390/844]){
    const camera=new PerspectiveCamera(45,aspect,.42,1220)
    const rail=new TourCamera(track)
    const v=new Vector3(),prev=new Vector3()
    const cuts=[]
    let last,margin=0,edge=0,focus=0
    for(let j=0;j<states.length;j+=4){
      const {car,m}=states[j]
      const shot=rail.place(camera,car,{m},1/30,true)
      camera.updateMatrixWorld()
      const eye=camera.position
      if(shot!==last)cuts.push(shot)
      else if(rail.fixed)assert.ok(prev.distanceTo(eye)<.00001)
      else assert.ok(prev.distanceTo(eye)<2.8,'camera jump inside '+shot)
      prev.copy(eye);last=shot
      if(rail.bokeh)focus++
      const s=Math.sin(car.heading),c=Math.cos(car.heading)
      for(const [x,y,z] of hull){
        v.set(car.x+x*c+z*s,y,car.z-x*s+z*c).project(camera)
        assert.ok(v.z>=-1&&v.z<=1)
        margin=Math.max(margin,Math.abs(v.x),Math.abs(v.y))
      }
      if(m>=126&&m<411){
        v.set(-84,65,-334).project(camera)
        assert.ok(Math.abs(v.x)<.88&&v.y>0&&v.y<.85)
      }
      // At a bend the sightline to a fixed camera can cut across the
      // inside barrier, even if both the camera and the car are on asphalt.
      for(let k=0;k<8;k++){
        const x=eye.x+(car.x-eye.x)*k/8,z=eye.z+(car.z-eye.z)*k/8
        edge=Math.max(edge,track.nearest(x,z).distance)
      }
    }
    assert.ok(edge<9.9)
    assert.ok(margin<.96)
    assert.ok(focus>100)
    assert.equal(cuts.length,17)
    assert.equal(new Set(cuts).size,cuts.length)
  }
})

test('tour optics respect the frame interval and the economy profile',()=>{
  const camera=new PerspectiveCamera(45,16/9,.4,1220),rail=new TourCamera(track)
  const {car}=drive(track).states[0]
  const initial={...car}
  for(const dt of [1/144,1/60,1/30,0]){
    rail.place(camera,car,{m:0},dt,false)
    assert.equal(rail.bokeh,null)
    assert.ok(rail.shutter*dt<=.008601)
  }
  assert.equal(rail.shutter,0)
  assert.deepEqual(car,initial)
})
