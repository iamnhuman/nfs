import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {Chase} from '../src/camera.js'
import {Conditions} from '../src/conditions.js'
import {CarDynamics} from '../src/dynamics.js'
import {targets,windUp} from '../src/harbour.js'
import {protectCamera,rearPursuit,defeatCamera} from '../src/intercept.js'
import {addLeviathan} from '../src/leviathan.js'
import {readMinus} from '../src/minus-model.js'
import {Pursuit,pursuitPose,aimFoot} from '../src/pursuit.js'
import {Replay} from '../src/replay.js'
import {Circuit,GRID} from '../src/track.js'
import {a90,a80,gt500} from '../src/vehicles.js'

globalThis.matchMedia=()=>({matches:false})
const track=new Circuit(),dt=1/120
const monster=await readMinus(Uint8Array.from(readFileSync('public/assets/minus.bin')).buffer)

function rig(compact){
  const scene=new T.Group()
  const move=addLeviathan(scene,new Conditions(),{monster},targets(),compact)
  const model=scene.getObjectByName('Godzilla / Minus')
  const protect=protectCamera(model,track)
  // Independent of the camera solver. Sample the actual animated sole and
  // check both surface separation and whether it encloses the lens.
  const {index,attributes:{skinIndex}}=model.geometry
  const foot=model.skeleton.bones.map(b=>/^(ankle|foot|toe|knee)/.test(b.name))
  const points=new Map(),faces=[]
  for(let i=0;i<index.count;i+=3){
    const ids=[index.getX(i),index.getX(i+1),index.getX(i+2)]
    if(!ids.some(id=>foot[skinIndex.getX(id)]))continue
    faces.push(new T.Triangle(...ids.map(id=>{
      if(!points.has(id))points.set(id,new T.Vector3())
      return points.get(id)
    })))
  }
  assert.ok(faces.length>500)
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(-.002,-1,.003).normalize())
  const out=new T.Vector3()
  function distance(eye){
    for(const [i,p] of points)model.getVertexPosition(i,p).applyMatrix4(model.matrixWorld)
    ray.origin.copy(eye)
    let closest=Infinity,hits=0
    for(const face of faces){
      if(ray.intersectTriangle(face.a,face.b,face.c,false,out))hits++
      face.closestPointToPoint(eye,out)
      closest=Math.min(closest,eye.distanceToSquared(out))
    }
    return (hits%2?-1:1)*Math.sqrt(closest)
  }
  return {move,protect,distance}
}

test('both feet retract a blocked boom and cut outside a covered cockpit on either detail level',()=>{
  for(const compact of [false,true]){
    const {move,protect,distance}=rig(compact)
    for(const side of [-1,1]){
      const target=aimFoot(track,600,side,10,1.6)
      const state={time:target.hit,since:12,target,runner:570,join:1}
      const pose=pursuitPose(track,state)
      move(windUp+state.time,pose)
      const cam=new T.PerspectiveCamera(46,1.78,.42,1500)
      const eye=new T.Vector3(target.x,2.15,target.z)
      assert.ok(distance(eye)<-1)
      const car=track.at(619,-side*6),focus=new T.Vector3(car.x,.76,car.z)
      cam.position.copy(eye)
      cam.lookAt(focus)
      assert.equal(protect(cam,car,pose,state,'still'),false)
      assert.ok(distance(cam.position)>1.2)
      assert.ok(cam.position.distanceTo(focus)<eye.distanceTo(focus))
      assert.ok(cam.fov>46&&cam.fov<90)
      cam.updateMatrixWorld()
      assert.ok(Math.abs(focus.clone().project(cam).x)<.001)
      for(const mode of [3,'rear','defeat']){
        cam.position.copy(eye)
        assert.equal(protect(cam,target,pose,state,mode),true)
        assert.ok(distance(cam.position)>2)
      }
    }
  }
})

test('first chase, hard braking, dodge and look back keep the lens outside without emergency cuts',()=>{
  const {move,protect,distance}=rig(false)
  for(const [spec,mode,drive] of [[a90,0,'brake'],[a90,0,'turn'],[gt500,1,'turn'],[a80,'rear','straight']]){
    const car=new CarDynamics(spec),start=track.at(GRID),hunt=new Pursuit(track)
    car.reset(start.x,start.z,start.heading)
    const cam=new T.PerspectiveCamera(46,mode===1?.45:1.78,.42,1500)
    const chase=new Chase(cam,{addEventListener(){}},track)
    chase.reset(car,true)
    const back=mode==='rear'
    chase.mode=back?0:mode
    const replay=new Replay()
    let goal,frames=0
    for(let i=0;i<=1900;i++){
      const time=i*dt,u=goal?time-goal.mark:0
      const brake=drive==='brake'&&u>.18&&u<1.38
      const steer=drive==='turn'&&u>.18&&u<.84?goal.side:0
      const input={throttle:brake?0:1,steer,brake:+brake}
      car.step(dt,input,.23)
      const c=track.nearest(car.x,car.z)
      track.contain(car,c)
      const state=hunt.tick(car,c,time,dt)
      if(state?.warning)goal=state.target
      replay.record(time,car,input,{active:false})
      if(i%4&&!hunt.defeat&&!state?.contact)continue
      chase.update(car,4*dt,time,true,back,null)
      if(!state)continue
      const pose=pursuitPose(track,state)
      move(windUp+time,pose)
      if(hunt.defeat)defeatCamera(cam,goal,track,car)
      else if(back)rearPursuit(cam,car,pose,track)
      assert.equal(protect(cam,car,pose,state,hunt.defeat?'defeat':mode),false)
      if(pose.feet.some(f=>Math.hypot(f.x-car.x,f.z-car.z)<50)){
        frames++
        assert.ok(distance(cam.position)>1.1,spec.id+' '+drive+' at '+time)
      }
      if(hunt.defeat)break
    }
    assert.ok(frames>10&&goal)
    assert.equal(!!hunt.defeat,drive==='straight')
    if(drive!=='turn')continue
    // Walk a trackside cut out of order. The tripod should be placed on
    // the free shoulder from the outset and stay there during the strike.
    assert.ok(replay.start())
    replay.mode=1
    let tripod
    for(const delta of [.08,-.06,.16,0,.08]){
      const s=replay.seek((goal.hit+delta-replay.begin)/replay.length)
      const state=hunt.at(s.time),pose=pursuitPose(track,state)
      move(windUp+s.time,pose)
      replay.direct(cam,track,hunt.contacts)
      assert.equal(protect(cam,s.car,pose,state,replay.cut),false)
      assert.ok(distance(cam.position)>1.1)
      tripod??=cam.position.clone()
      assert.ok(tripod.distanceTo(cam.position)<.001)
    }
  }
})
