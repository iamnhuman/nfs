import {DefaultLoadingManager} from 'three'
import {unzlibSync} from 'three/addons/libs/fflate.module.js'

// file:// pages cannot fetch neighbouring models reliably. The standalone
// edition carries losslessly packed bytes in inert script tags. Make same-page
// blob URLs on demand and let the usual Three.js loaders decode the assets.
export function mountAssets(root=document,manager=DefaultLoadingManager){
  const nodes=root.querySelectorAll('script[data-bayside-asset]')
  // The published game lives under a project subdirectory. Its small HTML
  // references the same files as the dev server without embedding them.
  const rootPath=root.documentElement?.dataset?.publicRoot
  if(rootPath&&!nodes.length){
    const path=new URL(rootPath,root.baseURI)
    const {lightVersion,vehicleVersion}=root.documentElement.dataset
    manager.setURLModifier(url=>{
      if(!url.startsWith('/assets/'))return url
      const resource=new URL(url.slice(1),path)
      if(vehicleVersion&&/^\/assets\/(?:supra|a90|a80)(?:\.glb|-(?:lod|light)\.bin)$/.test(url))resource.searchParams.set('v',vehicleVersion)
      if(lightVersion&&/^\/assets\/(irradiance|air|city-light|minus|yard-light|collapse)\.bin$/.test(url))resource.searchParams.set('v',lightVersion)
      return resource.href
    })
    return keepPending=>{if(!keepPending)manager.setURLModifier(undefined)}
  }
  if(!nodes.length)return
  const sources=new Map(),cache=new Map()
  for(const node of nodes){
    sources.set('/assets/'+node.dataset.baysideAsset,node)
  }
  manager.setURLModifier(url=>{
    if(cache.has(url))return cache.get(url)
    const source=sources.get(url)
    if(!source)return url // e.g. a texture embedded in a glTF buffer
    const encoded=source.textContent
    const stored=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(encoded):decode(encoded)
    const bytes=source.dataset.codec==='zlib'?unzlibSync(stored):stored
    const objectURL=URL.createObjectURL(new Blob([bytes],{type:source.type}))
    cache.set(url,objectURL)
    sources.delete(url)
    source.remove()
    return objectURL
  })
  return keepPending=>{
    for(const url of cache.values())URL.revokeObjectURL(url)
    if(!keepPending||!sources.size)manager.setURLModifier(undefined)
    cache.clear()
  }
}

function decode(encoded){
  const value=atob(encoded),data=new Uint8Array(value.length)
  for(let i=0;i<value.length;i++)data[i]=value.charCodeAt(i)
  return data
}
