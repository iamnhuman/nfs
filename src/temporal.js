import * as T from 'three'
import {body} from './gt500.js'

// Use the unjittered matrices for velocity. A stationary point should still
// map to its original pixel after a complete cycle of subpixel positions.
const offsets8=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]]
const offsets4=[[-2,-6],[6,-2],[-6,2],[2,6]]
export function jitterCamera(camera,width,height,frame,fine=true) {
  const offsets=fine?offsets8:offsets4
  const [x,y]=offsets[frame%offsets.length]
  const p=camera.projectionMatrix
  p.elements[8]+=x/(8*width)
  p.elements[9]+=y/(8*height)
  camera.projectionMatrixInverse.copy(p).invert()
  return frame+1<offsets.length
}

export function aaOptions(type,msaa){
  return ['Авто',...(type===T.HalfFloatType?['TAA']:[]),...(msaa?['MSAA']:[]),'FXAA','Выкл']
}
export function filterFor(mode,high,photo,options){
  if(photo)return high&&options.includes('MSAA')?'MSAA':'Выкл'
  if(options.includes(mode)&&mode!=='Авто')return mode
  // Spatial AA keeps the sample centre fixed, including on the distant
  // high-contrast skyline. Temporal reconstruction remains selectable.
  return high&&options.includes('MSAA')?'MSAA':'FXAA'
}

// A separate old-pose transform for each rigid body includes suspension,
// so the dashboard stays with the driver as the vehicle pitches and rolls.
export class BodyHistory{
  constructor(){
    this.frame=new T.Vector4(0,0,0,0)
    this.project=new T.Matrix4()
    this.previous=new T.Matrix4()
    this.inverse=new T.Matrix4()
    this.valid=false
  }
  update(world,previousVP){
    if(!world){
      this.valid=false
      this.frame.set(0,0,0,0)
      return
    }
    const m=world.elements
    const k=1/Math.hypot(m[0],m[2])
    this.frame.set(m[12],m[14],m[0]*k,m[2]*k)
    this.project.copy(previousVP)
    if(this.valid)this.project.multiply(this.previous).multiply(this.inverse.copy(world).invert())
    this.previous.copy(world)
    this.valid=true
  }
}

export const reprojection=/* glsl */`
  uniform mat4 viewToWorld,previousVP,bodyHistory,partnerHistory;
  uniform vec4 motor,companion,transit;
  uniform bool quayMoving;
  uniform highp sampler2D flowMap;
  bool onChassis(vec3 p,vec4 box){
    vec2 v=p.xz-box.xy;
    vec2 at=vec2(dot(v,box.zw),dot(v,vec2(-box.w,box.z)));
    return abs(at.x)<${body.halfWidth+.045} && abs(at.y)<${body.halfLength+.043};
  }
  vec4 unprojectPoint(vec2 uv,float d){
    vec4 w=viewToWorld*vec4(uv*2.-1.,2.*d-1.,1.);
    return w/w.w;
  }
  vec4 projectHistory(vec2 uv,vec4 w,float z,out bool moving){
    moving=true;
    if(w.y>.026 && w.y<1.26){
      if(onChassis(w.xyz,motor))return bodyHistory*w;
      if(dot(companion.zw,companion.zw)>.5 && onChassis(w.xyz,companion))return partnerHistory*w;
    }
    if(transit.w!=0.){
      vec3 q=abs(w.xyz-transit.xyz-vec3(0.,2.2,0.));
      if(q.x<29.55&&q.y<2.09&&q.z<1.52)return previousVP*(w+vec4(transit.w,0.,0.,0.));
    }
    if(quayMoving&&w.z< -210.&&w.x> -245.&&w.x<80.){
      vec4 flow=textureLod(flowMap,uv,0.);
      if(flow.w<0.&&abs(flow.w+z)<.02+.0014*z)
        return previousVP*(w+vec4(flow.xyz,0.));
    }
    moving=false;
    return previousVP*w;
  }
`

