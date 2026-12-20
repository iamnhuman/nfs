// Numerical sliding-patch test. Hold the pose fixed and move the sensor by
// a fraction of a pixel. Integrate the temporal second difference along
// material coordinates without retaining any render outputs.
import * as T from 'three'
import assert from 'node:assert/strict'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {targets} from '../../src/harbour.js'
import {hideMaterial} from '../../src/osteoderm.js'
import {Conditions} from '../../src/conditions.js'
const w=252,h=140,gl=filmContext(w,h)
const canvas=createCanvas(w,h)
globalThis.self=globalThis
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(w,h,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const maps=new T.Texture(await loadImage('public/assets/saurian-diff.jpg'))
maps.colorSpace=T.SRGBColorSpace;maps.anisotropy=8;maps.wrapS=maps.wrapT=T.RepeatWrapping;maps.needsUpdate=true
const scene=new T.Scene(),geometry=new T.PlaneGeometry(1200,1200)
geometry.setAttribute('hinge',new T.Float32BufferAttribute([-1,-1,-1,-1],1))
geometry.setAttribute('glow',new T.Float32BufferAttribute([0,0,0,0],1))
geometry.setAttribute('color',new T.Float32BufferAttribute(Array(4).fill([.044,.069,.085]).flat(),3))
const weather=new Conditions(0)
const mesh=new T.Mesh(geometry,hideMaterial(weather,maps,targets()))
scene.add(mesh);mesh.position.y=39
const bytes=Buffer.alloc(w*h*4)
// Crop the centre of a 1600 by 900 sensor with a 53-degree vertical field.
const height=900
for(const distance of [104,260,421]){
  const camera=new T.PerspectiveCamera(53,w/h,.1,1600)
  camera.setViewOffset(1600,height,(1600-w)/2,(height-h)/2,w,h)
  camera.position.set(0,39,distance)
  const width=2*distance*Math.tan(53*Math.PI/360)/height
  for(const angle of [.11,1.24]){
    mesh.rotation.y=angle
    const sample=new Float32Array(120*86),before=sample.slice()
    let sum=0,sq=0,jump=0,high=0,n=0
    for(let i=0;i<=48;i++){
      const dx=i*.27
      camera.position.x=dx*width
      renderer.render(scene,camera)
      assert.equal(gl.frame(bytes,0,1),0)
      for(let y=0,j=0;y<86;y++)for(let x=0;x<120;x++,j++){
        const left=x+65-dx,k=4*((y+27)*w+Math.floor(left)),f=left%1
        const at=k=>.2126*bytes[k]+.7152*bytes[k+1]+.0722*bytes[k+2]
        const value=at(k)*(1-f)+at(k+4)*f
        if(i>=2){
          const pulse=Math.abs(value-2*sample[j]+before[j])
          sum+=value;sq+=value*value;jump+=pulse;n++;high+=Number(pulse>9)
        }
        before[j]=sample[j]
        sample[j]=value
      }
    }
    const sd=Math.sqrt(sq/n-(sum/n)**2)
    console.log(distance,angle,'mean, SD, mean pulse, >9 in percent',[sum/n,sd,jump/n,high/n*100].map(a=>a.toFixed(3)))
    assert.ok(sum>0&&jump/n<2.5&&high/n<.015,'excessive scintillation')
    if(angle>1)assert.ok(sd>3.8,'scale detail lost')
  }
}
