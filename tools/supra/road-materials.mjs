import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {part,material,images,patch,v,levels,tau,hose,sin,cos} from './shop.mjs'
import {classic} from './road-profile.mjs'

const finish=(partName,name,...params)=>part(partName,material(name,...params))
export const paint=finish('CarBody_Primary_0','Primary',classic?0xebece8:0x23262e,classic?.254:.354,classic?.28:.54)
export const lacquer=finish('CarBody_Secondary_0','Secondary',0x0d1013,.324,.21)
export const trim=finish('Body_Trim','Seal',0x101116,.655)
export const carbon=finish('Undertray','Underbody',0x181a20,.49,.172)
export const metal=finish('Brightwork','PolishedTitanium',0xc5c5c2,.208,.9)
export const steel=finish('Hardware','Gunmetal',0x505760,.346,.756)
export const glass=finish('CarBody_Windows_0','Windows',0x143045,.13,.32,null,0,true)
export const red=finish('Ruby_Lenses','RedResin',0x8b0b10,.189,.34,null,.136)
export const amber=finish('Turn_Lenses','AmberResin',0xdc480c,.167,.247,null,.164)
export const pearl=finish('Backup_Lenses','Diffuser',0xacb0b2,.173,.39)
export const dipped=finish('Head_Optics','ProjectorLED',0xdaebff,.136,.23,null,1)
export const tailLight=finish('Tail_Optics','TailLED',0xff1a0a,.175,.28,null,1)
export const stop=finish('Stop_Optics','BrakeLED',0xb30603,.19,.2,null,.1)
export const backup=finish('Reverse_Optics','ReverseLED',0xcad0d2,.22,.17)
export const fog=finish('Fog_Optics','FogLED',0x9f1910,.16,.15,null,.48)
export const emblem=finish('Script','ChromeScript',0xdad9d6,.19,.78,null,.039)
export const shade=finish('LampCovers','LampGlass',0x303e4d,.106,.395,null,0,true)
export const bead=(to,points,r=.003,n=6)=>hose(to,points,r,n)
export function ellipse(to,sample,r,steps=36){
  hose(to,levels(0,tau,steps).slice(0,-1).map(t=>sample(cos(t),sin(t))),r,7,0,true)
}
export function emblemAt(center,scale=1,side=1){
  for(const [w,h,up,recess] of [[.05,.033,0,0],[.015,.031,0,.0016],[.037,.013,.011,.0007]]){
    ellipse(emblem,(x,y)=>v(center.x+x*w*scale,center.y+(up+y*h)*scale,center.z+side*recess),.0024*scale,31)
  }
}

// A single custom atlas covers plates, grille cells, instrument labels,
// the small GR insignia and embossed sidewall typography.
GlobalFonts.registerFromPath('node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2','Garage')
const canvas=createCanvas(1536,1024),c=canvas.getContext('2d')
const labels={}
function draw(name,x,y,w,h,bg,fn){
  c.save();c.translate(x,y)
  c.fillStyle=bg;c.fillRect(-3,-3,w+6,h+6)
  c.beginPath();c.rect(0,0,w,h);c.clip();fn(w,h);c.restore()
  labels[name]=(u,v)=>[(x+u*w)/canvas.width,(y+h*(1-v))/canvas.height]
}
function letter(label,x,y,w,h,color,font='800 145px Garage'){
  c.save();c.font=font;c.fillStyle=color
  const m=c.measureText(label)
  c.translate(x,y+h)
  c.scale(w/m.width,h/Math.max(1,m.actualBoundingBoxAscent))
  c.fillText(label,0,0);c.restore()
}
const ink='#203932',paper='#e9eae0'
draw('plate',6,6,768,384,paper,()=>{
  c.strokeStyle='#a8b1a7';c.lineWidth=6
  c.beginPath();c.roundRect(8,8,752,368,24);c.stroke()
  letter('横浜',218,32,162,79,ink,'bold 114px sans-serif')
  letter(classic?'３０１':'３３０',396,36,157,73,ink,'bold 114px sans-serif')
  letter(classic?'さ':'せ',37,191,74,87,ink,'bold 115px sans-serif')
  for(const [i,ch] of [...(classic?'80-93':'90-20')].entries())
    letter(ch,[127,263,396,474,609][i],ch==='-'?223:137,ch==='-'?59:108,ch==='-'?22:199,ink)
})
draw('gr',786,6,470,230,'#111316',(w,h)=>{
  c.fillStyle='#d80c18';c.fillRect(235,0,235,h)
  c.strokeStyle='#f5f5f1';c.lineWidth=10;c.strokeRect(4,4,w-8,h-8)
  c.save();c.transform(1,0,-.24,1,23,0)
  letter('G',42,35,155,161,'white');letter('R',260,35,154,161,'white')
  c.restore()
})
draw('sill',788,244,464,143,'transparent',()=>{
  c.transform(1,0,-.41,1,48,0)
  letter('G',34,6,157,129,'#f9f8ed')
  letter('R',225,6,162,129,'#ef201d')
})
draw('type',1264,6,266,102,'#17191b',()=>{
  letter(classic?'RZ':'3.0',16,13,231,73,classic?'#ed2f20':'#e7e5e6')
})
draw('radio',1264,118,266,263,'#090f14',()=>{
  letter(classic?' FM 78.0':'01    TOKYO',9,36,233,42,classic?'#ffae49':'#00ceef')
  for(let i=0;i<5;i++){
    c.fillStyle=i===1?'#ef492a':'#25353e';c.fillRect(14,107+27*i,239-i*14,12)
  }
})
for(const front of [false,true])draw(front?'front':'rubber',6,front?461:400,1524,53,'#242529',()=>{
  letter('B A Y S I D E',34,9,442,35,'#47484d')
  const size=front?'2 5 5':'2 7 5'
  letter(size+'  /  '+(classic?'3 0':'3 5')+'   Z R 1 9',596,14,336,23,'#424249')
  letter('S P O R T    R',1021,9,401,35,'#3f4045')
})
draw('mesh',6,532,1524,486,'#040509',()=>{
  for(let j=-2;j<48;j++)for(let i=-1;i<40;i++){
    c.beginPath()
    for(let k=0;k<=6;k++)c.lineTo(i*44+(j%2)*22+25.4*sin(k*tau/6),j*11.25+7.5*cos(k*tau/6))
    c.strokeStyle='#30353a';c.lineWidth=4.2;c.stroke()
    c.strokeStyle='#535558';c.lineWidth=1.1;c.stroke()
  }
})
images.set('Road markings',canvas.toBuffer('image/png'))
export const rubberLabel=labels.rubber,frontLabel=labels.front
export const meshLabel=labels.mesh
export const sillLabel=labels.sill
export const grLabel=labels.gr
export const prints=finish('CarBody_Print_0','Printing',0xffffff,.36,.087,'Road markings',.069)

export const print=(name,fn,out,n=12,m=1)=>patch(prints,n,m,fn,out,labels[name])
