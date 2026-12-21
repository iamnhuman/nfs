import * as T from 'three'
import {body,axle,lights} from './gt500.js'
import { stopLamp } from './rolling.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { GRID,HALF_WIDTH,gantries } from './track.js'
import { Conditions } from './conditions.js'
import {treadGLSL} from './pursuit.js'
import {toeReach} from './stride.js'
import { LIGHT } from './bake-layout.js'
import {contactUV} from './vehicle-light.js'

// Encode the distance to the nearest painted sign. Step boundaries fall
// midway between gantries, always outside the visible part of an arrow.
const arrowStation=gantries.slice(1).reduce((s,m,i)=>
  s+'+'+(m-gantries[i]).toFixed(1)+'*step('+((m+gantries[i])*.5-22).toFixed(1)+',v)',(gantries[0]-22).toFixed(1))

// The reflector's local XY plane becomes the XZ driving surface. U is lateral
// distance and V follows the arc, so the paint and tyre grooves bend with it.
function ribbon(track) {
  const pos=[], uv=[], indices=[],columns=19
  for (let i=0;i<=track.points.length;i++) {
    const m = i*track.step
    for(let j=0;j<columns;j++){
      const x = (2*j/(columns-1)-1)*(HALF_WIDTH+.08)
      const p = track.at(m,x)
      pos.push(p.x,-p.z,0)
      uv.push(x,m)
    }
    if(i)for(let j=1;j<columns;j++){
      const k=i*columns+j
      indices.push(k-columns-1,k-columns,k-1,k-1,k-columns,k)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  // The same pressure field deforms the surface and drives fracture of the
  // paint, aggregate and water film. No additional texture unit is needed.
  geo.setAttribute('pressure',new T.BufferAttribute(new Uint8Array(pos.length/3),1,true).setUsage(T.DynamicDrawUsage))
  geo.attributes.position.setUsage(T.DynamicDrawUsage)
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function makeRoad(scene,track,maps,weather=new Conditions(),mist=null) {
  const clipBias=.001
  const road = new Reflector(ribbon(track), {textureWidth:768,textureHeight:432,multisample:0,clipBias})
  road.rotation.x = -Math.PI/2
  road.receiveShadow = true
  road.renderOrder = -1
  // Temporal subpixel offsets belong to the primary view only. A stable
  // virtual camera keeps cables, window bars and illuminated signs from
  // oscillating between mirror pixels when the driver is stationary.
  const reflect=road.onBeforeRender
  const focalScale={value:1},pursuitView={value:false}
  const mirrorDepthParams={value:new T.Vector2(0,.5*clipBias)}
  road.onBeforeRender=function(renderer,scene,camera){
    pursuitView.value=camera.userData?.pursuitView===true
    if(pursuitView.value)return
    const p=camera.projectionMatrix.elements
    focalScale.value=.5*Math.abs(p[5])
    const x=p[8],y=p[9]
    p[8]=p[9]=0
    try{reflect.call(this,renderer,scene,camera)}
    finally{p[8]=x;p[9]=y}
    // The mirror's projection clips at y=0. Its last column already
    // contains the reflected eye height times the oblique plane scale.
    mirrorDepthParams.value.x=-2/Math.min(-.0001,this.camera.projectionMatrix.elements[14])
  }
  const mirror = road.getRenderTarget()
  mirror.depthTexture=new T.DepthTexture(mirror.width,mirror.height,T.UnsignedIntType)
  mirror.texture.generateMipmaps = true
  mirror.texture.minFilter = T.LinearMipmapLinearFilter
  const {textureMatrix,tDiffuse} = road.material.uniforms
  const pose = new T.Vector4()
  const stamp=new T.Vector4(),threat=new T.Vector4()
  const pads=[new T.Vector4(),new T.Vector4()],load=new T.Vector2()
  const chassis=new T.Vector2(),tailPose=new T.Vector2(),groundMap={value:null}
  const partnerPose=new T.Vector4(),partnerState=new T.Vector2()
  const brake = {value:0},clock={value:0}
  road.material = new T.MeshStandardMaterial({
    map:maps.asphalt, normalMap:maps.normal, normalScale:new T.Vector2(.37,.37),
    roughnessMap:maps.roughness, roughness:.62, envMapIntensity:.12
  })
  for(const t of [maps.asphalt,maps.roughness,maps.normal]) t.repeat.setScalar(1/5.1)
  road.material.onBeforeCompile = shader=>{
    Object.assign(shader.uniforms,{
      pursuitView,mirrorDepthParams,mirrorDepth:{value:mirror.depthTexture},
      textureMatrix,mirrorTex:tDiffuse,oldTar:{value:maps.cracks},pose:{value:pose},brake,clock,focalScale,
      climate:weather.uniform,
      stamp:{value:stamp},threat:{value:threat},pads:{value:pads},padLoad:{value:load},
      chassis:{value:chassis},tailPose:{value:tailPose},groundMap,
      plumeShadow:{value:mist?.shadow.texture??null},
      mistOrigin:mist?.uniforms.mistOrigin??{value:new T.Vector3()},
      mistActive:mist?.uniforms.mistActive??{value:false},
      partnerPose:{value:partnerPose},partnerState:{value:partnerState},
    })
    shader.vertexShader = `
      attribute float pressure;
      uniform mat4 textureMatrix;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
      varying float crush;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      crush=pressure;
      projMirror = textureMatrix * vec4(position.xy,0.,1.);
      lane = uv;
      roadXZ = vec2(position.x,-position.y);
    `)
    shader.fragmentShader = `
      uniform sampler2D mirrorTex,mirrorDepth;
      uniform vec2 mirrorDepthParams;
      uniform sampler2D oldTar,plumeShadow;
      uniform bool mistActive,pursuitView;
      uniform vec3 mistOrigin;
      uniform vec4 pose;
      uniform vec4 stamp,threat;
      uniform vec2 tailPose,chassis;
      uniform sampler2D groundMap;
      ${contactUV}
      uniform vec4 pads[2];
      uniform vec2 padLoad;
      float footprintShade(vec2 world,vec4 pad,float side,float load){
        vec2 offset=world-pad.xy;
        if(load<=0.||dot(offset,offset)>620.)return 1.;
        vec2 p=vec2(dot(offset,pad.zw*vec2(1.,-1.))*side,-dot(offset,pad.wz));
        float d=20.;
        ${treadGLSL}
        float penumbra=1.-smoothstep(.54,2.18-.76*load,d);
        return 1.-load*(.52*penumbra+.35*(1.-smoothstep(.76,1.08,d)));
      }
      vec3 strikeZone(vec3 light,vec2 world,float grit,float water){
        if(threat.x==0.)return light;
        vec2 axis=stamp.zw;
        vec2 delta=world-stamp.xy;
        vec2 p=vec2(dot(delta,axis*vec2(1.,-1.))*threat.x,-dot(delta,axis.yx));
        float d=20.;
        ${treadGLSL}
        float u=threat.y,age=threat.z;
        float aa=max(.008,fwidth(d)*.66);
        float insole=1.-smoothstep(1.-aa,1.+aa,d);
        float ring=1.-smoothstep(.018,.034+aa,abs(1.-d));
        if(padLoad.x+padLoad.y==0.)light*=1.-.7*insole*smoothstep(-.61,.026,age)*(1.-smoothstep(.28,.76,age));
        float rise=smoothstep(0.,.087,u)*(1.-smoothstep(-.09,.035,age));
        // One contracting perimeter, a wash inside the sole and fine
        // diagonal hatch marks. Filter each against its projected width.
        float line=p.x*.38+p.y*.338;
        float stripe=smoothstep(.65,.96,cos(6.283185*line))*(1.-smoothstep(.21,.56,fwidth(line)));
        float r=abs(d-(1.+.39*(1.-u)));
        vec3 heat=vec3(1.,.115+.167*(1.-u),.022);
        light=mix(light,light*vec3(.86,.48,.36),rise*insole);
        light+=heat*(.53+.58*grit)*rise*((.21+.31*u+.26*stripe)*insole+
          2.17*ring+.81*(1.-smoothstep(.009,.032+aa,r))+.17*exp(-5.*abs(d-1.)));
        float edge=abs(length(p*vec2(1.,.94))-9.8-max(age,0.)*28.);
        float ripple=smoothstep(-.018,.045,age)*(1.-smoothstep(.07,.76,age));
        light+=vec3(.77,.86,.94)*ripple*(.32+water)*grit*(1.-smoothstep(.13,.93,edge));
        return light;
      }
      uniform vec4 partnerPose;
      uniform vec2 partnerState;
      uniform float brake,clock,focalScale;
      uniform vec4 climate;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
      varying float crush;
      // Integrate the wet layer over the ray footprint independently of the
      // albedo. The small stones need much less filtering than their glints.
      // The regularisation radius is in metres, not screen-space pixels.
      vec4 filmSample(sampler2D surface,vec2 uv,vec2 repeats,float width){
        vec2 x=dFdx(uv),y=dFdy(uv);
        float a=length(x/repeats),b=length(y/repeats);
        return textureGrad(surface,uv,x*sqrt(2.56+width*width/max(a*a,1.e-9)),
          y*sqrt(2.56+width*width/max(b*b,1.e-9)));
      }
      float sunThroughSmoke(){
        if(!mistActive||climate.w<.001)return 1.;
        vec2 uv=(roadXZ-mistOrigin.xz+vec2(16.,0.))/48.;
        vec2 d=.5-abs(uv-.5);
        float edge=min(d.x,d.y);
        if(edge<=0.)return 1.;
        float tau=textureLod(plumeShadow,uv,0.).r*(255./48.);
        return mix(1.,exp(-tau),smoothstep(0.,.048,edge));
      }
      float stripe(float d, float width, float pixel) {
        // Difference of two integrated edges. In the distance a narrow
        // marking loses contrast in proportion to its projected area.
        return smoothstep(-pixel,pixel,d+width)-smoothstep(-pixel,pixel,d-width);
      }
      float repeatPaint(float s,float pitch,float halfWidth,float pixel){
        float d=mod(s+pitch*.5,pitch)-pitch*.5;
        float c=stripe(d,halfWidth,pixel);
        return mix(c,2.*halfWidth/pitch,smoothstep(.18,.4,pixel/pitch));
      }
      float directionArrow(float v,float across,float px,float pv){
        float along=v-(${arrowStation});
        float stem=stripe(across,.163,px)*stripe(along+.28,2.39,pv);
        float delta=along+across*2.06;
        float head=stripe(delta-2.142,.613,pv+2.06*px)*stripe(across,.924,px);
        return max(head,stem)*(1.-smoothstep(.58,2.,pv));
      }
      vec3 footprint(vec3 lit,vec4 frame,float stopping){
        vec2 delta=roadXZ-frame.xy;
        vec2 local=vec2(dot(delta,frame.zw),dot(delta,vec2(-frame.w,frame.z)));
        // Sample the baked solid angle of the actual wheels and floorpan.
        // Fade only at the outermost texels to hide the receiver boundary.
        vec2 uv=footprintUV(local);
        float access=texture2D(groundMap,uv).r;
        float edge=max(abs(uv.x-.5),abs(uv.y-.5));
        lit*=mix(.018+.982*access*access,1.,smoothstep(.411,.5,edge));
        vec2 rear=vec2((abs(local.x)-tailPose.x)*1.7,(local.y-tailPose.y-.348)*.68);
        lit+=vec3(.156,.001,.0003)*exp(-dot(rear,rear)*1.8)*(.45+stopping);
        return lit;
      }
      // Intersect the lamp-to-asphalt segment with the other car's lower
      // body in local coordinates. Rays passing under the sill remain lit.
      float beamVisibility(vec3 lamp){
        if(partnerState.x<.5)return 1.;
        vec3 origin=cameraPosition+transpose(mat3(viewMatrix))*lamp;
        vec2 a=origin.xz-pose.xy,b=origin.xz-partnerPose.xy;
        vec4 frame=dot(a,a)<dot(b,b)?partnerPose:pose;
        vec2 ref=origin.xz-frame.xy;
        vec3 d=vec3(roadXZ.x-origin.x,-origin.y,roadXZ.y-origin.z);
        mat2 turn=mat2(frame.z,-frame.w,frame.w,frame.z);
        vec2 start=turn*ref;
        vec3 p=vec3(start.x,origin.y-.455,start.y);
        d.xz=turn*d.xz;
        vec3 inv=(2.*step(vec3(0.),d)-1.)/max(abs(d),vec3(.00001));
        vec3 extent=vec3(chassis.x,.37,chassis.y);
        vec3 A=(-extent-p)*inv,B=(extent-p)*inv;
        vec3 lo=min(A,B),hi=max(A,B);
        float enter=max(0.,max(max(lo.x,lo.y),lo.z));
        float leave=min(1.,min(min(hi.x,hi.y),hi.z));
        return 1.-.98*smoothstep(.0,.245,(leave-enter)*length(d));
      }
      vec3 scatter(vec2 p){
        vec3 j=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        j+=dot(j,j.yzx+33.33);
        return fract((j.xxy+j.yzz)*j.zyx);
      }
      // Closest two fragments in a displaced Voronoi field. The gap
      // narrows with distance to keep the split paint stable in motion.
      float crackField(vec2 uv,float width){
        vec2 f=fract(uv),cell=floor(uv),pair=vec2(5.);
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec2 g=vec2(i,j);
          vec2 h=g+.13+.74*scatter(cell+g).xy-f;
          float d=dot(h,h);
          pair=vec2(min(pair.x,d),min(pair.y,max(d,pair.x)));
        }
        return 1.-smoothstep(.006,.036+width,sqrt(pair.y)-sqrt(pair.x));
      }
      // A tapered travelling ring, zero at the cell boundary. Two independent
      // sets of impacts avoid lockstep repeated circles when standing still.
      vec2 ring(vec2 p,float t){
        vec3 seed=scatter(floor(p));
        vec2 d=fract(p)-.5-(seed.xy-.5)*.33;
        float age=fract(t+seed.z);
        float radius=length(d);
        float dh=radius-age*.316;
        float wave=cos(dh*119.)*exp(-abs(dh)*32.)*(1.-age);
        return d/max(.001,radius)*wave*smoothstep(0.,.095,age);
      }
    `+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float v=lane.y;
      float x=abs(lane.x);
      float pixel=max(.002,fwidth(lane.x)*.67);
      float gauge=max(.004,fwidth(v)*.66);
      float closeRange=1.-smoothstep(.11,.62,gauge);
      vec3 cracked = texture2D(oldTar,roadXZ*.112).rgb;
      float groundRange=length(vViewPosition);
      float radius=.009+.037*smoothstep(3.,23.,groundRange);
      vec3 filmAggregate=filmSample(oldTar,roadXZ*.112,vec2(.112),radius).rgb;
      float wear = filmSample(map,roadXZ*vec2(.07,.13),vec2(.07,.13),radius).g;
      float big = filmSample(oldTar,roadXZ*.031,vec2(.031),radius).g;
      float grit = filmSample(roughnessMap,vRoughnessMapUv,vec2(1./5.1),radius).g;
      float shed=(1.-smoothstep(${LIGHT.hall.side-1},${LIGHT.hall.side},abs(roadXZ.x)))*
        smoothstep(${LIGHT.hall.lo}.,${LIGHT.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${LIGHT.hall.hi-3}.,${LIGHT.hall.hi}.,roadXZ.y));
      float rain=climate.y*(1.-shed);
      float damp=climate.z-.113*shed;
      float rut=abs(mod(lane.x+2.95,5.9)-2.95);
      float wornTracks=1.-smoothstep(.086,.36,abs(rut-${axle.halfTrack}));
      // Long aggregate changes and wheel-polished bands change how a film
      // of water catches the light. Keep the shape fixed in road space.
      float polish=filmSample(oldTar,lane*vec2(.079,.011),vec2(.079,.011),radius).g;
      float pathPressure=smoothstep(.047,.178,polish);
      float dampStrip=smoothstep(.17,.64,abs(rut-${axle.halfTrack}))-.41;
      float patchU=lane.x+.27*sin(v*.073)+.086*sin(v*.339);
      float lanePatch=repeatPaint(patchU-1.83,7.59,1.11,pixel);
      float laneLength=repeatPaint(v+2.37*lane.x,81.4,4.05,gauge+pixel*2.37);
      float asphaltPatch=lanePatch*laneLength*closeRange;
      float repaired=sin(v*.39+lane.x*.9)*.15+.043*sin(3.32*v-lane.x)+.096*(cracked.g-.15);
      float tarCoat=repeatPaint(patchU+repaired-2.92,7.59,.031,pixel+.086*gauge);
      tarCoat*=smoothstep(.061,.135,polish)*(1.-smoothstep(.05,.31,gauge));
      float tide=filmSample(oldTar,roadXZ*vec2(.046,.037)+.219,vec2(.046,.037),radius).b;
      float basin=wear*.32+big*1.15+tide*.62-filmAggregate.r*.48+.024*wornTracks
        +.045*(pathPressure-.5)-.027*asphaltPatch-.022*dampStrip;
      float flood=basin+(damp-.81)*.38;
      float lip=.046+.035*smoothstep(.021,.33,gauge);
      float water=smoothstep(.227-lip,.227+lip,flood);
      vec2 splash=vec2(0.);
      if(rain>.005){
        vec2 impacts=ring(roadXZ*1.78,clock*1.43)+ring(roadXZ.yx*2.21+.27,clock*1.89).yx;
        splash=rain*impacts*(1.-smoothstep(6.,26.,length(vViewPosition)));
      }
      // Three lanes, ribbed shoulder, broken enamel, expansion strips.
      float dash=repeatPaint(v-.05,11.,2.05,gauge);
      float paint=max(stripe(x-8.82,.095,pixel),stripe(x-2.95,.084,pixel)*dash);
      float guide=directionArrow(v,rut,pixel,gauge)*(1.-smoothstep(7.11,8.,x));
      float eye=repeatPaint(v-3.22,22.,.066,gauge)*stripe(x-2.95,.061,pixel)*closeRange;
      float baseEye=repeatPaint(v-3.22,22.,.103,gauge)*stripe(x-2.95,.092,pixel)*closeRange;
      // The front splitter stops just short of the white line. Two rows
      // of worn timing checks are filtered with the same footprint as the
      // lane paint, including at grazing angles on the approach.
      float grid=v-${GRID.toFixed(1)};
      float timing=grid-${(body.halfLength+.2025).toFixed(3)};
      float front=stripe(timing,.168,gauge);
      float checker=repeatPaint(lane.x+.15,.6,.15,pixel);
      float flag=checker*stripe(timing-.365,.15,gauge)+(1.-checker)*stripe(timing-.665,.15,gauge);
      front=max(front,.93*flag);
      float boxEdge=stripe(rut-1.25,.061,pixel)*stripe(grid,2.15,gauge);
      float boxTop=stripe(grid-2.15,.061,gauge)*stripe(rut,1.31,pixel);
      paint=max(paint,max(max(boxEdge,boxTop),front)*(1.-smoothstep(8.55,8.64,x)));
      float border = stripe(x-9.22,.065,pixel);
      float rumble=stripe(x-9.84,.51,pixel)*repeatPaint(v+.75,3.,.75,gauge);
      float join=repeatPaint(v-17.5,49.,.048,gauge);
      float steelEdge=repeatPaint(v-17.5,49.,.131,gauge)-repeatPaint(v-17.5,49.,.073,gauge);
      float groove = .96*wornTracks;
      float arc = .9*sin(v*.091)+2.65*sin(v*.035);
      float rubber=stripe(abs(lane.x-arc)-${axle.halfTrack},.138,pixel+.056);
      float driftDistance=length((roadXZ-vec2(1.53,151.83))*vec2(1.,.87));
      float scuff=stripe(abs(driftDistance-5.47)-${axle.halfTrack},.149,.045+pixel)*
        smoothstep(.01,.17,big+wear*.74)*(1.-smoothstep(.06,.31,gauge));
      // Bolted slot drains with inset metal frames along the shoulder.
      float drainZ=mod(v+sign(lane.x)*3.33,18.72)-9.36;
      vec2 channel=abs(vec2(x-9.52,drainZ));
      float rim=stripe(channel.x,.247,pixel)*stripe(channel.y,.583,gauge);
      float inset=stripe(channel.x,.206,pixel)*stripe(channel.y,.544,gauge);
      float slots=stripe(mod(drainZ+.045,.09)-.045,.029,min(.041,gauge))*
        (1.-stripe(channel.x,.019,pixel))*(1.-smoothstep(.025,.082,gauge));
      float bolt=(1.-smoothstep(.013,.021+pixel,length(channel-vec2(.224,.557))))*closeRange;
      diffuseColor.rgb *= (.225 + min(1.,cracked.r*4.)*.38 + big*.3)
        *(1.16-.31*damp-.29*water)
        *(1.-.3*groove-.46*rubber*smoothstep(.1,.65,sin(v*.063)))*(1.-.39*scuff)
        *(1.-.28*asphaltPatch-.45*tarCoat)*(.91+.17*pathPressure);
      float chips = smoothstep(.015,.18,cracked.g+diffuseColor.g*.54);
      paint=max(paint,guide*(.45+.54*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.65,.62),paint*(.26+.74*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.31,.04),border*chips);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.057,.016),rumble*.8*chips);
      diffuseColor.rgb*=1.-.64*join;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.112,.124,.134),steelEdge*.89);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.052,.051,.049),baseEye);
      vec3 grate=mix(vec3(.142,.101,.073),vec3(.048,.054,.067),grit)+vec3(.18)*bolt;
      diffuseColor.rgb=mix(diffuseColor.rgb,grate,rim)*(1.-.94*inset*slots);
      // Water runs into the expansion seal and into low ground by the curb.
      water=max(water,join*.82)*(1.-rim);
      float curbAO = 1.-.84*smoothstep(9.48,10.54,x);
      float broken=0.;
      if(crush>.015){
        float amount=smoothstep(.04,.66,crush+(cracked.g-.5)*.23);
        vec2 uv=roadXZ*.704+(filmAggregate.bg-.5)*.088;
        float seam=crackField(uv,min(.24,(pixel+gauge)*.44))*closeRange;
        float rim=1.-smoothstep(.0,.23,abs(crush-.43));
        float gravel=smoothstep(.19,.81,cracked.r+.54*grit-.37);
        vec3 stone=vec3(.037,.035,.036)+gravel*vec3(.098,.083,.075);
        broken=amount*(.77+.23*gravel);
        diffuseColor.rgb=mix(diffuseColor.rgb,stone,.87*broken);
        diffuseColor.rgb*=1.-amount*seam*.9-.35*rim;
        diffuseColor.rgb=max(diffuseColor.rgb,vec3(.002));
        water*=1.-.74*broken;
      }
      diffuseColor.rgb *= curbAO;
    `).replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=clamp(.605+1.58*(grit-.925)-.121*damp-.291*water+paint*.19
        +.091*asphaltPatch-.117*tarCoat+(1.-water)*(.053*dampStrip-.038*pathPressure),.177,.89);
      roughnessFactor=mix(roughnessFactor,.331,steelEdge);
      roughnessFactor=mix(roughnessFactor,.316+.54*inset*slots,rim);
      roughnessFactor=mix(roughnessFactor,.91,broken);
    `).replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      metalnessFactor+=max(.66*rim*(1.-slots*inset),.67*steelEdge);
    `).replace('#include <normal_fragment_maps>',`
      vec3 roadPlanar=normal;
      vec3 aggregate=filmSample(normalMap,vNormalMapUv,vec2(1./5.1),radius).xyz*2.-1.;
      normal=normalize(tbn*vec3(aggregate.xy*normalScale*(1.+2.1*broken),aggregate.z));
      vec3 disturbance=mat3(viewMatrix)*vec3(splash.x,0.,splash.y);
      normal=normalize(mix(normal,roadPlanar,max(water*.89,.61*steelEdge))+disturbance*.068);
      // Include unresolved slope energy. A derivative of the post-filter
      // normal alternates between different pairs of samples as the road
      // moves across a GPU's 2 x 2 fragment groups.
      float unresolved=clamp(1.-dot(aggregate,aggregate),0.,1.);
      float variance=.00037+.018*unresolved*(1.-water*.82);
      roughnessFactor=sqrt(sqrt(pow4(roughnessFactor)+variance));
    `).replace('#include <opaque_fragment>',`
      vec2 q = projMirror.xy/projMirror.w;
      if(!pursuitView){
      vec3 layerNormal=normalize(mix(roadPlanar,normal,.42));
      float grazing = 1.-clamp(dot(layerNormal,normalize(vViewPosition)),0.,1.);
      vec2 grain = aggregate.xy*.5;
      vec2 waves = filmSample(normalMap,roadXZ*.083,vec2(.083),radius).rg-.5;
      float distanceFade=1.-.81*smoothstep(6.,41.,length(vViewPosition));
      vec2 wobble=(grain*.047+waves*.023)*vec2(.39,1.)*(1.-water*.78)*distanceFade;
      wobble+=splash*vec2(.003,.006);
      vec2 texel=1./vec2(textureSize(mirrorTex,0));
      vec2 lookup=q+wobble;
      vec2 dx=dFdx(q)/texel,dy=dFdy(q)/texel;
      float footprintMip=.5*log2(max(1.,.32*max(dot(dx,dx),dot(dy,dy))));
      // A rough puddle scatters a given angular width even when the render
      // target doubles in height. Retain a 1.34-level floor for small mirrors.
      float angular=clamp(log2(focalScale/(texel.y*346.)),0.,2.17);
      float blur=clamp(max(roughnessFactor*5.57+.32+angular,footprintMip),1.34+angular,3.9+angular);
      vec2 elongate=vec2(0.,texel.y*exp2(blur)*.86);
      vec3 reflected=.48*textureLod(mirrorTex,lookup,blur).rgb+
        .26*(textureLod(mirrorTex,lookup-elongate,blur).rgb+textureLod(mirrorTex,lookup+elongate,blur).rgb);
      reflected/=1.+.115*max(max(reflected.r,reflected.g),reflected.b);
      float fresnel = .049+.87*pow(grazing,3.64);
      float gloss = clamp((.16+.255*damp+water*.51)*(1.-paint*.37),.1,.98)*(1.-.935*slots*inset);
      outgoingLight = mix(outgoingLight,reflected*curbAO,fresnel*gloss*(1.-.89*broken));
      }
      // Recessed studs return more incident light at night. No additional
      // subpixel geometry or unfiltered self-illuminated fragment.
      outgoingLight+=vec3(.73,.705,.546)*eye*(.24+.63*climate.x);
      // The sprung body casts a diffuse footprint and four tight contacts.
      outgoingLight=footprint(outgoingLight,pose,brake);
      if(partnerState.x>.5)outgoingLight=footprint(outgoingLight,partnerPose,partnerState.y);
      outgoingLight*=footprintShade(roadXZ,pads[0],-1.,padLoad.x)*footprintShade(roadXZ,pads[1],1.,padLoad.y);
      outgoingLight=strikeZone(outgoingLight,roadXZ,filmAggregate.g,water);
      #include <opaque_fragment>
      // Given mirror depth d, alpha is 1 - W(road) / W(reflected object).
      // It encodes parallax directly, bounded even at the horizon. Leave
      // alpha = 1 for opaque objects and the conventional fallback.
      if(!pursuitView){
        float d=texture2D(mirrorDepth,q).r-mirrorDepthParams.y;
        gl_FragColor.a=clamp(d*projMirror.w*mirrorDepthParams.x,0.,.986);
      }
    `)
  }
  scene.add(road)
  return {road,mirror,update(car,input,time=0,tandem,hunt=null,contactMap=null){
    for(let i=0;i<2;i++){
      const foot=hunt?.feet?.[i]
      load.setComponent(i,foot?1-T.MathUtils.smoothstep(Math.abs(foot.y),.7,14):0)
      if(!foot)continue
      const c=Math.cos(foot.heading),s=Math.sin(foot.heading)
      pads[i].set(foot.x-toeReach*s,foot.z-toeReach*c,c,s)
    }
    const goal=hunt?.target
    if(goal){
      const dt=hunt.time-goal.hit
      stamp.set(goal.x,goal.z,goal.c,goal.s)
      threat.set(goal.side,T.MathUtils.clamp(1+dt/goal.lead,0,1),dt,0)
    }else threat.x=0
    const size=car.spec?.body??body,rear=(car.spec?.lights??lights).rear
    groundMap.value=contactMap
    chassis.set(size.halfWidth,size.halfLength)
    tailPose.set(rear[0],rear[2])
    clock.value=time
    pose.set(car.x,car.z,Math.cos(car.heading),-Math.sin(car.heading))
    brake.value=stopLamp(car,input)
    partnerState.x=tandem?.active?1:0
    if(tandem?.active){
      const other=tandem.car
      partnerPose.set(other.x,other.z,Math.cos(other.heading),-Math.sin(other.heading))
      partnerState.y=stopLamp(other,tandem.input)
    }
  }}
}
