import * as T from 'three'

// Each elevation is one quad. Its four vertices address the centres of the
// outside texels, so even a narrow return cannot sample a neighbour's chart.
const dim=1024,spacing=1.6,format=0x38364342
export function facadeLayout(root,emit){
  const faces=[]
  const p=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3()
  root.updateWorldMatrix(true,true)
  root.traverse(o=>{
    if(!o.isMesh||o.isInstancedMesh)return
    const g=o.geometry,{position,faceStyle}=g.attributes
    if(!faceStyle)return
    const metres=o.userData.facadeSpacing||spacing
    const step=(a,b)=>1+Math.ceil(Math.round(a.distanceTo(b)*1000)/(metres*1000))
    for(let i=0;i<position.count;i+=4){
      const kind=faceStyle.getX(i)
      if(!(kind>=0&&kind<8))continue
      p.fromBufferAttribute(position,i)
      u.fromBufferAttribute(position,i+1)
      v.fromBufferAttribute(position,i+3)
      faces.push({o,i,w:step(p,u),h:step(p,v)})
    }
  })
  faces.sort((a,b)=>b.h-a.h||b.w-a.w)
  let x=0,y=1,rowHeight=0,used=0,key=17
  for(const {o,i,w,h} of faces){
    if(x+w>dim){y+=rowHeight;x=0;rowHeight=0}
    if(w<2||h<2||w>dim||y+h>dim)throw Error('Переполнена карта освещения города')
    rowHeight=Math.max(rowHeight,h)
    const {position,facadePixel}=o.geometry.attributes
    p.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld)
    u.fromBufferAttribute(position,i+1).applyMatrix4(o.matrixWorld).sub(p)
    v.fromBufferAttribute(position,i+3).applyMatrix4(o.matrixWorld).sub(p)
    // Check a quantised layout signature before the GPU sees any chart.
    for(const k of [x,y,w,h,p.x,p.y,p.z,u.x,u.y,u.z,v.x,v.y,v.z])
      key=Math.imul(key^Math.round(k*1000),16777619)>>>0
    if(emit)emit(x,y,w,h,p,u,v)
    else{
      facadePixel.setXY(i,x,y)
      facadePixel.setXY(i+1,x+w-1,y)
      facadePixel.setXY(i+2,x+w-1,y+h-1)
      facadePixel.setXY(i+3,x,y+h-1)
    }
    used+=w*h
    x+=w
  }
  return [format,dim,faces.length,used,key]
}

export function facadeLight(root,bytes){
  if(bytes.byteLength!==24+dim*dim*4)throw Error('Неполная карта освещения города')
  const header=new Uint32Array(bytes,0,6)
  if(!header[5]||!facadeLayout(root).every((x,i)=>x===header[i]))
    throw Error('Карта освещения не соответствует городу')
  const tex=new T.DataTexture(new Uint8Array(bytes,24),dim,dim)
  tex.minFilter=tex.magFilter=T.LinearFilter
  tex.needsUpdate=true
  return tex
}
