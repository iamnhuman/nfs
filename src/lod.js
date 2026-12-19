import * as T from 'three'

export function installDetail(model,buffer,mainCamera){
  const head=new Uint32Array(buffer,0,2)
  if(head[0]!==0x38364c44)throw Error('Неверный формат упрощённой модели')
  const groups=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,8,head[1])))
  let offset=8+head[1]+head[1]%2
  let economy=false
  const visited=new Set()
  for(const [key,vertices,count,size] of groups){
    const mesh=model.getObjectByName(key)
    const g=mesh?.geometry
    if(!g||g.attributes.position.count!==vertices||g.index.count!==count||visited.has(mesh))
      throw Error('Профиль детализации не соответствует модели Toyota')
    visited.add(mesh)
    const indices=new Uint16Array(buffer,offset,size)
    for(const i of indices)if(i>=vertices)throw Error('Некорректная вершина модели')
    const full=g.index,simple=new T.BufferAttribute(indices,1)
    offset+=2*size
    // Three reads geometry.index after the callback of each individual draw.
    // The WebGL binding state tracks the index attribute by reference.
    mesh.onBeforeRender=(_renderer,_scene,cam)=>{g.index=(cam===mainCamera&&!economy)?full:simple}
    mesh.onBeforeShadow=()=>{g.index=simple}
    mesh.onAfterRender=mesh.onAfterShadow=()=>{g.index=full}
  }
  if(offset!==buffer.byteLength)throw Error('Ошибка длины файла геометрии')
  return simplified=>{economy=simplified}
}
