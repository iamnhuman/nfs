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
start(error).catch(error).finally(releaseAssets)
