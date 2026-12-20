// Wear belongs to the bridge geometry in metre coordinates. The four bands
// are sampled separately, with explicit gradients at the panel seams.
const relief=/* glsl */`
  vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);
  vec3 rX=cross(sY,normal),rY=cross(normal,sX);
  float detS=dot(sX,rX);
  vec3 slope=sign(detS)*(dFdx(heightS)*rX+dFdy(heightS)*rY);
  normal=normalize(normal-clamp(slope/max(abs(detS),.000001),vec3(-.21),vec3(.21)));
`
const faceUV=/* glsl */`
  vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 size=vec2(abs(normal.x)>.55?sizes.z:sizes.x,abs(normal.y)>.55?sizes.z:sizes.y);
  vec2 pitch=vec2(4.,1.)*panelScale;
  vec2 sheet=size*uv/pitch;
  float saltSeed=fract(dot(instanceMatrix[3].xyz,vec3(.355,.177,.268)));
  saltSurface=vec4(sheet+vec2(saltSeed,0.),saltSeed,uv.y);
`
const faceColor=/* glsl */`
  vec2 span=saltSurface.xy;
  vec2 part=fract(span);
  vec2 tiled=vec2(span.x,bandStart+.014+.222*part.y);
  vec2 derivative=vec2(1.,.222);
  vec3 grain=textureGrad(saltSheet,tiled,dFdx(span)*derivative,dFdy(span)*derivative).rgb;
  vec2 gap=min(part,1.-part)*vec2(4.,1.);
  vec2 aa=max(vec2(.0001),fwidth(span)*vec2(4.,1.));
  vec2 joint=(1.-smoothstep(vec2(.002),.011+aa,gap))*(1.-smoothstep(.006,.058,aa));
  float seam=max(joint.x,joint.y);
  float broad=smoothstep(.05,.74,saltSurface.w);
  float saltMask=1.-smoothstep(.036,.21,max(aa.x,aa.y));
  float rust=smoothstep(.018,.14,grain.r-grain.b);
  vec3 hue=grain*recovery;
  vec3 modulation=mix(vec3(1.),clamp(hue,vec3(.16),vec3(1.68)),saltMask);
  diffuseColor.rgb*=modulation*(.86+.2*saltSurface.z)*(.82+.18*broad);
  diffuseColor.rgb*=1.-.43*seam;
  float heightS=(grain.g*.005-seam*.002)*saltMask;
`
export function patina(material,sheet,band){
  material.userData.structural=true
  if(!sheet)return material
  const [bottom,scale,balance]=[
    [.75,1.6,[2.18,2.33,2.59]],
    [.25,.94,[9.7,4.45,3.89]],
    [0,.72,[2.04,11.5,21.5]]
  ][band]
  material.customProgramCacheKey=()=> 'viaduct-cladding-v1'
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      saltSheet:{value:sheet},bandStart:{value:bottom},panelScale:{value:scale},recovery:{value:balance}
    })
    shader.vertexShader='varying vec4 saltSurface; uniform float panelScale;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n'+faceUV)
    shader.fragmentShader='varying vec4 saltSurface; uniform sampler2D saltSheet; uniform vec3 recovery; uniform float bandStart;\n'+shader.fragmentShader
      .replace('#include <map_fragment>','#include <map_fragment>\n'+faceColor)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+saltMask*(.13*rust-.058*grain.g),.37,.95);')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief)
  }
  return material
}

// A single continuous rail avoids coplanar decals. The expansion joints,
// patches, worn enamel and tyre transfer are in the surface BRDF itself.
export function medianWear(material,atlas,length,panels){
  if(!atlas)return material
  const spacing=length/panels
  material.customProgramCacheKey=()=> 'jersey-wall-v1'
  material.onBeforeCompile=shader=>{
    shader.uniforms.saltSheet={value:atlas}
    shader.uniforms.panelPitch={value:spacing}
    shader.vertexShader='varying vec2 concreteMeters;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nconcreteMeters=vec2(uv.x*3.,position.y);')
    shader.fragmentShader='uniform sampler2D saltSheet; uniform float panelPitch; varying vec2 concreteMeters;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float course=concreteMeters.x/panelPitch;
        float edge=abs(fract(course+.5)-.5)*panelPitch;
        float thick=max(.001,fwidth(concreteMeters.x));
        float level=concreteMeters.y;
        float ypx=max(.001,fwidth(level));
        float nearPanel=1.-smoothstep(.11,.64,thick);
        float seam=(1.-smoothstep(.004,.024+thick,edge))*(1.-smoothstep(.028,.15,thick));
        float p=fract(sin(floor(course)*41.69)*3456.714);
        vec2 sw=vec2(course,.515+.214*clamp((level+.05)/.83,.0,1.));
        vec3 old=textureGrad(saltSheet,sw+vec2(.66*p,0.),dFdx(sw),dFdy(sw)).rgb;
        float modulation=mix(.52,1.25,p);
        vec3 scar=mix(vec3(.19),old,nearPanel*min(1.,modulation));
        float darkToe=1.-smoothstep(.036,.197,level);
        float drip=exp(-edge*4.7)*(.55+.45*p)*smoothstep(.17,.75,level);
        float line=(1.-smoothstep(.023,.028+ypx,abs(level-.526)))*(1.-smoothstep(.045,.13,ypx));
        vec3 stone=mix(diffuseColor.rgb,scar*vec3(.87,.84,.8),.63);
        float chipped=smoothstep(.038,.19,old.g)*(.14+.68*p);
        stone=mix(stone,vec3(.56,.47,.27),line*chipped*.78);
        diffuseColor.rgb=stone*(1.-.8*seam)*(1.-.4*drip*nearPanel)*(1.-.45*darkToe);
        float heightS=nearPanel*(old.g*.014-.009*seam);
      `)
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor-.31*darkToe-.17*drip,.33,.9);')
  }
  return material
}
