import * as T from 'three'
import {pt,rotation,seeded} from './structure.js'
import {source} from './bake-layout.js'

const antique=[.74,.39,.15],tungsten=[4.75,2.4,.71],gas=[.19,2.33,2.22]
const bronze=0x735039,iron=0x251e1c
function clockSign(group,weather,p,heading){
  const sheet=document.createElement('canvas')
  sheet.width=1536;sheet.height=512
  const c=sheet.getContext('2d')
  c.fillStyle='#102728'
  c.fillRect(0,0,1536,512)
  c.textAlign='center';c.textBaseline='middle'
  c.font='900 234px sans-serif'
  c.fillStyle='#ffe2ad';c.shadowColor='#ffa031';c.shadowBlur=22
  c.fillText('汐 見 銀 座',768,200,1260)
  c.font='bold 61px serif'
  c.fillText('S H I O M I       •       G I N Z A',768,389,1024)
  c.shadowBlur=0
  for(const [n,w] of [[21,7],[41,2]]){
    c.lineWidth=w;c.strokeStyle='#de9c46'
    c.strokeRect(n,n,1536-2*n,512-2*n)
  }
  for(const x of [87,1449]){
    for(let i=0;i<5;i++){
      c.beginPath()
      c.arc(x,117+i*69,9.6,0,Math.PI*2)
      c.fill()
    }
  }
  const noise=seeded(602)
  for(let i=0;i<8154;i++){
    c.fillStyle=noise()<.5?'#bb835d28':'#0f0d174d'
    c.fillRect(noise()*1536,noise()*512,.5+2*noise(),11*noise())
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  const material=new T.MeshBasicMaterial({map,color:new T.Color(1.92,1.75,1.58),name:'Nameplate'})
  material.onBeforeCompile=shader=>{
    shader.uniforms.sky=weather.uniform
    shader.fragmentShader='uniform vec4 sky;\n'+shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\ndiffuseColor.rgb*=.48+sky.x*.71;')
  }
  const sign=new T.Mesh(new T.PlaneGeometry(7.16,2.36),material)
  sign.userData.skipBake=true
  sign.rotation.y=heading
  sign.position.copy(p(0,10.76,.47))
  group.add(sign)
}

// The twin ribs are built as a real truss, including the unlit backs of
// the sign and the outboard fixtures visible when driving the other way.
export function arcade(scene,group,track,weather,{block,strut},metal,emit){
  const anchor=track.at(874),yaw=anchor.heading
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const p=(x,y,z)=>pt(anchor.x+c*x+s*z,y,anchor.z+c*z-s*x)
  const q=rotation(0,yaw,0)
  function plate(mat,color,x,y,z,w,h,d,shadow=false){
    const a=p(x,y,z)
    block(mat,color,a.x,y,a.z,w,h,d,q,shadow)
  }
  const rib=(x,h,z)=>p(x,h+7.45+2.27*(1-x*x/128.82),z)
  for(const side of [-1,1]){
    const x=side*11.35
    plate(metal,bronze,x,4.45,0,.74,9.4,1.41,true)
    plate(metal,iron,x,.8,0,1.59,1.7,1.93)
    for(const h of [2.6,6.15,8.96])plate(metal,bronze,x,h,0,1.27,.37,1.71)
    for(const z of [-.726,.726])for(const u of [-1,1])
      plate(emit,tungsten,x+u*.23,5.22,z,.075,6.11,.054)
    plate(emit,gas,x,9.7,0,.51,1.11,.51)
    plate(metal,iron,x,10.34,0,.95,.21,.95)
    for(let k=0;k<4;k++){
      const a=k*1.78+3.9
      const point=rib(a*side,.61,.56)
      source(scene,point.toArray(),[1,.46,.155],32,1.12)
    }
  }
  for(let i=0;i<36;i++){
    const x=22.7*i/36-11.35,y=x+22.7/36
    for(const z of [-.41,.41]){
      for(const h of [0,1.23]){
        strut(metal,bronze,rib(x,h,z),rib(y,h,z),.2,.22,true)
        strut(emit,h?tungsten:gas,rib(x,h,z+.134),rib(y,h,z+.134),.067)
      }
      strut(metal,iron,rib(x,i%2*1.23,z),rib(y,(1-i%2)*1.23,z),.11,.07)
    }
    if(i%2===0)strut(metal,bronze,rib(x,0,.41),rib(x,1.2,-.41),.19,.135)
    for(let k=0;k<3;k++){
      const b=rib(x+.21*k,.98,.63)
      block(emit,tungsten,b.x,b.y,b.z,.117,.138,.116,q,false)
    }
  }
  plate(metal,iron,0,10.76,.12,7.33,2.46,.62,true)
  clockSign(group,weather,p,yaw)
  for(let i=-2;i<=2;i++)plate(emit,antique,i*1.5,9.49,.22,1.23,.06,.12)
  source(scene,p(0,10.14,.78).toArray(),[1,.56,.239],167,2.73,[s,-.7,c])

  // A separate span of festival lighting farther down the quay.
  const paper=new T.SphereGeometry(.25,12,8)
  const ribbons=[]
  const random=seeded(9783)
  for(const m of [1047,1060,1074,1087]){
    const at=track.at(m)
    const axis=new T.Vector3(Math.cos(at.heading),0,-Math.sin(at.heading))
    const vertex=x=>pt(at.x,6.53+x*x*.016,at.z).addScaledVector(axis,x)
    for(const sign of [-1,1]){
      const top=vertex(sign*12.1)
      const bottom=top.clone();bottom.y=-2.72
      strut(metal,bronze,bottom,top,.151)
    }
    let prev=vertex(-12.1)
    for(let k=-8;k<=9;k++){
      const a=vertex(k*12.1/9)
      strut(metal,iron,prev,a,.039)
      prev=a
      if(k===9)break
      const t=a.clone();t.y-=.162+random()*.16
      strut(metal,iron,a,t,.048)
      const offset=t.clone();offset.y-=.31
      const warm=(k+8)%3===0
      ribbons.push([offset,warm?tungsten:[3.14,.204,.048]])
      for(const y of [-.32,.32]){
        const c=offset.clone();c.y+=y
        block(metal,iron,c.x,c.y,c.z,.267,.055,.265,q,false)
      }
      if(k%2===0)source(scene,offset.toArray(),warm?[1,.53,.22]:[1,.132,.035],17,.72)
    }
  }
  const lanterns=new T.InstancedMesh(paper,emit,ribbons.length)
  const transform=new T.Matrix4()
  ribbons.forEach(([p,color],i)=>{
    lanterns.setColorAt(i,new T.Color(...color))
    lanterns.setMatrixAt(i,transform.makeScale(1,1.42,1).setPosition(p))
  })
  lanterns.name='Bon festival lanterns'
  lanterns.userData.lightSource=true
  group.add(lanterns)
}
