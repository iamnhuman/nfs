import * as T from 'three'
import {sun} from './light.js'
import {seeded} from './structure.js'

export const v=(x,y,z)=>new T.Vector3(x,y,z)
export const ocean=0x304a4b,iron=0x384448,onyx=0x0b1518,scute=0x586360,bone=0xccad7d
export const amber=0xff9629,throat=0x675c4b,rust=0xa35829

// Geometry is assembled in the corresponding bone's rest frame. Elliptic
// sections follow a transported basis so bent blades do not twist at a pole.
export function anatomy(parent,material,name,seed=8){
  const random=seeded(seed),pos=[],tri=[],tone=[],heat=[],uv=[]
  function loft(profile,color,segments=16,glow=0,rough=.03){
    const tint=new T.Color(color)
    const offset=pos.length/3,up=v(0,1,0),xAxis=v(1,0,0)
    let tangent=null,span=null,along=0
    const refs=profile.map(([x,y,z])=>v(x,y,z))
    const first=refs[1].clone().sub(refs[0]).normalize()
    const guide=Math.abs(first.x)<.93?xAxis:up
    const radius=profile.reduce((m,row)=>Math.max(m,row[3]),0)
    const angular=Array.from({length:segments},()=>1+(random()-.5)*rough)
    for(let i=0;i<profile.length;i++){
      const center=refs[i]
      const t=refs[Math.min(i+1,refs.length-1)].clone().sub(refs[Math.max(i-1,0)]).normalize()
      if(!span)span=guide.clone().addScaledVector(t,-guide.dot(t)).normalize()
      else{
        span.applyQuaternion(new T.Quaternion().setFromUnitVectors(tangent,t))
        along+=refs[i-1].distanceTo(center)
      }
      const side=new T.Vector3().crossVectors(t,span).normalize()
      tangent=t
      const [,,,rx,ry=rx,fade=1]=profile[i]
      for(let j=0;j<segments;j++){
        const a=2*Math.PI*j/segments
        const ridges=angular[j]*(1+rough*(Math.sin(5*a+.17*i)+.6*Math.cos(9*a-.51*i)))
        const p=center.clone().addScaledVector(span,Math.cos(a)*rx*ridges)
          .addScaledVector(side,Math.sin(a)*ry*ridges)
        pos.push(...p.toArray())
        const shade=fade*(.91+random()*.18)
        tone.push(tint.r*shade,tint.g*shade,tint.b*shade)
        heat.push(glow)
        uv.push(radius*6.28*j/(segments*14),along/14)
        if(i){
          const b=offset+i*segments,n=(j+1)%segments
          tri.push(b+j-segments,b+n-segments,b+j,b+n-segments,b+n,b+j)
        }
      }
    }
  }
  function bulb(x,y,z,w,h,d,color,glow=0,n=14){
    const p=[]
    for(let i=0;i<=8;i++){
      const a=(i/8-.5)*Math.PI
      p.push([x,y+Math.sin(a)*h,z,Math.cos(a)*w,Math.cos(a)*d,.68+.31*i/8])
    }
    loft(p,color,n,glow,glow?0:.036)
  }
  function spine(a,b,c,w,color,glow=0,ridges=.043){
    const p=[]
    for(let i=0;i<=7;i++){
      const t=i/7,s=1-t
      const point=a.map((x,k)=>s*s*x+2*s*t*b[k]+t*t*c[k])
      const radius=w*(.017+Math.pow(s,.79))
      p.push([...point,radius,radius*.86,.68+.41*t])
    }
    loft(p,color,w<1?6:10,glow,ridges)
  }
  function finish(weight=null){
    const geo=new T.BufferGeometry()
    for(const [key,data,size] of [['position',pos,3],['color',tone,3],['glow',heat,1],['uv',uv,2]])
      geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
    const blend=new Float32Array(pos.length/3)
    if(weight)for(let i=0;i<blend.length;i++)blend[i]=weight(pos[3*i],pos[3*i+1],pos[3*i+2])
    else blend.fill(-1)
    geo.setAttribute('hinge',new T.BufferAttribute(blend,1))
    geo.setIndex(tri);geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    if(weight)mesh.frustumCulled=false
    mesh.name=name;mesh.userData.skipBake=true
    parent.add(mesh)
    return mesh
  }
  return {loft,bulb,spine,finish}
}

