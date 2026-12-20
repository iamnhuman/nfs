import * as T from 'three'

// Irregular missing corners, salt deposits and stress marks in the depot
// glazing. Derive all masks from the pane, never from screen coordinates.
export function depotGlass(maps){
  const m=new T.MeshStandardMaterial({name:'Salt-etched panes',roughness:.27,metalness:.22,
    transparent:true,opacity:.233,depthWrite:false})
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{etched:{value:maps.concrete},worn:{value:maps.cracks}})
    shader.vertexShader='varying vec4 pane;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 ctr=instanceMatrix[3].xyz;
      float seed=fract(dot(ctr,vec3(.619,.973,.581)));
      pane=vec4(position.zy+.5,seed,fract(seed*33.817));
    `)
    shader.fragmentShader='varying vec4 pane; uniform sampler2D etched,worn;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 point=mix(pane.xy,1.-pane.xy,step(vec2(.5),pane.zw));
        vec2 edge=min(point,1.-point);
        vec2 q=pane.xy+pane.zw;
        float distanceEdge=min(edge.x,edge.y);
        vec2 pix=fwidth(point);
        float fade=1.-smoothstep(.039,.31,max(pix.x,pix.y));
        float scale=texture2D(etched,q*.53).g;
        float stain=texture2D(worn,q*vec2(.63,.114)).g;
        float run=texture2D(etched,q*vec2(1.3,.021)).g;
        float salt=clamp(stain*2.+scale*.53+run*.417,0.,1.);
        float crust=(1.-smoothstep(.008,.117+stain*.44,distanceEdge))*salt*fade;
        float breakLine=dot(point,vec2(.7+.39*pane.w,.93))+.081*scale+.157*stain+
          .024*sin(37.*point.y+5.*point.x)-.612;
        float missing=step(.828,pane.z);
        float chip=(1.-smoothstep(.004,.011+pix.x,abs(breakLine)))*missing*fade;
        diffuseColor.a=clamp(diffuseColor.a*(.41+.93*pane.w)+crust*.318+chip*.47,.115,.826);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.231,.129),crust*.75);
        diffuseColor.rgb+=vec3(.34,.402,.452)*chip;
        if(missing>.5&&breakLine<0.)discard;
      `)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.136+.21*salt+.44*crust-.124*chip,.19,.83);
      `)
  }
  return m
}
