import fs from 'node:fs'
import {rate,bus} from './mixer.mjs'
import {engine} from './engine.mjs'
import {score} from './score.mjs'

const name=process.argv[2]||'negative'
if(!/^[a-zA-Z0-9_-]+$/.test(name))throw Error('Invalid reel name')
const base='.cache/cinema/'+name
const input=JSON.parse(fs.readFileSync(base+'.json','utf8'))
const duration=input.poses.length/input.fps
const n=Math.round(duration*rate)
const {motor,field,foley}=engine(input,n)
const layers=[motor.trim(.91),field.trim(.84),foley.trim(.86)]
if(input.mode==='feature')layers.push(score(n).trim(.79))
if(process.argv.includes('--stems')){
  layers.forEach(({data},i)=>fs.writeFileSync(base+'-'+['engine','road','harbour','music'][i]+'.f32',Buffer.from(data.buffer)))
}
const mix=bus(layers,duration,input.mode==='feature'?1.17:1.43)
fs.writeFileSync(base+'.f32',Buffer.from(mix.buffer))
