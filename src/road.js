import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { HALF_WIDTH } from './track.js'
import { Conditions } from './conditions.js'
import { LIGHT } from './bake-layout.js'

// The reflector's local XY plane becomes the XZ driving surface. U is lateral
// distance and V follows the arc, so the paint and tyre grooves bend with it.
function ribbon(track) {
  const pos=[], uv=[], indices=[]
  for (let i=0;i<=track.points.length;i++) {
    const m = i*track.step
    for(const side of [-1,1]){
      const x = side*(HALF_WIDTH+.08)
      const p = track.at(m,x)
      pos.push(p.x,-p.z,0)
      uv.push(x,m)
    }
    const k=2*i
    if (i) indices.push(k-2,k-1,k,k,k-1,k+1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function makeRoad(scene,track,maps,weather=new Conditions()) {
  const road = new Reflector(ribbon(track), {textureWidth:768,textureHeight:432,multisample:0,clipBias:.001})
  road.rotation.x = -Math.PI/2
  road.receiveShadow = true
  road.renderOrder = -1
  // Temporal subpixel offsets belong to the primary view only. A stable
  // virtual camera keeps cables, window bars and illuminated signs from
  // oscillating between mirror pixels when the driver is stationary.
  const reflect=road.onBeforeRender
  road.onBeforeRender=function(renderer,scene,camera){
    const p=camera.projectionMatrix.elements
    const x=p[8],y=p[9]
    p[8]=p[9]=0
    try{reflect.call(this,renderer,scene,camera)}
    finally{p[8]=x;p[9]=y}
  }
  const mirror = road.getRenderTarget()
  mirror.texture.generateMipmaps = true
  mirror.texture.minFilter = T.LinearMipmapLinearFilter
  const {textureMatrix,tDiffuse} = road.material.uniforms
  const pose = new T.Vector4()
  const partnerPose=new T.Vector4(),partnerState=new T.Vector2()
  const brake = {value:0},clock={value:0}
  road.material = new T.MeshStandardMaterial({
    map:maps.asphalt, normalMap:maps.normal, normalScale:new T.Vector2(.37,.37),
    roughnessMap:maps.roughness, roughness:.62, envMapIntensity:.12
  })
  for(const t of [maps.asphalt,maps.roughness,maps.normal]) t.repeat.setScalar(1/5.1)
  road.material.onBeforeCompile = shader=>{
    Object.assign(shader.uniforms,{
      textureMatrix,mirrorTex:tDiffuse,oldTar:{value:maps.cracks},pose:{value:pose},brake,clock,
      climate:weather.uniform,
      partnerPose:{value:partnerPose},partnerState:{value:partnerState},
    })
    shader.vertexShader = `
      uniform mat4 textureMatrix;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      projMirror = textureMatrix * vec4(position,1.);
      lane = uv;
      roadXZ = vec2(position.x,-position.y);
    `)
    shader.fragmentShader = `
      uniform sampler2D mirrorTex;
      uniform sampler2D oldTar;
      uniform vec4 pose;
      uniform vec4 partnerPose;
      uniform vec2 partnerState;
      uniform float brake,clock;
      uniform vec4 climate;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
      float stripe(float d, float width, float pixel) {
        return 1.-smoothstep(width-pixel,width+pixel,abs(d));
      }
      vec3 footprint(vec3 lit,vec4 frame,float stopping){
        vec2 delta=roadXZ-frame.xy;
        vec2 local=vec2(dot(delta,frame.zw),dot(delta,vec2(-frame.w,frame.z)));
        float d=length(vec2(max(abs(local.x)-.53,0.),max(abs(local.y)-1.32,0.)));
        vec2 patchOffset=vec2((abs(local.x)-.7103)*.87,abs(local.y+.031)-1.1945);
        float contact=smoothstep(.08,.267,length(patchOffset));
        lit*=(.128+.872*smoothstep(.07,.77,d))*(.042+.958*contact);
        vec2 rear=vec2((abs(local.x)-.5)*1.7,(local.y-2.3)*.68);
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
        vec3 p=vec3(start.x,origin.y-.54,start.y);
        d.xz=turn*d.xz;
        vec3 inv=(2.*step(vec3(0.),d)-1.)/max(abs(d),vec3(.00001));
        vec3 extent=vec3(.838,.392,2.03);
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
      float pixel=clamp(fwidth(lane.x)*.6,.002,.15);
      vec3 cracked = texture2D(oldTar,roadXZ*.112).rgb;
      float wear = texture2D(map,roadXZ*vec2(.07,.13)).g;
      float big = texture2D(oldTar, roadXZ*.031).g;
      float grit = texture2D(roughnessMap,vRoughnessMapUv).g;
      float shed=(1.-smoothstep(${LIGHT.hall.side-1},${LIGHT.hall.side},abs(roadXZ.x)))*
        smoothstep(${LIGHT.hall.lo}.,${LIGHT.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${LIGHT.hall.hi-3}.,${LIGHT.hall.hi}.,roadXZ.y));
      float rain=climate.y*(1.-shed);
      float damp=climate.z-.113*shed;
      float rut=abs(mod(lane.x+2.95,5.9)-2.95);
      float wornTracks=1.-smoothstep(.086,.36,abs(rut-.78));
      float tide=texture2D(oldTar,roadXZ*vec2(.046,.037)+.219).b;
      float basin=wear*.32+big*1.15+tide*.62-cracked.r*.48+.024*wornTracks;
      float flood=basin+(damp-.81)*.38;
      float lip=.037+min(.068,fwidth(flood)*.63);
      float water=smoothstep(.227-lip,.227+lip,flood);
      vec2 splash=vec2(0.);
      if(rain>.005){
        vec2 impacts=ring(roadXZ*1.78,clock*1.43)+ring(roadXZ.yx*2.21+.27,clock*1.89).yx;
        splash=rain*impacts*(1.-smoothstep(6.,26.,length(vViewPosition)));
      }
      // Three lanes, ribbed shoulder, broken enamel, expansion strips.
      float paint = max(stripe(x-8.82,.095,pixel),
        stripe(x-2.95,.084,pixel)*(1.-smoothstep(4.,4.12,mod(v+2.,11.))));
      // Old timing paint has been ground into the aggregate by launches.
      float gauge=clamp(fwidth(v)*.55,.004,.24);
      float front=stripe(v-2.68,.168,gauge);
      float boxEdge=stripe(rut-1.25,.061,pixel)*(1.-smoothstep(1.35,1.44,abs(v-.85)));
      float boxTop=stripe(v-2.22,.061,gauge)*(1.-smoothstep(1.23,1.28,rut));
      paint=max(paint,max(max(boxEdge,boxTop),front)*(1.-smoothstep(8.55,8.64,x)));
      float border = stripe(x-9.22,.065,pixel);
      float rumble = stripe(x-9.84,.51,pixel)*smoothstep(-.09,.09,-sin(v*2.094395));
      float join = stripe(mod(v+7.,49.)-24.5,.048,max(pixel,.006));
      float groove = .96*wornTracks;
      float arc = .9*sin(v*.091)+2.65*sin(v*.035);
      float rubber = stripe(abs(lane.x-arc)-.715,.095,.055);
      float driftDistance=length((roadXZ-vec2(1.53,151.83))*vec2(1.,.87));
      float scuff=stripe(abs(driftDistance-5.47)-.71,.113,.045+pixel)*
        smoothstep(.01,.17,big+wear*.74)*(1.-smoothstep(.06,.31,gauge));
      // Bolted slot drains with inset metal frames along the shoulder.
      float drainZ=mod(v+sign(lane.x)*3.33,18.72)-9.36;
      vec2 channel=abs(vec2(x-9.52,drainZ));
      float rim=stripe(channel.x,.247,pixel)*stripe(channel.y,.583,gauge);
      float inset=stripe(channel.x,.206,pixel)*stripe(channel.y,.544,gauge);
      float slots=stripe(mod(drainZ+.045,.09)-.045,.029,min(.041,gauge))*
        (1.-stripe(channel.x,.019,pixel))*(1.-smoothstep(.025,.082,gauge));
      float bolt=1.-smoothstep(.013,.021+pixel,length(channel-vec2(.224,.557)));
      diffuseColor.rgb *= (.225 + min(1.,cracked.r*4.)*.38 + big*.3)
        *(1.16-.31*damp-.29*water)
        *(1.-.3*groove-.46*rubber*smoothstep(.1,.65,sin(v*.063)))*(1.-.39*scuff);
      float chips = smoothstep(.015,.18,cracked.g+diffuseColor.g*.54);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.65,.62),paint*(.26+.74*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.31,.04),border*chips);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.057,.016),rumble*.8*chips);
      diffuseColor.rgb*=1.-.64*join;
      vec3 grate=mix(vec3(.142,.101,.073),vec3(.048,.054,.067),grit)+vec3(.18)*bolt;
      diffuseColor.rgb=mix(diffuseColor.rgb,grate,rim)*(1.-.94*inset*slots);
      // Water runs into the expansion seal and into low ground by the curb.
      water=max(water,join*.82)*(1.-rim);
      float curbAO = 1.-.84*smoothstep(9.48,10.54,x);
      diffuseColor.rgb *= curbAO;
    `).replace('#include <roughnessmap_fragment>',`
      float roughnessFactor = clamp(.585+1.2*(grit-.925)-.121*damp-.291*water+paint*.19,.169,.87);
      roughnessFactor=mix(roughnessFactor,.316+.54*inset*slots,rim);
    `).replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      metalnessFactor+=.66*rim*(1.-slots*inset);
    `).replace('#include <normal_fragment_maps>',`
      vec3 roadPlanar=normal;
      #include <normal_fragment_maps>
      vec3 disturbance=mat3(viewMatrix)*vec3(splash.x,0.,splash.y);
      normal=normalize(mix(normal,roadPlanar,water*.89)+disturbance*.068);
    `).replace('#include <opaque_fragment>',`
      vec2 q = projMirror.xy/projMirror.w;
      float grazing = 1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      vec2 grain = texture2D(normalMap,vNormalMapUv).rg-.5;
      vec2 waves = texture2D(normalMap,roadXZ*.083).rg-.5;
      float distanceFade=1.-.81*smoothstep(6.,41.,length(vViewPosition));
      vec2 wobble=(grain*.047+waves*.023)*vec2(.39,1.)*(1.-water*.78)*distanceFade;
      wobble+=splash*vec2(.003,.006);
      vec2 texel=1./vec2(textureSize(mirrorTex,0));
      vec2 lookup=q+wobble;
      vec2 dx=dFdx(lookup)/texel,dy=dFdy(lookup)/texel;
      float footprintMip=.5*log2(max(1.,.32*max(dot(dx,dx),dot(dy,dy))));
      float blur=clamp(max(roughnessFactor*5.45+.22,footprintMip),1.,3.9);
      vec2 elongate=vec2(0.,texel.y*exp2(blur)*.86);
      vec3 reflected=.48*textureLod(mirrorTex,lookup,blur).rgb+
        .26*(textureLod(mirrorTex,lookup-elongate,blur).rgb+textureLod(mirrorTex,lookup+elongate,blur).rgb);
      reflected/=1.+.115*max(max(reflected.r,reflected.g),reflected.b);
      float fresnel = .049+.87*pow(grazing,3.64);
      float gloss = clamp((.16+.255*damp+water*.51)*(1.-paint*.37),.1,.98)*(1.-.935*slots*inset);
      outgoingLight = mix(outgoingLight,reflected*curbAO,fresnel*gloss);
      // The sprung body casts a diffuse footprint and four tight contacts.
      outgoingLight=footprint(outgoingLight,pose,brake);
      if(partnerState.x>.5)outgoingLight=footprint(outgoingLight,partnerPose,partnerState.y);
      #include <opaque_fragment>
    `)
  }
  scene.add(road)
  return {road,mirror,update(car,input,time=0,tandem){
    clock.value=time
    pose.set(car.x,car.z,Math.cos(car.heading),-Math.sin(car.heading))
    brake.value = Math.max(input.handbrake,input.brake)
    partnerState.x=tandem?.active?1:0
    if(tandem?.active){
      const other=tandem.car
      partnerPose.set(other.x,other.z,Math.cos(other.heading),-Math.sin(other.heading))
      partnerState.y=Math.max(tandem.input.handbrake,tandem.input.brake)
    }
  }}
}
