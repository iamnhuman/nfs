import {Stem,rate,noise,cycle,fade,band,low,envelope,rnd} from './mixer.mjs'
import {landfall} from '../../src/harbour.js'

function backfire(stem,t,pan,strength){
  const air=band(1100,1.3),body=band(466,.61)
  stem.voice(t,.42,pan,x=>strength*(.29*cycle(55*x+1.08*(1-Math.exp(-54*x)))*envelope(x,.001,.058,.42)
    +.67*air(noise())*envelope(x,.0007,.057,.41)+.34*body(noise())*envelope(x,.001,.098,.42)))
}
function impact(stem,t,pan,volume=1){
  const lowEnd=band(87,.77),blast=band(487,.83),debris=band(2225,.85)
  stem.voice(t,3.5,pan,x=>{
    const thump=cycle(39*x+2.33*(1-Math.exp(-37*x))+.048*cycle(14*x))
    return volume*(thump*envelope(x,.006,.29,1.81)*.5+
      lowEnd(noise())*envelope(x,.015,1.04,3.48)*4.64+
      blast(noise())*envelope(x,.014,.65,3.33)*.83+
      debris(noise())*envelope(x,.034,.45,2.52)*.24)
  })
  for(let i=0;i<110;i++){
    const side=(pan+.77*noise())*.57
    const start=t+rnd()**1.68*2.49
    const f=164+Math.pow(rnd(),2)*2090
    const speed=.038+rnd()*.19
    const rock=band(f,1.4+rnd()*2)
    const vol=(.08+rnd()*.18)*volume
    stem.voice(start,speed*5,side,x=>rock(noise())*envelope(x,.003,speed,speed*5)*vol)
    if(i%5===0){
      const pitch=1571+rnd()*2300
      stem.voice(start,.195,side,x=>(cycle(x*pitch)+cycle(x*pitch*1.43)*.5)*.016*envelope(x,.001,.029,.19))
    }
  }
}
function call(stem,t,side,strength){
  const breath=low(137),rough=low(63),bark=band(638,3.8),chest=band(241,2.84)
  const rasp=band(1328,2.1),jaw=band(430,2.65)
  let phase=0
  stem.voice(t,2.55,side,x=>{
    const arc=fade(x,0,.44)*(1-fade(x,.68,2.36))
    const growl=46+45*arc+8*cycle(x*2.11)+69*rough(noise())
    phase+=growl/rate
    const source=Math.tanh(2.33*(cycle(phase+.15*cycle(phase*.49))+.6*cycle(phase*2.01)+
      .4*cycle(phase*3.02)))+breath(noise())*2.84+noise()*.25
    const resonance=.093*source+.27*chest(source)+.24*bark(source)
    const stridor=Math.tanh(2.3*cycle(phase*3.16+.47*cycle(phase*1.457))+
      .57*cycle(phase*6.53)+noise()*.4)
    const call=.115*jaw(stridor)+.1*rasp(stridor)
    return (resonance+call)*arc*(.83+.17*cycle(x*18.47))*strength
  })
}
function atmosphere(stem,frames,fps){
  let lastHit=-10,lastGear=-4,lastPedal=-4
  for(let j=1;j<frames.length;j++){
    const a=frames[j-1],b=frames[j],t=j/fps
    if(b.cut)continue
    if(b.throttle<a.throttle-.22&&b.rpm>4700&&t-lastPedal>.62){
      const release=band(2980,1.83),resonance=band(1371,3.09)
      stem.voice(t,.46,-.08,x=>(release(noise())*.38+resonance(noise())*.27)*
        envelope(x,.034,.123,.46)*(.7+.3*cycle(18*x)))
      lastPedal=t
    }
    if(b.gear>a.gear&&t-lastGear>.21){
      backfire(stem,t+.024,-.14,.85)
      backfire(stem,t+.078,.112,.27)
      const gear=band(2112,1.12)
      stem.voice(t-.04,.32,.29,x=>gear(noise())*envelope(x,.054,.11,.32)*.35)
      lastGear=t
    }
    for(const [k,event] of landfall.entries()){
      const pan=k===0?-.18:-.42
      if(a.age!=null&&b.age!=null&&a.age<event-1.74&&b.age>=event-1.74)call(stem,t,pan,.96+k*.18)
      if(a.age!=null&&b.age!=null&&a.age<event&&b.age>=event&&t-lastHit>1.7){
        impact(stem,t+.057,pan)
        impact(stem,t+1.34,.47*pan,.61)
        lastHit=t
      }
    }
    if(a.m<962&&b.m>=962){
      const noiseBand=band(816,.78)
      stem.voice(t-.45,1.1,.16,x=>.25*noiseBand(noise())*Math.exp(-((x-.45)**2)/.052))
    }
    if(b.inside&&j%Math.round(.8*fps)===0){
      const rubber=band(674,2.12)
      stem.voice(t,.36,-.12,x=>rubber(noise())*envelope(x,.078,.135,.36)*.31)
    }
  }
}
export function engine({fps,poses},n){
  const motor=new Stem(n),field=new Stem(n),foley=new Stem(n)
  atmosphere(foley,poses,fps)
  const port=band(334,2.41),growl=band(145,1.39),rasp=band(920,1.36),cone=band(1641,2.33)
  const header=band(778,2.17),chain=band(2287,3.16),reeds=band(4713,2.11),valve=band(1929,1.63)
  const manifold=low(3200),cabinLow=low(1114),mod=low(39),flutter=low(28)
  const slipTone=low(24),squeal=band(1231,18),yowl=band(836,9.12)
  const roadL=band(1138,.75),roadR=band(1242,.69),tread=band(138,.97)
  const airL=band(370,.69),airR=band(384,.72),rainL=band(3808,1.23),rainR=band(3938,1.07)
  const level=low(7),pedal=low(15),rpm=low(16),down=low(5),slip=low(8),water=low(5)
  const balance=low(7),overtone=low(8),street=low(4)
  let phase=0,tire=0,shaft=0,rim=0,cylinder=-1,pulse=0,fire=0
  let dropout=0
  const charge=[1.01,.92,1.08,.984]
  const echoes=[1247,2677,5413,7501]
  for(let i=0;i<n;i++){
    const u=i*fps/rate,k=Math.min(poses.length-1,Math.floor(u))
    const a=poses[k],j=poses[Math.min(poses.length-1,k+1)],f=j.cut?0:u-k
    const blend=key=>a[key]+(j[key]-a[key])*f
    const v=blend('speed')
    const throttle=pedal(blend('throttle')),rev=rpm(blend('rpm')),slide=slip(blend('drift'))
    const inside=down(Number(a.inside)),rain=water(Number(a.sky===1))
    const wet=f>.43?j.sky===1:a.sky===1
    const velocity=fade(v,0,35)
    const gain=level((.44+.37*throttle+.18*slide)*Math.min(1.32,6.1/(a.distance||6))**.65)
    const rear=overtone(.5+.5*Math.cos(a.azimuth||0))
    const pan=balance((a.inside?.04:Math.sin(a.azimuth||0)*-.235))
    const target=1-.125*(1-a.rate)
    const spin=(1+.0034*cycle(i/rate*4.1)+.128*mod(noise()))*rev*target
    const fireHz=spin/30
    phase+=fireHz/rate
    if(phase>=1){
      phase-=1
      cylinder=(cylinder+1)%4
      fire=charge[cylinder]*(1+.175*noise())
      pulse=fire
    }
    pulse*=.949
    const sound=pulse*(.58+noise()*.35)
    const power=fire*(1-Math.exp(-34*phase))*Math.exp(-2.35*phase)
    const four=phase+cylinder
    const exhaust=power*(cycle(phase)+.28*cycle(phase*2.15)+.28*cycle(phase*4.23)+.22*noise())
    const note=.31*cycle(four*.5)+.23*cycle(four*.25)+.37*cycle(four*1.5)
    const pipe=port(sound)+.48*rasp(sound)+growl(sound)*1.2
    const intake=cone(exhaust+noise()*.1)*.32
    shaft+=spin/60*4.53/rate
    rim+=spin/60*8.52/rate
    const transmission=(.012*cycle(shaft)+.008*cycle(rim))*(1.42-.67*throttle)*velocity
    if(k>0&&a.gear>poses[k-1].gear&&!a.cut)dropout=1
    dropout*=.99943
    const clatter=(chain(noise())*.42+reeds(noise())*.31)*pulse
    const flap=valve(exhaust*.89+noise()*.23)*.37+header(pulse)*.66
    const growling=Math.tanh(manifold(exhaust*.67+pipe*1.43+intake*1.53+note*.27+flap*(.38+throttle))*1.67)+clatter
    const mic=cabinLow(growling)
    const direct=((1-inside*.88)*growling+inside*mic*.51)*gain*(.22+.067*rear)*(1-dropout*.46)
    const pitch=789+213*slide+78*cycle(i/rate*5.34)+459*slipTone(noise())+v*1.69
    tire+=pitch*target/rate
    const squeak=(cycle(tire+.11*cycle(tire*1.39))*.081+cycle(tire*1.53)*.037)*(.69+.24*cycle(37*i/rate))
    const skidding=(squeak+1.24*squeal(noise())+.93*yowl(noise()))*slide**.68*(1-.27*rain)
    const road=velocity*(.12+.053*rain)+slide*.08
    const rush=.308*velocity*velocity
    const grit=tread(noise())*velocity*.38+flutter(noise())*.15*(.38+velocity)
    const right=roadR(noise())*road+airR(noise())*rush+rainR(noise())*rain*(wet?.075:.054)
    const left=roadL(noise())*road+airL(noise())*rush+rainL(noise())*rain*(wet?.075:.054)
    const engine=direct+transmission
    const room=street((a.m<82||a.m>1820)?.87:a.m>800&&a.m<1140?.48:.115)
    motor.data[i*2]=engine*(1-pan)
    motor.data[i*2+1]=engine*(1+pan)
    const gainFX=1-inside*.48
    field.data[i*2]=(grit+left+skidding*.9)*gainFX
    field.data[i*2+1]=(grit+right+skidding)*gainFX
    for(let tap=0;tap<echoes.length;tap++){
      if(i<echoes[tap])continue
      const energy=.22*room/(1+.43*tap)
      field.data[i*2]+=motor.data[2*(i-echoes[tap])]*energy
      field.data[i*2+1]+=motor.data[2*(i-echoes[tap]+17+5*tap)+1]*energy
    }
  }
  foley.room(.52,.836)
  motor.room(.127,.689)
  return {motor,field,foley}
}
