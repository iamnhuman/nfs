import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {createCanvas} from '@napi-rs/canvas'
import {addSkyline} from '../src/skyline.js'
import {facadeLayout,facadeLight} from '../src/city-light.js'
import {sun} from '../src/light.js'

globalThis.document={createElement:()=>createCanvas(1,1)}
const city=addSkyline(new T.Scene(),null)
const bytes=Uint8Array.from(readFileSync(new URL('../public/assets/city-light.bin',import.meta.url))).buffer

test('the shipped city atlas covers separate static elevations without bleeding between buildings',()=>{
  const texture=facadeLight(city,bytes)
  const {width,height,data}=texture.image
  assert.equal(width,1024)
  assert.equal(height,width)
  assert.equal(texture.minFilter,T.LinearFilter)
  assert.equal(texture.generateMipmaps,false)
  assert.ok(data.subarray(0,4*width).every(x=>x===0))
  const occupied=new Uint8Array(width*height)
  const n=new T.Vector3()
  const low={count:0,sun:0},high={count:0,sun:0}
  let partial=0,backlit=0
  const stats=facadeLayout(city,(x,y,w,h,p,u,v)=>{
    assert.ok(x>=0&&y>=1&&x+w<=width&&y+h<=height)
    const facing=n.crossVectors(u,v).normalize().dot(sun)>0
    for(let j=0;j<h;j++){
      const level=p.y+v.y*j/(h-1)
      const band=level<25?low:level>=75?high:null
      for(let i=0;i<w;i++){
        const k=(y+j)*width+x+i
        occupied[k]++
        const light=data[k*4+3]
        if(!facing)backlit+=light
        else if(band){band.sun+=light/255;band.count++}
        if(light>0&&light<255)partial++
      }
    }
  })
  assert.deepEqual(stats,Array.from(new Uint32Array(bytes,0,5)))
  assert.ok(occupied.every(x=>x<=1))
  assert.equal(occupied.reduce((sum,v)=>sum+v,0),stats[3])
  assert.ok(stats[2]>3000&&stats[3]>800000)
  assert.equal(backlit,0)
  assert.ok(partial>5000)
  assert.ok(low.count>5000&&high.count>5000)
  assert.ok(low.sun/low.count+.3<high.sun/high.count)
  let charts=0
  city.traverse(mesh=>{
    if(!mesh.geometry?.attributes.faceStyle)return
    const {faceStyle,facadePixel}=mesh.geometry.attributes
    for(let i=0;i<faceStyle.count;i+=4){
      const style=faceStyle.getX(i)
      if(style<0||style>=8){assert.equal(facadePixel.getY(i),0);continue}
      charts++
      for(let j=i;j<i+4;j++)
        assert.equal(occupied[facadePixel.getX(j)+width*facadePixel.getY(j)],1)
    }
  })
  assert.equal(charts,stats[2])
})

test('truncated, empty or outdated city lighting cannot be applied to a new skyline',()=>{
  assert.throws(()=>facadeLight(city,bytes.slice(0,128)),/Неполная/)
  for(const field of [1,2,3,4,5]){
    const bad=bytes.slice(0)
    new Uint32Array(bad)[field]=0
    assert.throws(()=>facadeLight(city,bad),/не соответствует/)
  }
})

test('navigation beacons share one bounded, camera-filtered quad batch',()=>{
  const signals=city.getObjectByName('Rooftop signals')
  assert.ok(signals.isMesh)
  assert.deepEqual(city.userData,{towers:78,blocks:228})
  assert.equal(signals.geometry.attributes.position.count,204*4)
  assert.equal(signals.geometry.index.count,204*6)
  assert.equal(signals.material.depthWrite,false)
  for(const attribute of Object.values(signals.geometry.attributes))
    assert.ok(attribute.array.every(Number.isFinite))
})
