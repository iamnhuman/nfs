import * as T from 'three'
import {cockpitFrame as gtCabin} from './gt500.js'
import {pt} from './structure.js'
import {vortices} from './vortices.js'

// Loft each joint of the curled fingers around the steering rim. Each station has its
// own two radii. Use a parallel-transport frame around bent fingertips.
function tailor(){
  const p=[],rgb=[],indices=[]
  const tint=new T.Color()
  function piece(color,stations,initial,steps=20,sides=12){
    const path=new T.CatmullRomCurve3(stations.map(([x,y,z])=>pt(x,y,z)))
    const first=p.length/3
    const across=pt(...initial),b=new T.Vector3()
    for(let i=0;i<=steps;i++){
      const t=i/steps,center=path.getPoint(t),tangent=path.getTangent(t)
      across.addScaledVector(tangent,-tangent.dot(across)).normalize()
      b.crossVectors(tangent,across).normalize()
      const m=t*(stations.length-1),j=Math.min(stations.length-2,Math.floor(m))
      const radius=k=>T.MathUtils.lerp(stations[j][k],stations[j+1][k],m-j)
      tint.set(color)
      for(let s=0;s<sides;s++){
        const a=2*Math.PI*s/sides
        const point=center.clone().addScaledVector(across,radius(3)*Math.cos(a)).addScaledVector(b,radius(4)*Math.sin(a))
        p.push(...point.toArray())
        const seam=1-.062*Math.cos(8*a)-.12*Math.sin(t*Math.PI)**8
        rgb.push(tint.r*seam,tint.g*seam,tint.b*seam)
        if(i>0){
          const k=first+i*sides+s,n=first+i*sides+(s+1)%sides
          indices.push(k-sides,n-sides,k,n-sides,n,k)
        }
      }
    }
  }
  function build(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(indices);g.computeVertexNormals()
    return g
  }
  return {piece,build}
}
const graphite=0x202328,carbon=0x111216,ash=0x3f4348,stitch=0xc4c0b4,vermilion=0xc5381a
function gauntlet(){
  const {piece,build}=tailor()
  const span=[0,1,0]
  // Right glove at 3 o'clock, mirrored for the other hand.
  piece(graphite,[
    [.199,-.053,.103,.026,.023],[.18,-.028,.067,.037,.027],
    [.164,-.006,.035,.047,.023],[.165,.002,.021,.045,.016],
    [.183,.003,.013,.039,.012],[.186,.004,.009,.03,.004]
  ],span)
  // Palm overlay, piping and knuckle pads follow the steering rim.
  piece(ash,[[.20,-.05,.103,.019,.015],[.191,-.027,.073,.032,.022],
    [.181,-.003,.043,.038,.013],[.187,.005,.027,.031,.006],[.19,.005,.021,.014,.001]],span)
  for(let k=0;k<4;k++){
    const y=.033-.021*k,x=.158-y*y*2.7
    const r=[.0108,.0111,.0101,.0091][k]
    piece(k===0?ash:graphite,[
      [x+.005,y-.009,.036,r,r],[x+.022,y,.022,r,r*1.1],
      [x+.025,y,0,r,r],[x+.014,y+.001,-.019,r,r],
      [x-.004,y+.002,-.023,r,r*.92],[x-.016,y+.003,-.014,r*.78,r*.81],
      [x-.016,y+.003,-.01,.003,.002]
    ],span,21)
    piece(carbon,[[x+.02,y,.025,r*.68,r*.57],[x+.028,y,.019,r*.92,r*.77],
      [x+.031,y,.01,r*.78,r*.48],[x+.031,y,.005,r*.32,.001]],span,8)
  }
  piece(graphite,[[.169,-.016,.055,.023,.02],[.146,-.004,.03,.019,.016],
    [.142,.014,.016,.014,.015],[.141,.037,.006,.013,.012],
    [.141,.053,-.003,.011,.011],[.141,.057,-.003,.004,.002]],[1,0,0])
  for(let k=0;k<2;k++){
    const s=k?1:-1
    piece(k?vermilion:stitch,[
      [.207,-.043+s*.021,.094,.002,.002],[.207,-.022+s*.028,.065,.0028,.0028],
      [.19,.002+s*.034,.043,.0022,.0022],[.19,.009+s*.033,.025,.001,.001]
    ],span,14,6)
  }
  for(const [i,c] of [graphite,carbon,vermilion,carbon].entries()){
    const z=.091+i*.0095
    piece(c,[[.2,-.05,z,.036,.032],[.201,-.054,z+.004,.038,.035],
      [.203,-.056,z+.011,.037,.033]],[1,0,0],4)
  }
  return build()
}

