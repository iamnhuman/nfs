import * as T from 'three'
import {axle as gtAxle} from './gt500.js'
import {LIGHT} from './bake-layout.js'
import {movingShadow} from './cabin-light.js'
import {sampleSteel} from './structural-light.js'
import {coneVertex,coneTransform,coneFragment,contactLight} from './vehicle-light.js'
import {reflectedHeadlamps,maxBounces} from './bounce.js'

const {width,rows,probeCols:nx,probeRows:nz,probeHeights:heights}=LIGHT
const ny=heights.length
const bytes=width*rows*4
const factors=9*6
const count=nx*ny*nz
const clamp=T.MathUtils.clamp

// Cosine-convolved harmonics in exactly the same convention as tools/bounce.cpp.
export const shBasis=({x,y,z})=>[1,1.732051*x,1.732051*y,1.732051*z,3.872983*x*y,
  3.872983*y*z,1.118034*(3*y*y-1),3.872983*z*x,1.936492*(x*x-z*z)]

const shShader=`
  uniform vec4 bodyFrame;
  uniform vec2 axleSpan;
  uniform vec3 fieldSH[36];
  vec3 irradianceSH(vec3 n,int i){
    return fieldSH[i]+1.732051*(n.x*fieldSH[i+1]+n.y*fieldSH[i+2]+n.z*fieldSH[i+3])
      +3.872983*(n.x*n.y*fieldSH[i+4]+n.y*n.z*fieldSH[i+5]+n.z*n.x*fieldSH[i+7])
      +1.118034*(3.*n.y*n.y-1.)*fieldSH[i+6]+1.936492*(n.x*n.x-n.z*n.z)*fieldSH[i+8];
  }
`
const atlasShader=`
  uniform sampler2D solarMap;
  uniform sampler2D practicalMap;
  uniform vec2 energy;
`
const interpolants={
  steel:'vec2 luxUV=vSteelLight;',
  road:`vec2 luxUV=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);`,
  barrier:`vec2 luxUV=vec2(vBakeUV.x/128.,vBakeUV.y);`,
  props:`
    vec3 location=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
    float wall=step(0.,location.x);
    float along=mix(206.-location.z,location.z-102.,wall)/104.;
    float across=(13.6-abs(location.x))*.25;
    vec2 luxUV=vec2(.5+clamp(across,.008,.992)*.5,(4.+wall+clamp(along,.001,.999))*.125);
  `,
  hall:`
    float wall=step(0.,hallPos.x);
    float along=mix(206.-hallPos.z,hallPos.z-102.,wall)/104.;
    float chartIndex=wall;
    float across=hallPos.y/14.;
    if(hallPos.y>11.7){
      chartIndex+=2.;
      across=1.-abs(hallPos.x)/13.6;
    }else if(hallPos.y<.1){
      chartIndex+=4.;
      across=(13.6-abs(hallPos.x))*.25;
    }
    vec2 luxUV=vec2(.5+clamp(across,.008,.992)*.5,(chartIndex+clamp(along,.001,.999))*.125);
  `
}
const hallVaryings='varying vec3 hallPos, hallN, localCoord;\n'
const hallVertex=`
  vec4 localHall=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localHall=instanceMatrix*localHall;
  #endif
  hallPos=(modelMatrix*localHall).xyz;
  hallN=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  localCoord=position;
`
// Triplanar dirt is anchored to steel and concrete in world space. Oxidation
// follows the riveted seams and rain streaks instead of repeating per object.
const wearShader=`
  uniform sampler2D weathering,scaleMap,patina;
  vec3 panelSample(vec2 p,vec2 tile){
    vec2 fold=1.-abs(fract(.5*p)*2.-1.);
    return texture2D(patina,(tile+.021+.958*fold)*.5).rgb;
  }
  vec3 projected(vec3 p,vec3 n,vec2 tile){
    vec3 w=pow(abs(n),vec3(5.));
    w/=max(.001,w.x+w.y+w.z);
    return panelSample(p.zy,tile)*w.x+panelSample(p.xz,tile)*w.y+panelSample(p.xy,tile)*w.z;
  }
`
const wearColor=`
  #ifdef STEEL_SURFACE
    vec2 tile=vec2(0.,1.);
  #else
    vec2 tile=vec2(step(1.78,hallPos.y));
  #endif
  vec3 coat=projected(hallPos*.41+vec3(.213,.42,.153),hallN,tile);
  vec3 edge=abs(localCoord);
  float lip=smoothstep(.44,.501,max(min(edge.x,edge.y),max(min(edge.y,edge.z),min(edge.z,edge.x))));
  float streak=texture2D(scaleMap,vec2(hallPos.x+hallPos.z,hallPos.y*.083)*.43).g;
  float grime=texture2D(weathering,vec2(hallPos.x+hallPos.z,hallPos.y)*.105).g;
  float age=clamp(.55-1.15*coat.g+1.5*(.125-streak)+.16*lip,0.,1.);
  diffuseColor.rgb*=clamp(.69+.74*grime,.43,1.15);
  #ifdef STEEL_SURFACE
    float rust=smoothstep(.026,.12,coat.r-coat.b);
    diffuseColor.rgb*=.31+coat*2.95;
    diffuseColor.rgb=mix(diffuseColor.rgb,coat,rust*.87);
    diffuseColor.rgb+=vec3(.078,.067,.054)*lip*(1.-age);
  #else
    diffuseColor.rgb=mix(diffuseColor.rgb*(.32+coat*1.88),coat,.51);
    diffuseColor.rgb*=1.-.51*exp(-abs(hallPos.y-1.86)*6.);
    // Small irregular islands of old event flyers on selected concrete bays.
    vec2 notice=vec2((hallPos.z-6.)/8.,hallPos.y-.56);
    float rare=fract(floor(notice.x)*.381966+step(0.,hallPos.x)*.6);
    vec2 area=vec2((fract(notice.x)-.5)*4.6+.5,notice.y*.9);
    float edgePaper=min(.5-abs(.5-area.x),.5-abs(.5-area.y));
    float mask=smoothstep(.032,.085,edgePaper+streak*.24)*step(.57,rare)*step(13.1,abs(hallPos.x));
    vec3 collage=texture2D(patina,vec2(.516,.013)+.469*clamp(area,.0,1.)).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,collage,mask*.95);
  #endif
  diffuseColor.rgb*=1.-.32*smoothstep(.43,.71,age);
`
const surfaceRelief=`
  // Perturb the shading normal by the measured screen-space albedo gradient.
  vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
  vec3 rx=cross(dpdy,normal),ry=cross(normal,dpdx);
  float det=dot(dpdx,rx);
  float heightMM=.0034*coat.g+.0015*grime;
  vec3 grad=sign(det)*(dFdx(heightMM)*rx+dFdy(heightMM)*ry);
  normal=normalize(max(abs(det),.000000001)*normal-grad);
`

