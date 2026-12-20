import * as T from 'three'
import {sun,panoramaRotation} from './light.js'
import {seeded} from './structure.js'

// Port, wheelhouse, passenger car, factory. Each tile is the far wall of an
// interior. The return walls, reveal, external glass and blinds are separate.
function interiors(){
  const c=document.createElement('canvas')
  c.width=2048;c.height=1024
  const g=c.getContext('2d'),rnd=seeded(0x81fe)
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    g.save();g.translate(i*256,j*256)
    g.beginPath();g.rect(0,0,256,256);g.clip()
    const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
    const cool=j===1||j===2||i%3===0
    const lit=cool?'#cadce1':'#ffd997',shadow=cool?'#1f3339':'#4f3526'
    const grad=g.createRadialGradient(54+153*rnd(),8,4,128,20,250)
    grad.addColorStop(0,lit);grad.addColorStop(.53,cool?'#59707a':'#af784a')
    grad.addColorStop(1,shadow)
    rect(0,0,256,256,grad)
    for(let k=0;k<6;k++)rect(12+k*48,0,2,255,'#131c2449')
    rect(0,4,256,11,'#24303c')
    if(j===0){
      // Bunkrooms, lockers and a narrow chart shelf.
      const x=i%2?27:131
      rect(x,48,97,189,'#24343b');rect(x+5,52,87,181,'#879092')
      for(let k=0;k<7;k++)rect(x+11,k*4+71,56,2,'#414846')
      rect(x+78,122,6,19,'#2d3334')
      const y=139+i*5
      rect(0,y,256,12,shadow);rect(0,y+61,256,48,'#101e25')
      for(let k=0;k<6;k++)rect(153+k*13,y-rnd()*22-9,11,27,['#984935','#243c47',shadow][k%3])
      rect(0,y,256,5,'#384449')
    }else if(j===1){
      // Reflected passage beyond a dark control desk. The radar display
      // has range rings, a radial trace, then a foreground console lip.
      rect(0,24,256,96,'#32474d')
      for(let k=0;k<3;k++)rect(5+86*k,27,79,88,'#779096')
      rect(0,176,256,80,'#1d2b31')
      const x=26+rnd()*115
      rect(x,109,98,78,'#13212b');rect(x+5,115,88,61,'#196466')
      g.lineWidth=1.6;g.strokeStyle='#64d7ad'
      for(const k of [10,20,28]){g.beginPath();g.arc(x+46,145,k,0,6.283);g.stroke()}
      rect(x+45,119,1.5,56,'#75cec7')
      for(let k=0;k<17;k++)rect(k*15,201,9,6,rnd()>.5?'#937146':'#919a8d')
    }else if(j===2){
      rect(0,34,256,119,'#243b44')
      for(let k=0;k<3;k++)rect(k*95+6,39,88,104,'#4f5a65')
      rect(0,170,256,86,'#672e31')
      for(let k=0;k<2;k++){
        const x=48+k*135
        rect(x,0,4,260,'#c6cdc9')
        rect(x+24,0,4,62,'#e2dccc')
        g.lineWidth=5;g.strokeStyle='#e9dbc9'
        g.beginPath();g.arc(x+26,72,11,0,6.283);g.stroke()
      }
      if(i%3!==1){
        const x=58+Math.floor(140*rnd())
        g.fillStyle='#17232a';g.beginPath();g.ellipse(x,139,23,30,0,0,6.29);g.fill()
        g.beginPath();g.roundRect(x-45,163,90,126,25);g.fill()
      }
    }else{
      rect(0,161,256,95,'#263441')
      for(let k=0;k<4;k++){
        const x=k*68,y=131-rnd()*65
        rect(x,y,61,186,shadow);rect(x+5,y+5,54,142,'#454944')
        rect(x+41,y+8,15,9,'#bda867')
        for(let t=0;t<5;t++)rect(x+12,y+22+5*t,29,3,'#24292b')
      }
      rect(0,48,256,9,'#33383d')
    }
    rect(35,14,186,9,lit)
    for(let k=0;k<135;k++)rect(255*rnd(),255*rnd(),1.6,1.4,'#1015192f')
    g.restore()
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}
export function portGlass(maps,weather){
  const material=new T.MeshBasicMaterial({name:'Laminated port glazing',vertexColors:true,fog:false})
  material.userData.bakeTint=new T.Color(.038,.066,.079)
  material.customProgramCacheKey=()=> 'harbour-glass-2'
  const rooms=interiors()
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      rooms:{value:rooms},reflectionSky:{value:maps.hdr},skyAngle:{value:panoramaRotation},
      weatherPort:weather?.uniform||{value:new T.Vector4(0,0,.7,1)},sunPort:{value:sun}
    })
    shader.vertexShader=`
      attribute vec2 profile;
      varying vec2 aperture;
      varying vec3 filmN,glassP,lightColor;
      flat varying vec2 room;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        glassP=p.xyz;aperture=uv;room=profile;lightColor=color;
        filmN=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`
    shader.fragmentShader=`
      uniform sampler2D rooms,reflectionSky;
      uniform float skyAngle;
      uniform vec4 weatherPort;
      uniform vec3 sunPort;
      varying vec2 aperture;
      varying vec3 filmN,glassP,lightColor;
      flat varying vec2 room;
      void main(){
        vec3 view=normalize(cameraPosition-glassP);
        vec3 normal=normalize(filmN);
        vec3 right=normalize(cross(vec3(0.,1.,0.),normal));
        float front=max(.003,dot(normal,view));
        float distanceTo=distance(cameraPosition,glassP);
        float bridge=float(room.x==1.);
        float train=float(room.x==2.);
        float cabin=float(room.x==0.);
        // A finite box behind the pane. First exit from its sides or back
        // provides perspective parallax without alpha sorting in the mirrors.
        vec2 direction=vec2(-dot(view,right),-dot(view,cross(normal,right)))/front;
        direction*=vec2(.33,.49)*mix(1.,.74,bridge+train);
        vec2 hit=(mix(vec2(0.),vec2(1.),step(vec2(0.),direction))-aperture)/
          (sign(direction+vec2(1e-7))*max(vec2(1e-6),abs(direction)));
        float t=clamp(min(hit.x,hit.y),0.,1.);
        vec2 farUV=aperture+t*direction;
        vec2 bias=vec2(floor(room.y*8.),3.-room.x);
        vec2 coords=(bias+.039+.922*clamp(farUV,0.,1.))*vec2(.125,.25);
        vec3 wall=texture2D(rooms,coords).rgb;
        float lamp=.92+.88*weatherPort.x;
        vec3 inside=mix(vec3(.026,.036,.041),wall,smoothstep(.16,1.,t))*lightColor*lamp;
        vec2 rim=min(aperture,1.-aperture);
        float aa=clamp(max(fwidth(aperture.x),fwidth(aperture.y)),.001,.18);
        float edge=mix(smoothstep(.008,.047+aa,min(rim.x,rim.y)),.9,smoothstep(.045,.19,aa));
        float blind=cabin*smoothstep(.33,.55,room.y)*smoothstep(.032,.049,aperture.y-.62*fract(room.y*26.));
        float slat=.5+.5*cos(94.24778*aperture.y);
        slat=mix(slat,.5,smoothstep(.012,.071,aa));
        inside=mix(inside,vec3(.043,.039,.035)+.43*lightColor*(.34+slat),.61*blind);
        vec3 ray=reflect(-view,normal);
        vec2 p=vec2(fract(.5+(atan(ray.z,ray.x)+skyAngle)*.15915494),
                    .5+asin(clamp(ray.y,-1.,1.))*.31831);
        vec3 hdr=min(vec3(4.),textureLod(reflectionSky,p,3.3).rgb);
        vec3 outside=mix(vec3(.022,.047,.065),hdr*vec3(.134,.225,.341),smoothstep(-.24,.22,ray.y));
        outside=mix(outside,outside*.152+vec3(.017,.031,.058),weatherPort.x);
        outside+=weatherPort.w*vec3(1.,.57,.24)*.91*pow(max(0.,dot(sunPort,ray)),115.);
        float fresnel=.103+.093*bridge+.67*pow(1.-clamp(front,0.,1.),4.);
        vec3 colour=mix(inside,outside,fresnel)+vec3(.007,.018,.028);
        float fog=1.-exp(-.00166*max(0.,distanceTo-21.));
        gl_FragColor=vec4(mix(colour*(.27+.73*edge),mix(vec3(.21,.174,.2),vec3(.02,.034,.066),weatherPort.x),fog),1.);
      }`
  }
  return material
}