export function hideMaterial(weather,skin,events){
  return new T.ShaderMaterial({
    name:'Leviathan / tidal scales',vertexColors:true,side:T.DoubleSide,
    uniforms:{bulk:{value:Array.from({length:16},()=>new T.Vector4())},spine:{value:Array.from({length:24},()=>new T.Matrix4())},skin:{value:skin},sky:weather.uniform,solar:{value:sun},
      tide:{value:0},strikeA:{value:events[0].flash},strikeB:{value:events[1].flash}},
    vertexShader:`
      attribute float glow,hinge;
      uniform mat4 spine[24];
      varying float emission;
      varying vec3 P,N,C,rest,restNormal;
      void main(){
        C=color;emission=glow;restNormal=normal;
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        if(hinge>=0.){
          int i=int(hinge);
          float f=fract(hinge);
          mat4 skinning=spine[i]*(1.-f)+spine[i+1]*f;
          p=skinning*p;
          n=mat3(skinning)*n;
        }
        vec4 w=modelMatrix*p;
        P=w.xyz;rest=position;
        N=normalize(transpose(mat3(viewMatrix))*normalMatrix*n);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader:`
      uniform sampler2D skin;
      uniform vec4 sky,strikeA,strikeB,bulk[16];
      uniform vec3 solar;
      varying vec3 P,N,C,rest,restNormal;
      vec3 hide(vec3 p,vec3 w){
        return texture2D(skin,p.xy,.81).rgb*w.z+texture2D(skin,p.zy,.81).rgb*w.x+texture2D(skin,p.zx,.81).rgb*w.y;
      }
      // Differentiate a prefiltered displacement in the rest frame. Quad
      // derivatives of the sampled colour can jump when a scale crosses
      // the hardware's two-by-two fragment boundary on a grazing surface.
      float relief(vec3 p,vec3 w,vec3 u,vec3 v){
        return textureGrad(skin,p.xy,u.xy,v.xy).g*w.z+
               textureGrad(skin,p.zy,u.zy,v.zy).g*w.x+
               textureGrad(skin,p.zx,u.zx,v.zx).g*w.y;
      }
      float rise(vec3 p,vec3 w,vec3 u,vec3 v,vec3 stepUV){
        return relief(p+stepUV,w,u,v)-relief(p-stepUV,w,u,v);
      }
      vec2 visibility(vec3 n){
        float openness=1.,lit=1.;
        for(int i=0;i<16;i++){
          vec3 r=bulk[i].xyz-P;
          float d2=dot(r,r)+.001,rad=bulk[i].w;
          float k=clamp(rad*rad/d2,0.,1.);
          float lambert=clamp(.23*k+dot(n,r)*inversesqrt(d2),0.,1.);
          openness*=1.-.77*lambert*k;
          float align=dot(r,solar);
          float softness=rad*.24+max(align,0.)*.042;
          float miss=sqrt(max(.01,d2-align*align));
          float blocked=(1.-smoothstep(rad-softness,rad+softness,miss))*smoothstep(.0,rad*.7,align);
          lit*=1.-.9*blocked;
        }
        return vec2(openness,lit);
      }
      uniform float tide;
      varying float emission;
      float lightFrom(vec4 source,vec3 n){
        vec3 delta=source.xyz-P;
        return source.w*(.38+.62*max(0.,dot(normalize(delta),n)))/(1.+.0023*dot(delta,delta));
      }
      void main(){
        vec3 view=normalize(cameraPosition-P);
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 weight=pow(abs(restNormal),vec3(3.));
        weight/=max(.001,weight.x+weight.y+weight.z);
        vec3 albedo=hide(rest*.0208,weight)*.84+hide(rest*.0721,weight)*.28;
        vec2 vis=visibility(n);
        vec3 rx=cross(dFdy(P),n),ry=cross(n,dFdx(P));
        float det=dot(rx,dFdx(P));
        vec3 tex=rest*.0208;
        vec3 dx=dFdx(tex),dy=dFdy(tex);
        float filterWidth=mix(2.93,2.24,smoothstep(.13,.48,min(length(dx),length(dy))*48.08));
        vec3 u=dx*filterWidth,v=dy*filterWidth;
        float hx=rise(tex,weight,u,v,dx*1.21);
        float hy=rise(tex,weight,u,v,dy*1.21);
        vec3 slope=(rx*hx+ry*hy)*sign(det)*mix(.58,.18,smoothstep(.12,.45,C.g))/max(.00001,abs(det));
        n=normalize(n-slope*inversesqrt(1.+3.5*dot(slope,slope)));
        float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float direct=clamp(dot(solar,n),0.,1.)*vis.y;
        float edge=clamp(.22+.8*dot(n,normalize(vec3(-.57,.6,.16))),.0,1.);
        float hit=lightFrom(strikeA,n)+lightFrom(strikeB,n);
        vec3 key=vec3(3.24,1.74,.72)*sky.w*direct;
        vec3 fill=mix(vec3(.18,.27,.35),vec3(.037,.074,.14),sky.x);
        float salt=smoothstep(.24,.74,albedo.g);
        float wet=1.-smoothstep(-2.,40.,P.y);
        vec3 dermis=(albedo*6.88+.19)*C+vec3(.073,.067,.049)*salt;
        dermis*=.28+.72*vis.x;
        dermis*=1.-.28*wet;
        vec3 c=dermis*(key+fill*(.38+.62*n.y+edge*1.75)+vec3(12.3,4.9,1.83)*hit);
        float sunGlint=pow(max(0.,dot(n,normalize(view+solar))),17.);
        float skyGlint=pow(max(0.,dot(n,normalize(view+vec3(-.51,.86,.04)))),28.);
        c+=sky.w*vec3(1.,.51,.2)*(.47*sunGlint*vis.y+.67*rim*direct);
        c+=vec3(.076,.111,.136)*(rim*edge+skyGlint)*(.78+.47*wet)*vis.x;
        float scattering=pow(max(0.,dot(-view,solar)),9.);
        c+=rim*scattering*sky.w*vec3(.68,.28,.095)*smoothstep(.09,.62,albedo.r);
        if(emission>.001)c=C*emission*(.96+.04*sin(tide*1.8)+hit*.6);
        float d=length(P-cameraPosition);
        float fog=1.-exp(-(.0008+.00059*sky.y)*max(0.,d-66.)-.00000081*d*d-.26*exp(-max(P.y,0.)*.071));
        vec3 haze=mix(vec3(.11,.127,.168),vec3(.012,.028,.049),sky.x);
        haze+=vec3(.18,.068,.023)*sky.w*pow(max(0.,dot(-view,solar)),5.);
        gl_FragColor=vec4(mix(c,haze,fog),1.);
      }`
  })
}
