import * as T from 'three'
import {cockpitFrame} from './gt500.js'
import {pt} from './structure.js'

// Loft a closed padded leather section along a spline. Each station has its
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

export function driverArms(wheel,suspension){
  const hands=gauntlet(),arms=sleeve()
  const fabric=new T.MeshStandardMaterial({name:'Stitched driving gloves',vertexColors:true,roughness:.83,
    metalness:.022,emissive:0x080808,side:T.DoubleSide})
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
  return active=>{
    wheel.updateMatrix()
    for(const {glove,forearm,wrist,elbow} of links){
      glove.visible=forearm.visible=active
      if(!active)continue
      glove.updateMatrix()
      forearm.position.copy(wrist).applyMatrix4(glove.matrix).applyMatrix4(wheel.matrix)
      temp.subVectors(elbow,forearm.position)
      forearm.scale.y=temp.length()
      forearm.quaternion.setFromUnitVectors(up,temp.normalize())
    }
  }
}

// Driver seen through the exterior glass. The suit shares the forearm elbow
// anchors and the visor centre follows the eye point of the right-hand seat.
function raceSuit(){
  const {piece,build}=tailor()
  const across=[1,0,0]
  piece(graphite,[
    [0,.357,.15,.071,.055],[0,.418,.147,.143,.099],[0,.582,.168,.149,.119],
    [0,.767,.231,.179,.129],[0,.816,.259,.193,.112],[0,.86,.26,.125,.089],
    [0,.882,.26,.031,.044]
  ],across,26,18)
  for(const side of [-1,1]){
    const x=side*.161
    const strap=side*.092
    piece(carbon,[
      [x*.71,.84,.247,.054,.053],[x,.802,.231,.082,.082],
      [side*.195,.714,.192,.069,.064],[side*.216,.602,.147,.062,.068],
      [side*.232,.523,.136,.064,.056],[side*.235,.493,.132,.022,.025]
    ],across,18,13)
    piece(0x852817,[
      [strap,.463,.088,.022,.011],[strap*.81,.619,.051,.025,.012],
      [strap,.764,.105,.026,.011],[strap,.854,.169,.026,.013],
      [strap,.87,.26,.025,.012],[strap,.842,.362,.022,.014]
    ],across,18,9)
    piece(0xaba287,[
      [x,.831,.18,.011,.008],[side*.217,.819,.213,.012,.01],
      [side*.24,.724,.146,.011,.009],[side*.26,.61,.117,.008,.008]
    ],[0,0,1],12,8)
  }
  piece(carbon,[[0,.817,.258,.074,.067],[0,.849,.252,.084,.079],[0,.945,.237,.073,.071]],across)
  return build()
}

function fullFace(){
  const vertices=[],rgb=[],tri=[],finish=[]
  const rings=[
    // Height, width, distance to chin, distance to nape
    [-.143,.064,.114,.04],[-.137,.089,.152,.08],[-.128,.106,.165,.102],
    [-.119,.113,.17,.116],[-.092,.126,.174,.125],[-.061,.131,.166,.137],
    [-.044,.132,.159,.145],[-.033,.132,.157,.148],[.006,.133,.153,.152],
    [.048,.13,.141,.143],[.059,.126,.136,.14],[.065,.123,.127,.139],
    [.088,.112,.111,.13],[.115,.093,.086,.101],[.138,.068,.061,.072],
    [.149,.046,.036,.045],[.155,.012,.01,.017],[.156,.0002,.0002,.0002]
  ]
  const n=72
  const color=new T.Color()
  // Panels split at the visor seal so its rim has an independent highlight.
  for(let j=0;j<rings.length-1;j++){
    for(let i=0;i<n;i++){
      const a=(i+.5-n/2)*2*Math.PI/n
      const front=Math.abs(a)<1.44
      const visor=j>=6&&j<=9&&front
      const trim=front&&(j===6||j===9||Math.abs(a)>1.306&&visor)
      const pinstripe=j===2||j===10
      const vent=(j===4&&Math.abs(a)<.4)||(j===11&&Math.abs(Math.abs(a)-.61)<.095)
      const cap=Math.abs(a)>.61&&Math.abs(a)<.887&&j>10
      const coating=trim||vent||j===0?0x101317:visor?0x17212a:pinstripe?0xc63819:
        cap?0x30363a:0xeadfca
      const start=vertices.length/3
      for(const [u,k] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){
        const [y,w,f,b]=rings[k]
        const angle=(u-n/2)*2*Math.PI/n
        const c=Math.cos(angle)
        const glass=visor?1.022:1
        vertices.push(w*Math.sin(angle)*glass,y,-c*(c>0?f:b)*glass)
        color.set(coating)
        rgb.push(color.r,color.g,color.b)
        finish.push(visor?1:0)
      }
      tri.push(start,start+2,start+1,start,start+3,start+2)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geometry.setAttribute('visor',new T.Float32BufferAttribute(finish,1))
  geometry.setIndex(tri)
  geometry.computeVertexNormals()
  // Average across coincident ring sections without welding colour seams.
  const positions=geometry.attributes.position,normals=geometry.attributes.normal
  const sums=new Map(),ids=[]
  for(let i=0;i<positions.count;i++){
    const key=[positions.getX(i),positions.getY(i),positions.getZ(i)].map(n=>Math.round(n*10000)).join()
    ids.push(key)
    if(!sums.has(key))sums.set(key,new T.Vector3())
    sums.get(key).add(new T.Vector3().fromBufferAttribute(normals,i))
  }
  for(const n of sums.values())n.normalize()
  for(let i=0;i<ids.length;i++){
    const n=sums.get(ids[i])
    normals.setXYZ(i,n.x,n.y,n.z)
  }
  return geometry
}

export function pilot(suspension){
  const racer=new T.Group()
  racer.name='Pilot'
  racer.position.fromArray(cockpitFrame.eye).sub(pt(0,1.07,.275))
  const textile=new T.MeshStandardMaterial({name:'Harness and suit',vertexColors:true,side:T.DoubleSide,roughness:.87})
  const coating=new T.MeshStandardMaterial({name:'Enamel and visor',vertexColors:true,roughness:.24,metalness:.14,envMapIntensity:.41})
  coating.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float visor;varying float reflective;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nreflective=visor;')
    shader.fragmentShader='varying float reflective;\n'+shader.fragmentShader
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.29,.123,reflective);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=mix(.117,.79,reflective);')
  }
  const helmet=new T.Mesh(fullFace(),coating)
  helmet.name='Full-face helmet'
  const suit=new T.Mesh(raceSuit(),textile)
  suit.receiveShadow=helmet.receiveShadow=true
  racer.add(suit,helmet)
  suspension.add(racer)
  return (car,inside)=>{
    racer.visible=!inside
    const turn=T.MathUtils.clamp(car.lateralAccel/18,-1,1)
    const accel=T.MathUtils.clamp(car.accel/15,-1,1)
    helmet.position.set(turn*.014,1.043,.247+.008*accel)
    helmet.rotation.set(.046+accel*.035,.16*turn-.68*car.slip,-.088*turn,'YXZ')
  }
}
