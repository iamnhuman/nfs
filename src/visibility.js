import * as T from 'three'

// Instancers are organised by material so that repeated bolts and fences
// cost one draw call. Compact distant sub-pixel profiles in those same buffers
// as the vehicle moves. A ten metre guard band prevents threshold chatter.
export function distanceFilter(scene){
  const batches=[]
  const origin=new T.Vector3()
  const inverse=new T.Matrix4()
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isInstancedMesh||o.count<24||o.material.isMeshBasicMaterial||o.userData.mobile)return
    const original=o.instanceMatrix.array.slice()
    const colors=o.instanceColor?.array.slice()
    const chart=o.geometry.attributes.steelChart
    const lighting=chart?.array.slice()
    const max=o.count,spans=new Float32Array(max)
    let smallest=Infinity
    for(let i=0;i<max;i++){
      const idx=16*i
      const span=k=>Math.hypot(original[idx+k],original[idx+k+1],original[idx+k+2])
      const sizes=[span(0),span(4),span(8)].sort((a,b)=>a-b)
      // A long handrail is visible by its thickness. A flat sign is visible
      // by its face. Preserve narrow structural silhouettes at long range.
      const size=sizes[1]+Math.min(.16,.011*sizes[2])
      spans[i]=size
      smallest=Math.min(smallest,size)
    }
    if(smallest>1.1)return
    o.computeBoundingSphere()
    o.instanceMatrix.setUsage(T.DynamicDrawUsage)
    o.instanceColor?.setUsage(T.DynamicDrawUsage)
    chart?.setUsage(T.DynamicDrawUsage)
    const cost=(o.geometry.index?.count||o.geometry.attributes.position.count)/3
    batches.push({o,max,spans,original,colors,chart,lighting,retained:new Uint8Array(max).fill(1),cost})
  })
  const last=new T.Vector3(Infinity,0,Infinity)
  let level=-1,removed=0
  return function cull(car,quality){
    if(level===quality&&Math.hypot(last.x-car.x,last.z-car.z)<7)return removed
    const ratio=[1730,2790,970][quality]||1730
    level=quality
    last.set(car.x,1.38,car.z)
    removed=0
    for(const {o,original,max,spans,retained,colors,chart,lighting,cost} of batches){
      origin.copy(last).applyMatrix4(inverse.copy(o.matrixWorld).invert())
      let count=0,changed=false
      for(let i=0;i<max;i++){
        const offset=16*i
        const distance=(origin.x-original[offset+12])**2+(origin.z-original[offset+14])**2
        const threshold=Math.max(78,ratio*spans[i])+(retained[i]?10:0)
        const include=Number(distance<threshold*threshold)
        if(retained[i]!==include){changed=true;retained[i]=include}
        if(!include)continue
        if(changed){
          for(let j=0;j<16;j++)o.instanceMatrix.array[16*count+j]=original[offset+j]
          if(colors)for(let j=0;j<3;j++)o.instanceColor.array[3*count+j]=colors[3*i+j]
          if(lighting)for(let j=0;j<4;j++)chart.array[4*count+j]=lighting[4*i+j]
        }
        count++
      }
      if(changed){
        o.count=count
        o.visible=!!count
        o.instanceMatrix.needsUpdate=true
        if(colors)o.instanceColor.needsUpdate=true
        if(chart)chart.needsUpdate=true
      }
      removed+=(max-count)*cost
    }
    return removed
  }
}
