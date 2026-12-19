import * as T from 'three'
import {seeded} from './structure.js'
import {source} from './bake-layout.js'

// On the near streets each elevation carries its own image-space light mask
// and ambient gradient. Architectural trim, pipes and balconies sit in front.
export function tenements(group,maps,weather,scene){
  const uv=[],rgb=[],pos=[],faces=[]
  const rand=seeded(84374)
  function surface(points,tile,shift,scale,level,lo=.0,hi=1){
    const i=pos.length/3
    const left=(tile%2)*.5+.006,bot=(tile<2?.5:0)+.006
    for(const [k,p] of points.entries()){
      const r=k===1||k===2?1:0,c=k>=2?1:0
      pos.push(p.x,p.y,p.z)
      uv.push(left+.488*(r*scale+shift),bot+.488*(c?hi:lo))
      const ao=c?.94:.54
      rgb.push(ao,level,tile===3?1:.0)
    }
    faces.push(i,i+1,i+2,i,i+2,i+3)
  }
  function dress({j,p,h,trim,tube,iron,grey,side,strut,metal}){
    const level=.57+rand()*.55
    for(let y=5;y<h-.1;y+=6){
      const top=Math.min(y+6,h)
      surface([p(-4.52,y,.281),p(4.52,y,.281),p(4.52,top,.281),p(-4.52,top,.281)],
        (j+Math.floor(y/12))%2,0,1,level,0,(top-y)/6)
    }
    for(const facing of [-1,1]){
      const edge=facing*4.667
      const local=(z,y)=>p(edge,y,z)
      for(let y=.27,k=0;y<h-.12;y+=7.14,k++){
        const adverts=facing===side&&((k===0&&j%4!==1)||(j%3===0&&k===1))
        const hi=Math.min(y+7.14,h)
        const a=local(.199,y),b=local(-7.52,y),c=local(-7.52,hi),d=local(.199,hi)
        const offset=rand()*.11
        const cut=Math.min(1,(hi-y)/7.14)
        surface(facing>0?[a,b,c,d]:[b,a,d,c],adverts?3:2,offset,.88,level,.0,cut)
        if(adverts){
          const outward=p(facing*5.42,y+(hi-y)*.51,-3.32)
          const n=outward.clone().sub(p(facing*4.42,y+(hi-y)*.51,-3.32))
          source(scene,outward.toArray(),[1,.284,.11],33,2.1,n.toArray())
        }
      }
      // Cast drain, junction elbows, ceramic collars and two slimmer cable runs.
      const pipe=(x,y,z)=>p(facing*x,y,z)
      for(const [x,z,r] of [[4.786,-.42,.145],[4.74,-.68,.047],[4.87,-6.98,.091]]){
        strut(metal,iron,pipe(x,.25,z),pipe(x,h-.31,z),r)
        strut(metal,grey,pipe(x,h-.31,z),pipe(4.27,h+.13,z),r+.025)
      }
      for(let y=1.24;y<h-.26;y+=2.92)trim(grey,4.74*facing,y,-.42,.298,.091,.26)
      if(j%3!==2){
        for(let y=2.1;y<h-1.35;y+=4.53){
          const z=y<3?-5.43:-2.05-rand()*.73
          const x=(4.93+rand()*.08)*facing
          trim(0x292521,x,y-.514,z,.61,.09,1.62)
          trim(rand()<.5?0x8c8883:0x635c57,x,y,z,.54,.928,1.48)
          trim(0x282626,x+.28*facing,y,z,.04,.77,1.21)
          for(let k=0;k<6;k++)trim(0x706c64,x+.303*facing,y-.33+k*.132,z,.051,.052,1.21)
          strut(metal,grey,p(x,y+.12,z+.72),p(edge,y+.33,z+1.39),.058)
        }
      }
    }
    // Rooftop parapets, piping, ventilation louvres and aerials against the sky.
    for(const z of [-7.56,.42])trim(0x454340,0,h+.513,z,9.45,.331,.182)
    for(let i=0;i<5;i++)trim(iron,1.66,h+.54+i*.172,-.922,2.02,.081,.084)
    const x=-2.93+rand()*1.16
    if(j%4!==3){
      const height=1.9+rand()*4.68
      strut(metal,iron,p(x,h+.36,-3),p(x,h+height,-3),.093)
      for(let i=0;i<3;i++){
        const level=h+height-.14-i*.37
        trim(grey,x,level,-3,1.74-.31*i,.042,.071)
      }
      if(height>5)tube([3.1,.098,.015],x,h+height+.023,-3,.093,.137,.093)
    }
    // Buildings are raised above the harbour, with weathered edges and
    // serviced walkways tucked between parapet and curb.
    for(let i=0;i<3;i++)trim(iron,-3.044+i*3.06,.288,4.57,.068,.024,.64)
  }
  function commit(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.setIndex(faces)
    geo.computeVertexNormals()
    const material=new T.MeshStandardMaterial({
      name:'West quay flats',map:maps.quay,roughness:.69,metalness:.15,vertexColors:true
    })
    material.userData.bakeTint=new T.Color(.11,.09,.08)
    material.onBeforeCompile=shader=>{
      shader.uniforms.illumination=weather.uniform
      shader.fragmentShader='uniform vec4 illumination;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        vec3 details=diffuseColor.rgb;
        float warm=smoothstep(.04,.29,details.r-.59*details.b);
        float core=smoothstep(.13,.86,dot(details,vec3(.3,.57,.13)));
        float mask=clamp(core+.75*warm,.0,1.);
        float level=vColor.g*(.77+.36*vColor.b)*(.76+illumination.x*.94);
        totalEmissiveRadiance+=details*mask*level;
        diffuseColor.rgb*=vColor.r*mix(1.24,.32,mask);
      `).replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=roughness*(1.-.52*mask);
      `)
    }
    const mesh=new T.Mesh(geo,material)
    mesh.name='Glazed shop houses and tiled end walls'
    mesh.receiveShadow=true
    group.add(mesh)
  }
  return {dress,commit}
}
