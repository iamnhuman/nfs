import * as T from 'three'
import {source} from './bake-layout.js'
import {marineHaze} from './estuary.js'
import {yardLayout} from './yard-light.js'

// Construction frame in metres. Quad order faces outward, so the same
// winding determines normals and the hemisphere seen by the offline tracer.
export const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
export const minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
export const mul=(p,f)=>[p[0]*f,p[1]*f,p[2]*f]
export const mix=(a,b,t)=>plus(a,mul(minus(b,a),t))
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const same=(a,b)=>a===b||(a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2])
const unit=a=>mul(a,1/Math.max(.000001,Math.hypot(...a)))
const up=[0,1,0]
const four=[[0,0],[1,0],[1,1],[0,1]]
const fallback={value:new T.Vector4(0,0,.78,1)}
const blank={value:0}

// One shared coating for warm whites, rusted red lead, blue hulls, ballast
// concrete and galvanised fittings. Surface parameterisation uses real metres.
function coating(maps,weather,atlas){
  const mat=new T.MeshStandardMaterial({name:'Marine topcoat',metalness:.18,roughness:.61,vertexColors:true})
  mat.customProgramCacheKey=()=> 'marine-plates-v2'
  mat.onBeforeCompile=shader=>{
    const shaderPars=`
      varying vec2 yardUV;
      varying vec3 yardPos,yardN;
      varying vec2 finish;
    `
    shader.vertexShader=shaderPars+'attribute vec2 yardPixel,profile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      yardUV=yardPixel;
      yardPos=position;
      if(profile.x>3.5&&abs(normal.y)<.65)yardPos.x=uv.x;
      yardN=normal;
      finish=profile;
    `)
    Object.assign(shader.uniforms,{
      yardLamp:atlas,service:weather?.uniform||fallback,enamel:{value:maps.enamel},
      marks:{value:maps.bridge},paintStone:{value:maps.concrete},
      yardOn:maps.useBake||blank,flux:maps.energy||{value:new T.Vector2(1,.32)}
    })
    const begin=T.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );',
      'getDirectionalLightInfo( directionalLight, directLight );\n directLight.color*=mix(1.,lamp.a,baked);')
      .replace('#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )',
        'reflectedLight.directDiffuse*=1.-baked;\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )')
    shader.fragmentShader=shaderPars+`
      uniform sampler2D enamel,marks,paintStone,yardLamp;
      uniform vec4 service;
      uniform vec2 flux;
      uniform float yardOn;
    `+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 side=normalize(yardN);
      bool top=abs(side.y)>.65;
      vec2 plateUV=top?yardPos.xz:(abs(side.x)>.72&&finish.x<3.5?yardPos.zy:yardPos.xy);
      float iron=float(finish.x<.5),body=float(finish.x> .5&&finish.x<1.5);
      float stone=float(finish.x>2.5&&finish.x<3.5),tank=float(finish.x>3.5);
      vec2 uvP=plateUV/vec2(5.7+body*3.8,6.9);
      vec3 coat=texture2D(enamel,uvP).rgb;
      vec3 chip=texture2D(paintStone,plateUV*.172).rgb;
      vec2 wash=vec2(uvP.x*.64,.775+.177*clamp((yardPos.y+7.62)*.32,0.,1.));
      vec3 salt=texture2D(marks,wash).rgb;
      float tideLine=yardPos.y+7.54;
      float stain=(1.-smoothstep(.13,1.22,tideLine-.31*salt.g))*(stone+body);
      float ebb=(1.-smoothstep(.91,2.61,tideLine-.7*salt.g))*(stone+body);
      float corrosion=smoothstep(.038,.29,coat.r-coat.b);
      float patina=clamp(1.5*coat.g,.31,1.24);
      vec2 span=plateUV/vec2(3.85,1.71);
      vec2 width=max(vec2(.0001),fwidth(span));
      vec2 gap=abs(fract(span+.5)-.5);
      vec2 seam=(1.-smoothstep(vec2(.0003),width+vec2(.0022,.0054),gap))*(1.-smoothstep(.009,.067,width));
      float weld=max(seam.x,seam.y);
      float wl=1.-smoothstep(.78,.82,tideLine+.06*(chip.r-.14));
      vec3 basePaint=diffuseColor.rgb*vec3(.98,.995,1.025);
      float washout=.81+.88*chip.g;
      vec3 colorMarine=mix(basePaint,vec3(.244,.047,.026),wl*body);
      colorMarine*=patina*washout*(1.-weld*(.13+.18*body+.08*tank));
      colorMarine=mix(colorMarine,vec3(.16,.056,.013),corrosion*(.51+.31*body));
      colorMarine=mix(colorMarine,chip*(.48+salt*1.64),stone);
      colorMarine*=mix(vec3(1.),.46+1.09*salt,ebb);
      colorMarine*=mix(vec3(1.),vec3(.24,.36,.27),stain);
      diffuseColor.rgb=max(vec3(.001),colorMarine)*finish.y;
      float heightWater=coat.g*.012+chip.g*(.006+.026*stone)+.0027*weld;
      float roughSea=.44+.16*washout+.14*corrosion+.16*stone-.061*iron-.21*service.y-.26*stain;
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughSea,.23,.91);')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(.22,.022,stone);')
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition);
        vec3 a=cross(qy,normal),b=cross(normal,qx);
        float area=dot(qx,a);
        vec3 slope=sign(area)*(a*dFdx(heightWater)+b*dFdy(heightWater))/max(abs(area),.000001);
        normal=normalize(normal-clamp(slope,vec3(-.146),vec3(.146)));
      `).replace('#include <lights_fragment_begin>',`
        vec2 sheet=yardUV/vec2(textureSize(yardLamp,0));
        float baked=yardOn*step(.25,yardUV.x);
        vec4 day=texture2D(yardLamp,sheet);
        vec4 lamp=texture2D(yardLamp,sheet+vec2(0.,.5));
        vec3 lightOnWall=4.*(day.rgb*day.rgb*flux.x+lamp.rgb*lamp.rgb*flux.y);
        lightOnWall+=vec3(.006,.009,.016)*flux.x;
      `+begin).replace('#include <lights_fragment_maps>',`
        #include <lights_fragment_maps>
        irradiance*=1.-baked;
        iblIrradiance=mix(iblIrradiance,PI*lightOnWall,baked);
        radiance*=mix(1.,.17+.83*day.a,baked);
      `)
  }
  return marineHaze(mat)
}

