import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Circuit} from '../src/track.js'
import {makeRoad} from '../src/road.js'
import {jitterCamera} from '../src/temporal.js'

// Check the real Three.js oblique clip matrix. The usual near/far depth
// conversion is not valid in the road's planar reflection.
test('road mirror depth recovers the motion of low markers and overhead lights',()=>{
  const maps=Object.fromEntries(['asphalt','normal','roughness','cracks'].map(k=>[k,new T.Texture()]))
  const scene=new T.Scene()
  const {road,mirror}=makeRoad(scene,new Circuit(),maps)
  const shader={uniforms:{},vertexShader:'',fragmentShader:''}
  road.material.onBeforeCompile(shader)
  const {mirrorDepth,mirrorDepthParams,textureMatrix}=shader.uniforms
  assert.ok(mirrorDepth.value.isDepthTexture)
  assert.equal(mirrorDepth.value,mirror.depthTexture)
  const renderer={xr:{enabled:false},shadowMap:{autoUpdate:false},
    getRenderTarget(){return null},setRenderTarget(){},render(){},
    state:{buffers:{depth:{setMask(){}}}}}
  const eye=new T.PerspectiveCamera(55,16/9,.35,1220)
  scene.updateMatrixWorld()
  const delta=new T.Vector3(1.1,.08,-.52)
  for(const [height,tilt] of [[.935,-.01],[2.15,.06],[5.6,.13]]){
    eye.position.set(-162,height,-217)
    eye.rotation.set(-tilt,-.51,.03,'YXZ')
    eye.updateMatrixWorld()
    eye.updateProjectionMatrix()
    const prev=eye.clone()
    prev.position.add(delta)
    prev.rotateY(.031)
    prev.updateMatrixWorld()
    jitterCamera(eye,1280,720,3)
    const jittered=eye.projectionMatrix.clone()
    road.onBeforeRender(renderer,scene,eye)
    assert.ok(jittered.equals(eye.projectionMatrix))
    const {x:scale,y:bias}=mirrorDepthParams.value
    for(const y of [.67,1.94,6,9.4,11,51]){
      const source=new T.Vector3(-141,y,-254)
      const reflection=source.clone()
      reflection.y=-y
      const patch=eye.position.clone().lerp(reflection,height/(height+y))
      const uv=new T.Vector4(patch.x,-patch.z,0,1).applyMatrix4(textureMatrix.value)
      const sample=source.clone().project(road.camera)
      assert.ok(Math.abs(uv.x/uv.w-.5*sample.x-.5)<1e-7)
      assert.ok(Math.abs(uv.y/uv.w-.5*sample.y-.5)<1e-7)
      const depth=.5*sample.z+.5
      const parallax=(depth-bias)*uv.w*scale
      assert.ok(Math.abs(parallax-y/(height+y))<1e-7)
      // Recover the previous projected position directly, without dividing
      // by a near-zero w for the sky or very tall buildings.
      const point=new T.Vector4(patch.x,0,patch.z,1)
        .sub(new T.Vector4(...eye.position.toArray(),1).multiplyScalar(parallax))
        .applyMatrix4(prev.matrixWorldInverse).applyMatrix4(prev.projectionMatrix)
      const target=reflection.project(prev)
      assert.ok(Math.hypot(point.x/point.w-target.x,point.y/point.w-target.y)<1e-7)
    }
  }
})
