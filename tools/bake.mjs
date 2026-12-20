import {spawnSync} from 'node:child_process'
import {mkdirSync,renameSync} from 'node:fs'
import {availableParallelism} from 'node:os'

const low=process.argv.includes('--preview')
const air=process.argv.includes('--air')
const city=process.argv.includes('--city')
const yard=process.argv.includes('--yard')
const samples=Number(process.env.SAMPLES)||(low?12:384)
const jobs=Number(process.env.BAKE_JOBS)||Math.min(7,Math.max(1,availableParallelism()-2))
mkdirSync('.cache',{recursive:true})
function run(cmd,...args){
  const {error,status}=spawnSync(cmd,args,{stdio:'inherit'})
  if(error)throw error
  if(status!==0)throw Error(cmd+' stopped with exit '+status)
}
run(process.execPath,'tools/geometry.mjs')
run(process.env.CXX||'c++','-std=c++17','-O3','-ffast-math','-Wall','-Wextra','tools/bounce.cpp','-o','.cache/bounce')
process.env.AIR_FILE='.cache/air.bin'
if(air)process.env.ONLY_AIR='1'
if(!air&&!city&&!low)process.env.YARD_FILE='.cache/yard-light.bin'
if(yard){
  if(air||low||city)throw Error('Choose one bake mode')
  process.env.ONLY_YARD='1'
}
if(!air&&!low)process.env.CITY_FILE='.cache/city-light.bin'
if(city){
  if(air||low)throw Error('Choose one bake mode')
  process.env.ONLY_CITY='1'
}
run('.cache/bounce','.cache/scene.bin','.cache/bounce.bin',String(samples),String(jobs))
if(!air&&!low&&!city)renameSync('.cache/yard-light.bin','public/assets/yard-light.bin')
if(!air&&!low&&!yard)renameSync('.cache/city-light.bin','public/assets/city-light.bin')
if(!air&&!city&&!yard)renameSync('.cache/bounce.bin',low?'.cache/preview.bin':'public/assets/irradiance.bin')
if(!low&&!city&&!yard)renameSync('.cache/air.bin','public/assets/air.bin')
