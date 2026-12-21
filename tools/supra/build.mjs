import {shell} from './shell.mjs'
import {canopy} from './canopy.mjs'
import {fascia} from './fascia.mjs'
import {aero} from './aero.mjs'
import {wheels} from './wheels.mjs'
import {cockpit} from './cell.mjs'
import {pack} from './pack.mjs'

shell()
canopy()
fascia()
aero()
wheels()
cockpit()
await pack(process.argv.includes('--draft')?'.cache/design/supra.glb':'public/assets/supra.glb')