// History RGB is linear. HDR alpha stores signed view depth in metres.
// Hardware with only RGBA8 stores the road depth in a square-root code,
// reserving zero for everything else. Only the road reads history there.
// Work in a compressed luminance/chroma space for clipping. A bright specular
// highlight then has bounded influence on the range accepted next frame.
const resolveShader=/* glsl */`
  varying vec2 st;
  uniform sampler2D rawColor,lastColor,depthTex;
  uniform bool validHistory,wetOnly;
  uniform vec3 opticOrigin;
  uniform float filmMemory;
  uniform vec2 clip;
  ${reprojection}
  float historyDepth(float z,bool asphalt){
    #ifdef ROAD_DEPTH_8
      return asphalt?max(1./255.,sqrt(z/96.)):0.;
    #else
      return asphalt?-z:z;
    #endif
  }
  float readDepth(float alpha){
    #ifdef ROAD_DEPTH_8
      return -96.*alpha*alpha;
    #else
      return alpha;
    #endif
  }
  vec3 encodeLight(vec3 c){
    float y=dot(c,vec3(.25,.5,.25));
    return vec3(y,.5*(c.r-c.b),c.g-y)/(1.+y);
  }
  vec3 decodeLight(vec3 p){
    float a=p.x-p.z;
    return max(vec3(0.),vec3(a+p.y,p.x+p.z,a-p.y)/max(.0001,1.-p.x));
  }
  void main(){
    ivec2 cell=ivec2(gl_FragCoord.xy);
    ivec2 size=textureSize(rawColor,0);
    vec4 raw=texelFetch(rawColor,cell,0);
    vec3 c=max(raw.rgb,vec3(0.));
    float d=texelFetch(depthTex,cell,0).r;
    float z=clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
    vec4 world=unprojectPoint(st,d);
    bool asphalt=z<96.&&abs(world.y)<.0025+.0015*z;
    gl_FragColor=vec4(c,historyDepth(z,asphalt));
    if(!validHistory||(wetOnly&&!asphalt))return;
    bool moving=false;
    vec4 last;
    if(asphalt)last=previousVP*world;
    else last=projectHistory(st,world,z,moving);
    if(last.w<clip.x)return;
    vec2 uv=last.xy/last.w*.5+.5;
    vec2 halfTexel=.5/vec2(size);
    if(any(lessThan(uv,halfTexel))||any(greaterThan(uv,1.-halfTexel)))return;

    // Discard uncovered background and any stale foreground. Test each of
    // the four bilinear taps separately to avoid pulling red tail lights
    // into the roadway along the silhouette of a passing car.
    vec2 at=uv*vec2(size)-.5;
    ivec2 base=ivec2(floor(at));
    vec2 f=fract(at);
    float coverage=0.;
    vec3 previous=vec3(0.);
    float velocity=length((st-uv)*vec2(size));
    // A static subpixel wire alternates between the wire's and the sky's
    // depths. Keep a little coverage for these stationary silhouettes, but
    // only while both the current view and its projected position are still.
    float rest=moving?0.:.52*(1.-smoothstep(.07,.83,velocity));
    float tolerance=.012+last.w*(moving?.018:.027);
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){
      ivec2 tap=clamp(base+ivec2(i,j),ivec2(0),size-1);
      vec4 value=texelFetch(lastColor,tap,0);
      float oldDepth=readDepth(value.a);
      if((oldDepth<0.)!=asphalt)continue;
      float delta=abs(abs(oldDepth)-last.w);
      float confidence=1.-(1.-rest)*smoothstep(tolerance,2.2*tolerance,delta);
      float weight=(i==0?1.-f.x:f.x)*(j==0?1.-f.y:f.y)*confidence;
      coverage+=weight;
      previous+=encodeLight(value.rgb)*weight;
    }
    if(coverage<.02)return;
    previous/=coverage;
    vec3 center=encodeLight(c);
    vec3 lo=center,hi=center,sum=vec3(0.),square=vec3(0.);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      ivec2 tap=clamp(cell+ivec2(i,j),ivec2(0),size-1);
      vec3 value=encodeLight(max(vec3(0.),texelFetch(rawColor,tap,0).rgb));
      lo=min(lo,value);hi=max(hi,value);
      sum+=value;square+=value*value;
    }
    vec3 mean=sum/9.;
    vec3 sigma=sqrt(max(vec3(0.),square/9.-mean*mean));
    if(asphalt){
      // Sub-pixel glints can occupy just one frame. Integrate on the actual
      // road, permitting local variation but never a trailing reflected car.
      // Limit history by local contrast in compressed radiance space. Using
      // relative contrast keeps even dim, dusk reflections distinct.
      float detail=smoothstep(.005,.09,sigma.x/(mean.x+.002));
      vec3 band=1.36*sigma+vec3(.022,.012,.012)*(.1+.9*detail);
      vec3 bounded=clamp(previous,mean-band,mean+band);
      float mismatch=abs(previous.x-mean.x);
      float agreement=1.-smoothstep(.068,.38,mismatch);
      float blend=filmMemory*mix(.39,1.,agreement)*smoothstep(.16,.9,coverage);
      blend*=1.-.69*smoothstep(29.,108.,velocity);
      vec3 current=mix(center,mean,.17*smoothstep(.4,2.6,velocity));
      vec3 surface=mix(current,bounded,blend);
      // A low marker and an overhead lamp do not slide at the same
      // speed. The road carries the parallax fraction in its raw alpha.
      // Project the virtual hit homogeneously to avoid a division by
      // zero at infinity. Alpha 1 is reserved for opaque overlays.
      float parallax=raw.a>=.998?6./(max(.1,opticOrigin.y)+6.):raw.a;
      vec4 image=previousVP*vec4(world.xyz-opticOrigin*parallax,1.-parallax);
      vec2 mirrorUV=.5+.5*image.xy/max(image.w,.001);
      if(image.w>0.&&all(greaterThan(mirrorUV,halfTexel))&&all(lessThan(mirrorUV,1.-halfTexel))){
        vec2 pixel=mirrorUV*vec2(size)-.5,subpixel=fract(pixel);
        ivec2 tile=ivec2(floor(pixel));
        float area=0.;
        vec3 mirror=vec3(0.);
        for(int j=0;j<2;j++)for(int i=0;i<2;i++){
          ivec2 tap=clamp(tile+ivec2(i,j),ivec2(0),size-1);
          vec4 value=texelFetch(lastColor,tap,0);
          if(readDepth(value.a)>=0.)continue;
          float k=(i==0?1.-subpixel.x:subpixel.x)*(j==0?1.-subpixel.y:subpixel.y);
          area+=k;
          mirror+=encodeLight(value.rgb)*k;
        }
        mirror/=max(area,.001);
        float span=length((mirrorUV-uv)*vec2(size));
        float strength=smoothstep(.02,.145,max(surface.x,mirror.x));
        float trust=smoothstep(.025,.52,span)*smoothstep(.22,.95,area);
        // When a lamp goes out, the patch becomes smooth. Narrow both
        // luminance and chroma bounds to suppress a coloured afterimage.
        vec3 width=band+vec3(.194,.088,.073)*(.08+.92*detail);
        vec3 other=clamp(mirror,mean-width,mean+width);
        // If reflected motion predicts this pixel better than static road
        // motion, let the glint travel instead of dragging it over the paint.
        float advantage=smoothstep(.003,.027,mismatch-abs(mirror.x-mean.x));
        surface=mix(surface,mix(current,other,filmMemory),advantage*trust*.91);
        surface=mix(surface,other,filmMemory*strength*trust);
      }
      gl_FragColor=vec4(decodeLight(surface),historyDepth(z,true));
      return;
    }
    vec3 radius=1.48*sigma+vec3(.0017,.0011,.0011);
    vec3 history=clamp(previous,max(lo,mean-radius),min(hi,mean+radius));
    float mismatch=(1.-rest)*abs(previous.x-center.x);
    float stable=1.-smoothstep(.032,.32,mismatch);
    float weight=mix(.49,.86,stable)*smoothstep(.04,.86,coverage);
    weight*=1.-.61*smoothstep(2.,56.,velocity);
    weight*=1.-.56*smoothstep(.53,.93,center.x);
    gl_FragColor=vec4(decodeLight(mix(center,history,weight)),z);
  }
`

