// Compare the actual temporal/shutter reprojection with an independent CPU
// evaluation of every vertex before and after an impact. No image output.
import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {readMinus} from '../../src/minus-model.js'
import {addHarbour,targets} from '../../src/harbour.js'
import {harbourMotion} from '../../src/harbour-motion.js'
import {Conditions} from '../../src/conditions.js'
import {reprojection} from '../../src/temporal.js'

const width=640,height=400
const gl=filmContext(width,height)
globalThis.self=globalThis
const canvas=createCanvas(width,height)
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(width,height,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const load=name=>Uint8Array.from(readFileSync('public/assets/'+name+'.bin')).buffer
const monster=await readMinus(load('minus')),collapse=load('collapse')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,width/height,.42,1220)
const motions=[],car={x:0,z:0}
const update=addHarbour(scene,new Conditions(),{monster,collapse},targets(),new T.MeshBasicMaterial(),false,null,{motions})
const pixels=Buffer.alloc(width*height*4)
const pose=t=>{
  update(t,t,car,null,0)
  scene.updateMatrixWorld()
  motions[0].skeleton.update()
}
function positions(obj){
  const {geometry:g}=obj,attr=g.attributes
  const array=new T.BufferAttribute(new Float32Array(attr.position.count*3),3)
  const p=new T.Vector3(),mat=new T.Matrix4()
  const palette=obj.userData.palette?.image.data
  let current=-1
  for(let i=0;i<attr.position.count;i++){
    obj.getVertexPosition(i,p)
    if(palette){
      const id=attr.segment.getX(i)
      if(current!==id){
        current=id
        mat.fromArray(palette,id*16)
        mat.elements[3]=mat.elements[7]=0
      }
      p.applyMatrix4(mat)
    }
    p.applyMatrix4(obj.matrixWorld)
    array.setXYZ(i,p.x,p.y,p.z)
  }
  return array
}
function measure(index,t,view,look){
  const obj=motions[index]
  const flow=harbourMotion([obj])
  camera.position.set(...view)
  camera.lookAt(...look)
  camera.updateMatrixWorld()
  pose(t)
  const old=positions(obj)
  const oldVP=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  flow.update(renderer,camera,{width,height},t,true,false)
  assert.equal(flow.uniforms.quayMoving.value,false)
  pose(t+1/60)
  camera.position.z-=.55
  camera.position.x+=.16
  camera.updateMatrixWorld()
  const vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  flow.update(renderer,camera,{width,height},t+1/60,true,true)
  assert.equal(flow.uniforms.quayMoving.value,true)
  const surface=new T.BufferGeometry()
  surface.setIndex(obj.geometry.index)
  surface.setAttribute('position',positions(obj))
  surface.setAttribute('past',old)
  const zero=new T.Vector4()
  const shader=new T.ShaderMaterial({
    side:obj.material.side,
    uniforms:{...flow.uniforms,viewToWorld:{value:vp.invert()},previousVP:{value:oldVP},
      motor:{value:new T.Vector4(500,500,1,0)},companion:{value:zero},transit:{value:zero},
      nearer:{value:false}},
    vertexShader:`
      attribute vec3 past;
      varying vec3 was,now;
      void main(){
        was=past;now=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(now,1.);
      }`,
    fragmentShader:`
      ${reprojection}
      varying vec3 was,now;
      uniform bool nearer;
      const vec2 size=vec2(${width}.,${height}.);
      vec2 pixel(vec4 p){return size*.5*p.xy/p.w;}
      void main(){
        vec2 uv=gl_FragCoord.xy/size;
        float z=1./gl_FragCoord.w;
        vec4 world=unprojectPoint(uv,gl_FragCoord.z);
        bool moving;
        vec4 recovered=projectHistory(uv,world,z-(nearer?5.:0.),moving);
        vec2 truth=pixel(previousVP*vec4(was,1.));
        float error=length(truth-pixel(recovered));
        float baseline=length(truth-pixel(previousVP*vec4(now,1.)));
        gl_FragColor=vec4(min(1.,error*.25),min(1.,baseline*.25),.25+.75*float(moving),1.);
      }`
  })
  const check=new T.Scene()
  const object=new T.Mesh(surface,shader)
  object.frustumCulled=false
  check.add(object)
  function read(){
    renderer.setRenderTarget(null)
    renderer.render(check,camera)
    assert.equal(gl.frame(pixels,0,1),0)
    let n=0,samples=0,drift=0,corrected=0,large=0
    for(let i=0;i<pixels.length;i+=4)if(pixels[i+2]){
      samples++
      if(pixels[i+2]<128)continue
      n++
      drift+=pixels[i+1]*4/255
      corrected+=pixels[i]*4/255
      large+=Number(pixels[i]>16)
    }
    return {n,samples,before:drift/n,after:corrected/n,over:large/n}
  }
  const {n,samples,before,after,over}=read()
  console.log(index?'tower '+index:'skeleton',t+' s',n+'/'+samples,'pixels, mean reprojection error (clipped to 4 px)',
    before.toFixed(4),'->',after.toFixed(4),'> .25 px',(over*100).toFixed(3)+'%')
  assert.ok(n>1600&&n>samples*.98&&before>.035&&after<before*.27&&over<.015)
  shader.uniforms.nearer.value=true
  assert.equal(read().n,0,'nearer geometry picked up motion')
  pose(t+1)
  flow.update(renderer,camera,{width,height},t+1,true,true)
  assert.equal(flow.uniforms.quayMoving.value,false,'seek')
  surface.dispose()
  shader.dispose()
}
measure(0,3.68,[-12,36,-199],[-80,49,-350])
measure(0,7.04,[-112,31,-229],[-101,58,-345])
measure(1,4.72,[-51,39,-255],[-30,29,-328])
measure(2,8.13,[-113,48,-253],[-135,33,-328])
