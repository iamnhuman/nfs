import assert from 'node:assert/strict'
import {test} from 'node:test'
import {controls} from '../src/input.js'

function surface(code){
  const handlers={}
  return {classList:{add(){},remove(){}},setPointerCapture(){},dataset:{key:code},
    addEventListener(type,fn){handlers[type]=fn},send(type,data={}){
      handlers[type]({target:this,currentTarget:this,preventDefault(){},...data})
    }}
}
test('touch, keyboard and gamepad input combine and release cleanly on focus loss',()=>{
  const keys=surface(),left=surface('KeyA'),gas=surface('KeyW')
  const buttons=Array.from({length:16},()=>({value:0}))
  const axes=[.64]
  const pad={mapping:'standard',connected:true,buttons,axes}
  let resumed=0,paused=0,cameras=0,weather=0,suspended=0
  const garage=[]
  const page=surface()
  page.querySelectorAll=()=>[left,gas]
  page.getElementById=()=>surface()
  const navigatorDescriptor=Object.getOwnPropertyDescriptor(globalThis,'navigator')
  Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>[null,pad]},configurable:true})
  globalThis.document=page
  globalThis.window=keys
  try{
    const controller=controls({
      camera(){cameras++},climate(){weather++},pause(){paused++},suspend(){suspended++},
      cycleCar(direction){garage.push(direction)},playClip(){return false}
    },{unlock(){resumed++}})
    gas.send('pointerdown',{pointerId:3});left.send('pointerdown',{pointerId:2})
    assert.equal(controller.read().throttle,1);assert.equal(controller.read().steer,1)
    gas.send('lostpointercapture',{pointerId:3})
    assert.equal(controller.read().throttle,0)
    keys.send('keydown',{code:'Space'})
    assert.equal(controller.read().handbrake,1)
    keys.send('blur')
    assert.equal(suspended,1)
    assert.equal(controller.read().handbrake,0)
    assert.equal(controller.read().steer,0)
    buttons[7].value=.633;buttons[6].value=.172;buttons[0].value=1
    buttons[1].value=1;buttons[2].value=1
    buttons[9].value=buttons[3].value=buttons[12].value=1
    for(let i=0;i<23;i++)controller.poll()
    assert.deepEqual([paused,cameras,weather],[1,1,1])
    for(const index of [15,14]){
      buttons[index].value=1
      for(let i=0;i<6;i++)controller.poll()
      buttons[index].value=0
      controller.poll()
    }
    assert.deepEqual(garage,[1,-1])
    const input=controller.read()
    assert.ok(input.steer<-.1&&input.steer>-.75)
    assert.deepEqual([input.throttle,input.brake,input.handbrake,input.back,input.boost],[.633,.172,1,1,1])
    keys.send('keydown',{code:'ArrowUp'})
    assert.equal(controller.read().throttle,1)
    keys.send('keyup',{code:'ArrowUp'})
    assert.equal(controller.read().throttle,.633)
    pad.connected=false;controller.poll()
    assert.deepEqual(controller.read(),{throttle:0,brake:0,steer:0,handbrake:0,boost:0,back:0})
    assert.equal(resumed,4)
    pad.connected=true
    globalThis.navigator.getGamepads=()=>{throw Error('Gamepad disabled in this context')}
    controller.poll()
    keys.send('keydown',{code:'KeyW'})
    assert.equal(controller.read().throttle,1)
  }finally{
    delete globalThis.window;delete globalThis.document
    if(navigatorDescriptor)Object.defineProperty(globalThis,'navigator',navigatorDescriptor)
    else delete globalThis.navigator
  }
})