function sleeve(){
  const {piece,build}=tailor()
  let points=[]
  for(let i=0;i<=22;i++){
    const t=i/22
    const r=.036+.031*t+.005*Math.sin(t*54)+.002*Math.cos(t*103)
    points.push([0,t,0,r,r*.9])
  }
  piece(0x181a21,points,[1,0,0],55,18)
  return build()
}

export function driverArms(wheel,suspension,smoke,cockpitFrame=gtCabin){
  const hands=gauntlet(),arms=sleeve()
  // The close view retains the grip and finger geometry. Lava-like
  // filaments drift over it in material space as the hands turn the wheel.
  const fabric=new T.MeshStandardMaterial({name:'Cinder / hands',color:0x0e1014,roughness:.83,
    metalness:.01,side:T.DoubleSide})
  fabric.onBeforeCompile=shader=>{
    shader.uniforms.cinderTime=smoke.age
    shader.uniforms.cinderFire=smoke.fire
    shader.uniforms.cinderNoise={value:vortices()}
    shader.vertexShader='varying vec3 joint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\njoint=position;')
    shader.fragmentShader=`
      uniform highp sampler3D cinderNoise;
      varying vec3 joint;
      uniform float cinderTime,cinderFire;
    `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      vec3 q=joint*vec3(3.9,2.1,3.9);
      vec3 base=texture(cinderNoise,q+vec3(0.,-cinderTime*.13,0.)).rgb;
      vec3 detail=texture(cinderNoise,2.6*q+base*.114).rgb;
      float vein=abs(.5-base.r+(.5-detail.r)*.32);
      float red=(1.-smoothstep(.009,.052+fwidth(vein),vein))*smoothstep(.54,.95,base.g);
      totalEmissiveRadiance+=cinderFire*vec3(.42,.027,.003)*(red+.073*base.g*base.r);
      diffuseColor.rgb*=.2+base.b*1.8;
    `)
  }
  const up=pt(0,1,0)
  const links=[]
  for(const side of [-1,1]){
    const glove=new T.Mesh(hands,fabric)
    glove.scale.x=side
    const yaw=side*.195
    glove.rotation.z=yaw
    wheel.add(glove)
    const wrist=pt(.204,-.056,.12)
    const forearm=new T.Mesh(arms,fabric)
    suspension.add(forearm)
    links.push({glove,forearm,wrist,elbow:pt(...cockpitFrame.eye).add(pt(side*.232,-.547,-.139))})
  }
  const temp=new T.Vector3()
  function pose(){
    wheel.updateMatrix()
    for(const {glove,forearm,wrist,elbow} of links){
      glove.updateMatrix()
      forearm.position.copy(wrist).applyMatrix4(glove.matrix).applyMatrix4(wheel.matrix)
      temp.subVectors(elbow,forearm.position)
      forearm.scale.y=temp.length()
      forearm.quaternion.setFromUnitVectors(up,temp.normalize())
    }
  }
  return {pose,material:fabric,dispose(){
    for(const {glove,forearm} of links){wheel.remove(glove);suspension.remove(forearm)}
    hands.dispose();arms.dispose();fabric.dispose()
  }}
}
