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
  for(const x of name.startsWith('Bend /')?[.024,.976]:[.054,.946])for(const y of [.245,.755]){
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
  const led=name.startsWith('Bend /')
  if(led)mat.roughness=.74
  mat.customProgramCacheKey=()=>led?'chevron-lenses-v3':'return-sheet-v3'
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
      float retro=beam*returned/(1.+.00049*range2);
      ${led?`
        // The black louvres absorb headlight return. Separate the luminous
        // amber channel from the neutral housing before applying exposure.
        float radiant=max(diffuseColor.r-diffuseColor.b,0.);
        float focus=.83+.17*max(0.,dot(normalize(toCamera),transpose(mat3(viewMatrix))*normal));
        totalEmissiveRadiance=vec3(2.67,1.09,.137)*radiant*focus+.087*diffuseColor.rgb;
        totalEmissiveRadiance+=.23*diffuseColor.rgb*retro;
      `:`
        totalEmissiveRadiance+=diffuseColor.rgb*retro*1.16;
      `}

    `)
  }
  return mat
}

function guide(c,jp,en,route){
  // Bilingual destination, route shield, straight lane arrow and a narrow
  // lower track. The backing is built up out of separately extruded slats.
  const ink='#edf3e9'
  const green=c.createLinearGradient(0,0,0,400)
  green.addColorStop(0,'#06453d');green.addColorStop(.31,'#006552');green.addColorStop(1,'#005140')
  c.fillStyle=green;c.fillRect(0,0,1152,400)
  c.strokeStyle=ink;c.lineWidth=6.3;c.lineJoin='round'
  c.beginPath();c.roundRect(17,17,1118,366,24);c.stroke()
  c.fillStyle=ink;c.textAlign='center'
  c.font='bold 134px "Hiragino Sans","Yu Gothic",sans-serif'
  c.fillText(jp,578,190,548)
  c.font='bold 74px "Helvetica Neue",Arial,sans-serif';c.fillText(en,578,302,550)
  c.lineWidth=8;c.beginPath();c.arc(162,168,79,0,Math.PI*2);c.stroke()
  c.font='bold 84px Arial';c.fillText(route,162,198,125)
  c.fillStyle='#dbebce';c.font='bold 38px "Hiragino Sans",sans-serif';c.fillText('首都高',162,318,167)
  c.fillStyle=ink
  c.beginPath()
  for(const [x,y] of [[933,309],[933,162],[870,205],[870,159],[953,76],
                       [1037,159],[1037,205],[974,162],[974,309]])c.lineTo(x+20,y)
  c.closePath();c.fill()
  for(let y=35;y<380;y+=41){
    c.fillStyle='#00091225';c.fillRect(0,y,1152,1.4)
    c.fillStyle='#efffd814';c.fillRect(0,y+1.4,1152,1.2)
  }
  for(let j=1;j<3;j++){
    c.fillStyle='#0d15172e';c.fillRect(j*384-1,0,2,400)
    c.fillStyle='#c1f5ff2a';c.fillRect(j*384+1,0,1,400)
  }
}

// A pitch of 32 mm leaves room for a recessed optic and a black louvre.
// Rasterise one lens once. Its flux then travels through the same linear
// mip chain as the dark substrate. No frame-dependent thresholds or flashes.
function optic(live){
  const lens=document.createElement('canvas')
  lens.width=lens.height=16
  const c=lens.getContext('2d'),g=c.createRadialGradient(7.5,7.3,1,8,8,8)
  const ramp=live?['#fff5bc','#ffdd77','#ffae1c','#e97606','#67320b','#190f08']:
                   ['#333634','#232a2c','#1a1f20','#0d1115','#070a0e','#15171a']
  ;[0,.46,.7,.78,.85,1].forEach((x,i)=>g.addColorStop(x,ramp[i]))
  c.fillStyle=g;c.beginPath();c.arc(8,8,7.94,0,2*Math.PI);c.fill()
  c.fillStyle=live?'#fff5d1a5':'#80959e42'
  c.beginPath();c.ellipse(6.9,4.45,2.36,1.01,-.23,0,Math.PI*2);c.fill()
  c.fillStyle=live?'#ffb331':'#374546'
  c.fillRect(6.9,11.87,3,.86)
  return lens
}
function bend(c,sign,w,h){
  const lenses=[optic(false),optic(true)]
  c.fillStyle='#14191f';c.fillRect(0,0,w,h)
  c.strokeStyle='#48545a';c.lineWidth=4
  c.beginPath();c.roundRect(8,8,w-16,h-16,19);c.stroke()
  c.strokeStyle='#06090d';c.lineWidth=11
  c.beginPath();c.roundRect(38,37,w-76,h-74,9);c.stroke()
  c.fillStyle='#0d0f10';c.fillRect(48,48,800,416)
  for(let j=0;j<24;j++){
    const apex=11.5-Math.abs(j-11.5)
    for(let i=0;i<48;i++){
      const pitch=(sign<0?47-i:i)%24
      const on=pitch>=apex+2&&pitch<apex+10
      c.drawImage(lenses[+on],64+i*16,64+j*16)
    }
  }
  // Unlit breaks between replaceable modules and reflector tabs on the
  // outer rim. The supply label stays legible from the service walkway.
  for(let k=1;k<4;k++){
    c.fillStyle='#070a0c';c.fillRect(63+k*192,52,2,408)
    c.fillStyle='#343a3871';c.fillRect(64+k*192,52,1,408)
  }
  c.fillStyle='#060b0e';c.fillRect(50,255,796,2)
  for(const x of [14,868]){
    c.fillStyle='#78502d';c.fillRect(x,198,14,116)
    c.fillStyle='#f59f2f';c.fillRect(x+2,201,10,110)
    c.fillStyle='#623d2b99'
    for(let y=204;y<306;y+=8)c.fillRect(x+2,y,10,2)
  }
  c.fillStyle='#99a6ad';c.fillRect(668,477,142,19)
  c.font='bold 15px Arial';c.fillStyle='#293037';c.fillText('DC 24V    B-07',678,492,113)
  c.fillStyle='#3d4348';c.fillRect(74,486,131,3)
}

function brake(c,n,w,h){
  c.fillStyle='#e7ebe2';c.fillRect(0,0,w,h)
  c.lineWidth=9;c.strokeStyle='#182025'
  c.beginPath();c.roundRect(13,13,w-26,h-26,24);c.stroke()
  c.fillStyle='#161d21';c.textAlign='center';c.font='bold 242px "Helvetica Neue",Arial,sans-serif'
  c.fillText(n,256,251,412)
  c.fillRect(24,276,w-48,82)
  c.fillStyle='#ed602b'
  for(let j=0;j<n/50;j++){
    const x=247+76*(j+.5-n/100)
    c.beginPath();c.moveTo(x-39,345);c.lineTo(x-7,289);c.lineTo(x+46,289);c.lineTo(x+14,345);c.fill()
  }
}
export function roadSigns(scene,{put,box,beam},steel,dark){
  const {plate,lip}=blank()
  const lamps=scene.userData.signCar={value:new T.Vector4(0,0,0,1)}
  const zinc=new T.MeshStandardMaterial({name:'Rolled zinc edge and reverse',color:0x838884,metalness:.56,roughness:.48})
  const black=new T.MeshStandardMaterial({name:'Enamelled rain visor',color:0x2c3235,metalness:.41,roughness:.41})
  const direction=[['湾 岸 線','Bayshore','B'],['新　港','Shinko','K5'],['大 黒 町','Daikoku','K1'],['横　浜','Yokohama','K3']]
    .map(args=>sheet('Exit / '+args[1],1152,400,c=>guide(c,...args),.29,lamps))
  const chevrons=[-1,1].map(sign=>sheet('Bend / '+sign,896,512,(c,w,h)=>bend(c,sign,w,h),.32,lamps))
  const distances=[50,100,150].map(n=>sheet('Brake / '+n,512,384,(c,w,h)=>brake(c,n,w,h),.15,lamps))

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
      if(material.name.startsWith('Bend /')){
        const cover=h*.5+.013
        box(black,pos(0,cover,.058),w+.021,.031,.283,angle)
        box(zinc,pos(0,cover+.016,.202),w+.023,.019,.027,angle)
        box(dark,pos(0,-cover+.014,.032),w-.081,.032,.153,angle)
        for(const side of [-1,1]){
          const x=(w*.5+.009)*side
          box(black,pos(x,-.018,.012),.023,h-.041,.16,angle)
          box(zinc,pos(x,.342,.046),.032,.156,.115,angle)
          for(const y of [-.37,.383])box(dark,pos(x,y,-.043),.041,.057,.084,angle)
        }
        const supply=-d*.5-.099
        box(dark,pos(.39,-.019,supply),.37,.341,.179,angle)
        box(zinc,pos(.39,-.019,supply-.095),.332,.296,.026,angle)
        box(black,pos(.398,-.017,supply-.113),.196,.117,.016,angle)
        beam(dark,pos(.31,-.18,supply),pos(.31,-.39,supply),.031)
        beam(dark,pos(.31,-.39,supply),pos(.075,-.58,back),.031)
        beam(dark,pos(.075,-.58,back),pos(.064,floor+.07,back),.031)
        for(const y of [-.571,-.728])box(zinc,pos(.012,y,back),.175,.028,.137,angle)
      }
    }else{
      // Back of the wayfinding panels is visible across the hairpin.
      const z=-d*.5-.114
      for(let i=-3;i<=3;i++){
        const x=i*1.2
        box(steel,pos(x,0,z),.091,h*.96,.096,angle)
        box(dark,pos(x,0,z-.055),.121,h*.96,.015,angle)
        for(const y of [-1.2,1.14])box(zinc,pos(x,y,z-.067),.225,.166,.061,angle)
      }
      for(let i=-4;i<=4;i++){
        if(Math.abs(i)===2)continue
        box(steel,pos(0,i*.313,-d*.5-.021),w*.964,.032,.045,angle)
      }
      box(zinc,pos(0,h*.5+.012,.029),w*.964,.038,.242,angle)
      box(steel,pos(0,-h*.5-.051,-.61),w*.996,.094,.759,angle)
      for(const x of [-3.86,-1.27,1.27,3.86]){
        box(dark,pos(x,-.895,-.963),.049,1.06,.054,angle)
        beam(steel,pos(x,-1.499,-.935),pos(x,-1.25,-.212),.063)
      }
      for(const y of [-.37,-.95])box(steel,pos(0,y,-.966),w*.978,.054,.051,angle)
    }
  }
  return {
    bend:(base,angle,side)=>mount(chevrons[side>0?0:1],base,angle,1.76,1.014,.137,true),
    distance:(base,angle,i)=>mount(distances[i],base,angle,.91,.673,.056,true),
    exit:(base,angle,i)=>mount(direction[i%4],base,angle,8.21,2.90,.146)
  }
}
