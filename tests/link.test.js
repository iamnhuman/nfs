import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {loadImage} from '@napi-rs/canvas'
import {LoadingManager} from 'three'
import {createHash} from 'node:crypto'
import {mountAssets} from '../src/embedded.js'

const read=path=>readFileSync(path,'utf8')
const source=read('web/index.html')
const page=read('play/site.html')
const site='https://iamnhuman.github.io/nfs/'
const rootMeta=html=>Object.fromEntries([...html.split('</head>')[0].matchAll(
  /<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)].map(m=>[m[1],m[2]]))

test('sharing metadata is in the first response and uses a public JPEG with the declared dimensions',async()=>{
  const tags=rootMeta(page)
  assert.deepEqual(tags,rootMeta(source))
  assert.ok(Buffer.byteLength(page)<16384)
  assert.equal(tags['og:url'],site)
  assert.equal(tags['og:type'],'website')
  assert.equal(tags['twitter:card'],'summary_large_image')
  assert.equal(tags['og:image:type'],'image/jpeg')
  assert.match(tags['og:title'],/Bayside GT.*GR Supra A90/)
  assert.equal(tags['og:site_name'],'Bayside GT')
  assert.equal(tags['og:title'],tags['twitter:title'])
  for(const key of ['og','twitter']){
    assert.match(tags[key+':image:alt'],/GR Supra A90.*мосту.*закате/)
    assert.match(tags[key+':image'],/\/bayside-a90\.jpg\?v=/)
  }
  assert.equal((page.match(/BAYSIDE\s+<span>GT<\/span>/g)||[]).length,4)
  assert.doesNotMatch(page,/AE86|Bayside 86|Trueno/i)
  assert.ok(tags['og:description']&&tags['og:image:alt'])
  assert.equal(tags['twitter:image'],tags['og:image'])
  assert.equal(tags['twitter:image:alt'],tags['og:image:alt'])
  assert.match(read('README.md'),/!\[.*?GR Supra A90.*?\]\(public\/bayside-a90\.jpg\)/)
  const img=tags['og:image']
  assert.ok(img.startsWith(site+'public/'))
  assert.equal(tags['og:image:secure_url'],img)
  const filename=new URL(img).pathname.slice(new URL(site).pathname.length)
  const version=createHash('sha256').update(readFileSync(filename)).digest('hex').slice(0,12)
  assert.equal(new URL(img).searchParams.get('v'),version)
  assert.ok(statSync(filename).size<512*1024)
  const pic=await loadImage(readFileSync(filename))
  assert.equal(pic.width,Number(tags['og:image:width']))
  assert.equal(pic.height,Number(tags['og:image:height']))
  assert.ok(pic.width>=1200&&pic.height>=630)
})
test('HTML for Pages has the same controls, resolves within /nfs and links the standalone game code',()=>{
  assert.match(page,/^---\nlayout: null\npermalink: \/index\.html\n---\n/)
  assert.match(read('_config.yml'),/^  - index\.html$/m)
  const ids=html=>[...html.matchAll(/\bid="(\w+)"/g)].map(m=>m[1])
  assert.deepEqual(ids(page),ids(source))
  for(const [,url] of page.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)){
    const dest=new URL(url,site)
    assert.ok(dest.href.startsWith(site))
    assert.ok(statSync(dest.pathname.slice(5)).isFile())
  }
  assert.match(page,/src="\.\/play\/game\.js\?v=/)
  const manager=new LoadingManager()
  const publicRoot=page.match(/data-public-root="([^"]+)"/)[1]
  const lightVersion=page.match(/data-light-version="([^"]+)"/)[1]
  const vehicleVersion=page.match(/data-vehicle-version="([^"]+)"/)[1]
  const files=['supra','a90','a80'].flatMap(car=>[car+'.glb',car+'-lod.bin',car+'-light.bin'])
  const digest=createHash('sha256')
  for(const file of files)digest.update(readFileSync('public/assets/'+file))
  assert.equal(vehicleVersion,digest.digest('hex').slice(0,12))
  const lights=['irradiance','air','city-light','minus','yard-light','collapse']
  const bundle=Buffer.concat(lights.map(n=>readFileSync('public/assets/'+n+'.bin')))
  assert.equal(lightVersion,createHash('sha256').update(bundle).digest('hex').slice(0,12))
  for(const baseURI of [site,site+'?demo=lap',site+'index.html']){
    const done=mountAssets({baseURI,documentElement:{dataset:{publicRoot,lightVersion,vehicleVersion}},querySelectorAll:()=>[]},manager)
    for(const file of files)assert.equal(manager.resolveURL('/assets/'+file),site+'public/assets/'+file+'?v='+vehicleVersion)
    for(const n of lights)assert.equal(manager.resolveURL('/assets/'+n+'.bin'),site+'public/assets/'+n+'.bin?v='+lightVersion)
    assert.equal(manager.resolveURL('blob:car'),'blob:car')
    done()
    assert.equal(manager.resolveURL('/assets/supra.glb'),'/assets/supra.glb')
  }
})
