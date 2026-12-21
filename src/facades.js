import * as T from 'three'
import {periodicCoverage} from './coverage.js'
import {quayCast,sectionMatrix} from './quay-shadow.js'
import {sun,panoramaRotation} from './light.js'

export const tint=(hex,intensity=1)=>new T.Color(hex).multiplyScalar(intensity)
export const steel=tint(0x343843),charcoal=tint(0x202731)
export const amber=tint(0xffae53,2.4),ice=tint(0xbde2ff,1.72),red=tint(0xff2a11,3.9)
export const white=null
export const concrete={kind:-2}
export const sign=(i)=>({kind:8+i})
export const facade=(kind,seed,floorHeight=3.62)=>({kind,seed,floorHeight})
const names=[
  ['暁運輸','AKATSUKI     /     TRANSIT','#0a4950','#f5eecf'],
  ['東湾製鉄','TOH-WAN    STEEL','#8d2414','#ffdb9b'],
  ['珈琲  弥生','KISSA    YAYOI','#1a1919','#fc854c'],
  ['浜風ホテル','HAMAKAZE    HOTEL','#1b2f47','#fedba2'],
  ['東洋電機','TOYO     ELECTRIC','#092139','#7caad0'],
  ['青葉倉庫','A O B A      /      F R E I G H T','#153126','#bed7ac'],
  ['モーター商会','KAI    MOTOR    WORKS','#391b19','#ed5722'],
  ['潮見港','S H I O M I     B A Y','#092936','#99e5de']
]

function marquees(){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=2048
  const c=canvas.getContext('2d')
  for(const [i,[jp,en,bg,fg]] of names.entries()){
    const y=i*256
    c.fillStyle=bg;c.fillRect(0,y,1024,256)
    c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(18,y+17,988,222)
    c.lineWidth=2;c.strokeRect(29,y+28,966,200)
    c.fillStyle=fg
    c.font='900 136px "Hiragino Sans", sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    c.fillText(jp,512,y+107,908)
    c.font='bold 31px Arial';c.fillText(en,512,y+198,904)
    c.fillStyle='#02060b5c'
    for(let j=0;j<32;j++)c.fillRect(0,y+8*j,1024,2)
    for(let j=0;j<8;j++)c.fillRect(j*128,y,2,256)
  }
  const t=new T.CanvasTexture(canvas)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return t
}

// One atmosphere in every shoreline pass, including the transmission tower.
export const cityAir=/* glsl */`
  float incident(vec4 F,vec3 n){
    vec3 l=F.xyz-world;
    return F.w*(.1+max(0.,dot(l,n))*inversesqrt(max(.01,dot(l,l))))/(1.+.004*dot(l,l));
  }
  vec3 weatherLight(vec3 lit,float dist,vec3 view){
    float h=max(0.,world.y);
    float noon=citySky.w;
    float facing=pow(max(0.,dot(solar,-view)),5.);
    float layer=exp(-h*.012);
    float d=max(0.,dist-54.);
    float fog=1.-exp(-d*(.00081+.00091*layer+.00079*citySky.y)-.00000145*d*d);
    vec3 haze=mix(vec3(.132,.145,.198),vec3(.013,.024,.052),citySky.x);
    haze+=vec3(.212,.098,.042)*facing*noon;
    haze+=vec3(.062,.026,.012)*layer*(.26+.74*noon);
    return mix(lit,haze,fog);
  }
`

