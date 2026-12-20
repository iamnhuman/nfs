import * as T from 'three'
import {sun,panoramaRotation} from './light.js'
import {quayCast,shadowFields} from './quay-shadow.js'

const vertex=/*glsl*/`
  #include <skinning_pars_vertex>
  attribute vec4 comb;
  attribute vec2 surface;
  attribute vec3 openAxis;
  varying vec4 frameT,skinUV;
  varying vec3 P,N,axis,rest;
  void main(){
    #include <skinbase_vertex>
    mat4 bones=boneMatX*skinWeight.x+boneMatY*skinWeight.y+
               boneMatZ*skinWeight.z+boneMatW*skinWeight.w;
    mat4 skin=modelMatrix*bindMatrixInverse*bones*bindMatrix;
    P=(skin*vec4(position,1.)).xyz;
    rest=position;
    N=normalize(mat3(skin)*normal);
    axis=normalize(mat3(skin)*openAxis);
    frameT=vec4(normalize(mat3(skin)*comb.xyz),comb.w);
    skinUV=vec4(uv,surface.x,surface.y/255.);
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`

const fragment=/*glsl*/`
  uniform sampler2D dermis,scales,spines,ridge,veins,skyMap,micro;
  uniform vec4 sky,strikeA,strikeB,bulk[16];
  uniform vec3 solar;
  uniform float tide,roar,rotateSky;
  ${quayCast}
  varying vec4 frameT,skinUV;
  varying vec3 P,N,axis,rest;

  // The bent-normal field has short-range skin creases. Broad, animated
  // masses add sky occlusion under a swinging arm and inside the moving jaw.
  float bodyContact(vec3 n){
    float light=1.;
    for(int i=0;i<16;i++){
      vec3 r=bulk[i].xyz-P;
      float inv=inversesqrt(.006+dot(r,r));
      float radius=min(1.,bulk[i].w*inv);
      light*=1.-.74*smoothstep(-.16,1.,dot(n,r)*inv)*radius*radius;
    }
    return light;
  }
  float specular(vec3 n,vec3 v,vec3 l,float r,float f){
    vec3 h=normalize(v+l);
    float nl=max(0.,dot(n,l)),nv=max(.03,dot(n,v)),nh=max(0.,dot(n,h));
    float a=r*r,b=a*a;
    float d=1.+nh*nh*(b-1.);
    float g=.5/max(.002,nl*mix(nv,1.,a)+nv*mix(nl,1.,a));
    float fresnel=f+(1.-f)*pow(clamp(1.-dot(h,v),0.,1.),5.);
    return nl*min(1.8,g*fresnel*b/(3.14159*d*d));
  }
  vec3 fire(vec4 src,vec3 n,vec3 v,vec3 base,float rough){
    vec3 delta=src.xyz-P;
    vec3 l=normalize(delta);
    float falloff=src.w/(1.+.00237*dot(delta,delta));
    float diffuse=.22+.78*max(0.,dot(l,n));
    return vec3(10.6,3.88,1.17)*falloff*(base*diffuse+specular(n,v,l,rough+.09,.046));
  }
  vec3 atmosphere(vec3 v){
    float d=length(P-cameraPosition);
    float mist=.00068*max(0.,d-64.)+.00000073*d*d+.35*exp(-max(P.y,0.)*.049);
    float fog=1.-exp(-mist*(1.+.59*sky.y));
    vec3 air=mix(vec3(.126,.135,.169),vec3(.012,.028,.049),sky.x);
    air+=vec3(.162,.064,.021)*sky.w*pow(max(0.,dot(-v,solar)),5.);
    return air*fog;
  }

  void main(){
    vec2 uv0=skinUV.xy;
    float mat=floor(skinUV.z+.5);
    float fin=float(mat==1.),mouth=float(mat==2.),scar=float(mat==3.);
    float eye=float(mat==4.),nail=float(mat==5.),tooth=float(mat==6.);
    float hard=max(nail,tooth);
    vec3 v=normalize(cameraPosition-P);
    vec3 gn=normalize(N)*(gl_FrontFacing?1.:-1.);
    vec3 t=normalize(frameT.xyz-gn*dot(frameT.xyz,gn));
    vec3 b=cross(gn,t)*sign(frameT.w);
    vec2 du=dFdx(uv0),dv=dFdy(uv0);
    // The projected texel ellipse can span many ridges at the silhouette.
    // Broaden the specular lobe before evaluating the grazing-angle Fresnel.
    // Use the smooth, skinned normal for the width so pores cannot modulate it.
    float grazing=1.-smoothstep(.24,.94,dot(gn,v));
    float footprint=clamp((fin>.5?890.:1350.)*max(length(du),length(dv)),0.,1.);
    float spread=grazing*(.51+.49*footprint);
    float filterWidth=1.52+2.55*spread;
    float dye=1.+1.3*spread;
    // Sample with explicit gradients shared across UV material branches.
    vec3 tex=fin>.5?textureGrad(spines,uv0,du*dye,dv*dye).rgb:textureGrad(dermis,uv0,du*dye,dv*dye).rgb;
    vec3 pores=fin>.5?textureGrad(ridge,uv0,du*filterWidth,dv*filterWidth).rgb:textureGrad(scales,uv0,du*filterWidth,dv*filterWidth).rgb;
    vec3 charge=textureGrad(veins,uv0,du,dv).rgb;
    vec3 raw=pores*2.-1.;
    float glossMask=smoothstep(.006,.094,dot(tex,vec3(.21,.71,.08)));
    float damp=clamp(.22+.43*sky.y+.31*sky.z+.12*glossMask,0.,1.);
    float fine=texture2D(micro,uv0*11.65,1.12).g;
    float reach=length(P-cameraPosition);
    float wet=max(max(eye,mouth),damp*(1.-.48*fin));
    float detail=mix(.89,.56,smoothstep(82.,385.,reach));
    vec3 n=normalize(gn*max(.44,raw.z)+detail*(t*raw.x+b*raw.y)*(1.-.83*eye));
    vec3 specN=normalize(mix(n,gn,.84*spread));
    float rough=clamp(.713-.198*wet-.074*glossMask+fin*.065-.074*hard+fine*.41,.26,.86);
    rough=mix(rough,.184,eye);
    rough=mix(rough,max(rough,.448),footprint*.58);
    rough=mix(rough,.74+.017*fin,spread*(1.-.72*eye));
    float gloss=pow(clamp(1.-dot(mix(gn,specN,.42),v),0.,1.),4.);
    vec3 openN=normalize(mix(gn,axis,.75));
    float ambient=bodyContact(openN)*(.08+.92*skinUV.w);
    // Moist membranes change visibility as the jaw opens. A baked mouth
    // should not stay completely dark at the peak of a roar.
    ambient=mix(ambient,max(.48,ambient),max(tooth,mouth)*(.35+.65*roar));
    float sunlight=quayLight(P,gn,solar);
    vec3 base=tex*mix(vec3(.94,1.18,1.47),vec3(.76,.82,.86),fin);
    base*=1.08+.83*min(.33,fine);
    base+=vec3(.005,.007,.009)*(1.-hard);
    base=mix(base,tex*vec3(1.46,.63,.65)+vec3(.023,.004,.005),mouth);
    base=mix(base,tex*vec3(1.31,.57,.46),scar);
    base=mix(base,tex*vec3(.98,.84,.64)+vec3(.023,.017,.009),tooth);
    base*=1.-.14*wet;
    float skyAmount=.54+.46*openN.y;
    vec3 ambientSky=mix(vec3(.39,.58,.84),vec3(.077,.154,.29),sky.x);
    vec3 ground=mix(vec3(.255,.143,.093),vec3(.049,.055,.082),sky.x);
    vec3 fill=mix(ground,ambientSky,skyAmount);
    float nl=max(0.,dot(n,solar));
    float wrap=clamp((dot(n,solar)+.27)/1.27,0.,1.);
    float key=mix(nl,wrap,.17+.31*mouth);
    vec3 light=sky.w*sunlight*vec3(8.6,4.48,1.85);
    vec3 c=base*(fill*ambient+light*key*.31831);
    // Subpixel cavities trap reflected sunlight. Keep direct glints
    // bounded without clipping the diffuse response or fire illumination.
    float horizon=smoothstep(-.24,.135,dot(gn,solar));
    float glint=specular(specN,v,solar,rough,.033)*horizon;
    c+=light*glint/(1.+glint*(4.1+3.*spread)*(1.-.79*eye));
    vec3 reflection=reflect(-v,specN);
    vec2 dir=vec2(.5+(atan(reflection.z,reflection.x)+rotateSky)*.15915494,
                  .5+asin(clamp(reflection.y,-1.,1.))*.31831);
    vec3 env=min(vec3(3.),textureLod(skyMap,vec2(fract(dir.x),dir.y),rough*7.).rgb);
    env=mix(ground,ambientSky*(.27+.57*env),smoothstep(-.14,.23,reflection.y));
    c+=env*(.029+.355*gloss)*(.41+.59*ambient)*(1.41-.96*rough);
    vec3 cool=normalize(vec3(-.67,.49,.52));
    c+=vec3(.52,.81,1.08)*specular(specN,v,cool,rough,.048)*ambient;
    c+=fire(strikeA,n,v,base,rough)+fire(strikeB,n,v,base,rough);
    // Scattering through thin translucent edges and a restrained blue
    // response in the authored dorsal seams. Phase propagates up the tail.
    float crest=smoothstep(.023,.39,tex.g)*fin;
    float wave=smoothstep(.1,.92,roar+.125*sin(rest.z*.18-tide*4.6));
    float vein=charge.g*(1.-fin)*(.22+.78*wave);
    c+=vec3(.028,.36,.64)*(vein+crest*wave*.52)*(.46+.54*sky.x);
    c+=vec3(.77,.32,.08)*sky.w*gloss*pow(max(0.,-dot(solar,v)),5.)*(.32+.68*crest);
    c+=vec3(.32,.103,.034)*eye*glossMask;
    float mist=.00068*max(0.,reach-64.)+.00000073*reach*reach+.35*exp(-max(P.y,0.)*.049);
    gl_FragColor=vec4(c*exp(-mist*(1.+.59*sky.y))+atmosphere(v),1.);
  }`

export function hideMaterial(weather,maps,events){
  return new T.ShaderMaterial({
    name:'Godzilla / wet scales and scutes',side:T.DoubleSide,
    defines:maps.quay?{HAS_QUAY_ASH:1}:{},
    uniforms:{
      bulk:{value:Array.from({length:16},()=>new T.Vector4())},
      dermis:{value:maps.minusSkin},scales:{value:maps.minusNormal},spines:{value:maps.fins},
      ridge:{value:maps.finsNormal},veins:{value:maps.veins},micro:{value:maps.hide},
      skyMap:{value:maps.hdr},rotateSky:{value:panoramaRotation},
      sky:weather.uniform,solar:{value:sun},tide:{value:0},roar:{value:0},
      ...(maps.quay||shadowFields()),
      strikeA:{value:events[0].flash},strikeB:{value:events[1].flash}
    },vertexShader:vertex,fragmentShader:fragment
  })
}