export function temporalResolve(surface,shared,raw,type=T.HalfFloatType){
  const u={rawColor:{value:raw},lastColor:{value:null},validHistory:{value:false},
    wetOnly:{value:false},filmMemory:{value:0}}
  for(const name of ['viewToWorld','previousVP','bodyHistory','partnerHistory','motor','companion','transit','flowMap','quayMoving','depthTex','clip','opticOrigin'])
    u[name]=shared[name]
  const define=type===T.UnsignedByteType?'#define ROAD_DEPTH_8\n':''
  const pass=surface('Temporal resolve',u,define+resolveShader)
  const buffers=[]
  let write=0
  return {
    resize(w,h,enabled,wetOnly=false){
      u.wetOnly.value=wetOnly
      if(!enabled){
        for(const rt of buffers)rt.dispose()
        buffers.length=0
      }else if(!buffers.length){
        for(let i=0;i<2;i++)buffers.push(new T.WebGLRenderTarget(w,h,{
          type,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
        }))
      }else for(const rt of buffers)rt.setSize(w,h)
      u.lastColor.value=null
      write=0
    },
    apply(renderer,ortho,valid,dt=1/60){
      if(!buffers.length)return raw
      const current=buffers[write]
      // Preserve at least a few samples at 30 Hz. Decay more rapidly
      // on a long stall. Cuts and timestamp discontinuities reset history.
      const step=Math.min(1/60,Math.max(dt,0))+Math.max(0,dt-1/30)
      u.filmMemory.value=Math.min(.87,Math.exp(-step*8.75))
      u.validHistory.value=valid
      u.lastColor.value=valid?buffers[1-write].texture:null
      renderer.setRenderTarget(current)
      renderer.render(pass,ortho)
      write=1-write
      return current.texture
    }
  }
}

