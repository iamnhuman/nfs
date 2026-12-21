// Process one orbital project source in its own build, independent of GT500.
import {spec,classic} from './road-profile.mjs'
import {transplant} from './road-source.mjs'
import {roadTrim} from './road-trim.mjs'
import {wheelhouses} from './road-arches.mjs'
import {pack} from './pack.mjs'
import {nodes,parts} from './shop.mjs'
if(!['a80','a90'].includes(spec.id))throw Error('Expected a80 or a90')
const source=await transplant()
if(classic)(await import('./road-wheels.mjs')).wheels()
roadTrim()
// The orbital show car was lowered. Move all of its sprung components by
// the same offset. Uprights, wheel bearings and tubs use their road datums.
if(spec.ride){
  for(const part of parts)if(!part.parent){
    for(let i=1;i<part.pos.length;i+=3)part.pos[i]+=spec.ride
  }
  nodes.get('SteeringWheel').location.y+=spec.ride
}
wheelhouses()
const output=process.argv.includes('--draft')?'.cache/design/':'public/assets/'
await pack(output+spec.asset+'.glb',spec.name.replaceAll(' ','_'),source)
