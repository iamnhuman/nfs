import './game.css'
import {get} from './hud.js'
import {mountAssets} from './embedded.js'
import {start} from './game.js'

function error(e){
  console.error(e)
  get('loading').hidden=false
  get('stage').textContent=/WebGL/.test(e.message)?'Не удалось запустить WebGL 2. Проверь аппаратное ускорение.':'Не удалось загрузить трассу. '+e.message
  get('retry').hidden=false
  get('retry').onclick=()=>location.reload()
}
const releaseAssets=mountAssets()
// Release the city blobs after loading. Leave the resolver mounted for
// the other two cars, including in the double-clickable offline edition.
const freeLoaded=()=>releaseAssets?.(true)
start(error,undefined,null,freeLoaded).then(freeLoaded,err=>{releaseAssets?.();error(err)})
window.addEventListener('pagehide',event=>{if(!event.persisted)releaseAssets?.()})