// World-space haze, real shadow-side tint, lit office interiors and reflected
// sky are resolved separately. Explicit texture gradients keep the footprint
// continuous at module boundaries, including the smaller secondary cameras.
export function cityMaterial(maps,weather,strikes){
  const m=new T.MeshBasicMaterial({vertexColors:true,fog:false,name:'Bayside elevations'})
  m.userData.bakeTint=new T.Color(.095,.112,.134)
  const signMap=marquees()
  m.onBeforeCompile=program=>{
    Object.assign(program.uniforms,{offices:{value:maps.office},homes:{value:maps.homes},
      windowSky:{value:maps.hdr},skyAngle:{value:panoramaRotation},
      cityAtlas:maps.cityAtlas,cityEnergy:maps.energy||{value:new T.Vector2(1,.32)},
      sunBake:maps.useBake||{value:0},
      flashA:{value:strikes?.[0].flash??new T.Vector4(0,0,0,0)},
      flashB:{value:strikes?.[1].flash??new T.Vector4(0,0,0,0)},
      stone:{value:maps.concrete},lettering:{value:signMap},
      citySky:weather?.uniform??{value:new T.Vector4()},solar:{value:sun}})
    program.vertexShader=`
      attribute vec2 faceStyle;
      attribute vec2 facadePixel;
      varying vec2 facadeLux;
      #ifdef FRACTURED_BUILDING
        ${sectionMatrix}
        varying vec3 damage;
        varying vec3 localPanel;
      #endif
      varying vec2 tile;
      varying vec2 address;
      varying vec3 pigment,world,axis;
      void main(){
        mat4 model=modelMatrix;
        vec3 P=position;
        tile=uv;
        pigment=color;
        #ifdef FRACTURED_BUILDING
          mat4 tr=rigidPose();
          damage=vec3(tr[0].w,tr[1].w,segment);
          tr[0].w=0.;tr[1].w=0.;
          model=model*tr;
          localPanel=position;
          pigment*=1.-.36*damage.x;
        #endif
        vec4 p=model*vec4(P,1.);
        world=p.xyz;
        axis=normalize(mat3(model)*normal);
        address=faceStyle;
        facadeLux=facadePixel;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `
    program.fragmentShader=`
      ${periodicCoverage}
      uniform sampler2D offices,homes,stone,lettering,windowSky,cityAtlas;
      uniform vec2 cityEnergy;
      uniform float sunBake;
      varying vec2 facadeLux;
      uniform float skyAngle;
      #ifdef HAS_QUAY_ASH
        ${quayCast}
      #endif
      uniform vec4 citySky,flashA,flashB;
      #ifdef FRACTURED_BUILDING
        varying vec3 damage,localPanel;
      #endif
      uniform vec3 solar;
      varying vec2 tile,address;
      varying vec3 pigment,world,axis;
      float dice(vec2 v){
        vec3 a=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      ${cityAir}
      void main(){
        float style=floor(address.x+.5);
        float variant=address.y;
        vec3 eye=cameraPosition-world;
        float dist=length(eye);
        vec3 V=eye/max(.001,dist);
        vec3 n=normalize(axis);
        float night=citySky.x;
        float sunlight=citySky.w;
        #ifdef HAS_QUAY_ASH
          sunlight*=quayLight(world,n,solar);
        #endif
        float occlusion=.36+.64*smoothstep(-6.,44.,world.y);
        float sunlit=max(dot(n,solar),0.)*sunlight*smoothstep(-4.,50.,world.y+variant*20.);
        vec3 sky=mix(vec3(.58,.69,.93),vec3(.063,.116,.214),night);
        vec3 light=sky*(.64+.17*n.y)+vec3(1.75,.81,.37)*sunlit;
        vec3 c;
        if(style>=8.){
          vec2 uv=vec2(.004+.992*tile.x,1.-(style-8.+.995-.99*tile.y)/8.);
          vec3 art=texture2D(lettering,uv).rgb;
          c=art*(1.5+2.1*night)*pigment+.003;
        }else if(style>=0.){
          // A chart follows the metres of this face, never its repeating
          // window texture. Moving debris keeps the analytic lighting path.
          float fixedWall=step(.5,facadeLux.y)*sunBake;
          vec4 cache=textureLod(cityAtlas,(facadeLux+.5)/vec2(textureSize(cityAtlas,0)),0.);
          vec3 bounceLight=4.*cache.rgb*cache.rgb;
          float openSky=clamp(.09+6.73*bounceLight.b,0.,1.);
          float direct=max(0.,dot(n,solar))*sunlight*cache.a;
          vec3 illuminated=sky*.15+2.58*bounceLight*cityEnergy.x+
            vec3(2.34,1.22,.503)*direct;
          light=mix(light,illuminated,fixedWall);
          occlusion=mix(occlusion,.52+.48*openSky,fixedWall);
          vec2 block=floor(tile);
          vec2 uv=fract(tile);
          float r=dice(block+variant*79.);
          float turn=step(.51,r);
          uv.x=mix(uv.x,1.-uv.x,turn);
          vec2 corner=vec2(mod(style,2.),1.-mod(floor(style*.5),2.));
          vec2 st=(corner+.009+uv*.982)*.5;
          vec2 mirror=vec2(1.-2.*turn,1.)*.491;
          vec2 dx=dFdx(tile)*mirror,dy=dFdy(tile)*mirror;
          vec3 photo=style<3.5?textureGrad(offices,st,dx,dy).rgb:textureGrad(homes,st,dx,dy).rgb;
          float hot=smoothstep(.027,.196,photo.r-photo.b*.91)*smoothstep(.092,.48,photo.g+.38*photo.r);
          float cold=smoothstep(.44,.94,min(photo.r,photo.g));
          float bulb=max(hot,cold*.63);
          vec2 footprint=fwidth(tile)*vec2(3.,5.);
          float roomPixels=max(footprint.x,footprint.y);
          float resolved=1.-smoothstep(.12,.68,roomPixels);
          float neighbour=mix(.49,dice(floor(tile*vec2(3.,5.))+variant*122.),resolved);
          float on=smoothstep(.18,.69,neighbour+.17*r);
          // Distant tenants no longer turn a whole pixel on and off as a
          // window crosses its centre. Keep a fraction of their average flux.
          float energy=mix(.64,.14+.86*on,resolved);
          float emissive=energy*mix(min(.38,photo.r*.98+photo.g*.33),bulb,resolved);
          vec3 tenant=mix(vec3(1.,.85,.71),vec3(.83,.97,1.21),smoothstep(.37,.97,neighbour));
          vec3 indoor=tenant*photo*emissive*(.78+2.66*night);
          float glass=1.-smoothstep(.05,.24,photo.g);
          float thin=clamp(1.-dot(n,V),0.,1.);
          vec3 refl=reflect(-V,n);
          float spec=smoothstep(-.34,.24,refl.y);
          vec3 skyTint=mix(vec3(.075,.114,.167),vec3(.018,.035,.062),night);
          vec3 reflected=skyTint*(.15+.69*spec)*(.13+pow(thin,3.));
          reflected+=vec3(.28,.133,.049)*pow(max(0.,dot(refl,solar)),36.)*sunlight*
            mix(1.,cache.a,fixedWall)*(.21+min(1.,photo.b*5.));
          float joint=1.-.28*jointGrid(tile,fwidth(tile),.016,.012)*resolved;
          float low=mix(.98,mix(.84,1.12,r),resolved);
          // Faint deposits run below the lintels. Clouds and vertical
          // variations in sky colour remain coherent across many buildings.
          vec2 runoff=vec2((world.x+world.z)*.11,world.y*.012);
          float patina=texture2D(stone,runoff).g;
          float overhang=1.-.22*lintelCoverage(-tile.y*5.,footprint.y);
          float shade=mix(1.,overhang*clamp(.84+.51*patina,.86,1.1),.62*resolved);
          float highSky=smoothstep(.025,.41,refl.y);
          reflected*=.79+.66*highSky;
          // Sample the same oriented HDR sky as the main view. The first
          // 6 degrees around the horizon are filled by the opposite shore.
          vec2 skyUV=vec2(fract(.5+(atan(refl.z,refl.x)+skyAngle)*.15915494),
            .5+asin(clamp(refl.y-solar.y+.033,-1.,1.))*.3183099);
          vec3 clouds=textureLod(windowSky,skyUV,0.).rgb;
          vec3 clearGlass=min(clouds,vec3(2.88))*
            mix(vec3(.11,.122,.166),vec3(.009,.017,.029),night);
          reflected+=clearGlass*highSky*(.19+.59*thin*thin);
          c=(photo*light*pigment*low*shade+glass*reflected)*occlusion*joint+indoor;
        }else if(style< -2.5){
          // A narrow luminous strip in a single solid parapet. Integrate
          // its coverage across the pixel and keep its area at distance.
          float px=max(.0001,fwidth(tile.y));
          float band=tile.y-.5;
          float w=.5*variant;
          float inside=clamp((min(band+.5*px,w)-max(band-.5*px,-w))/px,0.,1.);
          float amount=mix(inside,variant,smoothstep(.37,1.,px));
          c=mix(vec3(.017,.022,.033)*light,pigment*(.67+.56*night),amount);
        }else if(style< -1.5){
          c=pigment*(texture2D(stone,tile).rgb+.04)*light;
        }else{
          float power=max(max(pigment.r,pigment.g),pigment.b);
          float source=smoothstep(.62,1.4,power);
          c=pigment*mix(light*occlusion,vec3(.67+.56*night),source);
        }
        #ifdef FRACTURED_BUILDING
          // Cut power as the trunk separates from the slab. Evaluate chips
          // and broken panes in the rest frame, coherent in all mirrors.
          vec2 wall=vec2(localPanel.x+localPanel.z,localPanel.y);
          vec2 seed=vec2(damage.z*.016,damage.z*.219);
          float crack=texture2D(stone,wall*.168+seed).g;
          if(style>=0.&&style<8.){
            float debris=smoothstep(.016,.34,crack)*(.56+.44*dice(floor(wall*1.8)+damage.z));
            if(debris*damage.x>.68)discard;
            c=mix(c,c*.194+vec3(.012,.018,.024)*light,damage.y);
          }
          if(style>=8.)c*=1.-.915*damage.y;
          c*=1.-.39*damage.x*(1.-smoothstep(.027,.23,crack));
        #endif
        c+=vec3(1.,.245,.046)*(incident(flashA,n)+incident(flashB,n))*(.71+c*2.);
        gl_FragColor=vec4(weatherLight(c,dist,V),1.);
      }
    `
  }
  return m
}

