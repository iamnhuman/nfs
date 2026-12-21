// All print artwork is vector-drawn at build time. Opaque ink covers the
// selectable body colour, clear space leaves the pearl or metallic base.
import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
import {images,material,part,patch,clamp} from './shop.mjs'

for(const [font,style] of [['800-normal','Pit'],['900-italic','Speed']]){
  const src='node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-'+font+'.woff2'
  if(!GlobalFonts.registerFromPath(src,style))throw Error('Missing '+src)
}
const night='#12161b',ice='#fbfbf6',red='#f11b23',heat='#ff6938'
function poly(c,ink,...points){
  c.beginPath()
  for(const p of points)c.lineTo(...p)
  c.closePath();c.fillStyle=ink;c.fill()
}
function mark(c,string,font,x,y,width,height,ink){
  c.save()
  c.font=(font==='Speed'?'italic 900 ':'800 ')+'160px '+font
  const m=c.measureText(string)
  c.translate(x,y+height)
  c.scale(width/m.width,height/Math.max(1,m.actualBoundingBoxAscent))
  c.fillStyle=ink;c.fillText(string,0,0)
  c.restore()
}
function plateNumber(c,w,h){
  c.fillStyle=night;c.fillRect(0,0,w,h)
  c.fillStyle=ice;c.fillRect(.019*w,.178*h,w*.962,h*.724)
  mark(c,'BAYSIDE    GT','Speed',w*.108,h*.043,w*.78,h*.1,ice)
  mark(c,'26','Speed',w*.084,h*.203,w*.8,h*.655,'#0a1014')
  c.fillStyle=red;c.fillRect(.02*w,.914*h,.628*w,.075*h)
  c.fillStyle=heat;c.fillRect(.667*w,.914*h,.312*w,.075*h)
}
function badge(c,x,y,w,h){
  c.fillStyle=night;c.fillRect(x,y,w,h)
  poly(c,red,[x+w*.57,y],[x+w,y],[x+w,y+h],[x+w*.434,y+h])
  mark(c,'G','Speed',x+.067*w,y+h*.108,w*.394,h*.768,ice)
  mark(c,'R','Speed',x+.533*w,y+h*.108,w*.402,h*.768,ice)
}
const livery=createCanvas(3072,3072),g=livery.getContext('2d')
for(const s of [1,-1]){
  g.save()
  g.translate(1536,s>0?768:1536)
  g.scale(-s*.6,-.6)
  poly(g,night,[-2380,50],[-1250,93],[-555,226],[163,253],[1480,813],[2450,775],[2450,0],[-2380,0])
  poly(g,red,[130,244],[720,551],[1535,807],[1127,550],[496,239],[391,102],[-606,87])
  poly(g,red,[552,543],[1484,847],[1196,799],[727,684])
  poly(g,heat,[544,436],[968,606],[761,497],[23,167])
  poly(g,ice,[278,215],[1354,674],[751,391])
  poly(g,night,[-920,212],[-926,416],[-818,460],[-422,189])
  poly(g,red,[-934,538],[-825,531],[-668,281],[-806,353])
  poly(g,red,[-2381,98],[-1753,538],[-1941,256],[-2234,93])
  poly(g,night,[-2420,528],[-1746,440],[-2110,406])
  for(let k=0;k<5;k++){
    const a=733+k*62
    poly(g,k===0?ice:red,[a,237],[a+15,237],[a+122,391],[a+108,388])
  }
  function at(z,y,w,h,draw){
    g.save();g.translate(z,y);g.scale(-s,-1);g.translate(-w*.5,-h*.5);draw(w,h);g.restore()
  }
  at(-445,472,324,351,(w,h)=>plateNumber(g,w,h))
  at(126,518,698,148,(w,h)=>{
    poly(g,night,[-19,3],[w+29,-10],[w,129],[-41,149])
    mark(g,'BAYSIDE','Speed',8,17,w*.734,103,ice)
    mark(g,'GT','Speed',w*.762,13,w*.224,103,red)
  })
  at(74,381,542,43,(w,h)=>mark(g,'P O R T    M O T O R W O R K S','Pit',0,0,w,h,night))
  at(-206,220,311,46,(w,h)=>mark(g,'TOYOTA','Pit',0,0,w,h,ice))
  at(-1947,364,162,79,(w,h)=>badge(g,0,0,w,h))
  at(-1938,496,171,29,(w,h)=>mark(g,'BAY  OIL','Speed',0,0,w,h,night))
  at(-1913,242,166,31,(w,h)=>mark(g,'SHINKO','Speed',0,0,w,h,ice))
  // Small contingency marks stay grouped by the number and fender,
  // leaving the illuminated door and shoulder graphics uninterrupted.
  at(-749,623,145,33,(w,h)=>mark(g,'S  /  26','Pit',0,0,w,h,night))
  at(-752,567,179,44,(w,h)=>{
    poly(g,night,[0,0],[w,0],[w-9,h],[-10,h])
    mark(g,'MOTOR  OIL','Speed',4,8,w-19,h-17,ice)
  })
  at(-537,258,140,26,(w,h)=>mark(g,'RACING','Pit',0,0,w,h,night))
  at(1019,701,141,33,(w,h)=>mark(g,'SHINKO','Pit',0,0,w,h,night))
  at(1933,260,168,41,(w,h)=>mark(g,'P O R T','Pit',0,0,w,h,red))
  at(1943,631,198,55,(w,h)=>mark(g,'SHINKO','Speed',0,0,w,h,ice))
  at(1943,579,185,27,(w,h)=>mark(g,'RACING   SERVICE','Pit',0,0,w,h,ice))
  at(1390,781,288,36,(w,h)=>mark(g,'BAY   MOTOR   OIL','Pit',0,0,w,h,ice))
  g.restore()
}
g.save()
g.translate(1536,2304)
g.scale(-.6,-.3)
poly(g,night,[-327,1270],[-147,1210],[417,2417],[334,2417])
poly(g,red,[64,1288],[202,1251],[516,2372],[472,2372])
poly(g,night,[-861,-926],[-676,-943],[-537,-2312],[-791,-2218])
poly(g,red,[-845,-1066],[-666,-986],[-441,-2382],[-565,-2399])
poly(g,night,[-604,-945],[-497,-944],[-356,-2397],[-404,-2399])
poly(g,red,[651,-911],[815,-923],[701,-2251],[480,-2392])
poly(g,night,[508,-949],[682,-958],[405,-2405],[371,-2405])
g.save()
g.translate(0,-1956)
g.rotate(Math.PI)
mark(g,'BAYSIDE','Speed',-391,-96,598,192,night)
mark(g,'GT','Speed',231,-96,163,192,red)
g.restore()
g.save()
g.translate(0,-1058)
g.rotate(Math.PI)
mark(g,'P O R T    M O T O R W O R K S','Pit',-219,-42,438,81,night)
g.restore()
g.save();g.translate(-248,31);plateNumber(g,496,484);g.restore()
g.restore()
images.set('Race ink',livery.toBuffer('image/png'))
export const sideInk=sign=>(u,w,p)=>[.5-sign*p.z/5.12,(sign===1?.25:.5)-p.y/5.12]
export const deckInk=(u,w,p)=>[.5-p.x/5.12,.75-p.z/10.24]
export const white=material('Primary',0xffffff,.225,.29,'Race ink')
export const black=material('Secondary',0x171b21,.345,.19)
export const trim=material('Seal',0x0b0e12,.65)
export const weave=material('Carbon',0x202328,.367,.47)
export const titanium=material('PolishedTitanium',0xb9b3a4,.29,.88)
export const steel=material('Gunmetal',0x444a53,.43,.78)
export const crimson=material('Accent',0xe91119,.27,.22)
export const panes=material('Windows',0x13374d,.13,.32,null,0,true)
export const main=part('CarBody_Primary_0',white),skirt=part('CarBody_Secondary_0',black)
export const seal=part('CarBody_Seal_0',trim),carbon=part('CarBody_Carbon_0',weave)
export const bolts=part('CarBody_Titanium_0',titanium),dark=part('CarBody_Gunmetal_0',steel)
export const vermilion=part('CarBody_Stripe_0',crimson)
export const glass=part('CarBody_Windows_0',panes)

