// Quantify which static pieces can be seen from either lane and centreline.
// This is geometry coverage, not an estimate of lighting or screen quality.
import {readFileSync,writeFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
const run=(cmd,...args)=>{
  const {error,status}=spawnSync(cmd,args,{stdio:'inherit'})
  if(error||status!==0)throw error||Error(cmd+' stopped at '+status)
}
run(process.execPath,'tools/geometry.mjs','--survey')
run(process.env.CXX||'c++','-std=c++17','-O3','-ffast-math','tools/bounce.cpp','-o','.cache/survey')
process.env.SURVEY_ROUTE='1'
run('.cache/survey','.cache/route.bin','.cache/survey-unused','1','6')
const {parts,length}=JSON.parse(readFileSync('.cache/part-map.json'))
const data=readFileSync('.cache/sightlines.bin')
const result=new Int32Array(data.buffer,data.byteOffset,data.byteLength/4)
if(result.length!==2+parts.length*5)throw Error('Mismatched surface IDs')
const groups=new Map()
const round=x=>Math.round(x*10)/10
for(let i=0;i<parts.length;i++){
  const [total,fwd,back,peak,station]=result.subarray(2+5*i,7+5*i)
  if(!total)continue
  const [label,finish,kind,...dims]=parts[i]
  const id=[label,finish,kind].join(' / ')
  if(!groups.has(id))groups.set(id,{id,vis:0,fwd:0,back:0,instances:[]})
  const group=groups.get(id)
  group.vis+=total;group.fwd+=fwd;group.back+=back
  group.instances.push({total,fwd,back,peak,metres:round((station+.0625)*length/result[0]),
    centre:dims.slice(0,3).map(round),scale:dims.slice(3).map(round)})
}
const list=[...groups.values()].sort((a,b)=>b.vis-a.vis)
for(const g of list)g.instances.sort((a,b)=>b.peak-a.peak||b.total-a.total)
writeFileSync('.cache/sightlines.json',JSON.stringify({length,stations:result[0],rays:result[1],groups:list}))
for(const g of list.slice(0,30)){
  const p=g.instances[0]
  console.log(g.vis,g.fwd,g.back,g.id,'peak',p.peak,'at',p.metres,'m',p.centre,p.scale)
}
