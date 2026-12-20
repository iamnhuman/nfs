import * as T from 'three'
import {seeded,pt,rotation} from './structure.js'

// Profile of a pressed aluminium blank. The vinyl terminates on the rolled
// lip. There is no second face hidden behind it or projecting onto the edge.
function blank(){
  const face=[],uv=[],edge=[],normals=[],t=[]
  const turns=5
  for(let i=0;i<4;i++){
    const sx=i===0||i===3?1:-1,sy=i<2?1:-1
    for(let j=0;j<=turns;j++){
      const a=(i+j/turns)*Math.PI*.5
      t.push([sx*.460,sy*.445,.040*Math.cos(a),.055*Math.sin(a)])
    }
  }
  const ring=(j,s,z)=>{
    const [x,y,dx,dy]=t[j%t.length]
    return [x+dx*s,y+dy*s,z]
  }
  const push=(a,b,c)=>{
    const n=new T.Vector3().subVectors(pt(...b),pt(...a)).cross(pt(...c).sub(pt(...a))).normalize()
    edge.push(...a,...b,...c)
    for(let j=0;j<3;j++)normals.push(n.x,n.y,n.z)
  }
  const sections=[[.74,-.5],[.95,-.41],[1,-.25],[1,.30],[.91,.5],[.68,.5],[.64,.39]]
  for(let j=0;j<t.length;j++){
    for(const p of [[0,0,.39],ring(j,.64,.39),ring(j+1,.64,.39)]){
      face.push(...p);uv.push(.5+p[0]/.9712,.5+p[1]/.9604)
    }
    push([0,0,-.5],ring(j+1,...sections[0]),ring(j,...sections[0]))
    for(let k=1;k<sections.length;k++){
      const a=ring(j,...sections[k-1]),b=ring(j+1,...sections[k-1])
      const c=ring(j+1,...sections[k]),d=ring(j,...sections[k])
      push(a,b,d);push(b,c,d)
    }
  }
  const plate=new T.BufferGeometry(),lip=new T.BufferGeometry()
  plate.setAttribute('position',new T.Float32BufferAttribute(face,3))
  plate.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  plate.computeVertexNormals()
  lip.setAttribute('position',new T.Float32BufferAttribute(edge,3))
  lip.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  return {plate,lip}
}