const widths=[18.8,22,21,19,16.5,15.1,17.6,18]
const levels=[5,6,5,5,5,3,5,5]
// Every side has its own UV grid in metres. Corner piers and returns replace
// sections of wall rather than covering a parallel wall a few cm behind.
export function cityBatch(){
  const pos=[],rgb=[],uv=[],style=[],index=[],segments=[]
  function quad(a,b,c,d,color,patch=white,shade=1,ambient=1){
    const i=pos.length/3
    pos.push(...a,...b,...c,...d)
    for(const f of [ambient,ambient,1,1]){
      rgb.push(color.r*f*shade,color.g*f*shade,color.b*f*shade)
      style.push(patch?.kind??-1,patch?.seed||0)
    }
    let x=1,y=1
    if(patch?.kind>=0&&patch.kind<8){
      const w=Math.hypot(b[0]-a[0],b[2]-a[2])
      x=Math.max(.25,Math.round(w/widths[patch.kind]*2)*.5)
      y=Math.max(.2,Math.abs(d[1]-a[1])/(patch.floorHeight*levels[patch.kind]))
    }else if(patch?.kind===-2){
      x=Math.hypot(b[0]-a[0],b[2]-a[2])*.13;y=(d[1]-a[1])*.13
    }
    if(patch?.bounds){
      const [u,v,r,t]=patch.bounds
      uv.push(u,v,r,v,r,t,u,t)
    }else uv.push(0,0,x,0,x,y,0,y)
    index.push(i,i+1,i+2,i,i+2,i+3)
  }
  function block(x,y,z,width,height,depth,color,patch=white,roof=color,bevel=0){
    const w=width*.5,d=depth*.5,s=Math.min(w*.74,d*.74,bevel)
    const outline=s?[[s-w,d],[w-s,d],[w,d-s],[w,s-d],[w-s,-d],[s-w,-d],[-w,s-d],[-w,d-s]]:
      [[-w,d],[w,d],[w,-d],[-w,-d]]
    const low=outline.map(([u,v])=>[x+u,y,z+v])
    const high=outline.map(([u,v])=>[x+u,y+height,z+v])
    const n=outline.length
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      const feature=patch?.kind>=0&&patch.kind<8
      const trim=s&&i%2===1&&s<2.2
      quad(low[i],low[j],high[j],high[i],trim?steel:color,trim?null:patch,
        feature?.88+.12*Math.cos(i*6.283/n):.79+.21*Math.cos(i*6.283/n),feature?.77:.91)
    }
    // Cap the bevel with a fan. All surfaces are single-sided.
    for(const [pts,top] of [[high,true],[low.slice().reverse(),false]]){
      const start=pos.length/3
      for(const p of pts){
        pos.push(...p);style.push(-1,0);uv.push(0,0)
        const k=top?1:.48
        rgb.push(roof.r*k,roof.g*k,roof.b*k)
      }
      for(let j=1;j<n-1;j++)index.push(start,start+j,start+j+1)
    }
  }
  function cap(points,center,color){
    const i=pos.length/3
    for(const p of [center,...points]){
      pos.push(...p);style.push(-2,0);uv.push(p[0]*.17,p[2]*.17)
      rgb.push(color.r,color.g,color.b)
    }
    for(let j=0;j<points.length;j++)index.push(i,i+1+j,i+1+(j+1)%points.length)
  }
  function finishSegment(id){
    while(segments.length<pos.length/3)segments.push(id)
  }
  function mesh(material){
    const g=new T.BufferGeometry()
    if(segments.length){
      if(segments.length!==pos.length/3)throw Error('Unbound structural part')
      g.setAttribute('segment',new T.Uint16BufferAttribute(segments,1))
    }
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('faceStyle',new T.Float32BufferAttribute(style,2))
    g.setAttribute('facadePixel',new T.Uint16BufferAttribute(new Uint16Array(pos.length/3*2),2))
    g.setIndex(index);g.computeVertexNormals()
    return new T.Mesh(g,material)
  }
  return {block,quad,mesh,cap,finishSegment}
}