// With FXAA, only the road has history. Estimate an edge tangent from
// opposite corners in compressed luminance, then filter along that tangent.
// On the temporal path use a separate constrained high-pass at presentation,
// keeping any sharpening out of the feedback loop.
export const displayFilter=/* glsl */`
  uniform int spatial;
  float luminanceAA(vec3 c){
    float y=max(0.,dot(c,vec3(.2126,.7152,.0722)));
    return sqrt(y/(1.+y));
  }
  vec3 smoothEdges(vec2 p,vec3 c){
    vec2 px=1./vec2(textureSize(frameTex,0));
    if(spatial==2){
      vec3 a=sampleFrame(p+vec2(px.x,0.),0.);
      vec3 b=sampleFrame(p-vec2(px.x,0.),0.);
      vec3 e=sampleFrame(p+vec2(0.,px.y),0.);
      vec3 d=sampleFrame(p-vec2(0.,px.y),0.);
      vec3 lo=min(min(a,b),min(e,d)),hi=max(max(a,b),max(e,d));
      vec3 detail=c-.25*(a+b+e+d);
      return clamp(c+detail*.19,min(c,lo),max(c,hi));
    }
    if(spatial==0)return c;
    float tl=luminanceAA(sampleFrame(p+px*vec2(-1.,1.),0.));
    float tr=luminanceAA(sampleFrame(p+px,0.));
    float bl=luminanceAA(sampleFrame(p-px,0.));
    float br=luminanceAA(sampleFrame(p+px*vec2(1.,-1.),0.));
    float mid=luminanceAA(c);
    float dark=min(mid,min(min(tl,tr),min(bl,br)));
    float bright=max(mid,max(max(tl,tr),max(bl,br)));
    if(bright-dark<max(.029,bright*.105))return c;
    vec2 dir=vec2(tl+tr-bl-br,tl+bl-tr-br);
    float floorSlope=.008+.028*(tl+tr+bl+br);
    vec2 span=px*clamp(dir/(min(abs(dir.x),abs(dir.y))+floorSlope),-6.,6.);
    vec3 inner=.5*(sampleFrame(p+span/6.,0.)+sampleFrame(p-span/6.,0.));
    vec3 wide=.5*inner+.25*(sampleFrame(p+.5*span,0.)+sampleFrame(p-.5*span,0.));
    float luma=luminanceAA(wide);
    return mix(c,luma<dark||luma>bright?inner:wide,.84);
  }
`
