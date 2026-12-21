// One scalar conversion for all source coordinates. The donor GLBs face
// +Z. Rotate the whole model 180 degrees around Y, including the interior.
import {vehicle} from '../../src/vehicles.js'
export const spec=vehicle(process.argv.find(s=>s.startsWith('--car='))?.slice(6)??process.argv[2])
export const classic=spec.id==='a80'
export const {body,axle,cockpitFrame:seat}=spec
export const donor=classic?{
  key:'516808c2c3a7ab2355f31ae85ab01ffd8c248a171d041434ed20f9c9e8da7886',
  originZ:-.02918754,ground:.00940404,
  credit:'Black Snow',source:'8bebdee25b774067929bb33e648533ac'
}:{
  key:'cc8f8d4bb0dcba66e19f36ea4bdb98d3c09568bdcdb5a7638eee2855cc41aeec',
  originZ:.02265703,ground:.00016689,
  credit:'pryanex',source:'30528ef37af844919074498f979b9515'
}
