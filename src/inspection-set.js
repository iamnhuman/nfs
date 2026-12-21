import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {seeded,pt} from './structure.js'
import {leaves} from './greenery.js'
import {parkingSurface,polishedFloor} from './inspection-light.js'

// One draw per finish for the fixed scenery. Units throughout are metres.
function shop(){
  const groups=new Map()
  function add(shape,finish,x,y,z,rx=0,ry=0,rz=0){
    const g=shape.index?shape.toNonIndexed():shape
    g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz)
    g.translate(x,y,z)
    if(!groups.has(finish))groups.set(finish,[])
    groups.get(finish).push(g)
  }
  function box(m,x,y,z,w,h,d,edge=0){
    add(edge?new RoundedBoxGeometry(w,h,d,1,edge):new T.BoxGeometry(w,h,d),m,x,y,z)
  }
  function pipe(m,x,y,z,r,h,a=0){
    add(new T.CylinderGeometry(r,r,h,12),m,x,y,z,0,0,a)
  }
  function cable(m,points,r){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    add(new T.TubeGeometry(path,18,r,7,false),m,0,0,0)
  }
  function build(){
    const root=new T.Group()
    for(const [m,shapes] of groups)root.add(new T.Mesh(mergeGeometries(shapes),m))
    return root
  }
  return {add,box,pipe,cable,build}
}
function unlit(r,g=r,b=r){
  return new T.MeshBasicMaterial({color:new T.Color().setRGB(r,g,b)})
}
function finish(color,roughness=.62,metalness=.11){
  return new T.MeshStandardMaterial({color,roughness,metalness})
}

// The inspection settings are fixed while a car is on display. A single
// capture also covers all paint colours and both cars sharing the workshop.
function environment(renderer,scene,type,inside,size){
  const position=new T.Vector3(0,inside?.815:.72,0)
  const near=inside?.052:.08,far=inside?40:385
  if(type===T.UnsignedByteType){
    const target=new T.WebGLCubeRenderTarget(size,{
      type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
    })
    const camera=new T.CubeCamera(near,far,target)
    camera.position.copy(position)
    camera.update(renderer,scene)
    return target
  }
  const generator=new T.PMREMGenerator(renderer)
  const result=generator.fromScene(scene,inside?.016:.009,near,far,{position,size})
  generator.dispose()
  scene.environment=result.texture
  scene.environmentRotation.set(0,0,0)
  scene.environmentIntensity=inside?1.09:.584
  return result
}

