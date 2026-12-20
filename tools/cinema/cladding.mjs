// Integrate the real facade masks across many phases. At an integer number
// of periods per pixel both masks must converge to their analytic mean.
import * as T from 'three'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {periodicCoverage} from '../../src/coverage.js'

const size=96
const gl=filmContext(size,size)
globalThis.self=globalThis
const canvas=createCanvas(size,size)
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(size,size,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const camera=new T.Camera(),scene=new T.Scene()
const step={value:0},phase={value:new T.Vector2()}
const material=new T.ShaderMaterial({
  uniforms:{stepSize:step,phase},
  vertexShader:'void main(){gl_Position=vec4(position,1.);}',
  fragmentShader:`
    uniform float stepSize;
    uniform vec2 phase;
    ${periodicCoverage}
    void main(){
      vec2 p=gl_FragCoord.xy*stepSize+phase;
      vec2 joints=abs(fract(p)-.5);
      float legacy=smoothstep(.424,.49,max(joints.x,joints.y));
      float area=jointGrid(p,fwidth(p),.086,.055);
      float lintel=lintelCoverage(-p.y,fwidth(p.y));
      gl_FragColor=vec4(legacy,area,lintel,1.);
    }`
})
const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
mesh.frustumCulled=false
scene.add(mesh)
const pixels=Buffer.alloc(size*size*4),expected=1-(1-.086)**2
for(step.value of [.03125,.125,.52,1,1.34,2,3.81,6]){
  const means=[0,0,0],sq=[0,0,0]
  let n=0
  // A rank-one lattice sweeps the full period even when the grid pitch
  // is rational or an exact integer number of pixels.
  for(let i=0;i<233;i++){
    phase.value.set((i+.5)/233,(i*144%233+.5)/233)
    renderer.render(scene,camera)
    assert.equal(gl.frame(pixels,0,1),0)
    for(let j=0;j<pixels.length;j+=4){
      n++
      for(let k=0;k<3;k++){
        const v=pixels[j+k]/255
        means[k]+=v;sq[k]+=v*v
      }
    }
  }
  const sd=sq.map((s,i)=>Math.sqrt(Math.max(0,s/n-(means[i]/n)**2)))
  console.log(step.value,'cycles/px, average coverage and SD (old joint, integrated joint, lintel)',
    means.map(x=>(x/n).toFixed(4)),sd.map(x=>x.toFixed(4)))
  assert.ok(Math.abs(means[1]/n-expected)<.005&&Math.abs(means[2]/n-.14)<.005)
  if(Number.isInteger(step.value))assert.ok(sd[1]<.002&&sd[2]<.002)
  if(step.value<.1)assert.ok(sd[1]>.25&&sd[2]>.25)
  if(step.value>=.5)assert.ok(sd[1]<sd[0]*.33)
}
