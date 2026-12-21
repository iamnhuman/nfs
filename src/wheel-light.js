import * as T from 'three'
import {opticalLens} from './emitters.js'
import {pt} from './structure.js'

// Spoke diffusers are actual pieces mounted on both faces of the rotor.
// Project a unit-area intensity kernel for each one, even when it shrinks
// to a small fraction of a pixel in a secondary view.
export function rimLighting(wheel,weather,axle,radius,count){
  const geometry=new T.PlaneGeometry(),frames=[],wiring=[]
  const step=Math.PI*2/count
  function lamp(a,b,width,azimuth,fraction,band,s){
    const along=b.clone().sub(a),normal=pt(0,0,s)
    const u=along.clone().cross(normal).setLength(width)
    const m=new T.Matrix4().makeBasis(u,along,normal.multiplyScalar(width*.51))
    frames.push(m.setPosition(a.clone().lerp(b,.5)))
    wiring.push(azimuth,fraction,band,s)
  }
  for(const s of [-1,1])for(let i=0;i<count;i++){
    const a=i*step
    const z=s*2.23
    for(let j=0;j<13;j++){
      const v=j/13,r=7.18+24.86*v
      const p=r=>axle(r,a,s*(2.715-.0133*r))
      lamp(p(r+.063),p(r+1.788),i%3===0?.139:.105,a,v+.038,0,s)
    }
    for(let j=0;j<4;j++){
      const u=a+j*step*.25,v=u+step*.125
      lamp(axle(radius+.11,u+.002,z),axle(radius+.11,u+step*.25-.002,z),.192,v,1,1,s)
      lamp(axle(32.23,u+.003,z),axle(32.23,u+step*.25-.003,z),.115,v,.93,2,s)
      for(let k=0;k<2;k++){
        const t=u+step*(.053+.119*k)
        lamp(axle(35.31,t-.00336,z),axle(35.31,t+.00336,z),.171,t,1,3,s)
      }
    }
    lamp(axle(7.04,a+.006,s*2.81),axle(7.04,a+step-.006,s*2.81),.171,a,.03,4,s)
    for(let k=0;k<2;k++){
      const t=a+step*(.25+.5*k)
      lamp(axle(31.98,t,z),axle(33.42,t,z),.093,t,.95,5,s)
    }
  }
  geometry.setAttribute('wiring',new T.InstancedBufferAttribute(new Float32Array(wiring),4))
  const dial={value:new T.Vector2()},sky=weather?.uniform??{value:new T.Vector4(0,0,0,1)}
  const material=opticalLens(new T.MeshBasicMaterial({fog:false,blending:T.AdditiveBlending}))
  material.defines={...material.defines,GRID_DIFFUSER:1}
  const project=material.onBeforeCompile
  material.customProgramCacheKey=()=> 'pier-radiance-v2'
  material.onBeforeCompile=shader=>{
    project(shader)
    shader.uniforms.pierTime=dial
    shader.uniforms.pierSky=sky
    shader.vertexShader=/* glsl */`
      attribute vec4 wiring;
      uniform vec2 pierTime;
      uniform vec4 pierSky;
      varying vec3 radiance;
      vec3 canopyLight(){
        // The field travels across the wheel independently of its rotation.
        // All components are smooth, deterministic and slow enough to avoid
        // strobes when the vehicle, replay or photo mode changes speed.
        vec3 center=(modelViewMatrix*instanceMatrix[3]).xyz;
        vec3 front=normalize(modelViewMatrix[2].xyz)*wiring.w;
        float side=smoothstep(-.072,.34,dot(front,-normalize(center)));
        float a=wiring.x+pierTime.y,r=wiring.y,b=wiring.z,t=pierTime.x;
        float blend=.5+.5*cos(2.*a+.35*t-.96*r);
        float petal=.5+.5*cos(6.*a+.148*t-.83*r);
        float ribbon=.5+.5*cos(7.1*r-.77*t+.72*sin(3.*a+.251*t));
        float crest=ribbon*ribbon*ribbon*ribbon;
        float rain=pierSky.y,night=pierSky.x;
        vec3 sea=mix(vec3(.038,.871,1.45),vec3(.796,.083,1.1),blend);
        vec3 tone=mix(sea,vec3(.45,1.02,1.31),.69*crest);
        vec3 champagne=vec3(1.31,.658,.186);
        vec3 rgb=tone*(.146+.66*petal*petal+1.28*crest)*(.62+.38*r);
        if(b>.5)rgb=1.78*mix(sea,vec3(.49,1.,1.18),.37+.29*petal);
        if(b>1.5)rgb=mix(sea,vec3(1.14,.43,.23),.23)*(.78+.75*petal);
        if(b>2.5)rgb=champagne*(1.83+.68*crest);
        if(b>3.5)rgb=mix(champagne,sea,.14)*1.96;
        if(b>4.5)rgb=sea*(.57+.71*petal);
        float fog=length(center)*(.00246+.00091*rain);
        return rgb*side*(.51+.92*night)*exp(-fog*fog);
      }
    `+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nradiance=canopyLight();')
    shader.fragmentShader='varying vec3 radiance;\n'+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor.rgb*=radiance;')
  }
  const lights=new T.InstancedMesh(geometry,material,frames.length)
  lights.name='Harbour wheel / sealed radial lights'
  lights.renderOrder=-3
  lights.userData.mobile=lights.userData.skipBake=true
  frames.forEach((m,i)=>lights.setMatrixAt(i,m))
  lights.boundingSphere=new T.Sphere(new T.Vector3(),radius+.92)
  wheel.add(lights)
  return (time,angle)=>dial.value.set(time,angle)
}

