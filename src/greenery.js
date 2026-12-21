import * as T from 'three'
import {structure,pt,seeded,rotation} from './structure.js'
import {sun} from './light.js'
import {wheelLocation} from './observatory.js'

export const cutout=.357
const breeze=/* glsl */`
  float strength=fract(uv.y*2.);
  float beat=windTime*1.33+position.x*.65+position.z*.42;
  float gust=sin(beat)*.014+sin(beat*.51+position.y*1.83)*.009;
  transformed+=vec3(1.,.064,.51)*strength*strength*gust;
`

function vegetation(map,time,weather){
  const canopy=new T.MeshStandardMaterial({
    name:'Zelkova, ivy and wild grasses',map,side:T.DoubleSide,shadowSide:T.DoubleSide,
    alphaTest:cutout,alphaToCoverage:true,roughness:.83,vertexColors:true
  })
  canopy.userData.bakeTint=new T.Color(.119,.177,.042)
  const depth=new T.MeshDepthMaterial({
    depthPacking:T.RGBADepthPacking,side:T.DoubleSide,map,alphaTest:cutout
  })
  for(const m of [canopy,depth]){
    m.onBeforeCompile=shader=>{
      shader.uniforms.windTime=time
      shader.vertexShader='uniform float windTime;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\n'+breeze)
      if(m===depth)return
      shader.uniforms.skyState=weather?.uniform||{value:new T.Vector4(0,0,.81,1)}
      shader.uniforms.rimDir={value:sun}
      shader.fragmentShader='uniform vec4 skyState; uniform vec3 rimDir;\n'+shader.fragmentShader
        .replace('#include <opaque_fragment>',`
          vec3 worldV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
          float scatter=pow(max(0.,dot(rimDir,-worldV)),4.2);
          // Thin sunlit leaves transmit warm light towards the eye.
          float backlight=skyState.w*(.083+.91*scatter)*(.28+.72*diffuseColor.g);
          outgoingLight+=diffuseColor.rgb*vec3(1.24,.86,.31)*backlight;
          #include <opaque_fragment>
        `)
    }
  }
  return {canopy,depth}
}

// Sprays bend around their stems in three dimensions. A spray has a fixed
// orientation in the world, including in mirrors and shadow maps.
export function leaves(root,label,{canopy,depth},random){
  const pos=[],uv=[],index=[],colors=[]
  const p=new T.Vector3(),rot=new T.Quaternion()
  function cluster(start,heading,pitch,roll,w,h,tile,light){
    const base=pos.length/3
    rot.setFromEuler(new T.Euler(pitch,heading,roll,'YXZ'))
    const col=tile%2,row=tile<2?1:0
    const gold=.87+.31*random(),tilt=.07+.115*random()
    for(let j=0;j<=2;j++)for(let k=0;k<=2;k++){
      const u=k*.5,v=j*.5
      p.set((u-.5)*w,v*h,tilt*(v*v+.4*Math.abs(2*u-1))*w).applyQuaternion(rot).add(start)
      pos.push(p.x,p.y,p.z)
      uv.push(.5*(col+.021+.958*u),.5*(row+.009+.973*v))
      const value=light*(.64+.36*v)
      colors.push(value*gold,value,value*.91)
      if(k&&j){
        const t=base+j*3+k
        index.push(t-4,t-3,t,t-4,t,t-1)
      }
    }
  }
  function commit(){
    if(!pos.length)return
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.setIndex(index)
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    geo.boundingSphere.radius+=.061
    const mesh=new T.Mesh(geo,canopy)
    mesh.name='Wind / '+label
    mesh.castShadow=mesh.receiveShadow=true
    mesh.customDepthMaterial=depth
    mesh.userData.foliage=true
    root.add(mesh)
  }
  return {cluster,commit}
}

