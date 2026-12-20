// Slide a camera six metres above a reflective surface past three lights.
// Their virtual images have different speeds. Measure peak energy, centroid
// and decay using the actual temporal resolve, including the byte fallback.
import assert from 'node:assert/strict'
import * as T from 'three'
import {screenVertex} from '../../src/air.js'
import {temporalResolve} from '../../src/temporal.js'
import {filmContext} from './gl.mjs'

const w=192,h=64,near=.5,far=90
const gl=filmContext(w,h,process.argv.includes('--debug'))
const canvas={width:w,height:h,style:{},addEventListener(){},removeEventListener(){}}
const gpu=new T.WebGLRenderer({canvas,context:gl})
const pixels=Buffer.alloc(w*h*4)
function pass(name,uniforms,fragmentShader){
  const scene=new T.Scene()
  scene.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    name,uniforms,fragmentShader,vertexShader:screenVertex,depthTest:false,depthWrite:false
  })))
  return scene
}
const ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
const eye=new T.PerspectiveCamera(60,w/h,near,far)
eye.rotateX(-Math.PI/2)
const raster=()=>new T.DataTexture(new Float32Array(w*h*4),w,h,T.RGBAFormat,T.FloatType)
const raw=raster(),depth=raster(),unit=new T.Matrix4(),none=new T.Vector4(0,0,0,0)
const shared={
  viewToWorld:new T.Matrix4(),previousVP:new T.Matrix4(),clip:new T.Vector2(near,far),
  bodyHistory:unit,partnerHistory:unit,companion:none,motor:none,transit:none,
  opticOrigin:eye.position,depthTex:depth,flowMap:null,quayMoving:false
}
const uniforms=Object.fromEntries(Object.entries(shared).map(([k,value])=>[k,{value}]))
const ldr=process.argv.includes('--ldr')
const temporal=temporalResolve(pass,uniforms,raw,ldr?T.UnsignedByteType:T.HalfFloatType)
const picture={value:null}
const output=pass('Linear measurement',{picture},`
  varying vec2 st;
  uniform sampler2D picture;
  void main(){gl_FragColor=vec4(texture2D(picture,st).rgb,1.);}
`)
const planeDepth=z=>far*(z-near)/(z*(far-near))
const level=8/255,base=8
const focal=h/(2*Math.tan(Math.PI/6))
let lampHeight
function frame(dt,i,travel,signal,foreground=false){
  eye.position.set(i*travel,6,0)
  eye.updateMatrixWorld()
  const vp=new T.Matrix4().multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  shared.viewToWorld.copy(vp).invert()
  const center=w/2-eye.position.x*focal/(6+lampHeight)
  const fraction=lampHeight/(6+lampHeight)
  const parallax=ldr?Math.round(255*fraction)/255:fraction
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const index=(y*w+x)*4
    const dx=x+.5-center,dy=y+.5-h/2
    const lamp=signal*Math.exp(-.5*(dx*dx+dy*dy)/12)
    const block=foreground&&Math.abs(dx)<27&&Math.abs(dy)<20
    raw.image.data.set(block?[5,0,0,1]:[level+lamp,level+lamp*.6,level+lamp*.2,parallax],index)
    depth.image.data[index]=planeDepth(block?5:6)
  }
  raw.needsUpdate=depth.needsUpdate=true
  picture.value=temporal.apply(gpu,ortho,i>0,dt)
  gpu.setRenderTarget(null)
  gpu.render(output,ortho)
  assert.equal(gl.frame(pixels,0,1),0)
  shared.previousVP.copy(vp)
  let peak=0,light=0,moment=0
  for(let x=0;x<w;x++){
    const value=Math.max(0,pixels[4*(h/2*w+x)]-base)
    peak=Math.max(peak,value)
    light+=value
    moment+=value*(x+.5-center)
  }
  return {peak,bias:moment/Math.max(light,1)}
}

for(lampHeight of [.67,6,11])for(const fps of [30,60,120]){
  const dt=1/fps,travel=36*dt
  temporal.resize(w,h,true,true)
  const ref=frame(dt,0,travel,.8)
  let lit
  for(let i=1;i<7;i++)lit=frame(dt,i,travel,.8)
  const rest=[]
  for(let i=7;i<=13;i++)rest.push(frame(dt,i,travel,0).peak)
  frame(dt,0,travel,0,true)
  const tail=frame(dt,1,travel,0).peak
  console.log(lampHeight+' m • '+fps+' Hz • peak '+ref.peak+' → '+lit.peak+' • offset '+lit.bias.toFixed(2)+
    ' px • lamp decay '+rest.join(', ')+' • uncovered road '+tail)
  assert.ok(ref.peak>190&&ref.peak<210,'invalid input')
  assert.ok(lit.peak>ref.peak*.76,'moving highlight lost')
  assert.ok(Math.abs(lit.bias)<1.7,'highlight lagging')
  assert.ok(rest[0]<ref.peak*.26&&rest[2]<ref.peak*.05&&rest.at(-1)<=1,'reflection ghost')
  assert.ok(tail<=1,'red foreground leaked onto the road')
}
assert.equal(gl.getError(),0)
