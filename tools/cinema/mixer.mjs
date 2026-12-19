// Offline stereo renderer for the film. Unit time is seconds throughout.
// Sources feed a short four-line feedback reverb and an optional tempo delay.
import {seeded} from '../../src/structure.js'
export const rate=48000,tau=2*Math.PI
export const rnd=seeded(0x86b847)
export const noise=()=>rnd()*2-1
export const limit=x=>Math.max(0,Math.min(1,x))
export const bend=x=>{const t=limit(x);return t*t*(3-2*t)}
export const fade=(value,a,b)=>bend((value-a)/(b-a))
export const note=n=>440*Math.pow(2,(n-69)/12)
export const cycle=x=>Math.sin(tau*x)
export const envelope=(t,attack,release,duration)=>Math.min(1,t/attack)*Math.exp(-t/release)*limit((duration-t)*38)
export const low=hz=>{
  const k=1-Math.exp(-tau*hz/rate)
  let state=0
  return x=>state+=k*(x-state)
}
// Constant peak gain bandpass biquad.
export function band(hz,q){
  const w=tau*hz/rate,alpha=Math.sin(w)/(2*q)
  const u=alpha/(1+alpha),p=2*Math.cos(w)/(1+alpha),d=(1-alpha)/(1+alpha)
  let x1=0,x2=0,y1=0,y2=0
  return x=>{
    const y=u*(x-x2)+p*y1-d*y2
    x2=x1;x1=x;y2=y1;y1=y
    return y
  }
}

export class Stem{
  constructor(count){
    this.n=count
    this.data=new Float32Array(count*2)
  }
  voice(start,duration,pan,sample){
    const from=Math.round(rate*start)
    const count=Math.min(Math.round(rate*duration),this.n-from)
    const left=Math.sqrt(1-pan),right=Math.sqrt(1+pan)
    for(let i=0;i<count;i++){
      const s=sample(i/rate,i)
      if(i+from<0)continue
      this.data[(i+from)*2]+=left*s
      this.data[(i+from)*2+1]+=right*s
    }
  }
  echo(seconds,gain,feedback=.4){
    const delay=Math.round(rate*seconds)*2
    const tap=new Float32Array(delay)
    const L=low(3521),R=low(3465)
    for(let i=0;i<this.n*2;i+=2){
      const j=i%delay
      const a=L(tap[j+1]),b=R(tap[j])
      tap[j]=this.data[i]+feedback*a
      tap[j+1]=this.data[i+1]+feedback*b
      this.data[i]+=gain*a
      this.data[i+1]+=gain*b
    }
    return this
  }
  room(send=.3,feedback=.81){
    const delays=[1429,1801,2179,2939]
    const taps=delays.map(n=>new Float32Array(n))
    const k=delays.map((_,j)=>low(2650+j*407))
    const v=new Float32Array(4)
    for(let i=0;i<this.n;i++){
      const l=this.data[i*2],r=this.data[i*2+1]
      for(let j=0;j<4;j++)v[j]=taps[j][i%delays[j]]
      const sum=(v[0]+v[1]+v[2]+v[3])*.5
      for(let j=0;j<4;j++){
        const drive=(j&1?r:l)*(j===2?-.43:.43)
        taps[j][i%delays[j]]=k[j](drive+(sum-v[j])*feedback)
      }
      this.data[i*2]+=send*(v[0]-v[2]+v[1]*.31)
      this.data[i*2+1]+=send*(v[3]+v[1]-v[0]*.31)
    }
    return this
  }
  trim(gain){
    for(let i=0;i<this.data.length;i++)this.data[i]*=gain
    return this
  }
}

export function bus(stems,seconds,level=1.25){
  const n=stems[0].n
  const output=new Float32Array(n*2)
  const dc=[low(22),low(22)]
  const smooth=[low(12040),low(12040)]
  let loud=0,peak=0,total=0
  for(let i=0;i<n;i++){
    const t=i/rate
    const fadeout=fade(t,0,.12)*(1-fade(t,seconds-.72,seconds-.018))
    let left=0,right=0
    for(const {data} of stems){left+=data[i*2];right+=data[i*2+1]}
    const strength=Math.max(Math.abs(left),Math.abs(right))
    loud+=(strength-loud)*(strength>loud?.0045:.000133)
    const gain=fadeout*level/Math.pow(1+Math.max(0,loud-.29)*2.1,.52)
    for(let c=0;c<2;c++){
      const x=c?right:left
      const y=smooth[c](x-dc[c](x))
      const v=.912*Math.tanh(y*gain)
      if(!Number.isFinite(v))throw Error('Nonfinite audio near '+t)
      peak=Math.max(peak,Math.abs(v))
      output[i*2+c]=v
      total+=v*v
    }
  }
  console.log('Peak', (20*Math.log10(peak)).toFixed(2),'dBFS, RMS',(10*Math.log10(total/(n*2))).toFixed(2),'dBFS')
  return output
}
