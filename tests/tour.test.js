import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {body,axle} from '../src/gt500.js'
import {Circuit} from '../src/track.js'
import {TourCamera,vistas} from '../src/tour.js'
import {cars} from '../src/vehicles.js'
import {CarDynamics} from '../src/dynamics.js'
import {Pilot} from '../src/pilot.js'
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

for(const [id,entry] of vistas)test(id+' entrance frames the landmark and every car until the next shot',()=>{
  const {point,origin,end,sky}=entry,dt=1/120,v=new Vector3()
  const points=[]
  if(id==='tower')points.push([point.x,point.top,point.z])
  else for(let i=0;i<48;i++){
    const a=i*Math.PI/24,r=point.radius+3.25,d=Math.sin(a)*r
    points.push([point.x+Math.cos(point.heading)*d,point.y+Math.cos(a)*r,point.z-Math.sin(point.heading)*d])
  }
  for(const spec of cars)for(const aspect of [16/9,390/844,1,2.35]){
    const car=new CarDynamics(spec),pilot=new Pilot(track),tour=new TourCamera(track,entry)
    const camera=new PerspectiveCamera(44,aspect,.24,1220)
    const start=track.at(origin)
    car.reset(start.x,start.z,start.heading)
    let extent=0,edge=0,shot
    for(let i=0;i<120*15;i++){
      const p=track.nearest(car.x,car.z)
      if(i%6===0||p.m>=end){
        shot=tour.place(camera,car,p,6*dt,true)
        if(p.m>=end)break
        assert.equal(shot,id==='wheel'?'pier-wheel':'broadcast-tower')
        camera.updateMatrixWorld()
        function check(x,y,z){
          v.set(x,y,z).project(camera)
          extent=Math.max(extent,Math.abs(v.x),Math.abs(v.y))
          assert.ok(v.z>=-1&&v.z<=1)
        }
        const s=Math.sin(car.heading),c=Math.cos(car.heading)
        for(const x of [-1.02,1.02])for(const z of [-spec.body.halfLength,spec.body.halfLength]){
          for(const y of [0,spec.body.height])check(car.x+x*c+z*s,y,car.z-x*s+z*c)
        }
        for(const q of points)check(...q)
        edge=Math.max(edge,track.nearest(camera.position.x,camera.position.z).distance)
      }
      pilot.plan(car,p,sky,dt)
      car.step(dt,pilot.input,sky)
      track.contain(car,track.nearest(car.x,car.z))
    }
    assert.ok(extent<.98&&edge<9.9,spec.id+' '+aspect+' extent '+extent+' edge '+edge)
    assert.equal(shot,id==='wheel'?'shops':'quay')
  }
})

test('each Supra can finish full demo laps from either entrance on wet or dry asphalt',()=>{
  for(const spec of cars)for(const rain of [0,1])for(const {origin} of vistas.values()){
    const {driver,finish}=drive(track,rain,0,0,origin,spec)
    assert.equal(driver.car.spec,spec)
    assert.ok(finish>55&&finish<76,spec.id+' completed the lap')
    assert.equal(driver.collisions,0)
    assert.ok(driver.maxOffset<3.5)
    assert.ok(driver.driftSeconds>12)
  }
})
