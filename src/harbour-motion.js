import * as T from 'three'
import {sectionMatrix} from './quay-shadow.js'

// The same material point on the previous frame, before any camera motion.
// One row is a bind-to-world bone transform or a slab's rigid transform.
const oldFrame=/*glsl*/`
  uniform highp sampler2D oldPose;
  mat4 previousTransform(int i){
    return mat4(texelFetch(oldPose,ivec2(0,i),0),texelFetch(oldPose,ivec2(1,i),0),
                texelFetch(oldPose,ivec2(2,i),0),texelFetch(oldPose,ivec2(3,i),0));
  }
  varying vec4 motion;
`
const skin=/*glsl*/`
  #include <skinning_pars_vertex>
  void main(){
    #include <skinbase_vertex>
    mat4 cur=boneMatX*skinWeight.x+boneMatY*skinWeight.y+
             boneMatZ*skinWeight.z+boneMatW*skinWeight.w;
    mat4 old=previousTransform(int(skinIndex.x))*skinWeight.x+
             previousTransform(int(skinIndex.y))*skinWeight.y+
             previousTransform(int(skinIndex.z))*skinWeight.z+
             previousTransform(int(skinIndex.w))*skinWeight.w;
    vec4 p=bindMatrix*vec4(position,1.);
    vec4 point=viewMatrix*cur*p;
    motion=vec4(((old-cur)*p).xyz,point.z);
    gl_Position=projectionMatrix*point;
  }
`
const slabs=sectionMatrix+/*glsl*/`
  void main(){
    mat4 cur=rigidPose(),old=previousTransform(int(segment+.5));
    // Row four carries damage and power state in the shading pass.
    cur[0].w=0.;cur[1].w=0.;
    old[0].w=0.;old[1].w=0.;
    vec4 p=vec4(position,1.);
    vec4 point=modelViewMatrix*cur*p;
    motion=vec4(mat3(modelMatrix)*((old-cur)*p).xyz,point.z);
    gl_Position=projectionMatrix*point;
  }
`
const fragment=/*glsl*/`
  varying vec4 motion;
  void main(){gl_FragColor=motion;}
`

function historyOf(source){
  const rig=source.skeleton,pose=source.userData.palette
  const n=rig?rig.bones.length:pose.image.height
  const save=new Float32Array(n*16)
  const old=new T.DataTexture(save,4,n,T.RGBAFormat,T.FloatType)
  const shader=new T.ShaderMaterial({
    name:rig?'Quay motion / bones':'Quay motion / slabs',
    side:source.material.side,blending:T.NoBlending,
    uniforms:{oldPose:{value:old},bodyTransforms:{value:pose}},
    vertexShader:oldFrame+(rig?skin:slabs),fragmentShader:fragment
  })
  const pass=rig?new T.SkinnedMesh(source.geometry,shader):new T.Mesh(source.geometry,shader)
  if(rig)pass.bind(rig,source.bindMatrix)
  pass.matrixAutoUpdate=pass.frustumCulled=false
  let previous=null
  return {
    source,pass,
    prepare(valid,visible){
      const version=rig?source.material.uniforms.tide.value:pose.version
      pass.visible=valid&&visible&&previous!==null&&version!==previous
      if(pass.visible)pass.matrix.copy(source.matrixWorld)
      previous=visible?version:null
    },
    store(){
      if(previous===null)return
      const values=rig?rig.boneMatrices:pose.image.data
      // Three pads bone textures to a square, this history is tightly packed.
      save.set(values.length===save.length?values:values.subarray(0,save.length))
      old.needsUpdate=true
    }
  }
}

// Render a sparse velocity field only when one of the three moving meshes
// is in view. Its signed eye depth is compared to the opaque depth buffer
// when sampling, so a nearer lamp or railing never inherits a hand's motion.
export function harbourMotion(sources){
  const scene=new T.Scene()
  const groups=sources.map(historyOf)
  for(const g of groups)scene.add(g.pass)
  const frustum=new T.Frustum(),vp=new T.Matrix4()
  const field=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,
    minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  field.texture.name='Quay / displacement and signed view depth'
  const uniforms={flowMap:{value:null},quayMoving:{value:false}}
  let previousTime=null
  const update=(renderer,camera,source,t,enabled,valid)=>{
    const continuity=valid&&previousTime!==null&&Math.abs(t-previousTime)<.16
    previousTime=enabled?t:null
    uniforms.quayMoving.value=false
    if(!enabled||!groups.length)return
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    let draw=false
    for(const g of groups){
      const o=g.source
      g.prepare(continuity,o.visible&&o.parent.visible&&frustum.intersectsObject(o))
      draw||=g.pass.visible
    }
    if(draw){
      field.setSize(source.width,source.height)
      const save=renderer.getRenderTarget(),shadows=renderer.shadowMap.enabled
      try{
        renderer.shadowMap.enabled=false
        renderer.setRenderTarget(field)
        renderer.render(scene,camera)
      }finally{
        renderer.setRenderTarget(save)
        renderer.shadowMap.enabled=shadows
      }
      uniforms.quayMoving.value=true
      uniforms.flowMap.value=field.texture
    }
    for(const g of groups)g.store()
  }
  return {update,uniforms}
}