export function addGreenery(scene,track,maps,weather){
  const group=new T.Group()
  group.name='Seawall planting and climbing ivy'
  const random=seeded(87423)
  const clock={value:0},materials=vegetation(maps.leaves,clock,weather)
  const {strut,block,commit}=structure(group,'Raised beds')
  const solid=new T.MeshStandardMaterial({name:'Planters and bark',roughness:.94})
  const cast=0x827b6a,soil=0x342a1e
  let foliage=leaves(group,'Depot',materials,random)
  function tree(p,h,radius){
    const leanX=random()-.5,leanZ=random()-.5
    const root=p.clone().add(pt(.38*leanX,h*.27,.38*leanZ))
    const fork=p.clone().add(pt(leanX,h*.46,leanZ))
    strut(solid,0x4a3930,p,root,h*.052,0,true)
    strut(solid,0x554237,root,fork,h*.04,0,true)
    const offset=random()*Math.PI
    for(let k=0;k<8;k++){
      const a=k*2.4+offset,n=.53+random()*.47
      const branch=pt(Math.cos(a),0,Math.sin(a))
      const joint=fork.clone().addScaledVector(branch,radius*n*.52)
      joint.y+=h*(.08+random()*.17)
      const tip=joint.clone().addScaledVector(branch,radius*n*.344)
      tip.y+=h*(.063+random()*.126)
      strut(solid,0x513e33,fork,joint,h*.018,0,true)
      strut(solid,0x59463b,joint,tip,h*.009,0,true)
      for(let j=0;j<3;j++){
        const r=a+1.981*j+random()*.41
        const t=tip.clone().add(pt(Math.sin(r)*radius*.185,(.02+.08*random())*h,Math.cos(r)*radius*.192))
        strut(solid,0x503827,tip,t,h*.005)
        const pitch=.32+random()*.91
        for(let side=0;side<2;side++){
          const s=radius*(.479+.293*random())
          foliage.cluster(side?t:tip,r+side*1.63,pitch*(side?.58:1),random()-.5,
            s,s*(.71+.298*random()),random()<.26?1:0,.64+.43*random())
        }
      }
    }
  }
  // Trees grow from an exterior loading ledge. Keep the low winter sun
  // visible between crowns, especially over the first two garage bays.
  for(const side of [-1,1]){
    const x=side*16.11
    block(solid,cast,x,-.75,154,4.9,1.38,104,undefined,true)
    for(let z=105;z<206;z+=16){
      strut(solid,0x45423d,pt(x,-9,z),pt(x,-1,z),1.48)
      block(solid,cast,x,-1.1,z,4.91,1.32,1.776)
    }
    for(const z of side>0?[109.6,136.4,164.2,182.1,199.4]:[119,152.5,182.7]){
      const y=.78
      block(solid,cast,x,.32,z,3.36,.811,5.034)
      block(solid,soil,x,.732,z,3.082,.097,4.74)
      tree(pt(x+side*.42,y,z),6.777+random()*3.73,1.81+random()*.52)
      for(let k=0;k<11;k++)foliage.cluster(pt(x+random()*2-1,y,z+random()*4-2),
        random()*6.28,.073,random()*.18-.09,.63,.33+random()*.69,3,.68)
    }
    // Real strands on the inside edge of the iron window frame.
    for(const bay of [0,2,3,6,9,10,12]){
      const z=102+bay*8+random()*3.4+1.1
      const length=1.82+random()*4.184
      for(let k=0;k<4;k++){
        let prev=pt(side*13.466,10.512,z+.281*k)
        const n=3+Math.floor(length*(.47+random()*.89))
        for(let i=0;i<n;i++){
          const tip=prev.clone().add(pt(-side*(random()-.411)*.21,-.493,.091*(random()-.38)))
          strut(solid,0x3b4121,prev,tip,.024)
          foliage.cluster(prev,-side*1.57+random()-.5,random()*.39-.19,
            Math.PI+(random()-.5)*1.24,.49+.75*random(),.87+random()*.45,2,.41+.378*random())
          prev=tip
        }
      }
    }
    for(let k=0;k<76;k++){
      const z=104+random()*100
      // The last bend enters the straight shed on a slight angle. Follow
      // the kerb where it comes closer to the windows than the foundation.
      const kerb=track.nearest(11.19*side,z)
      const setback=Math.max(0,11.32-kerb.distance)/Math.cos(kerb.heading)
      foliage.cluster(pt(side*(11.19+setback+random()*.46),.024,z),1.571+random()-.5,.032,0,
        .45+random()*.43,.27+random()*.86,3,.73)
    }
  }
  foliage.commit()
  foliage=leaves(group,'Market',materials,random)
  for(const [m,side] of [[845,-1],[886,1],[932,-1],[947,1],[1043,-1],[1071,1],[1101,-1],[1138,1]]){
    const p=track.at(m,side*13.39)
    const yaw=rotation(0,p.heading,0)
    block(solid,0x565655,p.x,-3.81,p.z,2.921,8.964,5.47,yaw,true)
    block(solid,cast,p.x,.724,p.z,3.01,.307,5.62,yaw)
    block(solid,soil,p.x,.896,p.z,2.71,.16,5.411,yaw)
    tree(pt(p.x,1,p.z),3.89+random()*1.082,1.326)
    for(let i=0;i<22;i++){
      const q=track.at(m+(random()-.5)*4.879,side*(12.34+random()*1.87))
      foliage.cluster(pt(q.x,.963,q.z),random()*6,.071,random()*.46-.23,.86,.42+random()*.89,3,.58+random()*.58)
    }
  }
  foliage.commit()
  foliage=leaves(group,'North pier',materials,random)
  const {heading,x,z}=wheelLocation
  for(let i=0;i<6;i++){
    const dx=i<3?-26:26,dz=-11.6+i%3*6.4
    const a=x+dx*Math.cos(heading)+dz*Math.sin(heading),b=z+dz*Math.cos(heading)-dx*Math.sin(heading)
    block(solid,cast,a,-3.21,b,3.379,.62,4.1,rotation(0,heading,0))
    tree(pt(a,-2.909,b),6.144+random()*1.72,1.67)
  }
  foliage.commit()
  commit()
  scene.add(group)
  return {group,wind(t){clock.value=t}}
}