class Plates{
  constructor(kit,label,material,world=true){
    this.kit=kit;this.label=label;this.material=material;this.world=world
    this.p=[];this.n=[];this.colors=[];this.uv=[];this.index=[]
    this.param=[];this.chart=[]
    this.tint=new T.Color()
  }
  face(a,b,c,d,colour,pitch=.94,style=0,gain=1,normals=null,uv=four){
    const start=this.p.length/3
    const N=unit(cross(minus(c,a),minus(d,b)))
    if(Math.hypot(...N)<.001)return
    if(Array.isArray(colour))this.tint.fromArray(colour)
    else this.tint.set(colour)
    this.p.push(...a,...b,...c,...d)
    for(let i=0;i<4;i++){
      this.n.push(...(normals?normals[i]:N))
      this.colors.push(this.tint.r,this.tint.g,this.tint.b)
      this.param.push(style,gain)
      this.uv.push(...uv[i])
    }
    if(this.world)this.kit.layout.chart(a,b,c,d,pitch,this.chart)
    // Triangular gores, circular caps and rounded glass use a collapsed
    // edge. Do not submit a second zero-area triangle to the tracer or GPU.
    if(!same(a,b)&&!same(b,c))this.index.push(start,start+1,start+2)
    if(!same(a,d)&&!same(c,d))this.index.push(start,start+2,start+3)
  }
  // Arbitrary basis. u, v, n are the full size vectors for the three axes.
  block(c,p,u,v,n,pitch=1.45,style=0,gain=1){
    const dirs=[u,v,n]
    for(let j=0;j<3;j++)for(const s of [-1,1]){
      const o=plus(p,mul(dirs[j],.5*s))
      const x=mul(dirs[(j+1)%3],.5*s),y=mul(dirs[(j+2)%3],.5)
      const q=plus(o,y),r=minus(o,y)
      this.face(minus(r,x),plus(r,x),plus(q,x),minus(q,x),c,pitch,style,gain)
    }
  }
  box(c,x,y,z,w,h,d,pitch,style,gain){
    this.block(c,[x,y,z],[w,0,0],[0,h,0],[0,0,d],pitch,style,gain)
  }
  beam(c,a,b,w,d=w,pitch=1.48){
    const v=minus(b,a),n=unit(v)
    const axis=Math.abs(n[0])<.82?[1,0,0]:up
    const z=unit(cross(axis,n)),x=cross(n,z)
    this.block(c,mix(a,b,.5),mul(x,w),v,mul(z,d),pitch)
  }
  // Tapered pipe with smooth perimeter normals and a continuous surface.
  pipe(c,a,b,r,r2=r,k=8,pitch=0,caps=false){
    const n=unit(minus(b,a)),u=unit(cross(n,Math.abs(n[1])>.9?[1,0,0]:up)),v=cross(n,u)
    const ends=[],slope=mul(n,(r-r2)/Math.max(.00001,Math.hypot(...minus(b,a))))
    for(let i=0;i<k;i++){
      const angle=i*2*Math.PI/k
      const axis=plus(mul(u,Math.cos(angle)),mul(v,Math.sin(angle)))
      ends.push([plus(a,mul(axis,r)),plus(b,mul(axis,r2)),unit(plus(axis,slope))])
    }
    for(let i=0;i<k;i++){
      const [A,B,N]=ends[i],[C,D,M]=ends[(i+1)%k]
      this.face(A,C,D,B,c,pitch,0,1,[N,M,M,N])
      if(caps){
        this.face(C,A,a,a,c,0)
        this.face(B,D,b,b,c,0)
      }
    }
  }
  route(c,path,r,sides=7){
    for(let i=1;i<path.length;i++)this.pipe(c,path[i-1],path[i],r,r,sides)
  }
  join(c,a,b,pitch=.84,style=0,gain=1){
    if(a.length!==b.length)throw Error('Unequal steel rings')
    for(let j=0;j<a.length;j++){
      const k=(j+1)%a.length
      this.face(a[j],a[k],b[k],b[j],c,pitch,style,gain)
    }
  }
  mesh(cast=false){
    if(!this.p.length)return
    const g=new T.BufferGeometry()
    const attr=(name,list,stride)=>g.setAttribute(name,new T.Float32BufferAttribute(list,stride))
    attr('position',this.p,3);attr('normal',this.n,3);attr('color',this.colors,3)
    attr('profile',this.param,2);attr('uv',this.uv,2)
    if(this.world)attr('yardPixel',this.chart,2)
    g.setIndex(this.index);g.computeBoundingSphere()
    const m=new T.Mesh(g,this.material)
    m.name=this.label
    m.castShadow=cast;m.receiveShadow=this.world
    this.kit.group.add(m)
    return m
  }
}

// Rolling stock and instruments can reuse fabrication primitives without
// taking up a chart in the static indirect-light texture.
export function metalwork(group,label,material){
  return new Plates({group},label,material,false)
}

export function shipyard(scene,group,maps,weather){
  const layout=yardLayout(!!maps.recordYard)
  const atlas={value:null}
  const surface=coating(maps,weather,atlas)
  const kit={layout,group,weather,maps,
    plates:(label,material=surface)=>new Plates(kit,label,material,material===surface),
    lamp:(p,rgb,power,r,dir)=>source(scene,p,rgb,power,r,dir),
    done(){
      group.userData.yard=layout.header()
      if(maps.recordYard)maps.recordYard(layout.header(),layout.faces)
      if(maps.yardLight)atlas.value=layout.texture(maps.yardLight)
    }}
  return kit
}