// Full-scale projection lights, separate from the animated LED tubes.
// The stationary trusses are uplighted from the two sides of the pier.
export function wheelCoat(weather){
  const m=new T.MeshStandardMaterial({name:'Pier enamel and reflected light',roughness:.48,metalness:.33})
  m.customProgramCacheKey=()=> 'pier-enamel-v1'
  m.onBeforeCompile=shader=>{
    shader.uniforms.pierSky=weather?.uniform??{value:new T.Vector4(0,0,0,1)}
    shader.vertexShader='varying vec3 fixture;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nfixture=(instanceMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader='varying vec3 fixture; uniform vec4 pierSky;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      float r=length(fixture.xy);
      float frame=step(2.69,abs(fixture.z));
      float nearHub=1.-smoothstep(5.,13.,r);
      float pier=1.-smoothstep(.0,20.,abs(fixture.y+37.));
      float lamp=.54+.46*cos(.51*fixture.y);
      vec3 blue=vec3(.074,.37,.75);
      vec3 amber=vec3(.88,.39,.106);
      vec3 fixtureLight=mix(blue,amber,.5+.41*sin(.103*fixture.x));
      vec3 structure=mix(blue*(.16+.49*smoothstep(27.,36.,r)),
                       fixtureLight*(.21+.12*lamp+.39*pier),frame);
      structure+=nearHub*vec3(.52,.39,.246);
      totalEmissiveRadiance+=diffuseColor.rgb*structure*(.23+.92*pierSky.x);
    `)
  }
  return m
}

// The clock is bolted to the stationary bearing. Time is the harbour's
// local evening plus simulation seconds, never the machine's wall clock.
export function harbourClock(base,weather){
  const panel=document.createElement('canvas')
  panel.width=960;panel.height=348
  const g=panel.getContext('2d')
  const screen=new T.CanvasTexture(panel)
  screen.colorSpace=T.SRGBColorSpace
  screen.anisotropy=8
  const mask=new T.MeshBasicMaterial({map:screen,color:new T.Color(2.84,2.61,2.28),name:'Pier / amber clock glass'})
  const plane=new T.PlaneGeometry(9.6,3.48)
  for(const s of [-1,1]){
    const display=new T.Mesh(plane,mask)
    display.name='Harbour time'
    display.rotation.y=s===1?0:Math.PI
    display.position.set(0,0,6.137*s)
    display.userData.skipBake=true
    base.add(display)
  }
  const patterns=[0x3f,6,0x5b,0x4f,0x66,0x6d,0x7d,7,0x7f,0x6f]
  function digit(num,x){
    const segments=patterns[num]
    for(const [i,[u,v,rot]] of [[0,-128,0],[74,-65,1],[74,65,1],[0,128,0],
                                  [-74,65,1],[-74,-65,1],[0,0,0]].entries()){
      g.save()
      g.translate(x+u,174+v)
      if(rot)g.rotate(Math.PI*.5)
      g.fillStyle=segments&(1<<i)?'#ffba54':'#321c14'
      const l=rot?59:69
      g.beginPath();g.moveTo(-l,0);g.lineTo(-l+14,-14);g.lineTo(l-14,-14)
      g.lineTo(l,0);g.lineTo(l-14,14);g.lineTo(-l+14,14);g.closePath();g.fill()
      g.restore()
    }
  }
  let last=-1
  return time=>{
    const start=[18*60+27,20*60+38,19*60+15][weather?.index??0]
    const minute=(start+Math.floor(time/60)+1440)%1440
    if(last===minute)return
    last=minute
    const hh=Math.floor(minute/60),mm=minute%60
    g.fillStyle='#090f14';g.fillRect(0,0,960,348)
    digit(Math.floor(hh/10),141);digit(hh%10,343)
    digit(Math.floor(mm/10),617);digit(mm%10,819)
    g.fillStyle='#ffbc57'
    for(const y of [116,232])g.fillRect(463,y-17,34,34)
    g.fillStyle='#0a100d6d'
    for(let i=0;i<348;i+=7)g.fillRect(0,i,960,1)
    for(let j=0;j<960;j+=7)g.fillRect(j,0,1,348)
    g.strokeStyle='#44453f';g.lineWidth=4;g.strokeRect(8,8,944,332)
    screen.needsUpdate=true
  }
}