const atlas=createCanvas(2048,1536),c=atlas.getContext('2d')
const labels={}
function draw(name,x,y,w,h,fill,fn){
  c.save()
  c.translate(x,y)
  c.fillStyle=fill;c.fillRect(-3,-3,w+6,h+6)
  fn(w,h)
  c.restore()
  labels[name]=(u,v)=>[(x+u*w)/atlas.width,(y+(1-v)*h)/atlas.height]
}
draw('wing',4,4,2040,190,night,()=>mark(c,'B A Y S I D E    G T', 'Pit',151,17,1738,151,ice))
draw('wind',4,204,2040,171,night,()=>{
  badge(c,183,14,280,142)
  mark(c,'G R   S U P R A','Speed',565,32,1232,104,ice)
})
draw('rear',4,385,1204,254,night,()=>{
  poly(c,red,[19,208],[117,29],[202,29],[103,208])
  poly(c,ice,[132,208],[230,29],[260,29],[162,208])
  mark(c,'BAYSIDE','Speed',262,38,682,171,ice)
  mark(c,'GT','Speed',964,37,193,172,red)
})
draw('race',1220,385,286,254,night,(w,h)=>plateNumber(c,w,h))
draw('toyota',4,650,1240,157,night,()=>mark(c,'T O Y O T A','Pit',37,15,1166,127,ice))
draw('gt',1520,385,516,254,night,(w,h)=>badge(c,0,0,w,h))
draw('rubber',4,820,2040,154,'#272727',()=>{
  for(let i=0;i<2;i++){
    mark(c,i?'S P O R T':'B A Y S I D E','Speed',i*1024+57,34,668,82,'#dbd4c4')
    mark(c,i?'GT500':'R 18','Pit',i*1024+788,52,172,48,'#e4ac2b')
  }
})
draw('service',1263,660,427,124,night,()=>{
  mark(c,'RACING  SERVICE','Pit',31,13,365,51,ice)
  c.fillStyle=red;c.fillRect(17,75,393,3)
  mark(c,'Y O K O H A M A','Pit',81,89,264,24,'#bdc5ce')
})
draw('tag',1703,656,330,147,ice,()=>{
  c.scale(330/776,1)
  poly(c,red,[21,125],[76,20],[162,20],[108,125])
  poly(c,night,[121,125],[176,20],[213,20],[158,125])
  mark(c,'SHINKO','Speed',213,19,522,105,night)
})
draw('mesh',4,984,2040,548,'#0b0d11',()=>{
  for(let j=-1;j<30;j++)for(let i=0;i<90;i++){
    const x=i*24+j%2*12,y=j*20
    c.beginPath()
    for(let k=0;k<=6;k++)c.lineTo(x+13.7*Math.sin(k*Math.PI/3),y+13.7*Math.cos(k*Math.PI/3))
    c.lineWidth=2.7;c.strokeStyle='#393a3f';c.stroke()
  }
})
images.set('Identification',atlas.toBuffer('image/png'))
export const decals=part('CarBody_Print_0',material('Printing',0xffffff,.41,.16,'Identification',.079))
export function print(name,point,axis,nu=12,nv=1){
  patch(decals,nu,nv,point,axis,(u,t)=>labels[name](clamp(u,0,1),clamp(t,0,1)))
}
export const tyreGraphic=labels.rubber
