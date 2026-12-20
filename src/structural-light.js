import * as T from 'three'
import {LIGHT,charts,CHART_ROWS} from './bake-layout.js'

const firstRow=charts.length*CHART_ROWS
const firstCol=LIGHT.road+2*LIGHT.curb
const width=LIGHT.width-firstCol
// For each steel section store one irradiance sample per end cap and
// four strips along the long axis. Strips never cross a texture row.
// The same deterministic allocator runs in the baker and the game.
export function structuralLighting(scene,writeSample){
  const rows=new Uint16Array(LIGHT.rows-firstRow)
  const materials=new Map()
  const m=new T.Matrix4(),size=new T.Vector3(),p=new T.Vector3(),n=new T.Vector3()
  let used=0,boxes=0,top=0
  const firstFit=new Uint16Array(16)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isInstancedMesh||o.geometry.type!=='BoxGeometry'||!o.material.userData.structural)return
    const slots=new Float32Array(o.count*4)
    boxes+=o.count
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m)
      m.premultiply(o.matrixWorld)
      size.setFromMatrixScale(m)
      const axis=size.x>size.y?(size.x>size.z?0:2):(size.y>size.z?1:2)
      const length=size.getComponent(axis)
      const count=Math.min(15,Math.max(1,Math.ceil(length/1.57)))
      const span=count*4+2
      let j=firstFit[count]
      while(j<rows.length&&rows[j]+span>width)j++
      if(j===rows.length)throw new Error('Structural irradiance atlas is full')
      firstFit[count]=j
      const x=firstCol+rows[j],y=firstRow+j
      slots.set([x,y,axis,count],i*4)
      top=Math.max(top,j+1)
      rows[j]+=span;used+=span
      if(!writeSample)continue
      for(let face=0;face<3;face++)for(let side=0;side<2;side++){
        const cap=axis===face
        const index=cap?count*4+side:(2*(face-Number(face>axis))+side)*count
        const sign=side*2-1
        n.set(0,0,0).setComponent(face,sign).transformDirection(m)
        for(let k=0;k<(cap?1:count);k++){
          const t=count===1?0:((k/(count-1))-.5)*.935
          p.set(0,0,0).setComponent(axis,t).setComponent(face,sign*.5)
          p.applyMatrix4(m).addScaledVector(n,.017)
          writeSample(y*LIGHT.width+x+index+k,p,n)
        }
      }
    }
    if(!writeSample){
      // A unit box is shared with unlit objects. The per-instance chart
      // address belongs only to this draw, never to the shared geometry.
      o.geometry=o.geometry.clone()
      o.geometry.setAttribute('steelChart',new T.InstancedBufferAttribute(slots,4))
      const base=o.material
      if(!materials.has(base)){
        const mat=base.clone()
        mat.customProgramCacheKey=base.customProgramCacheKey
        mat.onBeforeCompile=base.onBeforeCompile
        mat.userData.lightChart='steel'
        materials.set(base,mat)
      }
      o.material=materials.get(base)
    }
  })
  return {used,boxes,rows:top}
}

export const sampleSteel=/* glsl */`
  int axis=int(steelChart.z);
  int face=abs(normal.x)>.51?0:(abs(normal.y)>.51?1:2);
  float side=step(0.,normal[face]);
  float columns=steelChart.w;
  float laneIndex=2.*float(face-(face>axis?1:0))+side;
  float tx=axis==face?4.*columns+side:columns*laneIndex+(position[axis]+.5)*(columns-1.);
  vSteelLight=(steelChart.xy+vec2(tx,0.)+.5)/vec2(${LIGHT.width}.,${LIGHT.rows}.);
`