const wallLight=/* glsl */`
  varying vec3 bay;
  uniform sampler2D brick,grain;
  uniform float pitch,offset;
  void main(){
    vec2 coord=bay.xy;
    // Wrap the brick bond onto recessed returns and the sides of piers.
    vec2 uv=vec2(coord.x+bay.z,coord.y)*.438;
    vec3 n=texture2D(grain,uv).rgb*2.-1.;
    n=normalize(vec3(n.xy*.935,n.z));
    vec3 oldPaint=texture2D(brick,uv).rgb;
    float age=dot(oldPaint,vec3(.25,.58,.17));
    float whitewash=.553+.652*age+.163*n.y;
    float grime=mix(.55,1.,smoothstep(-.006,.72,coord.y)+.06*n.x);
    float aisle=mod(coord.x+offset+.5*pitch,pitch)-.5*pitch;
    float pilaster=smoothstep(.263,.73,abs(aisle));
    float upper=1.-.36*smoothstep(2.05,4.8,coord.y);
    float light=.223*(.784+.216*pilaster)*upper;
    // Integrate a lamp along its vertical extent. The adjacent rows
    // provide fill along the mortar even outside the nearest beam.
    for(int i=-1;i<=1;i++){
      float x=abs(aisle)-.5*pitch+.212*pitch*float(i);
      float y=coord.y-.92;
      float r=sqrt(x*x+.018);
      float f=atan((.742-y)/r)+atan((.742+y)/r);
      float shading=max(.0,dot(n,normalize(vec3(-x,-clamp(y,-1.,1.)*.229,.164))));
      light+= .022*f*(.399+1.036*shading)/(r+.036);
    }
    float reveal=1.-smoothstep(.243,.263,abs(aisle));
    float relief=smoothstep(-.012,.291,-bay.z);
    light+=relief*mix(.024,.107,reveal);
    light*=.79+.21*max(reveal,1.-relief);
    float ledge=1.-smoothstep(.38,.41,coord.y);
    light*=1.-relief*ledge*.28;
    vec3 color=vec3(.804,.933,.861)*whitewash*grime*light;
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
function brickWall(maps,pitch,count){
  const offset=count%2?pitch*.5:0
  const wall=new T.ShaderMaterial({
    uniforms:{pitch:{value:pitch},offset:{value:offset},brick:{value:maps.brick},grain:{value:maps.brickNormal}},
    vertexShader:`
      varying vec3 bay;
      void main(){
        bay=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:wallLight,
    side:T.DoubleSide
  })
  const {add,box,pipe,cable,build}=shop()
  const matte=unlit(.051,.061,.062),holder=unlit(.302,.308,.288)
  const pipework=unlit(.086,.104,.096),tube=unlit(7.35,8.2,7.73)
  const length=count*pitch
  add(new T.PlaneGeometry(length,6).translate(0,3,0),wall,0,0,0)
  box(matte,0,.033,-.012,length,.066,.026)
  pipe(pipework,0,1.861,-.028,.013,length,Math.PI/2)
  for(let i=0;i<=count;i++){
    const x=i*pitch-length/2
    box(wall,x,2.96,-.156,.526,6,.322,.018)
    box(pipework,x,1.86,-.319,.105,.123,.051,.011)
    pipe(pipework,x,3.946,-.323,.014,4.172)
    box(wall,x,.192,-.17,.556,.384,.38,.015)
  }
  for(let i=0;i<count;i++)for(let j=-1;j<=1;j++){
    const x=(i+.5+.212*j)*pitch-length/2
    box(matte,x,.92,-.062,.071,1.547,.042,.008)
    box(holder,x,.92,-.088,.058,1.541,.034,.006)
    pipe(tube,x,.92,-.126,.024,1.486)
    for(const y of [.158,1.682])box(holder,x,y,-.104,.056,.042,.082,.008)
    cable(pipework,[[x,1.686,-.09],[x+.011,1.742,-.09],[x+.004,1.839,-.04],[x+.087,1.866,-.029]],.008)
    box(pipework,x+.12,1.861,-.031,.053,.056,.039,.005)
    for(const y of [.31,1.46])box(holder,x,y,-.033,.061,.077,.086,.003)
  }
  return build()
}

