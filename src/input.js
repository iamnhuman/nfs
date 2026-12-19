import {get} from './hud.js'

const driving=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight',
  'Space','ShiftLeft','ShiftRight','KeyB']

export function thumbstick(axis=0){
  const amount=Math.max(0,Math.min(1,(Math.abs(axis)-.115)/.885))
  return -Math.sign(axis)*amount*(.56+.44*amount)||0
}

export function controls(actions,audio){
  const keys=new Set(),touches=new Map()
  let pad,prior=0,disabled=false
  const button=i=>pad?.buttons?.[i]?.value||0
  function poll(){
    if(disabled||!globalThis.navigator?.getGamepads)return
    if(document.hidden||document.hasFocus?.()===false){pad=null;return}
    try {
      pad=Array.from(navigator.getGamepads()).find(p=>p?.connected&&p.mapping==='standard')
    }catch{disabled=true;pad=null;return}
    const flags=(button(9)>.5?1:0)|(button(3)>.5?2:0)|(button(12)>.5?4:0)
    const down=flags&~prior
    prior=flags
    if(down&1)actions.pause()
    if(down&2)actions.camera()
    if(down&4)actions.climate()
  }
  function clear(){
    keys.clear()
    for(const el of touches.values())el.classList.remove('down')
    touches.clear()
  }
  const action={
    KeyM:actions.mute, KeyC:actions.camera, KeyH:actions.hide,KeyI:actions.telemetry,KeyK:actions.harbour,
    KeyR:actions.restart, KeyV:actions.replay, Escape:actions.pause, KeyP:actions.pause,
    KeyN:actions.climate, KeyG:actions.lighting,KeyF:actions.photo,KeyE:actions.aperture,KeyQ:actions.focal,KeyT:actions.tandem,
  }
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(!action[e.code] && !driving.includes(e.code))return
    if(e.code==='Space' && e.target.tagName==='BUTTON')return
    e.preventDefault()
    if(e.repeat)return
    audio.unlock()
    if(e.code==='Space'&&actions.playClip())return
    if(action[e.code])action[e.code]()
    else keys.add(e.code)
  })
  window.addEventListener('keyup',e=>keys.delete(e.code))
  for(const button of document.querySelectorAll('[data-key]')){
    button.addEventListener('pointerdown',e=>{
      e.preventDefault()
      button.setPointerCapture(e.pointerId)
      touches.set(e.pointerId,button)
      button.classList.add('down')
      audio.unlock()
    })
    button.addEventListener('lostpointercapture',e=>{
      touches.delete(e.pointerId)
      button.classList.remove('down')
    })
  }
  for(const [id,fn] of Object.entries({
    pause:actions.pause,resume:actions.pause,restart:actions.restart,
    camera:actions.camera,sound:actions.mute,paint:actions.paint,quality:actions.quality,alias:actions.alias,
    climate:actions.climate,lighting:actions.lighting,tandem:actions.tandem,harbour:actions.harbour,photo:actions.photo,exitPhoto:actions.photo,
    aperture:actions.aperture,focal:actions.focal,studioGI:actions.lighting,studioWeather:actions.climate,
    replay:actions.replay,exitReplay:actions.replay,clipRate:actions.focal,clipAngle:actions.camera,
    clipPhoto:actions.photo,playClip:actions.playClip
  }))get(id).addEventListener('click',e=>{
    e.currentTarget.blur()
    audio.unlock()
    fn()
  })
  get('timeline').addEventListener('input',e=>actions.seek(Number(e.currentTarget.value)*.001))
  function blurred(){
    clear()
    actions.suspend()
  }
  window.addEventListener('blur',blurred)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)blurred()})
  const held=(a,b)=>{
    if(keys.has(a)||keys.has(b))return 1
    for(const el of touches.values())if(el.dataset.key===a)return 1
    return 0
  }
  return {clear,poll,read:()=>({
    throttle:held('KeyW','ArrowUp')||button(7),brake:held('KeyS','ArrowDown')||button(6),
    steer:(held('KeyA','ArrowLeft')-held('KeyD','ArrowRight'))||thumbstick(pad?.axes?.[0]),
    handbrake:held('Space')||button(0),boost:held('ShiftLeft','ShiftRight')||button(2),back:held('KeyB')||button(1)
  })}
}