export class IrradianceField {
  constructor(buffer,length,maps={},movingLights=null){
    if(buffer.byteLength!==32+bytes*2+factors*count*2)throw Error('Неполная карта освещения')
    const header=new Uint32Array(buffer,0,8)
    if(![0x38364749,1,width,rows,nx,nz,ny].every((n,i)=>header[i]===n))throw Error('Устаревший формат освещения')
    this.samples=header[7]
    this.length=length
    this.data=new Int16Array(buffer,32+bytes*2)
    this.mix=new Float32Array(factors)
    this.harmonics=new Float32Array(27)
    this.patches=new Float32Array(27*4)
    this.bodyFrame=new T.Vector4()
    this.energy=new T.Vector2(1,.72)
    const texture=offset=>{
      const t=new T.DataTexture(new Uint8Array(buffer,32+offset,bytes),width,rows)
      t.minFilter=t.magFilter=T.LinearFilter
      t.wrapT=T.RepeatWrapping
      t.needsUpdate=true
      return t
    }
    this.uniforms={
      solarMap:{value:texture(0)},practicalMap:{value:texture(bytes)},fieldSH:{value:this.patches},
      bodyFrame:{value:this.bodyFrame},axleSpan:{value:new T.Vector2(2*gtAxle.halfTrack,gtAxle.rear-gtAxle.front)},
      energy:{value:this.energy},inverseLength:{value:1/length},useBake:{value:1},
      bounceLights:{value:movingLights||new Float32Array(maxBounces*12)},
      weathering:{value:maps.concrete},scaleMap:{value:maps.cracks},patina:{value:maps.shed}
    }
    this.applied=new Set()
  }
  // Eight neighbouring samples, including both sides of the lap seam.
  sample(m,lateral,height=.95){
    const u=clamp((.5+.5*lateral/LIGHT.probeSpan)*(nx-1),0,nx-1)
    const v=(((m/this.length)%1)+1)*nz-.5
    const w=clamp((height-heights[0])/(heights[1]-heights[0]),0,1)
    const i=Math.min(nx-2,Math.floor(u)),j=Math.floor(v)
    const a=u-i,b=v-j
    const out=this.mix
    out.fill(0)
    for(let dy=0;dy<2;dy++)for(let dz=0;dz<2;dz++)for(let dx=0;dx<2;dx++){
      const base=(((dy*nz+(j+dz+nz)%nz)*nx)+(i+dx))*factors
      const weight=(dy?w:1-w)*(dz?b:1-b)*(dx?a:1-a)*(8/32767**2)
      for(let k=0;k<factors;k++){
        const f=this.data[base+k]
        out[k]+=Math.abs(f)*f*weight
      }
    }
    for(let k=0;k<9;k++)for(let c=0;c<3;c++)
      this.harmonics[k*3+c]=out[k*6+c]*this.energy.x+out[k*6+c+3]*this.energy.y
    return this.harmonics
  }