export function lightBay(renderer,maps,footprint,type){
  const scene=new T.Scene()
  const group=new T.Group()
  scene.add(group)
  group.rotation.y=-1.18
  // A cutaway light bay keeps the camera outside the set. Each wall is
  // viewed only from the inside. The floor reflection shares the same
  // horizontal eye position. All four walls face the environment probe.
  const width=6.43,depth=4.107
  const long=brickWall(maps,2*width/3,3),short=brickWall(maps,depth,2)
  const partitions=[]
  for(let i=0;i<4;i++){
    const template=i%2?short:long
    const side=i<2?template:template.clone()
    const distance=i%2?width:depth
    side.rotation.y=i*Math.PI/2
    side.position.set(Math.sin(side.rotation.y)*distance,0,Math.cos(side.rotation.y)*distance)
    const yaw=side.rotation.y+group.rotation.y
    partitions.push({side,distance,x:Math.sin(yaw),z:Math.cos(yaw)})
    group.add(side)
  }
  scene.onBeforeRender=(r,s,camera)=>{
    for(const {side,distance,x,z} of partitions)
      side.visible=camera.position.x*x+camera.position.z*z<distance-.422
  }
  const {add,box,build}=shop()
  const roof=unlit(.112,.124,.129),grid=unlit(.037,.041,.045)
  const diffuser=unlit(3.22,3.63,3.78)
  box(roof,0,5.96,0,24,.08,24)
  box(unlit(.12,.121,.119),0,-.12,0,24,.08,24)
  for(let i=-10;i<=10;i+=2){
    box(grid,0,5.62,i,24,.39,.082)
    box(grid,0,5.428,i,24,.041,.25)
    for(const x of [-7,-3,3,7])box(diffuser,x,5.14,i,3.12,.05,.237)
  }
  for(const x of [-8,-4,-2,2,4,8]){
    add(new T.CylinderGeometry(.029,.029,24,12),grid,x,5.332,0,Math.PI/2)
    box(roof,x,5.15,0,.067,.136,24)
    if(Math.abs(x)<3)box(diffuser,x,5.07,0,.106,.035,12)
  }
  group.add(build())
  const key=new T.DirectionalLight(0xfcfff9,1.35)
  key.position.set(4.4,7.8,-3.7)
  const other=new T.DirectionalLight(0xd7e2ff,.67)
  other.position.set(-3,4,4)
  scene.add(key,other)
  // Capture the room once, before inserting the vehicle and the mirror.
  // Large cards outside the exposure add the broad shoulders of the softboxes.
  const panels=shop()
  const white=unlit(4.15,4.17,4.16),soft=unlit(1.77,1.78,1.725)
  for(const s of [-1,1]){
    panels.box(white,3.58*s,3.21,.1,.08,.293,5.6)
    panels.box(unlit(8.26,8.64,8.42),3.57*s,2.96,.4,.07,.037,5.63)
    panels.box(unlit(.048,.052,.066),3.54*s,.911,0,.09,.129,5.51)
    panels.box(soft,.2,3.64,s*3.87,6.44,.67,.076)
    panels.box(white,s*1.68,4.92,0,.857,.04,5.87)
    panels.box(unlit(13.24,13.86,13.24),s*2.23,4.92,0,.094,.04,5.83)
  }
  const cards=panels.build()
  scene.add(cards)
  if(type===T.UnsignedByteType)scene.add(new T.HemisphereLight(0xf1f5ff,0x8b8494,1.14))
  const probe=environment(renderer,scene,type,true,256)
  scene.remove(cards)
  release(cards)
  const floor=polishedFloor(maps,footprint,type)
  scene.add(floor)
  return {scene,cube:probe.isWebGLCubeRenderTarget?probe.texture:null,exposure:1.025,
    dispose(){floor.getRenderTarget().dispose();probe.dispose();release(scene)}}
}

export function release(root){
  const geometry=new Set(),materials=new Set()
  root.traverse(o=>{if(o.isMesh){geometry.add(o.geometry);materials.add(o.material)}})
  for(const g of geometry)g.dispose()
  for(const m of materials)m.dispose()
}