// Print a worn layer of reflective foil. Small features live in the mip
// chain, so a salt stain or a grid of glass beads cannot strobe on approach.
function sheet(name,w,h,paint,glow,headlamps){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  const c=canvas.getContext('2d'),random=seeded(724+w)
  c.save();paint(c,w,h);c.restore()
  const wash=c.createLinearGradient(0,0,0,h)
  for(const [at,color] of [[0,'#16170a40'],[.03,'#839fa613'],[.22,'#fffad701'],[.81,'#15171804'],[1,'#30221450']])
    wash.addColorStop(at,color)
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  for(let i=0;i<210;i++){
    c.fillStyle=i%3?'#3121150d':'#eef7fa08'
    const x=random()*w,y=random()*h*.33
    c.fillRect(x,-y,random()*3+.4,random()*h)
  }
  for(let i=0;i<w*h/90;i++){
    const x=random()*w,y=random()**2*h
    c.fillStyle=i%5?'#23242826':'#f3efda25'
    c.fillRect(x,i%3?h-y:y,.6+random()*2.8,.6+random()*2)
  }
  // Embossed washers holding the sheet to the two horizontal channels.
  for(const x of [.065,.935])for(const y of [.245,.755]){
    for(const [r,dy,tint] of [[.014,.003,'#101315ac'],[.012,0,'#7c8989'],[.008,-.002,'#bccacc'],[.003,0,'#454447']]){
      c.beginPath();c.arc(x*w,(y+dy)*h,h*r,0,Math.PI*2);c.fillStyle=tint;c.fill()
    }
    c.fillStyle='#4833201e';c.fillRect(x*w-2,y*h+7,5,random()*h*.12)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const mat=new T.MeshStandardMaterial({name,map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:glow,
    roughness:.54,metalness:.045})
  mat.customProgramCacheKey=()=> 'return-sheet-v2'
  mat.onBeforeCompile=shader=>{
    shader.uniforms.signCar=headlamps
    shader.fragmentShader='uniform vec4 signCar;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      vec3 toCamera=transpose(mat3(viewMatrix))*vViewPosition;
      vec3 toLight=vec3(signCar.x,0.66,signCar.y)-cameraPosition+toCamera;
      float range2=max(1.,dot(toLight,toLight));
      vec3 axis=toLight*inversesqrt(range2);
      float beam=smoothstep(.78,.978,dot(axis.xz,signCar.zw));
      float sourceCos=dot(axis,transpose(mat3(viewMatrix))*normal);
      float align=dot(normalize(toCamera),axis);
      float returned=smoothstep(.05,.73,sourceCos)*smoothstep(.93,.998,align);
      totalEmissiveRadiance+=diffuseColor.rgb*beam*returned*(1.66/(1.+.00049*range2));
    `)
  }
  return mat
}

function guide(c,jp,en,exit){
  c.fillStyle='#07594b';c.fillRect(0,0,1152,400)
  c.lineWidth=6;c.strokeStyle='#f4f6ed';c.lineJoin='round'
  c.beginPath();c.roundRect(15,15,1122,370,16);c.stroke()
  c.fillStyle='#eff1e7';c.textAlign='left'
  c.font='bold 127px "Hiragino Sans",sans-serif';c.fillText(jp,291,185,529)
  c.font='600 71px Arial';c.fillText(en,294,307,540)
  c.lineWidth=8;c.beginPath();c.arc(979,143,78,0,Math.PI*2);c.stroke()
  c.font='bold 76px Arial';c.textAlign='center';c.fillText(exit,979,171)
  c.beginPath();c.moveTo(164,311);c.lineTo(164,91);c.moveTo(90,174);c.lineTo(164,89);c.lineTo(237,174)
  c.lineWidth=32;c.stroke()
  c.fillStyle='#e3ead1';c.font='600 50px Arial';c.fillText('C1',979,307)
}
function bend(c,sign){
  c.fillStyle='#171e21';c.fillRect(0,0,768,512)
  c.lineWidth=6;c.strokeStyle='#e5b757';c.beginPath();c.roundRect(13,13,742,486,20);c.stroke()
  c.fillStyle='#ffb125'
  if(sign<0){c.translate(768,0);c.scale(-1,1)}
  for(const x of [86,384]){
    c.beginPath();c.moveTo(x,49);c.lineTo(x+142,49);c.lineTo(x+299,256)
    c.lineTo(x+142,463);c.lineTo(x,463);c.lineTo(x+157,256);c.closePath();c.fill()
  }
}
export function roadSigns(scene,{put,box,beam},steel,dark){
  const {plate,lip}=blank()
  const lamps=scene.userData.signCar={value:new T.Vector4(0,0,0,1)}
  const zinc=new T.MeshStandardMaterial({name:'Rolled zinc edge and reverse',color:0x838884,metalness:.56,roughness:.48})
  const direction=[['湾 岸 線','Bayshore','B'],['新　港','Shinko','K5'],['大 黒 町','Daikoku','K1'],['横　浜','Yokohama','K3']]
    .map(args=>sheet('Exit / '+args[1],1152,400,c=>guide(c,...args),.29,lamps))
  const chevrons=[-1,1].map(sign=>sheet('Bend / '+sign,768,512,c=>bend(c,sign),.36,lamps))
  const distances=[50,100,150].map(n=>sheet('Brake / '+n,512,384,(c,w,h)=>{
    c.fillStyle='#efeee3';c.fillRect(0,0,w,h)
    c.fillStyle='#1c2024';c.textAlign='center';c.font='bold 212px Arial'
    c.fillText(n,256,257)
    c.fillStyle='#d34321';c.fillRect(0,309,w,75)
  },.17,lamps))

  function mount(material,base,angle,w,h,d,post=false){
    const q=rotation(0,angle,0),size=pt(w,h,d)
    const pos=(x,y,z)=>pt(x,y,z).applyQuaternion(q).add(base)
    put(lip,zinc,base,size,q,true)
    put(plate,material,base,size,q,false)
    for(const side of [-1,1]){
      const y=h*.245*side
      box(steel,pos(0,y,-d*.5-.027),w*.94,.071,.068,angle)
      box(dark,pos(0,y+.033,-d*.5-.036),w*.94,.009,.081,angle)
      if(post){
        box(zinc,pos(0,y,-d*.5-.178),.22,.091,.042,angle)
        for(const s of [-1,1])box(dark,pos(.082*s,y,-d*.5-.18),.031,.036,.073,angle)
      }
    }
    if(post){
      const back=-d*.5-.112,floor=.78-base.y
      beam(steel,pos(0,floor,back),pos(0,h*.41,back),.097)
      box(zinc,pos(0,floor+.038,back),.247,.076,.247,angle)
      box(dark,pos(0,floor+.11,back),.16,.11,.16,angle)
      for(const side of [-1,1])for(const s of [-1,1])
        box(steel,pos(.092*s,floor+.083,back+.092*side),.029,.032,.029,angle)
    }else{
      for(let i=-3;i<=3;i++)box(steel,pos(i*1.2,0,-d*.5-.114),.091,h*.96,.096,angle)
    }
  }
  return {
    bend:(base,angle,side)=>mount(chevrons[side>0?0:1],base,angle,1.59,1.075,.067,true),
    distance:(base,angle,i)=>mount(distances[i],base,angle,.91,.673,.056,true),
    exit:(base,angle,i)=>mount(direction[i%4],base,angle,8.21,2.90,.146)
  }
}
