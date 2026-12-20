import {test} from 'node:test'
import assert from 'node:assert/strict'
import {preferences,save} from '../src/preferences.js'

const load=()=>preferences(3,5,3)
const oldKey='bayside-86-v1',newKey='bayside-gt-v1'
const old={quality:1,paint:3,climate:2,aa:'TAA',muted:true,leviathan:false,record:100,lap:67,pairBest:20}

function storage(t,api){
  const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:api})
  t.after(()=>{
    if(original)Object.defineProperty(globalThis,'localStorage',original)
    else delete globalThis.localStorage
  })
}

test('Supra keeps display and audio settings while recording its own laps and scores',t=>{
  const data=new Map([[oldKey,JSON.stringify(old)]])
  storage(t,{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)})
  const first=load()
  assert.deepEqual(first,{...old,leviathan:true,record:0,lap:0,pairBest:0})
  const best={...first,paint:1,record:410,lap:61.8,pairBest:33,leviathan:false}
  save(best)
  assert.deepEqual(load(),best)
  assert.deepEqual(JSON.parse(data.get(oldKey)),old)
  data.set(oldKey,'{')
  assert.deepEqual(load(),best)
  data.set(newKey,'{')
  assert.equal(load().record,0)
  assert.equal(load().leviathan,true)
})

test('Storage restrictions still allow a first run with the harbour encounter',t=>{
  const denied=()=>{throw Error('Access denied')}
  storage(t,{getItem:denied,setItem:denied})
  const defaults=load()
  assert.equal(defaults.leviathan,true)
  assert.equal(defaults.quality,0)
  assert.doesNotThrow(()=>save(defaults))
})