// The concrete apron sits well outside the orbit. Every rail, bracket
// and joint casts onto its own bay, with a lower return at the open end.
const pitch=6.536
const apron={pitch,left:-5.5*pitch,right:6.5*pitch,back:-6*pitch,x:10.89,z:27.1,angle:1.376}
function balustrade(maps){
  const {add,box,pipe,cable,build}=shop()
  const cement=finish(0xa89988,.878,0),shadow=finish(0x554f49,.956,0)
  const steel=finish(0xfcfcfb,.264,.158),zinc=finish(0xd9dadd,.382,.321)
  const cap=finish(0xaaa299,.648,.087)
  const wall=finish(0xa7a095,.842,.023)
  for(const m of [cement,wall,cap])m.onBeforeCompile=s=>{
    s.uniforms.stain={value:maps.concrete}
    s.uniforms.relief={value:maps.concreteNormal}
    s.uniforms.isWall={value:m===wall?1:0}
    s.vertexShader='varying vec3 block;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nblock=position;')
    s.fragmentShader='varying vec3 block;uniform sampler2D stain,relief;uniform float isWall;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      vec2 uv=vec2(block.x+.934*block.z,block.y+.06*block.z);
      vec2 eave=uv*vec2(1.75,.138);
      float a=texture2D(stain,uv*.172).r;
      float b=texture2D(stain,uv*vec2(.288,.064)).r;
      float rust=texture2D(stain,eave).g;
      float grit=texture2D(relief,uv*.17).r-.5;
      float dirt=.591+.45*sqrt(a)+.41*sqrt(b)+.23*grit;
      float crest=block.y-.083*block.x;
      float runoff=.164*texture2D(stain,uv*vec2(2.,.15)).b;
      vec2 course=vec2(block.x-.185*mod(floor(block.y/.751),2.),block.y+.001);
      vec2 joint=abs(fract(course/vec2(1.647,.751)+vec2(.5,0.))-.5);
      float form=max(smoothstep(.477,.495,joint.y),smoothstep(.483,.497,joint.x));
      form*=1.-smoothstep(2.522,2.622,crest);
      float run=pow(clamp(1.185-rust*1.882,.0,1.),2.25);
      float upper=smoothstep(2.39,2.985,crest+run*.365+runoff);
      float foot=.38+.62*smoothstep(-.04,.16,block.y);
      diffuseColor.rgb*=foot*dirt*mix(.948,.926-(.274+.62*run)*upper-.557*form,isWall);`)
  }
  const {left,right,back}=apron
  function knuckle(x){
    box(steel,x,1.041,-.032,.58,.526,.734,.012)
    box(zinc,x,.779,-.032,.586,.019,.746,.006)
    box(cap,x,.39,-.032,.584,.78,.746,.006)
  }
  knuckle(left)
  for(let i=-5;i<=6;i++){
    const x=pitch*i
    for(const sign of [-1,1])box(cement,x+sign*pitch/4,.433,0,pitch*.5-.01,.866,.302,.008)
    box(shadow,x,.423,.089,pitch,.842,.093)
    knuckle(x+pitch/2)
    pipe(steel,x,1.129,0,.118,pitch-.399,Math.PI/2)
    for(const sign of [-1,1]){
      pipe(zinc,x+sign*(pitch*.5-.314),1.129,0,.121,.025,Math.PI/2)
      pipe(steel,x+sign*(pitch*.5-.305),1.129,0,.124,.039,Math.PI/2)
    }
    for(let j=-1;j<=1;j++){
      const h=x+pitch*.251*j
      cable(zinc,[[h,1.134,0],[h-.058,1.053,-.066],[h-.092,.996,-.17],
        [h-.104,.932,-.227],[h-.104,.758,-.242],[h-.106,.7,-.205],[h-.106,.69,-.158]],.036)
      box(zinc,h-.106,.684,-.156,.101,.151,.022,.005)
      for(const y of [.633,.736])box(shadow,h-.106,y,-.168,.017,.018,.014)
    }
  }
  const foot=finish(0x696764,.861,.197)
  const reflector=finish(0xf2b45a,.295,.12)
  function barrier(x,z,cross){
    const size=(m,offset,y,setback,width,h,d,r=0)=>{
      if(cross)box(m,x+offset,y,z+setback,width,h,d,r)
      else box(m,x+setback,y,z+offset,d,h,width,r)
    }
    size(cement,0,.276,0,pitch-.009,.552,.239,.012)
    size(foot,0,.035,0,pitch-.018,.07,.32,.012)
    size(cap,0,.555,0,pitch-.008,.046,.26,.006)
    const tilt=cross?0:Math.PI/2,roll=cross?Math.PI/2:0
    for(const y of [.729,1.041])
      add(new T.CylinderGeometry(.041,.041,pitch-.005,12),zinc,x,y,z,tilt,0,roll)
    for(const j of [-1,0,1]){
      const at=pitch*j/3
      size(foot,at,.599,0,.167,.042,.18,.005)
      size(steel,at,.83,0,.092,.489,.102,.007)
      size(zinc,at,1.079,0,.101,.023,.112,.005)
      size(reflector,at,.943,.001,.101,.044,.108,.005)
      for(const d of [-1,1])size(foot,at+d*.069,.623,.064,.018,.023,.018)
    }
  }
  for(let i=0;i<6;i++){
    const d=pitch*(i+.5)
    barrier(left,-d,false)
    barrier(right,-d,false)
  }
  for(let i=0;i<12;i++)if(i!==8)barrier(left+pitch*(i+.5),back,true)
  // Expansion gap on either side of the dropped kerb at the entrance.
  for(const side of [-1,1]){
    const x=left+(side<0?8:9)*pitch
    box(cap,x,.361,back,.286,.731,.345,.012)
    box(steel,x,.944,back,.269,.452,.339,.007)
    box(foot,x-.063*side,.789,back+.182,.107,.224,.057,.011)
    for(const j of [0,1,2,3]){
      const z=back+1.04+.67*j
      pipe(zinc,x,z<back+1.6?.455:.374,z,.061,z<back+1.6?.91:.748)
      for(const y of [.53,.646])pipe(reflector,x,y,z,.064,.059)
      pipe(foot,x,.044,z,.111,.085)
    }
  }
  // The parking terrace follows the slope of the bank. Keep alternate
  // courses staggered and cap the wall with a continuous top rail.
  const top=x=>2.825+.083*x
  const lower=x=>Math.max(.55,top(x))
  const seam=1.647,tilt=Math.atan(.083)
  for(let i=-20;i<=8;i++){
    const x=seam*i
    for(let j=0;j<=5;j++){
      const y=.377+.751*j,dx=x+(j%2)*.185
      if(y-.376>lower(dx))break
      const h=Math.min(.748,lower(dx)-y+.459)
      if(h<.08)continue
      box(wall,dx,y-.37+h/2,3.651,seam-.017,h-.01,.264,.008)
    }
    box(shadow,x,lower(x)*.5,3.835,seam,lower(x),.286)
    if(top(x)<.624)continue
    add(new RoundedBoxGeometry(seam*1.001,.485,.393,1,.009),wall,x,top(x),3.636,0,0,tilt)
    pipe(zinc,x,top(x)+.496,3.612,.022,.555)
    box(zinc,x,top(x)+.253,3.615,.107,.045,.096,.007)
    for(const d of [.419,.719])pipe(steel,x,top(x)+d,3.612,.023,seam*1.004,Math.PI/2+tilt)
  }
  const endX=8.5*seam
  box(wall,endX+.217,top(endX)*.5,3.82,.466,top(endX)+.48,.846,.019)
  box(cap,endX+.217,top(endX)+.275,3.82,.489,.076,.88,.009)
  // Turn back into the trees. The upper courses do not hang in the air
  // when the camera passes the front corner of the vehicle.
  for(let i=0;i<14;i++){
    const h=Math.max(.58,top(endX)-i*.294)
    box(wall,endX+.24,h*.5,4.71+i*seam,.327,h,seam-.008,.013)
    box(cap,endX+.24,h,4.71+i*seam,.359,.088,seam-.004,.008)
  }
  const corten=finish(0x44321e,.939,0)
  const rail=build()
  // Bent branches and independent leaf sprays share the scenery atlas.
  const random=seeded(93)
  const plants=shop()
  const canopy=new T.MeshStandardMaterial({map:maps.leaves,roughness:.891,
    vertexColors:true,side:T.DoubleSide,alphaTest:.38,shadowSide:T.DoubleSide})
  canopy.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      float translucency=.18+.314*max(0.,dot(normal,normalize(vec3(-.74,.58,-.27))));
      outgoingLight+=diffuseColor.rgb*vec3(1.28,1.17,.62)*translucency;
      #include <opaque_fragment>`)
  }
  const foliage=leaves(rail,'Maples',{canopy},random)
  for(let i=-14;i<=7;i++){
    const x=i*2.3+random()*.6,z=4.17+random()
    const base=x>endX||x< -19*seam?0:lower(x)-.525
    const origin=pt(x,base,z),fork=pt(x+.3*random(),base+.648+random(),z-.32)
    plants.cable(corten,[origin,origin.clone().lerp(fork,.63),fork],.11)
    for(let j=0;j<11;j++){
      const angle=j*2.399+.236*random(),r=1.33+random()*.6
      const tip=pt(x+r*Math.cos(angle),base+.423+random()*2.65,z+r*Math.sin(angle))
      const elbow=fork.clone().lerp(tip,.56)
      elbow.y-=random()*.36
      plants.cable(corten,[fork,elbow,tip],.022+random()*.023)
      for(let q=0;q<6;q++){
        const twig=tip.clone().add(pt(random()-.5,random()-.5,random()-.5))
        const w=.523+.717*random()
        foliage.cluster(twig,angle+q*1.12,random()*2.45,random()*2-1,w,w*.856,random()<.48?1:0,.295+.687*random())
      }
    }
    // Overhangs cast dappled shadows onto the precast faces.
    if(x>endX||x< -17*seam)continue
    for(let j=0;j<22;j++){
      const q=x+2.02*random()-1
      const w=.298+.903*random()
      foliage.cluster(pt(q,lower(q)-.127+1.189*random(),3.614),2.8+.75*random(),random()*1.09,
        random()*2-1,w,w*.948,random()<.35?1:0,.52+.668*random())
    }
  }
  foliage.commit()
  rail.add(plants.build())
  rail.position.set(apron.x,0,apron.z)
  rail.rotation.y=apron.angle
  rail.traverse(o=>{
    if(o.isMesh){
      o.castShadow=o.receiveShadow=true
      o.material.shadowSide=T.DoubleSide
      // The outer shadow map has the same sun direction as the close one.
      // Use its coverage only on the terrace; a second specular source
      // would draw a fictitious ridge on the bonnet.
      const material=o.material,compile=material.onBeforeCompile
      const key=material.customProgramCacheKey()
      material.customProgramCacheKey=()=>key+'-terrace'
      material.onBeforeCompile=(s,renderer)=>{
        compile.call(material,s,renderer)
        s.fragmentShader=s.fragmentShader
          .replace('#include <shadowmap_pars_fragment>',
            '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
          .replace('#include <lights_fragment_end>',`
            #include <lights_fragment_end>
            float sunVisible=getShadowMask();
            reflectedLight.directDiffuse*=sunVisible;
            reflectedLight.directSpecular*=sunVisible;
          `)
      }
    }
  })
  return rail
}

