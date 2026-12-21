import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {aimFoot,openDeck,Pursuit,pursuitPose,runningFoot,stance,trampled,fallIn} from '../src/pursuit.js'
import {Circuit,GRID,HALF_WIDTH,gantries} from '../src/track.js'
import {cars} from '../src/vehicles.js'
import {CarDynamics} from '../src/dynamics.js'
import {readMinus} from '../src/minus-model.js'
import {targets,windUp,landfall} from '../src/harbour.js'
import {Conditions} from '../src/conditions.js'
import {addLeviathan} from '../src/leviathan.js'

const track=new Circuit(),dt=1/120
const load=name=>Uint8Array.from(readFileSync('public/assets/'+name+'.bin')).buffer
function play(manoeuvre,spec,rain=.23){
  const car=new CarDynamics(spec),game=new Pursuit(track)
  const start=track.at(GRID)
  car.reset(start.x,start.z,start.heading)
  let goal,hit,warning,count=0
  for(let i=0;i<2100;i++){
    const time=i*dt
    const t=goal?time-goal.mark:0
    const braking=manoeuvre==='brake'&&t>.18&&t<1.38
    const steer=manoeuvre==='turn'&&t>.18&&t<.84?goal.side:0
    car.step(dt,{throttle:braking?0:1,steer,brake:+braking},rain)
    const p=track.nearest(car.x,car.z)
    track.contain(car,p)
    const state=game.tick(car,p,time,dt)
    if(time<fallIn)assert.equal(state,null)
    if(state?.warning){goal=state.target;warning={...goal}}
    if(goal){
      assert.equal(goal.x,warning.x)
      assert.equal(goal.z,warning.z)
      assert.equal(goal.hit,warning.hit)
    }
    if(state?.landed){hit=state;count++}
    if(game.defeat||state?.missed)break
  }
  assert.equal(count,1)
  assert.ok(warning.mark>fallIn&&hit.time>warning.mark+1.25)
  return {car,game,hit,warning}
}

test('both quay impacts precede the chase, steering and braking each evade a locked stomp',()=>{
  assert.ok(fallIn>landfall.at(-1)-windUp)
  for(const spec of cars)for(const rain of [0,.23,1]){
    const straight=play(null,spec,rain)
    assert.equal(straight.game.defeat,straight.hit)
    for(const mode of ['turn','brake']){
      const dodged=play(mode,spec,rain)
      assert.equal(dodged.game.defeat,null)
      assert.equal(dodged.game.evaded,1)
      assert.deepEqual(dodged.warning,straight.warning)
    }
  }
})
test('the last impact and the earlier warning can be sought without advancing the hunt',()=>{
  const {game,car,warning,hit}=play()
  const saved=game.at(warning.mark+.3)
  assert.equal(game.at(1),null)
  assert.equal(game.at(warning.mark-.02).target,null)
  assert.equal(saved.target.hit,warning.hit)
  assert.equal(game.at(hit.time).evaded,0)
  assert.ok(game.at(hit.time-.1).runner<game.at(hit.time).runner)
  assert.equal(game.tick(car,track.nearest(car.x,car.z),60,dt),hit)
  assert.deepEqual(game.at(warning.mark+.3),saved)
  game.reset()
  assert.equal(game.defeat,null)
  assert.equal(game.at(hit.time),null)
})
test('each unlocked side leaves an escape corridor, including turns and both survey wraps',()=>{
  let open=0
  for(let m=0;m<track.length;m+=4){
    assert.equal(openDeck(track,m),openDeck(track,m+track.length*2))
    if(!openDeck(track,m))continue
    open++
    for(const side of [-1,1])for(let n=0;n<4;n++){
      const goal=aimFoot(track,m,side,1,1.56,n)
      assert.ok(trampled(goal,track.at(m,side*5)))
      for(let yaw=-1.5;yaw<1.55;yaw+=.26){
        const car=track.at(m,-side*(HALF_WIDTH-3))
        car.heading+=yaw
        assert.ok(!trampled(goal,car))
      }
    }
  }
  assert.ok(open>track.length/10)
  for(const place of [GRID,0,199,1380,940,...gantries])assert.ok(!openDeck(track,place))
})
test('the running cycle locks its planted ankle and both attack feet solve the actual target',async()=>{
  const root=new T.Group(),monster=await readMinus(load('minus'))
  const move=addLeviathan(root,new Conditions(),{monster,collapse:load('collapse')},targets())
  const v=new T.Vector3()
  for(const side of [-1,1]){
    const start=23*(side===1?18:19)-6
    const planted=runningFoot(track,start,side)
    for(let k=-6;k<7;k++){
      const step=runningFoot(track,start+k,side)
      assert.ok(Math.hypot(planted.x-step.x,planted.z-step.z)<1e-7)
    }
    const bone=root.getObjectByName(side>0?'ankle.R':'ankle.L')
    for(let m=0;m<track.length;m+=11.6)if(openDeck(track,m)){
      const target=aimFoot(track,m,side,10,1.6)
      for(const t of [0,.11,stance]){
        const pose=pursuitPose(track,{runner:m-30+32*t,time:target.hit+t,since:12,join:1,target})
        move(12,pose)
        bone.getWorldPosition(v)
        assert.ok(Math.hypot(v.x-target.ankleX,v.z-target.ankleZ,v.y+.33-(side<0?12.746425:12.63775))<.001)
      }
    }
  }
})