  // Four footprint samples keep the rear in shade while the bonnet emerges.
  // Resolve offsets into the circuit frame even while driving sideways.
  sampleBody(car,cursor){
    const dh=car.heading-cursor.heading
    const cos=Math.cos(dh),sin=Math.sin(dh)
    const axle=car.spec?.axle??gtAxle
    this.uniforms.axleSpan.value.set(2*axle.halfTrack,axle.rear-axle.front)
    this.bodyFrame.set(car.x,car.z,Math.cos(car.heading),-Math.sin(car.heading))
    for(let k=0;k<4;k++){
      const side=k%2?axle.halfTrack:-axle.halfTrack,forward=k<2?-axle.rear:-axle.front
      const coeff=this.sample(cursor.m+cos*forward+sin*side,cursor.lateral+cos*side-sin*forward)
      this.patches.set(coeff,k*27)
    }
    return this.patches
  }

  apply(root,kind){
    root.traverse(o=>{
      if(!o.isMesh||!o.material.isMeshStandardMaterial)return
      const m=o.material
      const type=kind||m.userData.lightChart
      if(!type||this.applied.has(m))return
      const selfLight=type==='vehicle'&&o.geometry.hasAttribute('visibilityCone')
      this.applied.add(m)
      const base=m.onBeforeCompile,key=m.customProgramCacheKey()
      m.customProgramCacheKey=()=>key+'|diffuse-'+type+'|'+(m.userData.wear||'')+(selfLight?'|cone':'')+
        (m.userData.shadowTravel?'|shutter':'')+(m.userData.cabinWindow?'|cabin':'')
      m.onBeforeCompile=(shader,renderer)=>{
        base.call(m,shader,renderer)
        this.shade(shader,type,m,selfLight)
      }
      m.needsUpdate=true
    })
  }
  shade(shader,type,mat,selfLight=false){
    Object.assign(shader.uniforms,this.uniforms)
    let vert=shader.vertexShader,frag=shader.fragmentShader
    let head='uniform float useBake;\n'+reflectedHeadlamps
    if(selfLight){
      vert=coneVertex+vert.replace('#include <begin_vertex>','#include <begin_vertex>\n'+coneTransform)
      head+=coneFragment
      frag=frag.replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+contactLight)
    }
    if(type==='steel'){
      head+='varying vec2 vSteelLight;\n'
      vert='attribute vec4 steelChart; varying vec2 vSteelLight;\n'+vert.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n'+sampleSteel)
    }
    if(type==='barrier'){
      head+='varying vec2 vBakeUV;\n'
      vert='attribute vec2 bakeUV; varying vec2 vBakeUV;\n'+vert.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvBakeUV=bakeUV;')
    }
    if(type==='hall'){
      head+=hallVaryings+wearShader
      if(mat.userData.wear==='paint')head+='#define STEEL_SURFACE\n'
      vert=hallVaryings+vert.replace('#include <begin_vertex>','#include <begin_vertex>\n'+hallVertex)
      frag=frag.replace('#include <map_fragment>','#include <map_fragment>\n'+wearColor)
        .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+surfaceRelief)
        .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.31*(age-.39),.14,1.);')
    }
    if(type==='road')head+='uniform float inverseLength;\n'
    const mobile=type==='vehicle'
    head+=mobile?shShader:atlasShader
    const sample=mobile?`
      vec3 carWorldPosition=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      vec2 dBody=carWorldPosition.xz-bodyFrame.xy;
      vec2 patchUV=clamp(.5+vec2(dot(dBody,bodyFrame.zw),dot(dBody,vec2(bodyFrame.w,-bodyFrame.z)))/axleSpan,0.,1.);
      vec3 fieldN=inverseTransformDirection(normal,viewMatrix);
      #ifdef HAS_VISIBILITY_CONE
        fieldN=openNormal(fieldN);
      #endif
      vec3 rearIrr=mix(irradianceSH(fieldN,0),irradianceSH(fieldN,9),patchUV.x);
      vec3 frontIrr=mix(irradianceSH(fieldN,18),irradianceSH(fieldN,27),patchUV.x);
      vec3 fieldIrr=max(vec3(.001),mix(rearIrr,frontIrr,patchUV.y));
      float skyRear=mix(fieldSH[0].b,fieldSH[9].b,patchUV.x);
      float skyFront=mix(fieldSH[18].b,fieldSH[27].b,patchUV.x);
      float exposureSky=clamp(mix(skyRear,skyFront,patchUV.y)*4.,.12,1.);
    `:`
      ${interpolants[type]}
      vec4 solar=texture2D(solarMap,luxUV);
      vec4 luminaire=texture2D(practicalMap,luxUV);
      float exposureSky=solar.a;
      vec3 fieldIrr=4.*(solar.rgb*solar.rgb*energy.x+luminaire.rgb*luminaire.rgb*energy.y);
      ${type==='steel'?'fieldIrr+=vec3(.006,.008,.012)*energy.x;':''}
    `
    // The sun is filtered by the moving PCF map nearby. Smoothly hand off to
    // pretraced static visibility at distance, where the live map has no data.
    // Stationary practicals have already contributed to the diffuse cache.
    // Preserve their high frequency specular and all moving spotlights.
    const spots='#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )'
    let lights=T.ShaderChunk.lights_fragment_begin.replace(spots,'reflectedLight.directDiffuse*=1.-useBake;\n'+spots)
    if(type==='road'){
      const spot='getSpotLightInfo( spotLight, geometryPosition, directLight );'
      lights=lights.replace(spot,spot+'\nif(directLight.visible)directLight.color*=beamVisibility(spotLight.position);')
    }
    if(type==='road'||type==='barrier'||type==='steel'){
      lights=lights.replace('getDirectionalLightInfo( directionalLight, directLight );',`
        getDirectionalLightInfo( directionalLight, directLight );
        directLight.color *= mix(1.,luminaire.a,smoothstep(22.,43.,length(vViewPosition))*useBake);
        ${type==='road'?'directLight.color *= sunThroughSmoke();':''}
      `)
    }
    if(mat.userData.shadowTravel){
      shader.uniforms.shadowTravel=mat.userData.shadowTravel
      frag=frag.replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n'+movingShadow)
      lights=lights.replace('getShadow( directionalShadowMap[','chassisShadow( directionalShadowMap[')
    }
    if(mat.userData.cabinWindow){
      // The sky profile follows the directional key only. Port lights at
      // night must not change when the car turns away from the setting sun.
      head+='uniform float sunThroughCabin;\n'
      Object.assign(shader.uniforms,mat.userData.cabinWindow)
      for(const [statement,transmission] of [
        ['getDirectionalLightInfo( directionalLight, directLight );','sunThroughCabin'],
        ['getPointLightInfo( pointLight, geometryPosition, directLight );','.35'],
        ['getSpotLightInfo( spotLight, geometryPosition, directLight );','.31']
      ])lights=lights.replace(statement,statement+'\ndirectLight.color*=vec3(.86,.966,1.)*'+transmission+';')
      frag=frag.replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=.49;
        reflectedLight.indirectSpecular*=.56;
      `)
    }
    if(selfLight){
      const sun='getDirectionalLightInfo( directionalLight, directLight );'
      lights=lights.replace(sun,sun+
        '\ndirectLight.color*=openSun(inverseTransformDirection(directLight.direction,viewMatrix));')
    }
    frag=frag.replace('#include <lights_fragment_begin>',sample+lights)
      .replace('#include <lights_fragment_maps>',`
        #include <lights_fragment_maps>
        // Replacing the sky terms prevents double-counting the HDR hemisphere.
        irradiance *= 1.-useBake;
        if(useBake>.5&&dot(vViewPosition,vViewPosition)<1600.){
          vec3 pointWorld=${mobile?'carWorldPosition':'cameraPosition-transpose(mat3(viewMatrix))*vViewPosition'};
          fieldIrr+=lampBounce(pointWorld,inverseTransformDirection(normal,viewMatrix));
        }
        iblIrradiance = mix(iblIrradiance,PI*fieldIrr,useBake);
        float specVis=mix(1.,mix(.12,1.,exposureSky),useBake);
        radiance *= specVis;
        clearcoatRadiance *= specVis;
      `)
    shader.vertexShader=vert;shader.fragmentShader=head+frag
  }
}