export function forecourt(renderer,maps,footprint,type,small){
  const scene=new T.Scene()
  scene.background=maps.lot
  scene.backgroundRotation.y=-1.885
  scene.backgroundIntensity=.88
  if(type!==T.UnsignedByteType){
    scene.environment=maps.lot
    scene.environmentRotation.y=-1.549
    scene.environmentIntensity=.681
  }
  const sun=new T.DirectionalLight(0xfff7f3,4.16)
  sun.position.set(-5.48,7.68,2.81)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(small?1536:3072)
  sun.shadow.normalBias=.002
  sun.shadow.bias=-.000031
  sun.shadow.autoUpdate=false
  sun.shadow.needsUpdate=true
  Object.assign(sun.shadow.camera,{top:3.95,bottom:-3.95,left:-3.95,right:3.95,near:1,far:17})
  sun.shadow.camera.updateProjectionMatrix()
  const fill=new T.HemisphereLight(0xd5dfef,0xc9b8ae,type===T.UnsignedByteType?1.51:.312)
  // The second, static shadow frustum covers the wall and overhanging
  // foliage. Only the first light emits energy.
  const terrace=new T.DirectionalLight(0xffffff,0)
  terrace.target.position.set(13.68,2,31.26)
  terrace.position.copy(terrace.target.position).addScaledVector(sun.position,2.38)
  terrace.castShadow=true
  terrace.shadow.mapSize.setScalar(small?1024:2048)
  terrace.shadow.autoUpdate=false
  terrace.shadow.needsUpdate=true
  terrace.shadow.bias=-.000091
  terrace.shadow.normalBias=.016
  Object.assign(terrace.shadow.camera,{top:10,bottom:-11,left:-21,right:21,near:.46,far:54})
  terrace.shadow.camera.updateProjectionMatrix()
  scene.add(sun,fill,terrace,terrace.target,parkingSurface(maps,footprint,apron),balustrade(maps))
  let probe
  {
    // Capture the terrace at belt-line height. A negative-fill flag
    // separates the sky reflection from the return off the concrete.
    const gels=shop()
    const muslin=unlit(.064,.067,.087)
    const reflector=unlit(3.13,3.22,3.67),white=unlit(103,102,99)
    gels.box(muslin,-3.6,2.3,8.8,8.46,2.6,.057)
    gels.box(reflector,-2.74,.68,6.9,6.46,.59,.046)
    gels.add(new T.BoxGeometry(.398,6.17,.071),white,-1.68,8.52,8.88,-.62,.0,.976)
    gels.box(unlit(.812,1.02,1.38),3.71,2.31,8.82,4.91,1.87,.052)
    gels.box(muslin,.292,3.22,-7.65,17.49,8.3,.096)
    gels.box(unlit(1.76,1.8,1.85),.02,6.38,-4.99,6.67,.79,.06)
    gels.box(unlit(.61,.65,.88),.16,.91,-7.29,10.32,.64,.04)
    const cards=gels.build()
    scene.add(cards)
    probe=environment(renderer,scene,type,false,small?128:256)
    scene.remove(cards)
    release(cards)
  }
  return {scene,cube:probe.isWebGLCubeRenderTarget?probe.texture:null,exposure:.911,sun,dispose(){
    sun.shadow.dispose();terrace.shadow.dispose();probe.dispose();release(scene)
  }}
}
