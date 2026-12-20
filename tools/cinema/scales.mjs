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
const maps={}
for(const [name,file] of Object.entries({
  minusSkin:'minus-diff.webp',minusNormal:'minus-normal.webp',fins:'fins-diff.webp',
  finsNormal:'fins-normal.webp',veins:'fissures.webp',hide:'saurian-diff.jpg'
})){
  const tex=new T.Texture(await loadImage('public/assets/'+file))
  if(file.includes('diff'))tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=8;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
  maps[name]=tex
}
maps.hdr=new T.DataTexture(new Uint8Array([110,140,169,255]),1,1)
maps.hdr.needsUpdate=true
const scene=new T.Scene(),geometry=new T.PlaneGeometry(1200,1200)
const attr=(key,data)=>geometry.setAttribute(key,new T.Float32BufferAttribute(Array(4).fill(data).flat(),data.length))
attr('skinIndex',[0,0,0,0])
attr('skinWeight',[1,0,0,0])
attr('comb',[1,0,0,1])
attr('openAxis',[0,0,1])
attr('surface',[0,220])
const uv=geometry.attributes.uv
for(let i=0;i<4;i++)uv.setXY(i,(uv.getX(i)-.5)*5+.503,(uv.getY(i)-.5)*5+.454)
const weather=new Conditions(0)
const mesh=new T.SkinnedMesh(geometry,hideMaterial(weather,maps,targets()))
const bone=new T.Bone()
mesh.add(bone)
mesh.bind(new T.Skeleton([bone]))
mesh.frustumCulled=false
scene.add(mesh);mesh.position.y=39
const bytes=Buffer.alloc(w*h*4)
// Crop the centre of a 1600 by 900 sensor with a 53-degree vertical field.
const height=900
const results=[]
for(const sheet of [0,1])for(const distance of [104,260,421]){
  const surface=geometry.attributes.surface
  for(let i=0;i<4;i++)surface.setX(i,sheet)
  surface.needsUpdate=true
  const camera=new T.PerspectiveCamera(53,w/h,.1,1600)
  camera.setViewOffset(1600,height,(1600-w)/2,(height-h)/2,w,h)
  camera.position.set(0,39,distance)
  const width=2*distance*Math.tan(53*Math.PI/360)/height
  for(const angle of [.11,.82,1.06,1.23,1.38,1.46]){
    mesh.rotation.y=angle
    const sample=new Float32Array(120*86),before=sample.slice()
    let sum=0,sq=0,jump=0,high=0,n=0
    for(let i=0;i<=48;i++){
      const dx=i*.27
      camera.position.x=dx*width
      renderer.render(scene,camera)
      assert.equal(gl.frame(bytes,0,1),0)
      for(let y=0,j=0;y<86;y++)for(let x=0;x<120;x++,j++){
        // Invert the tilted plane's perspective homography. Tracking only
        // dx would compare unrelated points at oblique incidence.
        const start=x+65,range=1-(start+.5-w*.5)*width/distance*Math.tan(angle)
        const left=start-dx*range,k=4*((y+27)*w+Math.floor(left)),f=left%1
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
    console.log(sheet?'scute':'body',distance,angle,'mean, SD, mean pulse, >9 in percent',[sum/n,sd,jump/n,high/n*100].map(a=>a.toFixed(3)))
    results.push({sheet,distance,angle,sd,mean:sum/n,pulse:jump/n,high:high/n})
  }
}

for(const {sheet,distance,angle,sd,mean,pulse,high} of results){
  const where=' on '+(sheet?'scute':'body')+' at '+distance+' m, '+angle+' rad'
  assert.ok(mean>0&&pulse<2.5&&high<.015,'excessive scintillation'+where)
  if(angle>1)assert.ok(sd>3.8,'scale detail lost'+where)
}
