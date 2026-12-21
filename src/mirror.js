import * as T from 'three'
import {gt500} from './vehicles.js'

// Match the sloped, rounded housing in the Supra's roll cage.
export function rearMirror(toyota,probe,small,type,spec=gt500){
  const {body,cockpitFrame}=spec
  const h=small?68:128
  const target=new T.WebGLRenderTarget(Math.round(h*3.53),h,{type})
  const glass=new T.Mesh(new T.PlaneGeometry(.182,.0505),new T.ShaderMaterial({
    name:'Rear view',
    uniforms:{rearImage:{value:target.texture}},
    vertexShader:`
      varying vec2 mirrorUV;
      void main(){
        mirrorUV=vec2(1.-uv.x,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 mirrorUV;
      uniform sampler2D rearImage;
      void main(){
        vec2 d=abs(mirrorUV-.5)*vec2(3.6,1.);
        float edge=length(max(d-vec2(1.7,.4),vec2(0.)));
        if(edge>.1)discard;
        vec3 c=texture2D(rearImage,mirrorUV).rgb;
        gl_FragColor=vec4(c*vec3(.73,.817,.88)*(1.-.21*dot(d*.49,d*.49))+.006,1.);
      }`
  }))
  glass.position.fromArray(cockpitFrame.mirror)
  glass.rotation.set(.168,Math.sign(cockpitFrame.eye[0])*.192,0,'YXZ')
  glass.layers.set(1)
  toyota.suspension.add(glass)
  const camera=new T.PerspectiveCamera(21.5,3.53,.12,830)
  let wasInside=false
  return (car,inside,frame,fast,force)=>{
    glass.visible=inside
    if(inside&&(!wasInside||force||frame%(fast?4:2)===0)){
      const tail=body.halfLength+.07
      camera.position.set(car.x+tail*Math.sin(car.heading),1.03+spec.glazing[0],car.z+tail*Math.cos(car.heading))
      camera.rotation.set(-.037,car.heading+Math.PI,0,'YXZ')
      probe.behind(toyota.rig,camera,target)
    }
    wasInside=inside
  }
}
