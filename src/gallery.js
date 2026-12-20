import * as T from 'three'
import {panel,pt,rotation,structure} from './structure.js'
import {patina} from './bridge-materials.js'
import {source} from './bake-layout.js'

// All joints use the station of the road centreline. In a bend, the outer
// flange and the inner flange must span different lengths.
export const gallery={start:1324,bays:18,pitch:8}
export const endGallery=gallery.start+gallery.bays*gallery.pitch
const steel=0x617478,iron=0x293137,glass=0x9daaa3,cream=0xdfc6a3
const green=0x46777b,deep=0x295157,orange=0xc85d2c,ochre=0xe8ab3e
const sides=[-1,1]
const cross=[[12.35,10.96],[11.76,12.6],[10.09,14.55],[7.58,16.19],[4.15,17.26],[0,17.69]]

function nameplate(){
  return panel(1536,244,(c,w,h)=>{
    c.fillStyle='#1b3338';c.fillRect(0,0,w,h)
    c.strokeStyle='#a8b1a1';c.lineWidth=5;c.strokeRect(8,8,w-16,h-16)
    c.fillStyle='#e2e0c8';c.textAlign='center'
    c.font='bold 111px sans-serif';c.fillText('南 港 連 絡 橋',773,133,896)
    c.font='600 42px sans-serif';c.fillStyle='#9cb7b2'
    c.fillText('S O U T H     H A R B O U R     B R I D G E',771,201,830)
    for(const x of [34,w-270]){
      c.fillStyle='#bd4724';c.fillRect(x,32,236,181)
      c.font='bold 134px Arial';c.fillStyle='#fce6c0';c.fillText('03',x+118,177)
    }
    for(let i=0;i<23;i++)for(const y of [15,h-15]){
      c.fillStyle='#53554e';c.fillRect(24+67*i,y,7,6)
    }
  },.18)
}

