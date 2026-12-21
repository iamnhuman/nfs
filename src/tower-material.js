import * as T from 'three'
import {cityAir} from './facades.js'
import {sun,panoramaRotation} from './light.js'
import {periodicCoverage} from './coverage.js'

// One opaque draw for the tower, including the rooms. Metal and glass
// sample the same sun, light charts and skyline as the adjacent waterfront.
export function towerMaterial(maps,weather,strikes){
  const m=new T.MeshBasicMaterial({vertexColors:true,fog:false,name:'Shiomizaka / enamel, curtain wall and uplights'})
  m.userData.bakeTint=new T.Color(.49,.48,.46)
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      solar:{value:sun},citySky:weather?.uniform??{value:new T.Vector4(0,0,0,1)},
      skyAngle:{value:panoramaRotation},skySheet:{value:maps.hdr},
      patina:{value:maps.bridge},skyline:{value:maps.office},atlas:maps.cityAtlas,
      dayWatts:maps.energy??{value:new T.Vector2(1,.32)},baked:maps.useBake??{value:0},
      flashA:{value:strikes?.[0].flash??new T.Vector4()},flashB:{value:strikes?.[1].flash??new T.Vector4()}
    })
    shader.vertexShader=/* glsl */`
      attribute vec2 faceStyle,facadePixel;
      varying vec2 lux,plane;
      varying vec3 shade,axis,world,local;
      varying float kind;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        shade=color;
        axis=mat3(modelMatrix)*normal;
        plane=uv;
        kind=faceStyle.y;
        lux=facadePixel;
        local=position;
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `
    shader.fragmentShader=/* glsl */`
      uniform vec3 solar;
      uniform vec4 citySky,flashA,flashB;
      uniform vec2 dayWatts;
      uniform float skyAngle,baked;
      uniform sampler2D patina,skySheet,atlas,skyline;
      varying vec3 shade,axis,world,local;
      varying vec2 lux,plane;
      varying float kind;
      ${periodicCoverage}
      ${cityAir}

      // Warm light travels up each battered leg. The grazing gradient
      // restarts above a deck and falls away towards the upper node.
      float flood(vec3 p){
        vec2 q=abs(p.xz);
        float y=max(p.y,0.);
        float radius=5.6+25.7*exp(-.035*y);
        float margin=abs(max(q.x,q.y)-radius);
        float h=y<33.?y-1.:y<72.?y-33.:y<123.?y-82.:y-126.;
        float lamp=exp(-.049*abs(h))*(.36+.64*exp(-.24*margin*margin));
        return lamp*(.4+.6*smoothstep(0.,radius*.84,min(q.x,q.y)));
      }
      void main(){
        vec3 eye=cameraPosition-world;
        float d=length(eye);
        vec3 V=eye/max(.001,d);
        vec3 n=normalize(axis);
        vec3 R=reflect(-V,n);
        float grazing=1.-clamp(dot(n,V),0.,1.);
        float night=citySky.x;
        float chart=step(.5,lux.y)*baked;
        vec4 tex=textureLod(atlas,(lux+.5)/vec2(textureSize(atlas,0)),0.);
        vec3 bounce=4.*tex.rgb*tex.rgb;
        vec3 sky=mix(vec3(.54,.66,.93),vec3(.049,.094,.19),night);
        float sunlight=citySky.w*mix(.39+.54*smoothstep(9.,96.,local.y),tex.a,chart);
        float cosine=clamp(dot(solar,n),0.,1.);
        vec3 diffuse=mix(sky*(.53+.24*n.y),sky*.135+2.54*dayWatts.x*bounce,chart);
        diffuse+=vec3(2.48,1.31,.54)*cosine*sunlight;
        float lamps=dayWatts.y*flood(local);
        diffuse+=vec3(2.1,.86,.305)*lamps*(.67-.33*n.y);
        vec2 rate=max(fwidth(plane),vec2(.0001));
        vec2 coord=plane*vec2(.29,.83)+shade.rb*11.;
        vec3 wear=textureGrad(patina,vec2(coord.x,.021+.205*fract(coord.y)),
            dFdx(coord)*vec2(1.,.205),dFdy(coord)*vec2(1.,.205)).rgb;
        vec3 paint=shade*mix(vec3(1.),clamp(wear*vec3(2.04,11.5,21.5),.26,1.75),
            .64-.33*smoothstep(.18,.81,max(rate.x,rate.y)));
        float lobe=pow(clamp(dot(solar,R),0.,1.),24.)*sunlight;
        float rim=grazing*grazing;
        vec3 color=paint*diffuse+sky*(.005+.067*rim*rim)*(.69+.31*n.y);
        color+=vec3(.52,.31,.21)*lobe*(.19+.81*cosine);
        if(kind>.5&&kind<1.5){
          // The observation rooms are behind the mullions. Parallax of the
          // roof lights and the back wall remains stable in the sea mirror.
          vec3 tangent=normalize(cross(vec3(0.,1.,0.),n));
          vec2 slant=vec2(dot(tangent,V),V.y)/max(.26,dot(n,V));
          vec2 room=plane-.22*slant;
          vec2 uv=room*vec2(.075,.111)+shade.bg;
          vec3 wall=texture2D(skyline,uv).rgb;
          float edge=max(rate.x,rate.y);
          float baffle=jointGrid(room*vec2(2.,1.),rate*vec2(2.,1.),.105,.008);
          float soffit=1.-smoothstep(.028,.036+rate.y,abs(room.y-.865));
          float curtain=1.-smoothstep(.012,.083+edge,min(plane.x,1.-plane.x));
          vec3 inside=(vec3(.25,.113,.027)+.66*wall+soffit*vec3(1.66,1.18,.58))*
                     (.29+.71*dayWatts.y)*shade.r*(1.-.75*baffle)*(1.-.68*curtain);
          vec2 env=vec2(fract(.5+(atan(R.z,R.x)+skyAngle)*.15915494),
                        .5+asin(clamp(R.y-solar.y+.033,-1.,1.))*.3183099);
          vec3 clouds=min(vec3(2.5),textureLod(skySheet,env,0.).rgb);
          vec3 glass=(.055+.23*rim)*sky*(.4+.86*clouds)*(.45+.55*smoothstep(-.03,.38,R.y));
          color=glass+inside*(1.-.76*rim)+vec3(.014,.034,.054)*diffuse+vec3(.79,.43,.21)*lobe;
        }else if(kind>1.5&&kind<2.5){
          color=shade*(.76+1.13*dayWatts.y);
        }else if(kind>2.5&&kind<3.5){
          float groove=jointGrid(plane*vec2(.93,4.75),rate*vec2(.93,4.75),.37,.016);
          color*=1.-.74*groove;
        }else if(kind>3.5){
          float seams=jointGrid(plane*vec2(.44,.97),rate*vec2(.44,.97),.02,.003);
          color=shade*diffuse*(.83+.41*wear.r)*(1.-seams*.53);
        }
        color+=vec3(1.,.245,.046)*(incident(flashA,n)+incident(flashB,n))*(.66+color);
        gl_FragColor=vec4(weatherLight(color,d,V),1.);
      }
    `
  }
  return m
}
