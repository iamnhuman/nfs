import * as T from 'three'
import {seeded} from './structure.js'

// A compact periodic field of folded eddies. The first channel erodes
// density, the others move samples inside the macroscopic parcel field.
// Precompute once rather than evaluating five octaves at every march step.
let turbulent
export function vortices(){
  if(turbulent)return turbulent
  const rand=seeded(2104),n=64,values=new Float32Array(n**3)
  for(const [k,gain] of [[4,.49],[8,.36],[16,.265],[32,.161],[64,.099]]){
    const field=Float32Array.from({length:k**3},()=>rand()-.5)
    const curve=i=>i*i*(3-2*i)
    for(let z=0,j=0;z<n;z++){
      const zz=z*k/n,p=Math.floor(zz),a=p*k*k,b=(p+1)%k*k*k,f=curve(zz-p)
      for(let y=0;y<n;y++){
        const yy=y*k/n,q=Math.floor(yy),c=q*k,d=(q+1)%k*k,g=curve(yy-q)
        for(let x=0;x<n;x++,j++){
          const xx=x*k/n,l=Math.floor(xx),r=(l+1)%k,h=curve(xx-l)
          const u=(field[a+c+l]*(1-h)+field[a+c+r]*h)*(1-g)+(field[a+d+l]*(1-h)+field[a+d+r]*h)*g
          const v=(field[b+c+l]*(1-h)+field[b+c+r]*h)*(1-g)+(field[b+d+l]*(1-h)+field[b+d+r]*h)*g
          values[j]+=gain*(u*(1-f)+v*f)
        }
      }
    }
  }
  const bytes=new Uint8Array(4*values.length)
  for(let z=0,i=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i++){
    const encode=f=>Math.min(255,Math.max(0,Math.round(127.5+377*f)))
    bytes[4*i]=encode(values[i])
    bytes[4*i+1]=encode(values[(i+97311)%values.length])
    bytes[4*i+2]=encode(values[z+n*(x+n*y)])
    bytes[4*i+3]=encode(values[(y+n*(z+n*x)+67191)%values.length])
  }
  const t=new T.Data3DTexture(bytes,n,n,n)
  t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
  t.needsUpdate=true
  return turbulent=t
}
