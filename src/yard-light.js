import * as T from 'three'

// Area-weighted parameterisation of the ship, oil tanks and quay. Quad corners
// may be skewed or taper (bow flare, bridge glazing, sloped exhaust trunk).
// Store texel centres in the mesh. No filtering can cross a chart boundary.
const width=1024,magic=0x31594142
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
const points=(length,pitch)=>length<pitch*.81?1:1+Math.ceil(Math.round(length*1000)/(pitch*1000))

export function yardLayout(record=false){
  const rows=[],heads=new Map(),faces=[]
  let height=0,used=0,count=0,signature=29
  function hash(value){signature=Math.imul(signature^value,16777619)>>>0}
  function chart(a,b,c,d,pitch,coords){
    if(!pitch){for(let i=0;i<4;i++)coords.push(0,0);return}
    let w=points(Math.max(distance(a,b),distance(d,c)),pitch)
    let h=points(Math.max(distance(a,d),distance(b,c)),pitch)
    if(w>width||h>1024)throw Error('Unbounded quay lighting chart')
    // A ninety degree rotation retains winding and keeps the shorter
    // dimension vertical. Share shelf heights between similar sized plates.
    const rotate=w<h
    if(rotate){
      const keep=a
      a=b;b=c;c=d;d=keep
      const span=w;w=h;h=span
    }
    const shelf=h<=5?h:h<=12?Math.ceil(h/2)*2:h<=24?Math.ceil(h/4)*4:Math.ceil(h/8)*8
    let k=heads.get(shelf)||0
    const strip=rows[shelf]??=[]
    while(k<strip.length&&strip[k].x+w>width)k++
    if(k===strip.length){strip.push({x:0,y:height});height+=shelf}
    const r=strip[k],x=r.x,y=r.y
    heads.set(shelf,k);r.x+=w
    used+=w*h;count++
    for(const p of [a,b,c,d])for(const m of p)hash(Math.round(m*1000))
    hash(x);hash(y);hash(w);hash(h)
    if(record)faces.push(x,y,w,h,...a,...b,...c,...d)
    if(rotate)coords.push(x+.5,y+h-.5,x+.5,y+.5,x+w-.5,y+.5,x+w-.5,y+h-.5)
    else coords.push(x+.5,y+.5,x+w-.5,y+.5,x+w-.5,y+h-.5,x+.5,y+h-.5)
  }
  function header(){return [magic,width,Math.ceil(height/16)*16,count,used,signature]}
  function texture(data){
    const h=header()
    if(data.byteLength!==32+h[1]*h[2]*8)throw Error('Неполная карта освещения причала')
    const actual=new Uint32Array(data,0,8)
    if(!actual[6]||h.some((value,i)=>actual[i]!==value))throw Error('Карта освещения не совпадает с геометрией порта')
    const map=new T.DataTexture(new Uint8Array(data,32),width,h[2]*2)
    map.minFilter=map.magFilter=T.LinearFilter
    map.needsUpdate=true
    return map
  }
  return {chart,header,faces,texture}
}
