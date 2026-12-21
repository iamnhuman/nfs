// Flux of an individual harbour-wheel diffuser as the camera moves. Draw a
// cropped region in linear light. Only aggregate luminance leaves the loop.
import * as T from 'three'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {filmContext} from './gl.mjs'
import {pulse} from './stability.mjs'
import {rimLighting} from '../../src/wheel-light.js'
import {wheelLocation} from '../../src/observatory.js'
import {Conditions} from '../../src/conditions.js'

const crop=96
const gl=filmContext(crop,crop)
globalThis.self={cancelAnimationFrame(){}}
const canvas=createCanvas(crop,crop)
canvas.addEventListener=canvas.removeEventListener=canvas.setAttribute=()=>{}
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.setSize(crop,crop,false)
renderer.outputColorSpace=T.LinearSRGBColorSpace
const scene=new T.Scene(),rotor=new T.Group()
scene.add(rotor)
const {radius,count,cycle}=wheelLocation
const weather=new Conditions(1)
const axle=(r,a,z)=>new T.Vector3(Math.sin(a)*r,-Math.cos(a)*r,z)
const move=rimLighting(rotor,weather,axle,radius,count)
const lights=rotor.children[0],wires=lights.geometry.attributes.wiring
assert.equal(lights.count,2304)
const camera=new T.PerspectiveCamera(55,1,.2,1200)
const pixels=Buffer.alloc(crop*crop*4)
const origin=new T.Vector3(),lamp=new T.Matrix4()
const entries=[]
for(const [side,band] of [[1,1],[1,0],[-1,2]]){
  let i=0
  while(i<wires.count&&(wires.getZ(i)!==band||wires.getW(i)!==side||wires.getX(i)<2.1))i++
  assert.ok(i<wires.count)
  lights.getMatrixAt(i,lamp)
  entries.push([side,band,lamp.clone(),new T.Vector4().fromBufferAttribute(wires,i)])
}
lights.count=1;lights.frustumCulled=false
// Preserve the linear precision of the HDR path when the native context
// hands us an 8-bit buffer. Pack one luminance sample across three bytes.
const hdr=!process.argv.includes('--ldr')
const target=new T.WebGLRenderTarget(crop,crop,{type:T.HalfFloatType,depthBuffer:false})
const measure=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
const pack=new T.ShaderMaterial({
  uniforms:{source:{value:target.texture}},depthTest:false,depthWrite:false,
  vertexShader:'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader:`
    uniform sampler2D source;
    void main(){
      vec3 c=texelFetch(source,ivec2(gl_FragCoord.xy),0).rgb;
      float q=floor(clamp(dot(c,vec3(.2126,.7152,.0722)),0.,15.99)*1048576.+.5);
      gl_FragColor=vec4(mod(floor(q/vec3(1.,256.,65536.)),256.)/255.,1.);
    }`
})
measure.add(new T.Mesh(new T.PlaneGeometry(2,2),pack))
console.log(hdr?'RGBA16F':'RGBA8','120 km/h 60 Hz')
for(const [side,band,m,params] of entries){
  wires.setXYZW(0,...params);wires.needsUpdate=true
  lights.setMatrixAt(0,m);lights.instanceMatrix.needsUpdate=true
  const label=['spoke','rim','reverse'][band]
  for(const height of [720,380])for(const distance of [94,166,290]){
    // Preserve the angular scale of the primary and reflected views.
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(55*Math.PI/360)*crop/height))
    const values=[]
    for(let j=0;j<180;j++){
      const t=j/60,angle=2*Math.PI*t/cycle
      rotor.rotation.z=angle;move(t,angle)
      rotor.updateMatrixWorld()
      origin.setFromMatrixPosition(m).applyMatrix4(rotor.matrixWorld)
      camera.position.set((j-90)*(120/3.6)/60,-34,distance*side)
      camera.lookAt(origin)
      // The crop follows the lamp in whole pixels. Keep the fractional
      // position of a projected 120 km/h traversal and vertical road heave.
      const f=height*.5/Math.tan(55*Math.PI/360)/camera.position.distanceTo(origin)
      camera.setViewOffset(crop,crop,((j-90)*(120/3.6)/60*f)%1,(.39*Math.sin(t*7)*f)%1,crop,crop)
      if(hdr)renderer.setRenderTarget(target)
      renderer.render(scene,camera)
      if(hdr){renderer.setRenderTarget(null);renderer.render(measure,ortho)}
      assert.equal(gl.frame(pixels,0,1),0)
      let energy=0
      for(let k=0;k<pixels.length;k+=4)energy+=hdr?
        (pixels[k]+256*pixels[k+1]+65536*pixels[k+2])*255/1048576:
        .2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]
      values.push(energy)
    }
    const avg=values.reduce((a,b)=>a+b)/values.length
    const jumps=values.slice(1,-1).map((v,i)=>pulse(values[i],v,values[i+2])/avg).sort((a,b)=>a-b)
    const p95=jumps[Math.floor(jumps.length*.95)]
    const missing=values.filter(v=>v===0).length
    console.log(label,height+'p',distance+'m','missing',missing,'mean',avg.toFixed(2),
      'p95',p95.toFixed(4),'peak',jumps.at(-1).toFixed(4))
    assert.equal(missing,0)
    assert.ok(p95<(hdr?.006:.08),'Unexpected pulse in a moving point of light')
  }
}
target.dispose()
renderer.dispose()
