import * as T from 'three'
import {structure,pt,seeded} from './structure.js'
import {patina} from './bridge-materials.js'

const slate=0x354353,steel=0x5b6468,concrete=0x827969,soot=0x18232b,red=0xb03a21,
  zinc=0x9b9c8f,bronze=0x935c2e,safety=0xe6a23e,lit=[3.3,1.58,.48],cold=[1.16,1.76,2.1]

export function marineHaze(material){
  // Port elevations and the island share a low amber sea layer. Standard
  // exponential fog otherwise paints every object an opaque beige by 450 m.
  const base=material.onBeforeCompile,key=material.customProgramCacheKey()
  material.customProgramCacheKey=()=>key+'|salt-air'
  material.onBeforeCompile=function(shader,renderer){
    base.call(this,shader,renderer)
    shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',`
      #ifdef USE_FOG
        float dPort=max(0.,vFogDepth-34.);
        float dayPort=smoothstep(.07,.37,fogColor.r);
        float aPort=1.-exp(-dPort*(.00125+max(0.,fogDensity-.00237))-.0000015*dPort*dPort);
        vec3 skyPort=mix(vec3(.018,.029,.057),vec3(.172,.166,.199),dayPort);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,skyPort,aPort);
      #endif
    `)
  }
  return material
}

function industrialWall(map,weather){
  const mat=new T.MeshStandardMaterial({name:'Wharf elevations',map:map||null,metalness:.15,roughness:.67})
  if(!map)return mat
  mat.customProgramCacheKey=()=> 'industrial-wall-v1'
  mat.onBeforeCompile=shader=>{
    shader.uniforms.worksClimate=weather?.uniform||{value:new T.Vector4(0,0,0,1)}
    shader.fragmentShader='uniform vec4 worksClimate;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float lum=max(diffuseColor.g,.7*diffuseColor.r);
        float tungsten=smoothstep(.17,.39,diffuseColor.r-diffuseColor.b);
        float windowLight=max(smoothstep(.56,.93,lum),tungsten*smoothstep(.32,.7,lum));
        float edge=clamp(fract(vMapUv.y*4.)*3.,0.,1.);
        diffuseColor.rgb*=.63+.29*edge;
        totalEmissiveRadiance+=diffuseColor.rgb*windowLight*(1.1+worksClimate.x*2.6);
        float heightMetal=min(lum,.62)*.013;
      `)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(.5+.34*lum-.13*worksClimate.y,.35,.84);')
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec3 r1=cross(dy,normal),r2=cross(normal,dx);
        float d=dot(dx,r1);
        vec3 grad=sign(d)*(r1*dFdx(heightMetal)+r2*dFdy(heightMetal));
        normal=normalize(normal-clamp(grad/max(abs(d),1.e-6),vec3(-.19),vec3(.19)));
      `)
  }
  return marineHaze(mat)
}

function revetment(maps){
  const mat=new T.MeshStandardMaterial({name:'Tidal concrete',roughness:.78,metalness:.03})
  if(!maps.bridge)return mat
  mat.customProgramCacheKey=()=> 'tideline-v1'
  mat.onBeforeCompile=shader=>{
    shader.uniforms.salt={value:maps.bridge}
    shader.fragmentShader='uniform sampler2D salt;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 base=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      float u=(base.x+base.z)*.082;
      float h=base.y+7.5;
      vec3 stain=texture2D(salt,vec2(u,.747+.208*clamp((h+.62)*.264,.13,1.))).rgb;
      float alga=1.-smoothstep(.47,1.25,h+.56*stain.r);
      float band=1.-smoothstep(.1,.31,abs(h-.83+stain.r*.24));
      float seam=abs(fract(u*1.1+.5)-.5);
      float cut=(1.-smoothstep(.002,.009+fwidth(u),seam))*(1.-smoothstep(.008,.04,fwidth(u)));
      diffuseColor.rgb*=(.34+1.98*stain)*(1.-.46*cut);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.18,.32,.253),alga);
      diffuseColor.rgb+=vec3(.069,.068,.041)*band*stain.g;
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.38*alga;')
  }
  return marineHaze(mat)
}

export function estuary(group,maps={},weather){
  const rand=seeded(0x81ca),{block,strut,run,commit}=structure(group,'Tideway')
  const hardware=marineHaze(new T.MeshStandardMaterial({name:'Dock iron',roughness:.67,metalness:.32}))
  const iron=patina(new T.MeshStandardMaterial({name:'Red lead primer',roughness:.6,metalness:.33}),maps.bridge,2)
  delete iron.userData.structural
  marineHaze(iron)
  const stone=revetment(maps)
  const signal=new T.MeshBasicMaterial({name:'Channel lights'})
  const facades=industrialWall(maps.freight,weather)
  const positions=[],uv=[],ids=[]
  function wall(x,y,z,w,h,side,index){
    const i=positions.length/3,left=x-side*w*.5,right=x+side*w*.5
    const lo=1-(index+.986)*.25,hi=1-(index+.022)*.25
    positions.push(left,y,z,right,y,z,right,y+h,z,left,y+h,z)
    uv.push(.009,lo,.991,lo,.991,hi,.009,hi)
    ids.push(i,i+1,i+2,i,i+2,i+3)
  }
  function elevation(x,y,z,w,h,side,kind){
    const n=Math.max(1,Math.round(w/(h*3.41)))
    const span=(w-.34)/n
    for(let i=0;i<n;i++){
      const cx=x+(i-(n-1)*.5)*span
      wall(cx,y,z,span,h,side,(kind+i)%4)
      const u=cx+span*.22
      if(h>10){
        block(hardware,slate,u,y+h+.87,z-side*4.5,7.8,1.7,5)
        for(let k=0;k<4;k++)block(hardware,zinc,u,y+h+.39+k*.35,z-side*1.96,7,.13,.26)
        block(hardware,steel,u,y+h+1.84,z-side*4.5,8.7,.17,5.6)
      }
      for(const k of [-1,1]){
        const a=cx+k*span*.28
        block(hardware,soot,a,y+h*.62,z+.31*side,2.8,.177,1.12)
        block(signal,rand()<.29?cold:lit,a,y+h*.62-.14,z+.77*side,2.26,.12,.14)
        for(const flip of [-1,1])strut(hardware,steel,pt(a+flip,y+h*.62+.49,z),pt(a+flip,y+h*.62,z+side*.76),.09)
      }
    }
    for(let i=0;i<=n;i++){
      const u=x+(i-n*.5)*span
      block(hardware,steel,u,y+h*.5,z+side*.078,.52,h,.38)
      const xp=u+(i===n?-.42:.42)
      run(hardware,zinc,[pt(xp,y+.23,z+side*.59),pt(xp,y+.62,z+side*.28),
        pt(xp,y+h-.46,z+side*.28),pt(xp,y+h-.16,z+side*.59)],.159)
      for(let j=2;j<h;j+=4)block(hardware,soot,xp,y+j,z+.28*side,.24,.078,.249)
    }
    block(hardware,zinc,x,y+h-.07,z+side*.44,w+.67,.19,.45)
  }

  function coping(x0,x1,z,side,y){
    const span=x1-x0,x=(x0+x1)*.5
    block(stone,0x958b7d,x,y-2.23,z+.06*side,span,4.31,.57)
    block(hardware,slate,x,y-.4,z+.39*side,span,.23,.25)
    for(let i=0,p=x0+3;p<x1-2;i++,p+=5.4){
      if(i%7===4){
        for(const k of [-1,1])run(hardware,safety,[pt(p+.42*k,y-3.32,z+side*.69),pt(p+.42*k,y+.31,z+side*.69),
          pt(p+.42*k,y+.52,z+side*.53),pt(p+.42*k,y+.52,z-.79*side),pt(p+.42*k,y,z-.81*side)],.106)
        for(let j=0;j<11;j++)block(hardware,bronze,p,y+.16-j*.32,z+side*.68,.86,.058,.11)
      }else if(i%3===0){
        block(hardware,soot,p,y-.86,z+side*.5,2.3,1.3,.68)
        block(hardware,0x25292a,p,y-1,z+side*.94,1.9,.88,.38)
        strut(hardware,steel,pt(p,y,z-side*1.1),pt(p,y+.57,z-side*1.1),.47)
        block(hardware,safety,p+.1,y+.55,z-side*1.1,.85,.27,.56)
      }else{
        block(hardware,concrete,p,y-1.72,z+side*.362,.42,3.36,.61)
      }
      if(i%5===1){
        block(hardware,slate,p,y+.62,z-side*.1,.24,1.24,.25)
        block(signal,side>0?cold:lit,p,y+1.31,z-side*.1,.391,.34,.38)
        block(hardware,steel,p,y+1.52,z-side*.1,.43,.084,.42)
      }
    }
  }

  // Two parabolic ribs meet the tie girders at the bearings. Cross bracing
  // and the suspended rail deck leave a clear shipping lane under the arch.
  function crossing(){
    const x=417,z=-205,y=14.5,half=80.5,a=8.6
    const point=(s,t,h=0)=>pt(x+s*a,y+50*(1-t*t)+h,z+t*half)
    block(hardware,slate,x,y-1.35,z,2*a,2.6,2*half)
    for(const t of [-1,1]){
      const end=z+half*t
      block(stone,concrete,x,-.6,end,26,16,8.3)
      block(stone,zinc,x,9,end,21,3.3,7.6)
      block(stone,concrete,x,y-2.07,end+t*6.5,18,3.94,13)
      block(signal,t>0?[.18,3.9,2.4]:[6.2,.22,.06],x-13.06,5,end,.4,.62,.75)
      for(const s of [-1,1]){
        const u=x+s*a
        block(hardware,soot,u,y-2.54,end,3.82,3.4,4.46)
        if(t>0)continue
        block(iron,red,u,y-.95,z,1.34,3.23,2*half+.62)
        block(hardware,steel,u+s*.73,y-1.62,z,.56,.49,2*half+.61)
        block(hardware,concrete,u-s*1.3,y+.41,z,.51,1.5,2*half)
      }
    }
    for(let j=-16;j<=16;j++){
      const t=j/16
      for(const s of [-1,1]){
        const p=point(s,t)
        if(j<16){
          const q=point(s,t+1/16)
          strut(iron,red,p,q,2.31,2.31)
          strut(iron,red,point(s,t,2.04),point(s,t+1/16,2.04),2.57,.57)
          strut(iron,red,p,point(s,t+1/16,2.04),.47,.5)
        }
        if(Math.abs(j)<16){
          const ankle=pt(p.x,y+.32,p.z)
          strut(hardware,steel,p,ankle,.27)
          block(iron,red,p.x,y+1.61,p.z,.84,2.98,.72)
          if(j%2===0){
            const u=p.x+s*.93
            strut(hardware,steel,pt(u,y,p.z),pt(u,y+5.91,p.z),.2)
            block(signal,lit,u,y+6.01,p.z,.69,.36,.41)
          }
        }
        if(j%4===0){
          block(iron,0x8e2c19,p.x,p.y+.7,p.z,2.74,3.6,1.19)
          block(signal,[5.9,.083,.03],p.x,p.y+2.85,p.z,.4,.63,.5)
        }
      }
      if(Math.abs(j)<14){
        strut(iron,red,point(-1,t),point(1,t),.83,.64)
        for(const s of [-1,1])strut(iron,red,point(s,t),point(-s,t+1/16),.36,.41)
      }
    }
    for(let j=-12;j<=12;j++){
      const zz=z+j*6.48
      block(iron,red,x,y-2.1,zz,19.3,1.92,.53)
      for(const s of [-1,1]){
        block(iron,red,x+s*9.14,y-.77,zz,.17,3.23,.36)
        if(j%4===0)block(signal,cold,x+9.29*s,y-1.43,zz,.18,.21,1.6)
      }
    }
    // The outer approach stays over the truck lane, outside the sheds.
    block(hardware,slate,x,y-1.34,115.5,17.3,2.63,455)
    for(const s of [-1,1])block(iron,red,x+s*8.55,y-.7,115.5,1.26,2.56,455)
    for(let j=-99;j<345;j+=32){
      block(stone,concrete,x,2.54,j,4.87,16.7,3.29)
      block(hardware,zinc,x,10.63,j,17.72,2.31,4.5)
      block(signal,lit,x-9.3,14.4,j,.31,.34,1.13)
    }
  }

  function complete(){
    crossing()
    coping(66,438,-122,-1,-4.5)
    coping(-254,-64,-68,-1,-4.5)
    coping(-461,492,-290,1,-4.7)
    coping(-457,433,342,-1,-4.7)
    // Longshore workshops on piers. Gaps reveal the embankment behind.
    for(const [x,w,index] of [[-400,53,1],[-251,59,0],[98,45,2],[175,54,3],[312,65,0],[383,38,2]]){
      const z=-278,h=6.38+rand()*2.24,y=-3.45
      block(stone,concrete,x,y-.59,z-5,w+5,1.16,19)
      block(hardware,steel,x,y+h/2,z-4.77,w,h,9.1)
      block(hardware,slate,x,y+h+.27,z-4.33,w+1.63,.56,11.52)
      elevation(x,y,z,w,h,1,index)
      for(let j=-w*.5;j<w*.5+1;j+=4.83){
        block(stone,concrete,x+j,-6.49,z+3.13,.92,4.9,1.32)
        block(hardware,soot,x+j,-5.36,z+4.21,.53,2.97,.93)
        block(hardware,zinc,x+j,y+.53,z+3.47,.087,1.09,.084)
      }
      for(const yy of [.52,1.06])block(hardware,steel,x,y+yy,z+3.47,w,.079,.081)
      for(const k of [-1,1]){
        const u=x+k*(w*.5-1.6)
        block(hardware,steel,u,y+1.97,z+2.5,.17,4,.18)
        block(signal,k<0?lit:cold,u,y+4,z+2.5,.46,.27,.5)
      }
    }
    commit()
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(ids);g.computeVertexNormals()
    const walls=new T.Mesh(g,facades)
    walls.name='Quay / loading bays, refrigeration, brick and offices'
    group.add(walls)
  }
  return {elevation,complete}
}