export function addGallery(scene,track,maps){
  const root=new T.Group()
  root.name='South harbour / arched span'
  const {block,strut,commit}=structure(root,'South span')
  const zinc=patina(new T.MeshStandardMaterial({name:'Salvaged steel',metalness:.32,roughness:.59}),maps.bridge,1)
  const oxide=patina(new T.MeshStandardMaterial({name:'Oxide primer',metalness:.22,roughness:.67}),maps.bridge,2)
  const stone=patina(new T.MeshStandardMaterial({name:'Piers',roughness:.84}),maps.bridge,0)
  const rail=new T.MeshStandardMaterial({name:'Rolled strapping',roughness:.51,metalness:.49})
  rail.userData.structural=true
  const bulbs=new T.MeshBasicMaterial({name:'Bridge work lights'})
  const sign=nameplate()
  const {start,pitch,bays}=gallery
  const point=(m,x,y)=>{
    const p=track.at(m,x)
    return pt(p.x,y,p.z)
  }
  function piece(mat,col,m,x,y,w,h,d,cast=false,tilt=0){
    const p=track.at(m,x)
    block(mat,col,p.x,y,p.z,w,h,d,rotation(0,p.heading,tilt),cast)
  }
  function ribbon(mat,col,m,x,y,w,h,cast=false,tilt=0){
    const a=point(m,x,y),b=point(m+pitch,x,y)
    const heading=Math.atan2(a.x-b.x,a.z-b.z)
    block(mat,col,(a.x+b.x)*.5,y,(a.z+b.z)*.5,w,h,a.distanceTo(b)+.021,
      rotation(0,heading,tilt),cast)
  }
  function portal(m,signFacing){
    const q=track.at(m)
    const beam=(x,y,w,h,d,c,mat=rail,casts=false)=>piece(mat,c,m,x,y,w,h,d,casts)
    // Support the double-sided cast nameboard from the entrance arch.
    for(const x of [-5.35,-3.9,0,3.9,5.35]){
      const height=Math.abs(x)>4?16.8:17.2
      beam(x,(height+12.37)*.5,.222,height-12.37,.32,steel,zinc,true)
    }
    beam(0,12.69,11.78,1.984,.6,deep,zinc,true)
    for(const y of [11.69,13.69])beam(0,y,12,.161,.83,steel)
    block(sign,0xffffff,q.x+.332*signFacing*Math.sin(q.heading),12.69,
      q.z+.332*signFacing*Math.cos(q.heading),11.42,1.82,.067,rotation(0,q.heading+(signFacing<0?Math.PI:0),0),false)
    for(const side of sides){
      for(let k=0;k<4;k++){
        const a=point(m,side*(5.38+k*1.64),k%2?13.65:11.7)
        const b=point(m,side*(7.02+k*1.64),k%2?11.7:13.65)
        strut(zinc,green,a,b,.19,.207,true)
      }
      beam(side*9.1,11.72,6.39,.37,.681,deep,zinc,true)
      for(const x of [6.68,8.92]){
        beam(x*side,11.38,1.78,.38,.97,iron)
        beam(x*side,11.153,1.51,.082,.759,[3.8,2.19,.82],bulbs)
      }
      const p=point(m,side*7.81,11.02)
      source(scene,p.toArray(),[1,.58,.238],78,1.57)
    }
  }
  for(let i=0;i<=bays;i++){
    const m=start+i*pitch,major=i%6===0
    const width=major?1.11:.69
    const depth=major?1.64:.69
    const coating=major?deep:green
    for(const s of sides){
      const x=12.35*s
      const body=(a,y,w,h,d,c,mat=rail,shadow=false)=>piece(mat,c,m,s*a,y,w,h,d,shadow)
      body(12.35,-2.55,2.09,6.51,depth+1.21,0x9c9787,stone,true)
      body(12.35,.812,1.82,.34,depth+.64,iron,rail,true)
      body(12.35,1.11,1.61,.284,depth+.499,orange,oxide)
      body(12.35,6.181,width,9.983,depth,coating,zinc,true)
      for(const dir of sides)body(12.35+dir*width*.5,6.181,.124,10.052,depth+.244,coating,zinc,true)
      for(const y of [1.55,2.46,7.71,10.67]){
        body(12.35,y,width+.293,.15,depth+.343,iron)
        body(12.35,y+.104,width+.334,.083,depth+.327,steel)
      }
      for(const dir of sides){
        for(let j=0;j<6;j++)piece(rail,steel,m+dir*depth*.39,s*(12.35-width*.5-.1),1.382+.242*j,.109,.107,.123)
        if(major)strut(rail,glass,point(m+.38*dir,s*11.623,2.53),point(m+.38*dir,s*11.623,9.82),.143)
      }
      if(major){
        body(11.625,4.01,.37,1.856,1.177,iron)
        body(11.399,4.01,.13,1.65,1.089,0xa0997c)
        body(11.312,4.117,.069,.418,.291,orange)
        body(11.319,4.548,.066,.12,.501,iron)
      }
      // Variable-depth built-up steel ribs. The top and bottom cap plates
      // form continuous rims, leaving an open central skylight.
      for(let j=0;j<cross.length-1;j++){
        const [u,v]=cross[j],[u1,v1]=cross[j+1]
        const angle=s*Math.atan2(v1-v,u1-u)
        const cx=s*(u+u1)/2,cy=(v+v1)/2,dx=Math.hypot(u1-u,v1-v)+.108
        const web=major?1.17:.728
        piece(zinc,coating,m,cx,cy,dx,web,depth*.61,true,angle)
        for(const dir of sides){
          const offset=web*.5*dir
          piece(zinc,green,m,cx-Math.sin(angle)*offset,cy+Math.cos(angle)*offset,
            dx+.105,.109,depth,false,angle)
        }
        if(major||j===2)body(u,v,.88,1.071,depth+.14,major?orange:green,major?oxide:zinc)
      }
      if(i===bays)continue
      // Alternating braced and open bays leave real apertures for the
      // low western sun. The shadowed side is a maintenance arcade.
      const facing=(i%2===0?1:-1)*s
      const stick=(from,to,d,c=steel,casts=false,square=false)=>
        strut(square?zinc:rail,c,point(m+from[0],s*from[1],from[2]),
          point(m+to[0],s*to[1],to[2]),d,square?d*.79:0,casts)
      const run=(a,y,w,h,c,mat=zinc,cast=false)=>ribbon(mat,c,m,a*s,y,w,h,cast)
      run(12.39,10.492,.832,1.57,deep,zinc,true)
      run(12.39,9.721,1.02,.154,green,zinc,true)
      run(12.38,1.018,.798,.47,green,zinc,true)
      run(12.38,-.293,2.48,.57,deep,zinc,true)
      for(const y of [2.235,8.17])run(12.46,y,.214,.298,green,zinc,true)
      if(i%3!==1||s===1){
        stick([0,12.31,facing>0?1.15:9.873],[pitch,12.31,facing>0?9.873:1.15],.386,green,true,true)
        if(i%3===0)stick([0,12.397,facing<0?1.15:9.873],[pitch,12.397,facing<0?9.873:1.15],.273,deep,true,true)
      }
      if(s===1||i%6===1||i%6===4){
        run(12.837,5.316,.173,6.299,s===1?deep:green,zinc,true)
        for(let j=1;j<8;j++)piece(zinc,j===4?green:deep,m+j,s*12.718,5.31,.129,6.09,.104,false)
        run(12.833,8.468,.53,.185,orange,oxide,true)
      }
      if(s===1){
        for(const [dy,size,c] of [[4.728,.335,iron],[5.18,.39,orange],[5.7,.152,cream],[7.414,.462,steel]]){
          stick([0,11.758,dy],[pitch,11.758,dy],size,c)
          stick([3.37,11.758,dy],[3.557,11.758,dy],size+.145,iron)
        }
        piece(rail,iron,m+3.46,s*11.889,6.152,.57,3.94,.254)
        run(11.728,3.598,1.227,.244,green,zinc,true)
        run(11.183,4.498,.094,.094,ochre,rail)
        for(let j=1;j<8;j+=2)piece(rail,ochre,m+j,s*11.183,4.05,.081,.926,.081)
      }else{
        for(let j=1;j<4;j++){
          const centre=m+j*2
          piece(zinc,green,centre,x,8.935,.17,1.66,.16)
          if(i%3===0)piece(zinc,green,centre,x,5.266,.222,6.13,.167,true)
        }
        run(11.974,8.289,.286,.18,orange,oxide)
      }
      // Standing seams, rolled edges and bracing on the two lean-to roofs.
      for(let k=0;k<3;k++){
        const [a,b]=cross[k],[a1,b1]=cross[k+1]
        ribbon(zinc,deep,m,s*(a+a1)/2,(b+b1)/2+.556,Math.hypot(a1-a,b1-b)+.105,.141,
          true,s*Math.atan2(b1-b,a1-a))
        run(a,b+.39,.255,.286,steel,rail,true)
      }
      run(7.57,16.38,.667,.787,green,zinc,true)
      run(4.15,17.254,.473,.54,green,zinc,true)
      stick([0,7.68,16.092],[pitch,4.11,17.317],.166,steel,true,true)
      if(i%3!==1)stick([0,4.147,17.35],[pitch,0,17.639],.194,green,true,true)
      if(i%2===0){
        const centre=m+3.5,arm=s*7.45
        for(const d of [-1.26,1.26])strut(rail,iron,point(centre+d,arm,14.92),point(centre+d,arm,16.221),.125)
        piece(rail,iron,centre,arm,14.773,.881,.354,3.525)
        piece(rail,steel,centre,arm,14.611,.967,.154,3.664)
        piece(bulbs,[2.63,3.79,4.431],centre,arm,14.487,.347,.112,3.27)
        source(scene,point(centre,arm,14.28).toArray(),[.53,.833,1],80,1.56)
      }
    }
    if(major){
      piece(oxide,orange,m,0,17.67,1.92,1.38,depth+.05,true)
      piece(rail,steel,m,0,18.53,2.262,.372,depth+.39)
    }
  }
  portal(start,1);portal(endGallery,-1)
  commit()
  scene.add(root)
  return root
}
