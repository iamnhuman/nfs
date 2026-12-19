// Original 16-bar cue, 120 BPM. Two detuned instruments share the harmony.
// The engine and the strikes are given unscored gaps at their transients.
import {Stem,noise,rnd,limit,fade,band,low,cycle,envelope,note} from './mixer.mjs'

const roots=[38,38,34,36,38,38,34,36,33,38,34,41,36,38,34,36]
const chords={
  38:[50,57,65,69,76],
  34:[46,53,62,69,72],
  36:[48,55,62,67,76],
  33:[45,52,61,64,70],
  41:[53,60,65,69,76]
}
function drums(kit,t,weight){
  const click=band(3109,1.45),lowKick=low(930)
  kit.voice(t,.42,0,x=>{
    const p=49*x+2.13*(1-Math.exp(-46*x))+.052*(1-Math.exp(-320*x))
    const kick=Math.tanh(1.66*cycle(p)+.28*cycle(p*2.001))
    return (lowKick(kick)*envelope(x,.0018,.119,.42)*.42+
      click(noise())*envelope(x,.0005,.009,.065)*.34)*weight
  })
}
function snare(kit,t,volume){
  const skin=band(671,1.62),wire=band(3450,.64)
  kit.voice(t,.47,.05,x=>{
    const tone=cycle(177*x+.57*(1-Math.exp(-62*x)))+.61*cycle(327*x)
    return volume*(tone*envelope(x,.0015,.057,.4)*.165+
      (skin(noise())*1.16+wire(noise())*.42)*envelope(x,.003,.091,.47))
  })
  for(const delay of [.009,.018,.026]){
    const slap=band(1291,1.35)
    kit.voice(t+delay,.18,noise()*.47,x=>volume*slap(noise())*envelope(x,.001,.035,.18)*.83)
  }
}
function hats(kit,t,accent,duration){
  const f=band(8221,1.1)
  kit.voice(t,duration,rnd()*.61-.35,x=>f(noise())*envelope(x,.001,duration*.24,duration)*accent)
}
function sweep(kit,at,rise,amp,pan){
  const f=band(1752,.61),wind=band(206,.81)
  kit.voice(at-rise,rise+.75,pan,x=>{
    const a=(x<rise?Math.pow(x/rise,3):Math.exp(-(x-rise)*6))
    return amp*a*(wind(noise())*1.47+f(noise())*.25)
  })
}

export function score(n){
  const pad=new Stem(n),lead=new Stem(n),bass=new Stem(n),kit=new Stem(n)
  for(let i=0;i<roots.length;i++){
    const root=roots[i],notes=chords[root],t=i*2
    const energy=i<2?.51:i<5?.92:i===5||i===6?.29:i===7?.64:1
    for(const [k,pitch] of notes.entries()){
      const frequency=note(pitch)
      for(const s of [-1,1]){
        const f=frequency*(1+s*.0029),ph=rnd(),lpf=low(1633)
        pad.voice(t-.26,3.73,s*(.38+.1*k),x=>{
          const wave=f*x+ph+.019*cycle(.31*x+ph)
          const v=.82*cycle(wave)+.32*cycle(wave*2)+.145*cycle(wave*3)+.119*cycle(wave*5)
          return lpf(v)*(.025-.0016*k)*fade(x,0,.81)*(1-fade(x,1.95,3.71))*(.61+.39*energy)
        })
      }
    }
    for(let j=0;j<8;j++){
      if(i===0&&j<4||i===5&&j<3||i===6&&j>4)continue
      const f=note(root+(j===6&&i%2===1?12:0))
      const delay=t+j*.25
      const pan=.035*noise()
      const vel=(j%2?.88:.66)*energy
      const duration=j===7?.19:.274
      const filter=low(371+75*vel)
      bass.voice(delay,duration,pan,x=>{
        const wave=f*x+.045*cycle(5.4*x)
        const bright=.57*cycle(wave)+.22*cycle(wave*2)+.16*cycle(wave*3)+.14*cycle(wave*4)
        const body=filter(Math.tanh(1.51*bright))
        const sub=cycle(wave*.5)*.49
        return .263*(body+sub)*vel*envelope(x,.014,.245,duration)
      })
    }
    const line=[1,2,4,3,1,2,3,4,2,1,2,3,1,4,2,3]
    if(i>=2&&i!==5&&i!==6){
      for(let j=0;j<16;j++){
        if((i<8&&j%2===0)||j%8===0)continue
        const p=notes[line[(j+i%3*3)%16]],f=note(p)
        const vel=.042*energy*(j%3?.49:1)
        lead.voice(t+j*.125,.47,.53*noise(),x=>{
          const a=f*x+.199*cycle(f*x*2)*Math.exp(-x*13)
          return vel*envelope(x,.003,.087,.47)*(cycle(a)+.22*cycle(2*a)+.17*cycle(a*3.004))
        })
      }
    }
    if(i>0){
      if(i!==5&&i!==6){
        for(let b=0;b<4;b++){
          if(i!==1||b%2===0)drums(kit,t+b*.5,energy)
          if(b%2===1)snare(kit,t+b*.5,energy*.91)
          hats(kit,t+b*.5+.25,.155*energy,.156)
          if(i>2){
            hats(kit,t+b*.5+.125,.066*energy,.057)
            hats(kit,t+b*.5+.375,.059*energy,.064)
          }
        }
      }else drums(kit,t,.5)
    }
  }
  for(const [t,p,d] of [
    [1,69,.52],[1.75,72,.28],[2,65,1.37],[3.5,64,.53],[4,62,1.37],[5.5,57,.61],
    [7.5,64,.46],[8,65,.611],[8.75,69,.49],[9.25,72,.37],[15.5,67,.32],
    [16,69,.59],[16.75,73,.49],[17.5,76,.42],[18,77,.93],[19,76,.48],
    [19.75,72,.28],[20,69,1.14],[21.25,65,.42],[21.75,67,.26],[22,69,1.27],
    [23.5,72,.4],[24,67,.88],[25.25,64,.42],[25.75,65,.34],[26,62,1.47],
    [27.5,69,.46],[28,65,1.25],[29.5,64,.34],[30,62,1.44]
  ]){
    for(const s of [-1,1]){
      const f=note(p)*(1+s*.00128)
      lead.voice(t,d+.36,.32*s,x=>{
        const tone=f*x+.023*cycle(x*5.35)+.131*cycle(f*2*x)*Math.exp(-x*7)
        const amp=(1-fade(x,d*.64,d+.36))*fade(x,0,.043)*Math.exp(-x*.77)
        return amp*(cycle(tone)*.039+cycle(tone*2.001)*.011+cycle(tone*3.002)*.004)
      })
    }
  }
  for(const [at,len,pan] of [[2.5,.74,.1],[4.5,.73,.4],[7.47,.98,-.32],[9.98,1.82,0],[13.63,1.12,-.51],[15.75,.45,.4],[18.5,2.3,.22],[22.5,1.19,-.29],[25.5,.82,.27],[28,1.45,-.48],[31.85,.9,.28]])sweep(kit,at,len,.37,pan)
  lead.echo(.375,.41,.39).room(.52,.813)
  pad.room(.59,.881)
  kit.room(.184,.719)
  const music=new Stem(n)
  for(let i=0;i<n;i++){
    const t=i/48000
    const depth=1-.38*Math.exp(-(t%.5)*11)
    for(let s=0;s<2;s++){
      const j=2*i+s
      music.data[j]=depth*(pad.data[j]*1.12+lead.data[j]*1.24+bass.data[j])+kit.data[j]*.74
    }
  }
  return music
}
