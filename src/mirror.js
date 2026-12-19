import * as T from 'three'

// The factory glass sits on a 0.194:1 horizontal and 0.17:1 vertical slope.
// A thin curved-corner insert follows the existing plastic housing.
export function rearMirror(toyota,probe,small,type){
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
  // In the assembled cabin the original lens face is at z = -0.1555 m.
  // Keep this insert clear of it across the slanted face and the rolled lip.
  glass.position.set(0,1.127,-.154)
  glass.rotation.set(.168,.192,0,'YXZ')
  glass.layers.set(1)
  toyota.suspension.add(glass)
  const camera=new T.PerspectiveCamera(21.5,3.53,.12,830)
  let wasInside=false
  return (car,inside,frame,fast,force)=>{
    glass.visible=inside
    if(inside&&(!wasInside||force||frame%(fast?4:2)===0)){
      camera.position.set(car.x+1.89*Math.sin(car.heading),1.071,car.z+1.89*Math.cos(car.heading))
      camera.rotation.set(-.037,car.heading+Math.PI,0,'YXZ')
      probe.behind(toyota.rig,camera,target)
    }
    wasInside=inside
  }
}
