import * as T from 'three'
import {sun} from './light.js'
import {seeded} from './structure.js'

export const v=(x,y,z)=>new T.Vector3(x,y,z)
export const blue=0x28474f,iron=0x303e45,onyx=0x101821,scute=0x536567,pearl=0x938779
export const amber=0xff8835,mint=0x59ead5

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
  function finish(){
    const geo=new T.BufferGeometry()
    for(const [key,data,size] of [['position',pos,3],['color',tone,3],['glow',heat,1],['uv',uv,2]])
      geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
    geo.setIndex(tri);geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    mesh.name=name;mesh.userData.skipBake=true
    parent.add(mesh)
    return mesh
  }
  return {loft,bulb,spine,finish}
}

export function carapaceMaterial(weather,skin,events){
  return new T.ShaderMaterial({
    name:'Salt and chitin',vertexColors:true,side:T.DoubleSide,
    uniforms:{skin:{value:skin},sky:weather.uniform,solar:{value:sun},
      tide:{value:0},strikeA:{value:events[0].flash},strikeB:{value:events[1].flash}},
    vertexShader:`
      attribute float glow;
      varying float emission;
      varying vec3 P,N,C,rest;
      void main(){
        C=color;emission=glow;
        vec4 w=modelMatrix*vec4(position,1.);
        P=w.xyz;rest=position;
        N=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader:`
      uniform sampler2D skin;
      uniform vec4 sky,strikeA,strikeB;
      uniform vec3 solar;
      uniform float tide;
      varying float emission;
      varying vec3 P,N,C,rest;
      float lightFrom(vec4 source,vec3 n){
        vec3 delta=source.xyz-P;
        return source.w*(.38+.62*max(0.,dot(normalize(delta),n)))/(1.+.0023*dot(delta,delta));
      }
      void main(){
        vec3 view=normalize(cameraPosition-P);
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 weight=pow(abs(normalize(cross(dFdx(rest),dFdy(rest)))),vec3(3.));
        weight/=max(.001,weight.x+weight.y+weight.z);
        vec3 albedo=texture2D(skin,rest.xy*.047).rgb*weight.z+
          texture2D(skin,rest.zy*.047).rgb*weight.x+texture2D(skin,rest.zx*.047).rgb*weight.y;
        vec3 rx=cross(dFdy(P),n),ry=cross(n,dFdx(P));
        float det=dot(rx,dFdx(P));
        float height=albedo.g*.61;
        n=normalize(n-(rx*dFdx(height)+ry*dFdy(height))*sign(det)/max(.00001,abs(det)));
        float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float direct=clamp(dot(solar,n),0.,1.);
        float edge=clamp(.22+.8*dot(n,normalize(vec3(-.57,.6,.16))),.0,1.);
        float hit=lightFrom(strikeA,n)+lightFrom(strikeB,n);
        vec3 key=vec3(3.24,1.74,.72)*sky.w*direct;
        vec3 fill=mix(vec3(.18,.27,.35),vec3(.037,.074,.14),sky.x);
        float salt=smoothstep(.24,.74,albedo.g);
        vec3 shell=(albedo*2.31+.29)*C+vec3(.083,.069,.045)*salt;
        vec3 c=shell*(key+fill*(.38+.62*n.y+edge*1.75)+vec3(24.,6.,1.)*hit);
        float sunGlint=pow(max(0.,dot(n,normalize(view+solar))),17.);
        float skyGlint=pow(max(0.,dot(n,normalize(view+vec3(-.51,.86,.04)))),28.);
        c+=sky.w*vec3(1.,.51,.2)*(.53*sunGlint+.86*rim*direct);
        c+=vec3(.061,.103,.126)*(rim*edge+skyGlint);
        if(emission>.001)c=C*emission*(.91+.09*sin(tide*1.8+P.y*.22)+hit*.6);
        float d=length(P-cameraPosition);
        float fog=1.-exp(-(.0008+.00059*sky.y)*max(0.,d-66.)-.00000081*d*d-.26*exp(-max(P.y,0.)*.071));
        vec3 haze=mix(vec3(.11,.127,.168),vec3(.012,.028,.049),sky.x);
        haze+=vec3(.18,.068,.023)*sky.w*pow(max(0.,dot(-view,solar)),5.);
        gl_FragColor=vec4(mix(c,haze,fog),1.);
      }`
  })
}
