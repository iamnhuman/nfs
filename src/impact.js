import * as T from 'three'
import {rigidFPS,leadIn,runFrames,towerPlan} from './fracture-plan.js'

// Each atom has a trimmed window, centre in 1/256 m and a sign-continuous
// quaternion. Position interpolation and nlerp are independent of frame order.
export function impactData(bytes,events){
  const header=new Uint32Array(bytes,0,5)
  if(header.some((v,i)=>v!==[0x31444252,events.length,rigidFPS,leadIn,runFrames][i]))
    throw Error('Повреждены данные разрушения зданий')
  let seek=20
  const jobs=events.map(event=>{
    const plan=towerPlan(event)
    const [signature,n,count]=new Uint32Array(bytes,seek,3)
    if(signature!==plan.signature||n!==plan.parts.length||count>n*runFrames)
      throw Error('Расчёт столкновений не совпадает со зданием')
    const windows=new Uint16Array(bytes,seek+12,n*2)
    const values=new Int16Array(bytes,seek+12+n*4,7*count)
    seek+=12+4*n+count*14+2*(count%2)
    let cursor=0
    for(let i=0;i<n;i++){
      const begin=windows[2*i],end=windows[2*i+1]
      if(begin>=end||end>=runFrames)throw Error('Некорректная длительность столкновения')
      Object.assign(plan.parts[i],{begin,end,offset:cursor})
      cursor+=(end-begin+1)*7
    }
    if(cursor!==values.length)throw Error('Неполный расчёт разрушений')
    return {...plan,values}
  })
  if(seek!==bytes.byteLength)throw Error('Размер файла столкновений изменился')
  return jobs
}

export function animationPalette(plan){
  const {parts,values}=plan
  const data=new Float32Array(parts.length*16)
  const texture=new T.DataTexture(data,4,parts.length,T.RGBAFormat,T.FloatType)
  texture.name='Fracture transforms'
  const orientation=new T.Quaternion(),position=new T.Vector3(),unit=new T.Vector3(1,1,1)
  const matrix=new T.Matrix4()
  let last=NaN
  function update(t){
    const frame=T.MathUtils.clamp(t*rigidFPS+leadIn,0,runFrames-1)
    if(last===frame)return
    last=frame
    for(const p of parts){
      const s=T.MathUtils.clamp(frame,p.begin,p.end)
      const i=Math.floor(s),a=p.offset+(i-p.begin)*7,b=i===p.end?a:a+7
      const f=s-i,g=1-f
      position.set(
        g*values[a]+f*values[b],
        g*values[a+1]+f*values[b+1],
        g*values[a+2]+f*values[b+2]).multiplyScalar(1/256)
      orientation.set(
        g*values[a+3]+f*values[b+3],
        g*values[a+4]+f*values[b+4],
        g*values[a+5]+f*values[b+5],
        g*values[a+6]+f*values[b+6]).normalize()
      const k=p.id*16
      matrix.compose(position,orientation,unit).toArray(data,k)
      // The homogeneous row is free until reconstructed in the vertex
      // shader. It carries damage and the module's electrical cut-out.
      data[k+3]=T.MathUtils.smoothstep(frame,p.phase,p.phase+9.6)
      data[k+7]=T.MathUtils.smoothstep(frame,p.phase-1,p.phase+2.487)
    }
    texture.needsUpdate=true
  }
  update(-1)
  return {texture,update}
}

export function breakable(city,palette,quay){
  const material=city.clone()
  material.name=palette?'Curtain wall and shattered concrete':'Quayside podium'
  material.defines={...city.defines,HAS_QUAY_ASH:1}
  if(palette)material.defines.FRACTURED_BUILDING=1
  material.customProgramCacheKey=()=>city.customProgramCacheKey()+(palette?'|fracture-2':'|podium-1')
  material.onBeforeCompile=function(shader,renderer){
    city.onBeforeCompile(shader,renderer)
    Object.assign(shader.uniforms,quay)
    if(palette)shader.uniforms.bodyTransforms={value:palette.texture}
  }
  return material
}
