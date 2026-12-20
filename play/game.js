(()=>{var Ve=s=>document.getElementById(s),Tu=s=>Math.round(s).toLocaleString("ru-RU"),Au=s=>String(s).padStart(2,"0"),Dc=s=>Math.floor(s/60)+":"+Au(Math.floor(s%60))+"."+Au(Math.floor(100*s)%100);function xx(){let s=(r,o)=>[120+Math.sin(r*Math.PI/180)*o,120-Math.cos(r*Math.PI/180)*o],e=(r,o,a)=>"M"+s(r,a)+" A"+a+" "+a+" 0 "+(o-r>180?1:0)+" 1 "+s(o,a),t=(r,o,a,c="")=>'<path d="'+r+'" fill="none" stroke="'+o+'" stroke-width="'+a+'" '+c+"/>",n=t(e(-129,129,109),"#ffffff60",2)+t(e(-129,129,100),"#22283399",10)+t(e(77,129,100),"#ff4e30a6",10)+t(e(-129,129,100),"#fff",8,'id="rpm" pathLength="1"');for(let r=0;r<=40;r++){let o=-129+r*258/40,a=r%5===0,c=r>=32?"#ff6541":"white";if(n+=t("M"+s(o,94)+" L"+s(o,a?82:89),c,a?2.2:1),a){let[l,h]=s(o,73);n+='<text x="'+l+'" y="'+(h+4)+'" fill="'+c+'" font-size="12" font-weight="bold" text-anchor="middle">'+r/5+"</text>"}}let i=e(138,222,99);n+=t(i,"#143849",7)+t(i,"#65efff",5,'id="fuel" pathLength="1"'),Ve("dial").innerHTML=n}function vx(s){let e=document.createElement("canvas"),t=Ve("map"),n=t.getContext("2d");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),r=c=>c*.744+363,o=c=>c*.744+207;i.lineJoin="round",i.lineCap="round",i.beginPath();for(let c of s.points)i.lineTo(r(c.x),o(c.z));i.closePath(),i.strokeStyle="#151e2cc9",i.lineWidth=19,i.stroke(),i.strokeStyle="#fcfcfccc",i.lineWidth=9,i.stroke(),i.fillStyle="#151e2c",i.fillRect(r(0)-15,o(186)-5,30,10),i.fillStyle="white";for(let c=0;c<6;c++)i.fillRect(r(0)-15+c*5,o(186)-5+c%2*5,5,5);function a(c,l,h){n.save(),n.translate(r(c.x),o(c.z)),n.rotate(-c.heading),n.scale(h,h),n.lineJoin="round",n.fillStyle=l,n.strokeStyle="#fff",n.lineWidth=3.4,n.beginPath(),n.moveTo(0,-25),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.fill(),n.stroke(),n.restore()}return(c,l)=>{n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0),l?.active&&(n.beginPath(),n.arc(r(l.car.x),o(l.car.z),l.near?23:16,0,2*Math.PI),n.fillStyle="#15355e",n.fill(),n.strokeStyle="#65efff",n.lineWidth=5,n.stroke(),a(l.car,"#65efff",.56)),a(c,"#ff562a",1)}}function Rp(s){xx();let e=vx(s),t;function n(r){clearTimeout(t),Ve("notice").textContent=r,Ve("notice").classList.add("show"),t=setTimeout(()=>Ve("notice").classList.remove("show"),1580)}let i=(r,o)=>{let a=Ve(r);a.textContent!==String(o)&&(a.textContent=o)};return{say:n,pair(r){Ve("linkInfo").hidden=!r.active,Ve("pairGuide").hidden=!r.active,i("pairLabel",r.active?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),i("pairBest",r.best.toFixed(2)+" \u0441"),r.active&&(i("separation",Math.round(r.distance)+" \u043C"),i("linkTime",r.link.toFixed(2)+" \u0441"),Ve("linkInfo").classList.toggle("matched",r.near))},records(r){i("best",Tu(r.record)),i("lapbest",r.bestLap?Dc(r.bestLap):"\u2014")},update(r,o,a,c){e(r,c),i("score",Tu(o.total)),i("lap",o.outlap?"\u2014":Au(o.lap)),i("time",o.outlap?"\u0434\u043E \u0441\u0442\u0430\u0440\u0442\u0430":Dc(o.lapTime)),i("speed",Math.round(r.speed*3.6)),i("gear",r.gear===-1?"R":r.gear),Ve("rpm").setAttribute("stroke-dasharray",r.rpm/8e3+" 1"),Ve("rpm").setAttribute("stroke",r.rpm>=6400?"#ff512a":"white"),Ve("fuel").setAttribute("stroke-dasharray",r.boost+" 1"),Ve("combo").hidden=o.chain<1,o.chain>=1&&(i("chain","+"+Tu(o.chain)),i("multi","\xD7"+o.multiplier),Ve("grace").style.transform="scaleX("+o.grace/1.55+")"),Ve("keys").style.opacity=a?"0":"1"}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xm=0,yf=1,vm=2;var _f=1,Ll=2,Ai=3,Jn=0,rn=1,gt=2,rs=0,Ki=1,zn=2,Mf=3,wf=4,bm=5,Ss=100,ym=101,_m=102,Mm=103,wm=104,Sm=200,Tm=201,Am=202,Em=203,ul=204,fl=205,Rm=206,Cm=207,Pm=208,Im=209,Lm=210,Dm=211,Fm=212,km=213,Um=214,Dl=0,Fl=1,kl=2,Ws=3,Ul=4,zl=5,Nl=6,Bl=7,Sf=0,zm=1,Nm=2,os=0,Bm=1,Om=2,Vm=3,Ol=4,Hm=5,Gm=6,Wm=7,rf="attached",Xm="detached",Tf=300,or=301,ar=302,yo=303,Vl=304,Wa=306,Kt=1e3,Hn=1001,no=1002,tn=1003,Hl=1004;var cr=1005;var ot=1006,_o=1007;var At=1008;var yn=1009,Af=1010,Ef=1011,Mo=1012,Gl=1013,Ei=1014,En=1015,on=1016,Wl=1017,Xl=1018,wo=1020,Rf=35902,Cf=35899,Pf=1021,If=1022,Nn=1023,io=1026,So=1027,Qn=1028,ql=1029,Lf=1030,jl=1031;var Yl=1033,Xa=33776,qa=33777,ja=33778,Ya=33779,Kl=35840,Zl=35841,Jl=35842,$l=35843,Ql=36196,eh=37492,th=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,gh=36492,xh=36494,vh=36495,bh=36283,yh=36284,_h=36285,Mh=36286;var Xs=2300,qs=2301,hl=2302,of=2400,af=2401,cf=2402,qm=2500;var Df=0,Ka=1,To=2,jm=3200,wh=3201;var Ff=0,Ym=1,as="",pt="srgb",hn="srgb-linear",ha="linear",Pt="srgb";var Hs=7680;var lf=519,Km=512,Zm=513,Jm=514,kf=515,$m=516,Qm=517,e0=518,t0=519,dl=35044,_n=35048;var Uf="300 es",mi=2e3,ua=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,oa=Math.PI/180,js=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function zf(s,e){return(s%e+e)%e}function bx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yx(s,e,t){return s!==e?(t-s)/(e-s):0}function aa(s,e,t){return(1-t)*s+t*e}function _x(s,e,t,n){return aa(s,e,1-Math.exp(-t*n))}function Mx(s,e=1){return e-Math.abs(zf(s,e*2)-e)}function wx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Sx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ax(s,e){return s+Math.random()*(e-s)}function Ex(s){return s*(.5-Math.random())}function Rx(s){s!==void 0&&(Cp=s);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cx(s){return s*oa}function Px(s){return s*js}function Ix(s){return(s&s-1)===0&&s!==0}function Lx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Fx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ye={DEG2RAD:oa,RAD2DEG:js,generateUUID:ci,clamp:dt,euclideanModulo:zf,mapLinear:bx,inverseLerp:yx,lerp:aa,damp:_x,pingpong:Mx,smoothstep:wx,smootherstep:Sx,randInt:Tx,randFloat:Ax,randFloatSpread:Ex,seededRandom:Rx,degToRad:Cx,radToDeg:Px,isPowerOfTwo:Ix,ceilPowerOfTwo:Lx,floorPowerOfTwo:Dx,setQuaternionFromProperEuler:Fx,normalize:Ct,denormalize:pi},de=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let w=Math.sqrt(b),A=Math.atan2(w,p*y);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}let M=a*y;if(c=c*g+d*M,l=l*g+f*M,h=h*g+m*M,u=u*g+x*M,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eu.copy(this).projectOnVector(e),this.sub(Eu)}reflect(e){return this.sub(Eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eu=new k,Pp=new St,lt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],b=i[4],M=i[7],w=i[2],A=i[5],S=i[8];return r[0]=o*x+a*y+c*w,r[3]=o*g+a*b+c*A,r[6]=o*p+a*M+c*S,r[1]=l*x+h*y+u*w,r[4]=l*g+h*b+u*A,r[7]=l*p+h*M+u*S,r[2]=d*x+f*y+m*w,r[5]=d*g+f*b+m*A,r[8]=d*p+f*M+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new lt;function Nf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function so(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function n0(){let s=so("canvas");return s.style.display="block",s}var Ip={};function ro(s){s in Ip||(Ip[s]=!0,console.warn(s))}function i0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(i.r=to(i.r),i.g=to(i.g),i.b=to(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===as?ha:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Lp,fromXYZ:Dp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}var vt=kx();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zr,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=so("canvas")),zr.width=e.width,zr.height=e.height;let i=zr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ux=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Cu(i[o].image)):r.push(Cu(i[o]))}else r=Cu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zx=0,Pu=new k,un=class s extends Zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=ot,o=At,a=Nn,c=yn,l=s.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ci(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Tf;un.DEFAULT_ANISOTROPY=1;var Fe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(f+1)/2,w=(p+1)/2,A=(h+d)/4,S=(u+x)/4,T=(m+g)/4;return b>M&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=S/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=S/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Fe(0,0,e,t),this.scissorTest=!1,this.viewport=new Fe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new un(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var li=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fc.copy(n.boundingBox)),Fc.applyMatrix4(e.matrixWorld),this.union(Fc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),kc.subVectors(this.max,Yo),Nr.subVectors(e.a,Yo),Br.subVectors(e.b,Yo),Or.subVectors(e.c,Yo),vs.subVectors(Br,Nr),bs.subVectors(Or,Br),Ns.subVectors(Nr,Or);let t=[0,-vs.z,vs.y,0,-bs.z,bs.y,0,-Ns.z,Ns.y,vs.z,0,-vs.x,bs.z,0,-bs.x,Ns.z,0,-Ns.x,-vs.y,vs.x,0,-bs.y,bs.x,0,-Ns.y,Ns.x,0];return!Iu(t,Nr,Br,Or,kc)||(t=[1,0,0,0,1,0,0,0,1],!Iu(t,Nr,Br,Or,kc))?!1:(Uc.crossVectors(vs,bs),t=[Uc.x,Uc.y,Uc.z],Iu(t,Nr,Br,Or,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new k,new k,new k,new k,new k,new k,new k,new k],ui=new k,Fc=new kn,Nr=new k,Br=new k,Or=new k,vs=new k,bs=new k,Ns=new k,Yo=new k,kc=new k,Uc=new k,Bs=new k;function Iu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Bs.fromArray(s,r);let a=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nx=new kn,Ko=new k,Lu=new k,nn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ko,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Lu)),this.expandByPoint(Ko.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new k,Du=new k,zc=new k,ys=new k,Fu=new k,Nc=new k,ku=new k,Ys=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Du.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(Du);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zc),a=ys.dot(this.direction),c=-ys.dot(zc),l=ys.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Du).addScaledVector(zc,d),f}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,i,r){Fu.subVectors(t,e),Nc.subVectors(n,e),ku.crossVectors(Fu,Nc);let o=this.direction.dot(ku),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let c=a*this.direction.dot(Nc.crossVectors(ys,Nc));if(c<0)return null;let l=a*this.direction.dot(Fu.cross(ys));if(l<0||c+l>o)return null;let h=-a*ys.dot(ku);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,Ox)}lookAt(e,t,n){let i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),_s.crossVectors(n,Kn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),_s.crossVectors(n,Kn)),_s.normalize(),Bc.crossVectors(Kn,_s),i[0]=_s.x,i[4]=Bc.x,i[8]=Kn.x,i[1]=_s.y,i[5]=Bc.y,i[9]=Kn.y,i[2]=_s.z,i[6]=Bc.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],b=n[7],M=n[11],w=n[15],A=i[0],S=i[4],T=i[8],_=i[12],v=i[1],R=i[5],E=i[9],C=i[13],P=i[2],I=i[6],D=i[10],N=i[14],z=i[3],j=i[7],K=i[11],te=i[15];return r[0]=o*A+a*v+c*P+l*z,r[4]=o*S+a*R+c*I+l*j,r[8]=o*T+a*E+c*D+l*K,r[12]=o*_+a*C+c*N+l*te,r[1]=h*A+u*v+d*P+f*z,r[5]=h*S+u*R+d*I+f*j,r[9]=h*T+u*E+d*D+f*K,r[13]=h*_+u*C+d*N+f*te,r[2]=m*A+x*v+g*P+p*z,r[6]=m*S+x*R+g*I+p*j,r[10]=m*T+x*E+g*D+p*K,r[14]=m*_+x*C+g*N+p*te,r[3]=y*A+b*v+M*P+w*z,r[7]=y*S+b*R+M*I+w*j,r[11]=y*T+b*E+M*D+w*K,r[15]=y*_+b*C+M*N+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,b=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,M=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,w=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=t*y+n*b+i*M+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=y*S,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*S,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*S,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*S,e[4]=b*S,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*S,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*S,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*S,e[8]=M*S,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*S,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*S,e[12]=w*S,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*S,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*S,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,b=c*h,M=c*u,w=n.x,A=n.y,S=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+M)*w,i[2]=(m-b)*w,i[3]=0,i[4]=(f-M)*A,i[5]=(1-(d+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+b)*S,i[9]=(g-y)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vr.set(i[0],i[1],i[2]).length(),o=Vr.set(i[4],i[5],i[6]).length(),a=Vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fi.copy(this);let l=1/r,h=1/o,u=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=mi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ua)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=mi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===mi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ua)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new k,fi=new Ae,Bx=new k(0,0,0),Ox=new k(1,1,1),_s=new k,Bc=new k,Kn=new k,Fp=new Ae,kp=new St,vn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vx=0,Up=new k,Hr=new St,Hi=new Ae,Oc=new k,Zo=new k,Hx=new k,Gx=new St,zp=new k(1,0,0),Np=new k(0,1,0),Bp=new k(0,0,1),Op={type:"added"},Wx={type:"removed"},Gr={type:"childadded",child:null},Uu={type:"childremoved",child:null},Lt=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new vn,n=new St,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new lt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(zp,e)}rotateY(e){return this.rotateOnAxis(Np,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return Up.copy(e).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zp,e)}translateY(e){return this.translateOnAxis(Np,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oc.copy(e):Oc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Zo,Oc,this.up):Hi.lookAt(Oc,Zo,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),Hr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Op),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Op),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new k(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new k,Gi=new k,zu=new k,Wi=new k,Wr=new k,Xr=new k,Vp=new k,Nu=new k,Bu=new k,Ou=new k,Vu=new Fe,Hu=new Fe,Gu=new Fe,qi=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),di.subVectors(e,t),i.cross(di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){di.subVectors(i,t),Gi.subVectors(n,t),zu.subVectors(e,t);let o=di.dot(di),a=di.dot(Gi),c=di.dot(zu),l=Gi.dot(Gi),h=Gi.dot(zu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Vu.setScalar(0),Hu.setScalar(0),Gu.setScalar(0),Vu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vu,r.x),o.addScaledVector(Hu,r.y),o.addScaledVector(Gu,r.z),o}static isFrontFacing(e,t,n,i){return di.subVectors(n,t),Gi.subVectors(e,t),di.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),di.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Wr.subVectors(i,n),Xr.subVectors(r,n),Nu.subVectors(e,n);let c=Wr.dot(Nu),l=Xr.dot(Nu);if(c<=0&&l<=0)return t.copy(n);Bu.subVectors(e,i);let h=Wr.dot(Bu),u=Xr.dot(Bu);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Wr,o);Ou.subVectors(e,r);let f=Wr.dot(Ou),m=Xr.dot(Ou);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Xr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Vp.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Vp,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function Wu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=zf(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wu(o,r,e+1/3),this.g=Wu(o,r,e),this.b=Wu(o,r,e-1/3)}return vt.colorSpaceToWorking(this,i),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=s0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return vt.workingToColorSpace(Tn.copy(this),e),Math.round(dt(Tn.r*255,0,255))*65536+Math.round(dt(Tn.g*255,0,255))*256+Math.round(dt(Tn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=pt){vt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Vc);let n=aa(Ms.h,Vc.h,t),i=aa(Ms.s,Vc.s,t),r=aa(Ms.l,Vc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ye;ye.NAMES=s0;var Xx=0,Un=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ki,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ji=qx();function qx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function jx(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=dt(s,-65504,65504),ji.floatView[0]=s;let e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function Yx(s){let e=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(s&1023)]+ji.exponentTable[e],ji.floatView[0]}var Ts=class{static toHalfFloat(e){return jx(e)}static fromHalfFloat(e){return Yx(e)}},en=new k,Hc=new de,Kx=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hc.fromBufferAttribute(this,t),Hc.applyMatrix3(e),this.setXY(t,Hc.x,Hc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}};var Ji=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Re=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zx=0,oi=new Ae,Xu=new Lt,qr=new k,Zn=new kn,Jo=new kn,gn=new k,tt=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?pa:Ji)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Zn.min,Jo.min),Zn.expandByPoint(gn),gn.addVectors(Zn.max,Jo.max),Zn.expandByPoint(gn)):(Zn.expandByPoint(Jo.min),Zn.expandByPoint(Jo.max))}Zn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gn.fromBufferAttribute(a,l),c&&(qr.fromBufferAttribute(e,l),gn.add(qr)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new k,c[T]=new k;let l=new k,h=new k,u=new k,d=new de,f=new de,m=new de,x=new k,g=new k;function p(T,_,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[T].add(x),a[_].add(x),a[v].add(x),c[T].add(g),c[_].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,_=y.length;T<_;++T){let v=y[T],R=v.start,E=v.count;for(let C=R,P=R+E;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new k,M=new k,w=new k,A=new k;function S(T){w.fromBufferAttribute(i,T),A.copy(w);let _=a[T];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),M.crossVectors(A,_);let R=M.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,_=y.length;T<_;++T){let v=y[T],R=v.start,E=v.count;for(let C=R,P=R+E;C<P;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new It(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hp=new Ae,Os=new Ys,Gc=new nn,Gp=new k,Wc=new k,Xc=new k,qc=new k,qu=new k,jc=new k,Wp=new k,Yc=new k,We=class extends Lt{constructor(e=new tt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qu.fromBufferAttribute(u,e),o?jc.addScaledVector(qu,h):jc.addScaledVector(qu.sub(t),h))}t.add(jc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Gc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Gc,Gp)===null||Os.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(Hp.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Hp),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let A=a.getX(M),S=a.getX(M+1),T=a.getX(M+2);i=Kc(this,p,e,n,l,h,u,A,S,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);i=Kc(this,o,e,n,l,h,u,y,b,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let A=M,S=M+1,T=M+2;i=Kc(this,p,e,n,l,h,u,A,S,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,M=g+2;i=Kc(this,o,e,n,l,h,u,y,b,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Jx(s,e,t,n,i,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Jn,a),c===null)return null;Yc.copy(a),Yc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Yc);return l<t.near||l>t.far?null:{distance:l,point:Yc.clone(),object:s}}function Kc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Wc),s.getVertexPosition(c,Xc),s.getVertexPosition(l,qc);let h=Jx(s,e,t,n,Wc,Xc,qc,Wp);if(h){let u=new k;qi.getBarycoord(Wp,Wc,Xc,qc,u),i&&(h.uv=qi.getInterpolatedAttribute(i,a,c,l,u,new de)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,c,l,u,new de)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};qi.getNormal(Wc,Xc,qc,d.normal),h.face=d,h.barycoord=u}return h}var sn=class s extends tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function m(x,g,p,y,b,M,w,A,S,T,_){let v=M/S,R=w/T,E=M/2,C=w/2,P=A/2,I=S+1,D=T+1,N=0,z=0,j=new k;for(let K=0;K<D;K++){let te=K*R-C;for(let pe=0;pe<I;pe++){let ae=pe*v-E;j[x]=ae*y,j[g]=te*b,j[p]=P,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(pe/S),u.push(1-K/T),N+=1}}for(let K=0;K<T;K++)for(let te=0;te<S;te++){let pe=d+te+I*K,ae=d+te+I*(K+1),me=d+(te+1)+I*(K+1),Se=d+(te+1)+I*K;c.push(pe,ae,Se),c.push(ae,me,Se),z+=6}a.addGroup(f,z,_),f+=z,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){let e={};for(let t=0;t<s.length;t++){let n=lr(s[t]);for(let i in n)e[i]=n[i]}return e}function $x(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Sh={clone:lr,merge:Rn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=$x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new k,Xp=new de,qp=new de,Ot=class extends ma{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Xp,qp),t.subVectors(qp,Xp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Yr=1,ao=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(jr,Yr,e,t);i.layers=this.layers,this.add(i);let r=new Ot(jr,Yr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(jr,Yr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(jr,Yr,e,t);a.layers=this.layers,this.add(a);let c=new Ot(jr,Yr,e,t);c.layers=this.layers,this.add(c);let l=new Ot(jr,Yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ga=class extends un{constructor(e=[],t=or,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ga(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new sn(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:rs});r.uniforms.tEquirect.value=t;let o=new We(i,r),a=t.minFilter;return t.minFilter===At&&(t.minFilter=ot),new ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},rt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},As=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new k,_i=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ho=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,$o=new k,Zr=new k,Jr=new k,$r=new de,Qo=new de,r0=new Ae,Zc=new k,ea=new k,Jc=new k,jp=new de,ju=new de,Yp=new de,va=class extends Lt{constructor(e=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new As(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new _i(n,3,0,!1)),Kr.setAttribute("uv",new _i(n,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),r0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;$c(Zc.set(-.5,-.5,0),Jr,o,Zr,i,r),$c(ea.set(.5,-.5,0),Jr,o,Zr,i,r),$c(Jc.set(.5,.5,0),Jr,o,Zr,i,r),jp.set(0,0),ju.set(1,0),Yp.set(1,1);let a=e.ray.intersectTriangle(Zc,ea,Jc,!1,$o);if(a===null&&($c(ea.set(-.5,.5,0),Jr,o,Zr,i,r),ju.set(0,1),a=e.ray.intersectTriangle(Zc,Jc,ea,!1,$o),a===null))return;let c=e.ray.origin.distanceTo($o);c<e.near||c>e.far||t.push({distance:c,point:$o.clone(),uv:qi.getInterpolation($o,Zc,ea,Jc,jp,ju,Yp,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $c(s,e,t,n,i,r){$r.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qo.x=r*$r.x-i*$r.y,Qo.y=i*$r.x+r*$r.y):Qo.copy($r),s.copy(e),s.x+=Qo.x,s.y+=Qo.y,s.applyMatrix4(r0)}var Kp=new k,Zp=new Fe,Jp=new Fe,nv=new k,$p=new Ae,Qc=new k,Yu=new nn,Qp=new Ae,Ku=new Ys,ba=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qc),this.boundingBox.expandByPoint(Qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qc),this.boundingSphere.expandByPoint(Qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yu.copy(this.boundingSphere),Yu.applyMatrix4(i),e.ray.intersectsSphere(Yu)!==!1&&(Qp.copy(i).invert(),Ku.copy(e.ray).applyMatrix4(Qp),!(this.boundingBox!==null&&Ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ku)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Fe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zp.fromBufferAttribute(i.attributes.skinIndex,e),Jp.fromBufferAttribute(i.attributes.skinWeight,e),Kp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Jp.getComponent(r);if(o!==0){let a=Zp.getComponent(r);$p.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(nv.copy(Kp).applyMatrix4($p),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jt=class extends un{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,h=tn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},em=new Ae,iv=new Ae,ya=class s{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:iv;em.multiplyMatrices(a,t[r]),em.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jt(t,e,e,Nn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bn=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Ae,tm=new Ae,el=[],nm=new kn,sv=new Ae,ta=new We,na=new nn,kt=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),nm.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),na.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qr),tm.multiplyMatrices(n,Qr),ta.matrixWorld=tm,ta.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=r,c.object=this,t.push(c)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jt(new Float32Array(i*this.count),i,this.count,Qn,En));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zu=new k,rv=new k,ov=new lt,ai=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zu.subVectors(n,t).cross(rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ov.getNormalMatrix(e),i=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new nn,av=new de(.5,.5),tl=new k,fo=class{constructor(e=new ai,t=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],b=r[13],M=r[14],w=r[15];if(i[0].setComponents(l-o,f-h,p-m,w-y).normalize(),i[1].setComponents(l+o,f+h,p+m,w+y).normalize(),i[2].setComponents(l+a,f+u,p+x,w+b).normalize(),i[3].setComponents(l-a,f-u,p-x,w-b).normalize(),n)i[4].setComponents(c,d,g,M).normalize(),i[5].setComponents(l-c,f-d,p-g,w-M).normalize();else if(i[4].setComponents(l-c,f-d,p-g,w-M).normalize(),t===mi)i[5].setComponents(l+c,f+d,p+g,w+M).normalize();else if(t===ua)i[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=av.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(tl.x=i.normal.x>0?e.max.x:e.min.x,tl.y=i.normal.y>0?e.max.y:e.min.y,tl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var po=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new k,xl=new k,im=new Ae,ia=new Ys,nl=new nn,Ju=new k,sm=new k,Ks=class extends Lt{constructor(e=new tt,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gl.fromBufferAttribute(t,i-1),xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;im.copy(i).invert(),ia.copy(e.ray).applyMatrix4(im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),b=il(this,e,ia,c,p,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=il(this,e,ia,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=il(this,e,ia,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=il(this,e,ia,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function il(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(gl.fromBufferAttribute(a,i),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,Ju,sm)>n)return;Ju.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ju);if(!(l<e.near||l>e.far))return{distance:l,point:sm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var rm=new k,om=new k,_a=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)rm.fromBufferAttribute(t,i),om.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rm.distanceTo(om);e.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ma=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mo=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},am=new Ae,hf=new Ys,sl=new nn,rl=new k,Zs=class extends Lt{constructor(e=new tt,t=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;am.copy(i).invert(),hf.copy(e.ray).applyMatrix4(am);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);rl.fromBufferAttribute(u,g),cm(rl,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)rl.fromBufferAttribute(u,m),cm(rl,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cm(s,e,t,n,i,r,o){let a=hf.distanceSqToPoint(s);if(a<t){let c=new k;hf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xt=class extends un{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Js=class extends un{constructor(e,t,n=Ei,i,r,o,a=tn,c=tn,l,h=io,u=1){if(h!==io&&h!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wa=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mi=class s extends tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(f,2));function y(){let M=new k,w=new k,A=0,S=(t-e)/n;for(let T=0;T<=r;T++){let _=[],v=T/r,R=v*(t-e)+e;for(let E=0;E<=i;E++){let C=E/i,P=C*c+a,I=Math.sin(P),D=Math.cos(P);w.x=R*I,w.y=-v*n+g,w.z=R*D,u.push(w.x,w.y,w.z),M.set(I,S,D).normalize(),d.push(M.x,M.y,M.z),f.push(C,1-v),_.push(m++)}x.push(_)}for(let T=0;T<i;T++)for(let _=0;_<r;_++){let v=x[_][T],R=x[_+1][T],E=x[_+1][T+1],C=x[_][T+1];(e>0||_!==0)&&(h.push(v,R,C),A+=3),(t>0||_!==r-1)&&(h.push(R,E,C),A+=3)}l.addGroup(p,A,0),p+=A}function b(M){let w=m,A=new de,S=new k,T=0,_=M===!0?e:t,v=M===!0?1:-1;for(let E=1;E<=i;E++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let E=0;E<=i;E++){let P=E/i*c+a,I=Math.cos(P),D=Math.sin(P);S.x=_*D,S.y=g*v,S.z=_*I,u.push(S.x,S.y,S.z),d.push(0,v,0),A.x=I*.5+.5,A.y=D*.5*v+.5,f.push(A.x,A.y),m++}for(let E=0;E<i;E++){let C=w+E,P=R+E;M===!0?h.push(P,P+1,C):h.push(P+1,P,C),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class s extends Mi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vl=class s extends tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new k,M=new k,w=new k;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],M),f(t[A+2],w),c(b,M,w,y)}function c(y,b,M,w){let A=w+1,S=[];for(let T=0;T<=A;T++){S[T]=[];let _=y.clone().lerp(M,T/A),v=b.clone().lerp(M,T/A),R=A-T;for(let E=0;E<=R;E++)E===0&&T===A?S[T][E]=_:S[T][E]=_.clone().lerp(v,E/R)}for(let T=0;T<A;T++)for(let _=0;_<2*(A-T)-1;_++){let v=Math.floor(_/2);_%2===0?(d(S[T][v+1]),d(S[T+1][v]),d(S[T][v])):(d(S[T][v+1]),d(S[T+1][v+1]),d(S[T+1][v]))}}function l(y){let b=new k;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new k;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(M,1-w)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],w=o[y+4],A=Math.max(b,M,w),S=Math.min(b,M,w);A>.9&&S<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function m(){let y=new k,b=new k,M=new k,w=new k,A=new de,S=new de,T=new de;for(let _=0,v=0;_<r.length;_+=9,v+=6){y.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),A.set(o[v+0],o[v+1]),S.set(o[v+2],o[v+3]),T.set(o[v+4],o[v+5]),w.copy(y).add(b).add(M).divideScalar(3);let R=g(w);x(A,v+0,y,R),x(S,v+2,b,R),x(T,v+4,M,R)}}function x(y,b,M,w){w<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new de:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],o=[],a=new k,c=new Ae;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},go=class extends $n{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends go{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ol=new k,$u=new Of,Qu=new Of,ef=new Of,Es=class extends $n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ol.subVectors(i[0],i[1]).add(i[0]),l=ol);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ol.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$u.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Qu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),ef.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&($u.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Qu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ef.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set($u.calc(c),Qu.calc(c),ef.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lm(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function cv(s,e){let t=1-s;return t*t*e}function lv(s,e){return 2*(1-s)*s*e}function hv(s,e){return s*s*e}function ca(s,e,t,n){return cv(s,e)+lv(s,t)+hv(s,n)}function uv(s,e){let t=1-s;return t*t*t*e}function fv(s,e){let t=1-s;return 3*t*t*s*e}function dv(s,e){return 3*(1-s)*s*s*e}function pv(s,e){return s*s*s*e}function la(s,e,t,n,i){return uv(s,e)+fv(s,t)+dv(s,n)+pv(s,i)}var Ta=class extends $n{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,i.x,r.x,o.x,a.x),la(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends $n{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(e,i.x,r.x,o.x,a.x),la(e,i.y,r.y,o.y,a.y),la(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends $n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends $n{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends $n{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,i.x,r.x,o.x),ca(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends $n{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,i.x,r.x,o.x),ca(e,i.y,r.y,o.y),ca(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(lm(a,c.x,l.x,h.x,u.x),lm(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},uf=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Es,CubicBezierCurve:Ta,CubicBezierCurve3:yl,EllipseCurve:go,LineCurve:Aa,LineCurve3:_l,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ml,SplineCurve:Ra}),wl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new uf[i.type]().fromJSON(i))}return this}},Ca=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ea(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ta(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new go(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xo=class extends Ca{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ca().fromJSON(i))}return this}};function mv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=o0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=yv(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let f=s[d],m=s[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Pa(r,o,t,a,c,l,0),o}function o0(s,e,t,n,i){let r;if(i===Iv(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=hm(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=hm(o/n|0,s[o],s[o+1],r);return r&&vo(r,r.next)&&(La(r),r=r.next),r}function $s(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vo(t,t.next)||Gt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Tv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?xv(s,n,i,r):gv(s)){e.push(c.i,s.i,l.i),La(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=vv($s(s),e),Pa(s,e,t,n,i,r,2)):o===2&&bv(s,e,t,n,i,r):Pa($s(s),e,t,n,i,r,1);break}}}function gv(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ra(i,a,r,c,o,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Gt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),p=ff(f,m,e,t,n),y=ff(x,g,e,t,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=p&&M&&M.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ra(a,h,c,u,l,d,b.x,b.y)&&Gt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&ra(a,h,c,u,l,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ra(a,h,c,u,l,d,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&ra(a,h,c,u,l,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!vo(n,i)&&c0(n,t,t.next,i)&&Ia(n,i)&&Ia(i,n)&&(e.push(n.i,t.i,i.i),La(t),La(t.next),t=s=i),t=t.next}while(t!==s);return $s(t)}function bv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rv(o,a)){let c=l0(o,a);o=$s(o,o.next),c=$s(c,c.next),Pa(o,e,t,n,i,r,0),Pa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function yv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=o0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Ev(l))}i.sort(_v);for(let r=0;r<i.length;r++)t=Mv(i[r],t);return t}function _v(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Mv(s,e){let t=wv(s,e);if(!t)return e;let n=l0(t,s);return $s(n,n.next),$s(t,t.next)}function wv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(vo(s,t))return t;do{if(vo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&a0(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ia(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Sv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Sv(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function Tv(s,e,t,n){let i=s;do i.z===0&&(i.z=ff(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Av(i)}function Av(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ff(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ev(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function a0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ra(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&a0(s,e,t,n,i,r,o,a)}function Rv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Cv(s,e)&&(Ia(s,e)&&Ia(e,s)&&Pv(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||vo(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vo(s,e){return s.x===e.x&&s.y===e.y}function c0(s,e,t,n){let i=cl(Gt(s,e,t)),r=cl(Gt(s,e,n)),o=cl(Gt(t,n,s)),a=cl(Gt(t,n,e));return!!(i!==r&&o!==a||i===0&&al(s,t,e)||r===0&&al(s,n,e)||o===0&&al(t,s,n)||a===0&&al(t,e,n))}function al(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function cl(s){return s>0?1:s<0?-1:0}function Cv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&c0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ia(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function Pv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function l0(s,e){let t=df(s.i,s.x,s.y),n=df(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hm(s,e,t,n){let i=df(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function df(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Iv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var pf=class{static triangulate(e,t,n=2){return mv(e,t,n)}},Gs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];um(e),fm(n,e);let o=e.length;t.forEach(um);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,fm(n,t[c]);let a=pf.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function um(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Da=class s extends tt{constructor(e=new xo([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Re(i,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Lv,b,M=!1,w,A,S,T;p&&(b=p.getSpacedPoints(h),M=!0,d=!1,w=p.computeFrenetFrames(h,!1),A=new k,S=new k,T=new k),d||(g=0,f=0,m=0,x=0);let _=a.extractPoints(l),v=_.shape,R=_.holes;if(!Gs.isClockWise(v)){v=v.reverse();for(let ve=0,ue=R.length;ve<ue;ve++){let O=R[ve];Gs.isClockWise(O)&&(R[ve]=O.reverse())}}function C(ve){let O=10000000000000001e-36,H=ve[0];for(let Y=1;Y<=ve.length;Y++){let W=Y%ve.length,se=ve[W],re=se.x-H.x,ie=se.y-H.y,U=re*re+ie*ie,L=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(H.x),Math.abs(H.y)),V=O*L*L;if(U<=V){ve.splice(W,1),Y--;continue}H=se}}C(v),R.forEach(C);let P=R.length,I=v;for(let ve=0;ve<P;ve++){let ue=R[ve];v=v.concat(ue)}function D(ve,ue,O){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(ue,O)}let N=v.length;function z(ve,ue,O){let H,Y,W,se=ve.x-ue.x,re=ve.y-ue.y,ie=O.x-ve.x,U=O.y-ve.y,L=se*se+re*re,V=se*U-re*ie;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(L),ce=Math.sqrt(ie*ie+U*U),$=ue.x-re/Q,he=ue.y+se/Q,fe=O.x-U/ce,ke=O.y+ie/ce,Ne=((fe-$)*U-(ke-he)*ie)/(se*U-re*ie);H=$+se*Ne-ve.x,Y=he+re*Ne-ve.y;let xe=H*H+Y*Y;if(xe<=2)return new de(H,Y);W=Math.sqrt(xe/2)}else{let Q=!1;se>Number.EPSILON?ie>Number.EPSILON&&(Q=!0):se<-Number.EPSILON?ie<-Number.EPSILON&&(Q=!0):Math.sign(re)===Math.sign(U)&&(Q=!0),Q?(H=-re,Y=se,W=Math.sqrt(L)):(H=se,Y=re,W=Math.sqrt(L/2))}return new de(H/W,Y/W)}let j=[];for(let ve=0,ue=I.length,O=ue-1,H=ve+1;ve<ue;ve++,O++,H++)O===ue&&(O=0),H===ue&&(H=0),j[ve]=z(I[ve],I[O],I[H]);let K=[],te,pe=j.concat();for(let ve=0,ue=P;ve<ue;ve++){let O=R[ve];te=[];for(let H=0,Y=O.length,W=Y-1,se=H+1;H<Y;H++,W++,se++)W===Y&&(W=0),se===Y&&(se=0),te[H]=z(O[H],O[W],O[se]);K.push(te),pe=pe.concat(te)}let ae;if(g===0)ae=Gs.triangulateShape(I,R);else{let ve=[],ue=[];for(let O=0;O<g;O++){let H=O/g,Y=f*Math.cos(H*Math.PI/2),W=m*Math.sin(H*Math.PI/2)+x;for(let se=0,re=I.length;se<re;se++){let ie=D(I[se],j[se],W);_e(ie.x,ie.y,-Y),H===0&&ve.push(ie)}for(let se=0,re=P;se<re;se++){let ie=R[se];te=K[se];let U=[];for(let L=0,V=ie.length;L<V;L++){let Q=D(ie[L],te[L],W);_e(Q.x,Q.y,-Y),H===0&&U.push(Q)}H===0&&ue.push(U)}}ae=Gs.triangulateShape(ve,ue)}let me=ae.length,Se=m+x;for(let ve=0;ve<N;ve++){let ue=d?D(v[ve],pe[ve],Se):v[ve];M?(S.copy(w.normals[0]).multiplyScalar(ue.x),A.copy(w.binormals[0]).multiplyScalar(ue.y),T.copy(b[0]).add(S).add(A),_e(T.x,T.y,T.z)):_e(ue.x,ue.y,0)}for(let ve=1;ve<=h;ve++)for(let ue=0;ue<N;ue++){let O=d?D(v[ue],pe[ue],Se):v[ue];M?(S.copy(w.normals[ve]).multiplyScalar(O.x),A.copy(w.binormals[ve]).multiplyScalar(O.y),T.copy(b[ve]).add(S).add(A),_e(T.x,T.y,T.z)):_e(O.x,O.y,u/h*ve)}for(let ve=g-1;ve>=0;ve--){let ue=ve/g,O=f*Math.cos(ue*Math.PI/2),H=m*Math.sin(ue*Math.PI/2)+x;for(let Y=0,W=I.length;Y<W;Y++){let se=D(I[Y],j[Y],H);_e(se.x,se.y,u+O)}for(let Y=0,W=R.length;Y<W;Y++){let se=R[Y];te=K[Y];for(let re=0,ie=se.length;re<ie;re++){let U=D(se[re],te[re],H);M?_e(U.x,U.y+b[h-1].y,b[h-1].x+O):_e(U.x,U.y,u+O)}}}Z(),le();function Z(){let ve=i.length/3;if(d){let ue=0,O=N*ue;for(let H=0;H<me;H++){let Y=ae[H];Te(Y[2]+O,Y[1]+O,Y[0]+O)}ue=h+g*2,O=N*ue;for(let H=0;H<me;H++){let Y=ae[H];Te(Y[0]+O,Y[1]+O,Y[2]+O)}}else{for(let ue=0;ue<me;ue++){let O=ae[ue];Te(O[2],O[1],O[0])}for(let ue=0;ue<me;ue++){let O=ae[ue];Te(O[0]+N*h,O[1]+N*h,O[2]+N*h)}}n.addGroup(ve,i.length/3-ve,0)}function le(){let ve=i.length/3,ue=0;ne(I,ue),ue+=I.length;for(let O=0,H=R.length;O<H;O++){let Y=R[O];ne(Y,ue),ue+=Y.length}n.addGroup(ve,i.length/3-ve,1)}function ne(ve,ue){let O=ve.length;for(;--O>=0;){let H=O,Y=O-1;Y<0&&(Y=ve.length-1);for(let W=0,se=h+g*2;W<se;W++){let re=N*W,ie=N*(W+1),U=ue+H+re,L=ue+Y+re,V=ue+Y+ie,Q=ue+H+ie;ze(U,L,V,Q)}}}function _e(ve,ue,O){c.push(ve),c.push(ue),c.push(O)}function Te(ve,ue,O){Ke(ve),Ke(ue),Ke(O);let H=i.length/3,Y=y.generateTopUV(n,i,H-3,H-2,H-1);B(Y[0]),B(Y[1]),B(Y[2])}function ze(ve,ue,O,H){Ke(ve),Ke(ue),Ke(H),Ke(ue),Ke(O),Ke(H);let Y=i.length/3,W=y.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);B(W[0]),B(W[1]),B(W[3]),B(W[1]),B(W[2]),B(W[3])}function Ke(ve){i.push(c[ve*3+0]),i.push(c[ve*3+1]),i.push(c[ve*3+2])}function B(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new uf[i.type]().fromJSON(i)),new s(n,e.options)}},Lv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new de(r,o),new de(a,c),new de(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-u),new de(d,1-m),new de(x,1-p)]:[new de(a,1-c),new de(h,1-u),new de(f,1-m),new de(g,1-p)]}};function Dv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fa=class s extends tt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new k,d=new de,f=new k,m=new k,x=new k,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,M=Math.sin(b),w=Math.cos(b);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*w,o.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);let S=c[3*A+0]*M,T=c[3*A+1],_=c[3*A+0]*w;l.push(S,T,_)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,w=M,A=M+e.length,S=M+e.length+1,T=M+1;r.push(w,A,T),r.push(S,T,A)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ka=class s extends vl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tt=class s extends tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let b=0;b<l;b++){let M=b*u-r;m.push(M,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let b=y+l*p,M=y+l*(p+1),w=y+1+l*(p+1),A=y+1+l*p;f.push(b,M,A),f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qs=class s extends tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,d=new k,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],b=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+M,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],M=h[p][y],w=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(b,M,A),(p!==n-1||c<Math.PI)&&f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class s extends tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ue=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ff,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Ue{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bo=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function h0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tl=class extends Qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:r=e,a=2*t-n;break;case cf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case af:o=e,c=2*n-t;break;case cf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[l+w]+b*o[c+w]+M*o[u+w];return r}},Al=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},El=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Fv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=qs;var es=class extends Gn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Xs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}};za.prototype.ValueTypeName="color";var wi=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}};wi.prototype.ValueTypeName="number";var Rl=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)St.slerpFlat(r,0,o,l-a,o,l,c);return r}},Si=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Gn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}};Ti.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],i=qm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(zv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=kv(c);c=dm(c,1,h),l=dm(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];h0(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let b=d[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new wi(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ti,f+".position",d,"pos",i),n(Si,f+".quaternion",d,"rot",i),n(Ti,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Uv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return za;case"quaternion":return Si;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function zv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uv(s.type);if(s.times===void 0){let t=[],n=[];h0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var yi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Cl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Th=new Cl,gi=class{constructor(e){this.manager=e!==void 0?e:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},mf=class extends Error{constructor(e,t){super(e),this.response=t}},ns=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:i});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Xi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:M})=>{if(b)p.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let A=0,S=h.length;A<S;A++){let T=h[A];T.onProgress&&T.onProgress(w)}p.enqueue(M),y()}},b=>{p.error(b)})}}});return new Response(g)}else throw new mf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{yi.add(`file:${e}`,l);let h=Xi[e];delete Xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Xi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var eo=new WeakMap,Pl=class extends gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=eo.get(o);u===void 0&&(u=[],eo.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=so("img");function c(){h(),t&&t(this);let u=eo.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}eo.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),yi.remove(`image:${e}`);let d=eo.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}eo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ba=class extends gi{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new jt,a=new ns(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Hn,o.wrapT=l.wrapT!==void 0?l.wrapT:Hn,o.magFilter=l.magFilter!==void 0?l.magFilter:ot,o.minFilter=l.minFilter!==void 0?l.minFilter:ot,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=At),l.mipmapCount===1&&(o.minFilter=ot),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},er=class extends gi{constructor(e){super(e)}load(e,t,n,i){let r=new un,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},tr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oa=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tf=new Ae,pm=new k,mm=new k,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mm),t.updateMatrixWorld(),tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gf=class extends Va{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nr=class extends tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gm=new Ae,sa=new k,nf=new k,xf=class extends Va{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),nf.copy(n.position),nf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nf),n.updateMatrixWorld(),i.makeTranslation(-sa.x,-sa.y,-sa.z),gm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gm,n.coordinateSystem,n.reversedDepth)}},ir=class extends tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},is=class extends ma{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vf=class extends Va{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new vf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rr=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sf=new WeakMap,Ha=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(sf.has(o)===!0)i&&i(sf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),sf.set(c,l),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Il=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vf="\\[\\]\\.:\\/",Nv=new RegExp("["+Vf+"]","g"),Hf="[^"+Vf+"]",Bv="[^"+Vf.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",Hf),Vv=/(WCOD+)?/.source.replace("WCOD",Bv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),Wv=new RegExp("^"+Ov+Vv+Hv+Gv+"$"),Xv=["material","materials","bones","map"],bf=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(e){let t=Wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=bf;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var Ga=class extends As{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Gf(s,e,t,n){let i=qv(n);switch(t){case Pf:return s*e;case Qn:return s*e/i.components*i.byteLength;case ql:return s*e/i.components*i.byteLength;case Lf:return s*e*2/i.components*i.byteLength;case jl:return s*e*2/i.components*i.byteLength;case If:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case Yl:return s*e*4/i.components*i.byteLength;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ja:case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zl:case $l:return Math.max(s,16)*Math.max(e,8)/4;case Kl:case Jl:return Math.max(s,8)*Math.max(e,8)/2;case Ql:case eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case gh:case xh:case vh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bh:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _h:case Mh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qv(s){switch(s){case yn:case Af:return{byteLength:1,components:1};case Mo:case Ef:case on:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Ei:case Gl:case En:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function F0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yv(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$v=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ib=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ab=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ub=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ob=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,s2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,u2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,d2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,p2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,v2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,I2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,L2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,D2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,H2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ty=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ny=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,iy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ay=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,my=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,by=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:Kv,alphahash_pars_fragment:Zv,alphamap_fragment:Jv,alphamap_pars_fragment:$v,alphatest_fragment:Qv,alphatest_pars_fragment:eb,aomap_fragment:tb,aomap_pars_fragment:nb,batching_pars_vertex:ib,batching_vertex:sb,begin_vertex:rb,beginnormal_vertex:ob,bsdfs:ab,iridescence_fragment:cb,bumpmap_pars_fragment:lb,clipping_planes_fragment:hb,clipping_planes_pars_fragment:ub,clipping_planes_pars_vertex:fb,clipping_planes_vertex:db,color_fragment:pb,color_pars_fragment:mb,color_pars_vertex:gb,color_vertex:xb,common:vb,cube_uv_reflection_fragment:bb,defaultnormal_vertex:yb,displacementmap_pars_vertex:_b,displacementmap_vertex:Mb,emissivemap_fragment:wb,emissivemap_pars_fragment:Sb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Eb,envmap_common_pars_fragment:Rb,envmap_pars_fragment:Cb,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Vb,envmap_vertex:Ib,fog_vertex:Lb,fog_pars_vertex:Db,fog_fragment:Fb,fog_pars_fragment:kb,gradientmap_pars_fragment:Ub,lightmap_pars_fragment:zb,lights_lambert_fragment:Nb,lights_lambert_pars_fragment:Bb,lights_pars_begin:Ob,lights_toon_fragment:Hb,lights_toon_pars_fragment:Gb,lights_phong_fragment:Wb,lights_phong_pars_fragment:Xb,lights_physical_fragment:qb,lights_physical_pars_fragment:jb,lights_fragment_begin:Yb,lights_fragment_maps:Kb,lights_fragment_end:Zb,logdepthbuf_fragment:Jb,logdepthbuf_pars_fragment:$b,logdepthbuf_pars_vertex:Qb,logdepthbuf_vertex:e2,map_fragment:t2,map_pars_fragment:n2,map_particle_fragment:i2,map_particle_pars_fragment:s2,metalnessmap_fragment:r2,metalnessmap_pars_fragment:o2,morphinstance_vertex:a2,morphcolor_vertex:c2,morphnormal_vertex:l2,morphtarget_pars_vertex:h2,morphtarget_vertex:u2,normal_fragment_begin:f2,normal_fragment_maps:d2,normal_pars_fragment:p2,normal_pars_vertex:m2,normal_vertex:g2,normalmap_pars_fragment:x2,clearcoat_normal_fragment_begin:v2,clearcoat_normal_fragment_maps:b2,clearcoat_pars_fragment:y2,iridescence_pars_fragment:_2,opaque_fragment:M2,packing:w2,premultiplied_alpha_fragment:S2,project_vertex:T2,dithering_fragment:A2,dithering_pars_fragment:E2,roughnessmap_fragment:R2,roughnessmap_pars_fragment:C2,shadowmap_pars_fragment:P2,shadowmap_pars_vertex:I2,shadowmap_vertex:L2,shadowmask_pars_fragment:D2,skinbase_vertex:F2,skinning_pars_vertex:k2,skinning_vertex:U2,skinnormal_vertex:z2,specularmap_fragment:N2,specularmap_pars_fragment:B2,tonemapping_fragment:O2,tonemapping_pars_fragment:V2,transmission_fragment:H2,transmission_pars_fragment:G2,uv_pars_fragment:W2,uv_pars_vertex:X2,uv_vertex:q2,worldpos_vertex:j2,background_vert:Y2,background_frag:K2,backgroundCube_vert:Z2,backgroundCube_frag:J2,cube_vert:$2,cube_frag:Q2,depth_vert:ey,depth_frag:ty,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:oy,linedashed_frag:ay,meshbasic_vert:cy,meshbasic_frag:ly,meshlambert_vert:hy,meshlambert_frag:uy,meshmatcap_vert:fy,meshmatcap_frag:dy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:vy,meshphysical_frag:by,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:My,points_frag:wy,shadow_vert:Sy,shadow_frag:Ty,sprite_vert:Ay,sprite_frag:Ey},Le={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ri={basic:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ye(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Rn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Rn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ye(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Rn([Le.points,Le.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Rn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Rn([Le.common,Le.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Rn([Le.sprite,Le.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Rn([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Rn([Le.lights,Le.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ri.physical={uniforms:Rn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Ah={r:0,b:0,g:0},hr=new vn,Ry=new Ae;function Cy(s,e,t,n,i,r,o){let a=new ye(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function x(b){let M=!1,w=m(b);w===null?p(a,c):w&&w.isColor&&(p(w,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,M){let w=m(M);w&&(w.isCubeTexture||w.mapping===Wa)?(h===void 0&&(h=new We(new sn(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:lr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hr.copy(M.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(hr)),h.material.toneMapped=vt.getTransfer(w.colorSpace)!==Pt,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new We(new Tt(2,2),new mt({name:"BackgroundMaterial",uniforms:lr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(w.colorSpace)!==Pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,M){b.getRGB(Ah,Bf(s)),n.buffers.color.setClear(Ah.r,Ah.g,Ah.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:g,dispose:y}}function Py(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,R,E,C,P){let I=!1,D=u(C,E,R);r!==D&&(r=D,l(r.object)),I=f(v,C,E,P),I&&m(v,C,E,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(v,R,E,C),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,R,E){let C=E.wireframe===!0,P=n[v.id];P===void 0&&(P={},n[v.id]=P);let I=P[R.id];I===void 0&&(I={},P[R.id]=I);let D=I[C];return D===void 0&&(D=d(c()),I[C]=D),D}function d(v){let R=[],E=[],C=[];for(let P=0;P<t;P++)R[P]=0,E[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:C,object:v,attributes:{},index:null}}function f(v,R,E,C){let P=r.attributes,I=R.attributes,D=0,N=E.getAttributes();for(let z in N)if(N[z].location>=0){let K=P[z],te=I[z];if(te===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),K===void 0||K.attribute!==te||te&&K.data!==te.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function m(v,R,E,C){let P={},I=R.attributes,D=0,N=E.getAttributes();for(let z in N)if(N[z].location>=0){let K=I[z];K===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let te={};te.attribute=K,K&&K.data&&(te.data=K.data),P[z]=te,D++}r.attributes=P,r.attributesNum=D,r.index=C}function x(){let v=r.newAttributes;for(let R=0,E=v.length;R<E;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let E=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;E[v]=1,C[v]===0&&(s.enableVertexAttribArray(v),C[v]=1),P[v]!==R&&(s.vertexAttribDivisor(v,R),P[v]=R)}function y(){let v=r.newAttributes,R=r.enabledAttributes;for(let E=0,C=R.length;E<C;E++)R[E]!==v[E]&&(s.disableVertexAttribArray(E),R[E]=0)}function b(v,R,E,C,P,I,D){D===!0?s.vertexAttribIPointer(v,R,E,P,I):s.vertexAttribPointer(v,R,E,C,P,I)}function M(v,R,E,C){x();let P=C.attributes,I=E.getAttributes(),D=R.defaultAttributeValues;for(let N in I){let z=I[N];if(z.location>=0){let j=P[N];if(j===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let K=j.normalized,te=j.itemSize,pe=e.get(j);if(pe===void 0)continue;let ae=pe.buffer,me=pe.type,Se=pe.bytesPerElement,Z=me===s.INT||me===s.UNSIGNED_INT||j.gpuType===Gl;if(j.isInterleavedBufferAttribute){let le=j.data,ne=le.stride,_e=j.offset;if(le.isInstancedInterleavedBuffer){for(let Te=0;Te<z.locationSize;Te++)p(z.location+Te,le.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<z.locationSize;Te++)g(z.location+Te);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Te=0;Te<z.locationSize;Te++)b(z.location+Te,te/z.locationSize,me,K,ne*Se,(_e+te/z.locationSize*Te)*Se,Z)}else{if(j.isInstancedBufferAttribute){for(let le=0;le<z.locationSize;le++)p(z.location+le,j.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let le=0;le<z.locationSize;le++)g(z.location+le);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let le=0;le<z.locationSize;le++)b(z.location+le,te/z.locationSize,me,K,te*Se,te/z.locationSize*le*Se,Z)}}else if(D!==void 0){let K=D[N];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(z.location,K);break;case 3:s.vertexAttrib3fv(z.location,K);break;case 4:s.vertexAttrib4fv(z.location,K);break;default:s.vertexAttrib1fv(z.location,K)}}}}y()}function w(){T();for(let v in n){let R=n[v];for(let E in R){let C=R[E];for(let P in C)h(C[P].object),delete C[P];delete R[E]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let E in R){let C=R[E];for(let P in C)h(C[P].object),delete C[P];delete R[E]}delete n[v.id]}function S(v){for(let R in n){let E=n[R];if(E[v.id]===void 0)continue;let C=E[v.id];for(let P in C)h(C[P].object),delete C[P];delete E[v.id]}}function T(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Iy(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ly(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Nn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==yn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==En&&!T)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:w,maxSamples:A}}function Dy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ai,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,b=y*4,M=p.clippingState||null;c.value=M,M=h(m,d,b,f);for(let w=0;w!==b;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=f;b!==x;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Fy(s){let e=new WeakMap;function t(o,a){return a===yo?o.mapping=or:a===Vl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yo||a===Vl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new co(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Eo=4,u0=[.125,.215,.35,.446,.526,.582],dr=20,Wf=new is,f0=new ye,Xf=null,qf=0,jf=0,Yf=!1,fr=(1+Math.sqrt(5))/2,Ao=1/fr,d0=[new k(-fr,Ao,0),new k(fr,Ao,0),new k(-Ao,0,fr),new k(Ao,0,fr),new k(0,fr,-Ao),new k(0,fr,Ao),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ky=new k,Ch=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=ky}=r;Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),jf=this._renderer.getActiveMipmapLevel(),Yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,qf,jf),this._renderer.xr.enabled=Yf,e.scissorTest=!1,Eh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),jf=this._renderer.getActiveMipmapLevel(),Yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ot,minFilter:ot,generateMipmaps:!1,type:on,format:Nn,colorSpace:hn,depthBuffer:!1},i=p0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uy(r)),this._blurMaterial=zy(r,e,t)}return i}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Wf)}_sceneToCubeUV(e,t,n,i,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(f0),u.toneMapping=os,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new ut({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new We(new sn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(f0),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;Eh(i,M*w,b>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===or||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Eh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=d0[(i-r-1)%d0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let p=[],y=0;for(let S=0;S<dr;++S){let T=S/x,_=Math.exp(-T*T/2);p.push(_),S===0?y+=_:S<g&&(y+=2*_)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let M=this._sizeLods[i],w=3*M*(i>b-Eo?i-b+Eo:0),A=4*(this._cubeSize-M);Eh(t,w,A,3*M,2*M),c.setRenderTarget(t),c.render(u,Wf)}};function Uy(s){let e=[],t=[],n=[],i=s,r=s-Eo+1+u0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Eo?c=u0[o-s+Eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),b=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let A=0;A<f;A++){let S=A%3*2/3-1,T=A>2?0:-1,_=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(_,x*m*A),b.set(d,g*m*A);let v=[A,A,A,A,A,A];M.set(v,p*m*A)}let w=new tt;w.setAttribute("position",new It(y,x)),w.setAttribute("uv",new It(b,g)),w.setAttribute("faceIndex",new It(M,p)),e.push(w),i>Eo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function p0(s,e,t){let n=new Wt(s,e,t);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function zy(s,e,t){let n=new Float32Array(dr),i=new k(0,1,0);return new mt({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function m0(){return new mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function g0(){return new mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function sd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ny(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yo||c===Vl,h=c===or||c===ar;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ch(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ch(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function By(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Oy(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let b=0,M=y.length;b<M;b+=3){let w=y[b+0],A=y[b+1],S=y[b+2];d.push(w,A,A,S,S,w)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,M=y.length/3-1;b<M;b+=3){let w=b+0,A=b+1,S=b+2;d.push(w,A,A,S,S,w)}}else return;let g=new(Nf(d)?pa:Ji)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vy(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Gy(s,e,t){let n=new WeakMap,i=new Fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*w*4*u),S=new fa(A,M,w,u);S.type=En,S.needsUpdate=!0;let T=b*4;for(let v=0;v<u;v++){let R=g[v],E=p[v],C=y[v],P=M*w*4*v;for(let I=0;I<R.count;I++){let D=I*T;f===!0&&(i.fromBufferAttribute(R,I),A[P+D+0]=i.x,A[P+D+1]=i.y,A[P+D+2]=i.z,A[P+D+3]=0),m===!0&&(i.fromBufferAttribute(E,I),A[P+D+4]=i.x,A[P+D+5]=i.y,A[P+D+6]=i.z,A[P+D+7]=0),x===!0&&(i.fromBufferAttribute(C,I),A[P+D+8]=i.x,A[P+D+9]=i.y,A[P+D+10]=i.z,A[P+D+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new de(M,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Wy(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var k0=new un,x0=new Js(1,1),U0=new fa,z0=new li,N0=new ga,v0=[],b0=[],y0=new Float32Array(16),_0=new Float32Array(9),M0=new Float32Array(4);function Co(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=v0[i];if(r===void 0&&(r=new Float32Array(i),v0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ih(s,e){let t=b0[e];t===void 0&&(t=new Int32Array(e),b0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function Ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;M0.set(n),s.uniformMatrix2fv(this.addr,!1,M0),dn(t,n)}}function Zy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;_0.set(n),s.uniformMatrix3fv(this.addr,!1,_0),dn(t,n)}}function Jy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;y0.set(n),s.uniformMatrix4fv(this.addr,!1,y0),dn(t,n)}}function $y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function n_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(x0.compareFunction=kf,r=x0):r=k0,t.setTexture2D(e||r,i)}function a_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||z0,i)}function c_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||N0,i)}function l_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||U0,i)}function h_(s){switch(s){case 5126:return Xy;case 35664:return qy;case 35665:return jy;case 35666:return Yy;case 35674:return Ky;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return $y;case 35667:case 35671:return Qy;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}function u_(s,e){s.uniform1fv(this.addr,e)}function f_(s,e){let t=Co(e,this.size,2);s.uniform2fv(this.addr,t)}function d_(s,e){let t=Co(e,this.size,3);s.uniform3fv(this.addr,t)}function p_(s,e){let t=Co(e,this.size,4);s.uniform4fv(this.addr,t)}function m_(s,e){let t=Co(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function g_(s,e){let t=Co(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function x_(s,e){let t=Co(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function v_(s,e){s.uniform1iv(this.addr,e)}function b_(s,e){s.uniform2iv(this.addr,e)}function y_(s,e){s.uniform3iv(this.addr,e)}function __(s,e){s.uniform4iv(this.addr,e)}function M_(s,e){s.uniform1uiv(this.addr,e)}function w_(s,e){s.uniform2uiv(this.addr,e)}function S_(s,e){s.uniform3uiv(this.addr,e)}function T_(s,e){s.uniform4uiv(this.addr,e)}function A_(s,e,t){let n=this.cache,i=e.length,r=Ih(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||k0,r[o])}function E_(s,e,t){let n=this.cache,i=e.length,r=Ih(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||z0,r[o])}function R_(s,e,t){let n=this.cache,i=e.length,r=Ih(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||N0,r[o])}function C_(s,e,t){let n=this.cache,i=e.length,r=Ih(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||U0,r[o])}function P_(s){switch(s){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return M_;case 36294:return w_;case 36295:return S_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}},Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},$f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function w0(s,e){s.seq.push(e),s.map[e.id]=e}function I_(s,e,t){let n=s.name,i=n.length;for(Kf.lastIndex=0;;){let r=Kf.exec(n),o=Kf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){w0(t,l===void 0?new Zf(a,s,e):new Jf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new $f(a),w0(t,u)),t=u}}}var Ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);I_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function S0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L_=37297,D_=0;function F_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var T0=new lt;function k_(s){vt._getMatrix(T0,vt.workingColorSpace,s);let e=`mat3( ${T0.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(s)){case ha:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function A0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F_(s.getShaderSource(e),a)}else return r}function U_(s,e){let t=k_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z_(s,e){let t;switch(e){case Bm:t="Linear";break;case Om:t="Reinhard";break;case Vm:t="Cineon";break;case Ol:t="ACESFilmic";break;case Gm:t="AgX";break;case Wm:t="Neutral";break;case Hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rh=new k;function N_(){vt.getLuminanceCoefficients(Rh);let s=Rh.x.toFixed(4),e=Rh.y.toFixed(4),t=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function O_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Za(s){return s!==""}function E0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(s){return s.replace(H_,W_)}var G_=new Map;function W_(s,e){let t=ft[e];if(t===void 0){let n=G_.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(s){return s.replace(X_,q_)}function q_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function P0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Y_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sf:e="ENVMAP_BLENDING_MULTIPLY";break;case zm:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function J_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=j_(t),l=Y_(t),h=K_(t),u=Z_(t),d=J_(t),f=B_(t),m=O_(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Za).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(g=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?ft.tonemapping_pars_fragment:"",t.toneMapping!==os?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),o=Qf(o),o=E0(o,t),o=R0(o,t),a=Qf(a),a=E0(a,t),a=R0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+o,M=y+p+a,w=S0(i,i.VERTEX_SHADER,b),A=S0(i,i.FRAGMENT_SHADER,M);i.attachShader(x,w),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(R){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(w)||"",P=i.getShaderInfoLog(A)||"",I=E.trim(),D=C.trim(),N=P.trim(),z=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,A);else{let K=A0(i,w,"vertex"),te=A0(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+K+`
`+te)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||N==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(w),i.deleteShader(A),T=new Ro(i,x),_=V_(i,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,L_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Q_=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new td(e),t.set(e,n)),n}},td=class{constructor(e){this.id=Q_++,this.code=e,this.usedTimes=0}};function e3(s,e,t,n,i,r,o){let a=new da,c=new ed,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,R,E,C){let P=E.fog,I=C.geometry,D=_.isMeshStandardMaterial?E.environment:null,N=(_.isMeshStandardMaterial?t:e).get(_.envMap||D),z=N&&N.mapping===Wa?N.image.height:null,j=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=K!==void 0?K.length:0,pe=0;I.morphAttributes.position!==void 0&&(pe=1),I.morphAttributes.normal!==void 0&&(pe=2),I.morphAttributes.color!==void 0&&(pe=3);let ae,me,Se,Z;if(j){let _t=Ri[j];ae=_t.vertexShader,me=_t.fragmentShader}else ae=_.vertexShader,me=_.fragmentShader,c.update(_),Se=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);let le=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),_e=C.isInstancedMesh===!0,Te=C.isBatchedMesh===!0,ze=!!_.map,Ke=!!_.matcap,B=!!N,ve=!!_.aoMap,ue=!!_.lightMap,O=!!_.bumpMap,H=!!_.normalMap,Y=!!_.displacementMap,W=!!_.emissiveMap,se=!!_.metalnessMap,re=!!_.roughnessMap,ie=_.anisotropy>0,U=_.clearcoat>0,L=_.dispersion>0,V=_.iridescence>0,Q=_.sheen>0,ce=_.transmission>0,$=ie&&!!_.anisotropyMap,he=U&&!!_.clearcoatMap,fe=U&&!!_.clearcoatNormalMap,ke=U&&!!_.clearcoatRoughnessMap,Ne=V&&!!_.iridescenceMap,xe=V&&!!_.iridescenceThicknessMap,Pe=Q&&!!_.sheenColorMap,je=Q&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ce=!!_.specularColorMap,Je=!!_.specularIntensityMap,X=ce&&!!_.transmissionMap,we=ce&&!!_.thicknessMap,Ee=!!_.gradientMap,He=!!_.alphaMap,be=_.alphaTest>0,ge=!!_.alphaHash,Ge=!!_.extensions,it=os;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(it=s.toneMapping);let Et={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:me,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Te,batchingColor:Te&&C._colorsTexture!==null,instancing:_e,instancingColor:_e&&C.instanceColor!==null,instancingMorph:_e&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:hn,alphaToCoverage:!!_.alphaToCoverage,map:ze,matcap:Ke,envMap:B,envMapMode:B&&N.mapping,envMapCubeUVHeight:z,aoMap:ve,lightMap:ue,bumpMap:O,normalMap:H,displacementMap:d&&Y,emissiveMap:W,normalMapObjectSpace:H&&_.normalMapType===Ym,normalMapTangentSpace:H&&_.normalMapType===Ff,metalnessMap:se,roughnessMap:re,anisotropy:ie,anisotropyMap:$,clearcoat:U,clearcoatMap:he,clearcoatNormalMap:fe,clearcoatRoughnessMap:ke,dispersion:L,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:xe,sheen:Q,sheenColorMap:Pe,sheenRoughnessMap:je,specularMap:De,specularColorMap:Ce,specularIntensityMap:Je,transmission:ce,transmissionMap:X,thicknessMap:we,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:He,alphaTest:be,alphaHash:ge,combine:_.combine,mapUv:ze&&x(_.map.channel),aoMapUv:ve&&x(_.aoMap.channel),lightMapUv:ue&&x(_.lightMap.channel),bumpMapUv:O&&x(_.bumpMap.channel),normalMapUv:H&&x(_.normalMap.channel),displacementMapUv:Y&&x(_.displacementMap.channel),emissiveMapUv:W&&x(_.emissiveMap.channel),metalnessMapUv:se&&x(_.metalnessMap.channel),roughnessMapUv:re&&x(_.roughnessMap.channel),anisotropyMapUv:$&&x(_.anisotropyMap.channel),clearcoatMapUv:he&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(_.sheenRoughnessMap.channel),specularMapUv:De&&x(_.specularMap.channel),specularColorMapUv:Ce&&x(_.specularColorMap.channel),specularIntensityMapUv:Je&&x(_.specularIntensityMap.channel),transmissionMapUv:X&&x(_.transmissionMap.channel),thicknessMapUv:we&&x(_.thicknessMap.channel),alphaMapUv:He&&x(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(H||ie),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(ze||He),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:ze&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:W&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gt,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(v,_),b(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function y(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let v=m[_.type],R;if(v){let E=Ri[v];R=Sh.clone(E.uniforms)}else R=_.uniforms;return R}function w(_,v){let R;for(let E=0,C=h.length;E<C;E++){let P=h[E];if(P.cacheKey===v){R=P,++R.usedTimes;break}}return R===void 0&&(R=new $_(s,v,_,r),h.push(R)),R}function A(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:T}}function t3(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function n3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function I0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function L0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||n3),n.length>1&&n.sort(d||I0),i.length>1&&i.sort(d||I0)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function i3(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new L0,s.set(n,[o])):i>=r.length?(o=new L0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function s3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ye};break;case"SpotLight":t={position:new k,direction:new k,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function r3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var o3=0;function a3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function c3(s){let e=new s3,t=r3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new Ae,o=new Ae;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,b=0,M=0,w=0,A=0,S=0;l.sort(a3);for(let _=0,v=l.length;_<v;_++){let R=l[_],E=R.color,C=R.intensity,P=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=E.r*C,u+=E.g*C,d+=E.b*C;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],C);S++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let N=R.shadow,z=t.get(R);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=I,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=D,f++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(E).multiplyScalar(C),D.distance=P,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;let N=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,N.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=N.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=I,M++}x++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(E).multiplyScalar(C),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=D,g++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let N=R.shadow,z=t.get(R);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=D,m++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(C),D.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[p]=D,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==w||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=w,T.numLightProbes=S,n.version=o3++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function D0(s){let e=new c3(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l3(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new D0(s),e.set(i,[a])):r>=o.length?(a=new D0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var h3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f3(s,e,t){let n=new fo,i=new de,r=new de,o=new Fe,a=new bo({depthPacking:wh}),c=new Sl,l={},h=t.maxTextureSize,u={[Jn]:rn,[rn]:Jn,[gt]:gt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:h3,fragmentShader:u3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(A,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),E=s.state;E.setBlending(rs),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let C=p!==Ai&&this.type===Ai,P=p===Ai&&this.type!==Ai;for(let I=0,D=A.length;I<D;I++){let N=A[I],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let j=z.getFrameExtents();if(i.multiply(j),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,z.mapSize.y=r.y)),z.map===null||C===!0||P===!0){let te=this.type!==Ai?{minFilter:tn,magFilter:tn}:{};z.map!==null&&z.map.dispose(),z.map=new Wt(i.x,i.y,te),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let K=z.getViewportCount();for(let te=0;te<K;te++){let pe=z.getViewport(te);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),E.viewport(o),z.updateMatrices(N,te),n=z.getFrustum(),M(S,T,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===Ai&&y(z,T),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,v,R)};function y(A,S){let T=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,T,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,T,f,x,null)}function b(A,S,T,_){let v=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=T.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let E=v.uuid,C=S.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let I=P[C];I===void 0&&(I=v.clone(),P[C]=I,S.addEventListener("dispose",w)),v=I}if(v.visible=S.visible,v.wireframe=S.wireframe,_===Ai?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let E=s.properties.get(v);E.light=T}return v}function M(A,S,T,_,v){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Ai)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let C=e.update(A),P=A.material;if(Array.isArray(P)){let I=C.groups;for(let D=0,N=I.length;D<N;D++){let z=I[D],j=P[z.materialIndex];if(j&&j.visible){let K=b(A,j,_,v);A.onBeforeShadow(s,A,S,T,C,K,z),s.renderBufferDirect(T,null,C,K,A,z),A.onAfterShadow(s,A,S,T,C,K,z)}}}else if(P.visible){let I=b(A,P,_,v);A.onBeforeShadow(s,A,S,T,C,I,null),s.renderBufferDirect(T,null,C,I,A,null),A.onAfterShadow(s,A,S,T,C,I,null)}}let E=A.children;for(let C=0,P=E.length;C<P;C++)M(E[C],S,T,_,v)}function w(A){A.target.removeEventListener("dispose",w);for(let T in l){let _=l[T],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var d3={[Dl]:Fl,[kl]:Nl,[Ul]:Bl,[Ws]:zl,[Fl]:Dl,[Nl]:kl,[Bl]:Ul,[zl]:Ws};function p3(s,e){function t(){let X=!1,we=new Fe,Ee=null,He=new Fe(0,0,0,0);return{setMask:function(be){Ee!==be&&!X&&(s.colorMask(be,be,be,be),Ee=be)},setLocked:function(be){X=be},setClear:function(be,ge,Ge,it,Et){Et===!0&&(be*=it,ge*=it,Ge*=it),we.set(be,ge,Ge,it),He.equals(we)===!1&&(s.clearColor(be,ge,Ge,it),He.copy(we))},reset:function(){X=!1,Ee=null,He.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,Ee=null,He=null,be=null;return{setReversed:function(ge){if(we!==ge){let Ge=e.get("EXT_clip_control");ge?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),we=ge;let it=be;be=null,this.setClear(it)}},getReversed:function(){return we},setTest:function(ge){ge?le(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(ge){Ee!==ge&&!X&&(s.depthMask(ge),Ee=ge)},setFunc:function(ge){if(we&&(ge=d3[ge]),He!==ge){switch(ge){case Dl:s.depthFunc(s.NEVER);break;case Fl:s.depthFunc(s.ALWAYS);break;case kl:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case Ul:s.depthFunc(s.EQUAL);break;case zl:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=ge}},setLocked:function(ge){X=ge},setClear:function(ge){be!==ge&&(we&&(ge=1-ge),s.clearDepth(ge),be=ge)},reset:function(){X=!1,Ee=null,He=null,be=null,we=!1}}}function i(){let X=!1,we=null,Ee=null,He=null,be=null,ge=null,Ge=null,it=null,Et=null;return{setTest:function(_t){X||(_t?le(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(_t){we!==_t&&!X&&(s.stencilMask(_t),we=_t)},setFunc:function(_t,ii,Yt){(Ee!==_t||He!==ii||be!==Yt)&&(s.stencilFunc(_t,ii,Yt),Ee=_t,He=ii,be=Yt)},setOp:function(_t,ii,Yt){(ge!==_t||Ge!==ii||it!==Yt)&&(s.stencilOp(_t,ii,Yt),ge=_t,Ge=ii,it=Yt)},setLocked:function(_t){X=_t},setClear:function(_t){Et!==_t&&(s.clearStencil(_t),Et=_t)},reset:function(){X=!1,we=null,Ee=null,He=null,be=null,ge=null,Ge=null,it=null,Et=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,b=null,M=null,w=null,A=null,S=new ye(0,0,0),T=0,_=!1,v=null,R=null,E=null,C=null,P=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=N>=2);let j=null,K={},te=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),ae=new Fe().fromArray(te),me=new Fe().fromArray(pe);function Se(X,we,Ee,He){let be=new Uint8Array(4),ge=s.createTexture();s.bindTexture(X,ge),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Ee;Ge++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(we+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return ge}let Z={};Z[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Ws),O(!1),H(yf),le(s.CULL_FACE),ve(rs);function le(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function ne(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function _e(X,we){return u[X]!==we?(s.bindFramebuffer(X,we),u[X]=we,X===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=we),X===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=we),!0):!1}function Te(X,we){let Ee=f,He=!1;if(X){Ee=d.get(we),Ee===void 0&&(Ee=[],d.set(we,Ee));let be=X.textures;if(Ee.length!==be.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Ge=be.length;ge<Ge;ge++)Ee[ge]=s.COLOR_ATTACHMENT0+ge;Ee.length=be.length,He=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,He=!0);He&&s.drawBuffers(Ee)}function ze(X){return m!==X?(s.useProgram(X),m=X,!0):!1}let Ke={[Ss]:s.FUNC_ADD,[ym]:s.FUNC_SUBTRACT,[_m]:s.FUNC_REVERSE_SUBTRACT};Ke[Mm]=s.MIN,Ke[wm]=s.MAX;let B={[Sm]:s.ZERO,[Tm]:s.ONE,[Am]:s.SRC_COLOR,[ul]:s.SRC_ALPHA,[Lm]:s.SRC_ALPHA_SATURATE,[Pm]:s.DST_COLOR,[Rm]:s.DST_ALPHA,[Em]:s.ONE_MINUS_SRC_COLOR,[fl]:s.ONE_MINUS_SRC_ALPHA,[Im]:s.ONE_MINUS_DST_COLOR,[Cm]:s.ONE_MINUS_DST_ALPHA,[Dm]:s.CONSTANT_COLOR,[Fm]:s.ONE_MINUS_CONSTANT_COLOR,[km]:s.CONSTANT_ALPHA,[Um]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(X,we,Ee,He,be,ge,Ge,it,Et,_t){if(X===rs){x===!0&&(ne(s.BLEND),x=!1);return}if(x===!1&&(le(s.BLEND),x=!0),X!==bm){if(X!==g||_t!==_){if((p!==Ss||M!==Ss)&&(s.blendEquation(s.FUNC_ADD),p=Ss,M=Ss),_t)switch(X){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFunc(s.ONE,s.ONE);break;case Mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,b=null,w=null,A=null,S.set(0,0,0),T=0,g=X,_=_t}return}be=be||we,ge=ge||Ee,Ge=Ge||He,(we!==p||be!==M)&&(s.blendEquationSeparate(Ke[we],Ke[be]),p=we,M=be),(Ee!==y||He!==b||ge!==w||Ge!==A)&&(s.blendFuncSeparate(B[Ee],B[He],B[ge],B[Ge]),y=Ee,b=He,w=ge,A=Ge),(it.equals(S)===!1||Et!==T)&&(s.blendColor(it.r,it.g,it.b,Et),S.copy(it),T=Et),g=X,_=!1}function ue(X,we){X.side===gt?ne(s.CULL_FACE):le(s.CULL_FACE);let Ee=X.side===rn;we&&(Ee=!Ee),O(Ee),X.blending===Ki&&X.transparent===!1?ve(rs):ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let He=X.stencilWrite;a.setTest(He),He&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),W(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function O(X){v!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),v=X)}function H(X){X!==xm?(le(s.CULL_FACE),X!==R&&(X===yf?s.cullFace(s.BACK):X===vm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),R=X}function Y(X){X!==E&&(D&&s.lineWidth(X),E=X)}function W(X,we,Ee){X?(le(s.POLYGON_OFFSET_FILL),(C!==we||P!==Ee)&&(s.polygonOffset(we,Ee),C=we,P=Ee)):ne(s.POLYGON_OFFSET_FILL)}function se(X){X?le(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function re(X){X===void 0&&(X=s.TEXTURE0+I-1),j!==X&&(s.activeTexture(X),j=X)}function ie(X,we,Ee){Ee===void 0&&(j===null?Ee=s.TEXTURE0+I-1:Ee=j);let He=K[Ee];He===void 0&&(He={type:void 0,texture:void 0},K[Ee]=He),(He.type!==X||He.texture!==we)&&(j!==Ee&&(s.activeTexture(Ee),j=Ee),s.bindTexture(X,we||Z[X]),He.type=X,He.texture=we)}function U(){let X=K[j];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function L(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(X){ae.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ae.copy(X))}function je(X){me.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),me.copy(X))}function De(X,we){let Ee=l.get(we);Ee===void 0&&(Ee=new WeakMap,l.set(we,Ee));let He=Ee.get(X);He===void 0&&(He=s.getUniformBlockIndex(we,X.name),Ee.set(X,He))}function Ce(X,we){let He=l.get(we).get(X);c.get(we)!==He&&(s.uniformBlockBinding(we,He,X.__bindingPointIndex),c.set(we,He))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,K={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,b=null,M=null,w=null,A=null,S=new ye(0,0,0),T=0,_=!1,v=null,R=null,E=null,C=null,P=null,ae.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:ne,bindFramebuffer:_e,drawBuffers:Te,useProgram:ze,setBlending:ve,setMaterial:ue,setFlipSided:O,setCullFace:H,setLineWidth:Y,setPolygonOffset:W,setScissorTest:se,activeTexture:re,bindTexture:ie,unbindTexture:U,compressedTexImage2D:L,compressedTexImage3D:V,texImage2D:Ne,texImage3D:xe,updateUBOMapping:De,uniformBlockBinding:Ce,texStorage2D:fe,texStorage3D:ke,texSubImage2D:Q,texSubImage3D:ce,compressedTexSubImage2D:$,compressedTexSubImage3D:he,scissor:Pe,viewport:je,reset:Je}}function m3(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,L){return f?new OffscreenCanvas(U,L):so("canvas")}function x(U,L,V){let Q=1,ce=ie(U);if((ce.width>V||ce.height>V)&&(Q=V/Math.max(ce.width,ce.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let $=Math.floor(Q*ce.width),he=Math.floor(Q*ce.height);u===void 0&&(u=m($,he));let fe=L?m($,he):u;return fe.width=$,fe.height=he,fe.getContext("2d").drawImage(U,0,0,$,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+$+"x"+he+")."),fe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(U,L,V,Q,ce=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let $=L;if(L===s.RED&&(V===s.FLOAT&&($=s.R32F),V===s.HALF_FLOAT&&($=s.R16F),V===s.UNSIGNED_BYTE&&($=s.R8)),L===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.R8UI),V===s.UNSIGNED_SHORT&&($=s.R16UI),V===s.UNSIGNED_INT&&($=s.R32UI),V===s.BYTE&&($=s.R8I),V===s.SHORT&&($=s.R16I),V===s.INT&&($=s.R32I)),L===s.RG&&(V===s.FLOAT&&($=s.RG32F),V===s.HALF_FLOAT&&($=s.RG16F),V===s.UNSIGNED_BYTE&&($=s.RG8)),L===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RG8UI),V===s.UNSIGNED_SHORT&&($=s.RG16UI),V===s.UNSIGNED_INT&&($=s.RG32UI),V===s.BYTE&&($=s.RG8I),V===s.SHORT&&($=s.RG16I),V===s.INT&&($=s.RG32I)),L===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGB8UI),V===s.UNSIGNED_SHORT&&($=s.RGB16UI),V===s.UNSIGNED_INT&&($=s.RGB32UI),V===s.BYTE&&($=s.RGB8I),V===s.SHORT&&($=s.RGB16I),V===s.INT&&($=s.RGB32I)),L===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGBA8UI),V===s.UNSIGNED_SHORT&&($=s.RGBA16UI),V===s.UNSIGNED_INT&&($=s.RGBA32UI),V===s.BYTE&&($=s.RGBA8I),V===s.SHORT&&($=s.RGBA16I),V===s.INT&&($=s.RGBA32I)),L===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),L===s.RGBA){let he=ce?ha:vt.getTransfer(Q);V===s.FLOAT&&($=s.RGBA32F),V===s.HALF_FLOAT&&($=s.RGBA16F),V===s.UNSIGNED_BYTE&&($=he===Pt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(U,L){let V;return U?L===null||L===Ei||L===wo?V=s.DEPTH24_STENCIL8:L===En?V=s.DEPTH32F_STENCIL8:L===Mo&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ei||L===wo?V=s.DEPTH_COMPONENT24:L===En?V=s.DEPTH_COMPONENT32F:L===Mo&&(V=s.DEPTH_COMPONENT16),V}function w(U,L){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==tn&&U.minFilter!==ot?Math.log2(Math.max(L.width,L.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?L.mipmaps.length:1}function A(U){let L=U.target;L.removeEventListener("dispose",A),T(L),L.isVideoTexture&&h.delete(L)}function S(U){let L=U.target;L.removeEventListener("dispose",S),v(L)}function T(U){let L=n.get(U);if(L.__webglInit===void 0)return;let V=U.source,Q=d.get(V);if(Q){let ce=Q[L.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&_(U),Object.keys(Q).length===0&&d.delete(V)}n.remove(U)}function _(U){let L=n.get(U);s.deleteTexture(L.__webglTexture);let V=U.source,Q=d.get(V);delete Q[L.__cacheKey],o.memory.textures--}function v(U){let L=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(L.__webglFramebuffer[Q]))for(let ce=0;ce<L.__webglFramebuffer[Q].length;ce++)s.deleteFramebuffer(L.__webglFramebuffer[Q][ce]);else s.deleteFramebuffer(L.__webglFramebuffer[Q]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[Q])}else{if(Array.isArray(L.__webglFramebuffer))for(let Q=0;Q<L.__webglFramebuffer.length;Q++)s.deleteFramebuffer(L.__webglFramebuffer[Q]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Q=0;Q<L.__webglColorRenderbuffer.length;Q++)L.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[Q]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let V=U.textures;for(let Q=0,ce=V.length;Q<ce;Q++){let $=n.get(V[Q]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(U)}let R=0;function E(){R=0}function C(){let U=R;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),R+=1,U}function P(U){let L=[];return L.push(U.wrapS),L.push(U.wrapT),L.push(U.wrapR||0),L.push(U.magFilter),L.push(U.minFilter),L.push(U.anisotropy),L.push(U.internalFormat),L.push(U.format),L.push(U.type),L.push(U.generateMipmaps),L.push(U.premultiplyAlpha),L.push(U.flipY),L.push(U.unpackAlignment),L.push(U.colorSpace),L.join()}function I(U,L){let V=n.get(U);if(U.isVideoTexture&&se(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&V.__version!==U.version){let Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,U,L);return}}else U.isExternalTexture&&(V.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+L)}function D(U,L){let V=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&V.__version!==U.version){Z(V,U,L);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+L)}function N(U,L){let V=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&V.__version!==U.version){Z(V,U,L);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+L)}function z(U,L){let V=n.get(U);if(U.version>0&&V.__version!==U.version){le(V,U,L);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+L)}let j={[Kt]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[no]:s.MIRRORED_REPEAT},K={[tn]:s.NEAREST,[Hl]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[ot]:s.LINEAR,[_o]:s.LINEAR_MIPMAP_NEAREST,[At]:s.LINEAR_MIPMAP_LINEAR},te={[Km]:s.NEVER,[t0]:s.ALWAYS,[Zm]:s.LESS,[kf]:s.LEQUAL,[Jm]:s.EQUAL,[e0]:s.GEQUAL,[$m]:s.GREATER,[Qm]:s.NOTEQUAL};function pe(U,L){if(L.type===En&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===ot||L.magFilter===_o||L.magFilter===cr||L.magFilter===At||L.minFilter===ot||L.minFilter===_o||L.minFilter===cr||L.minFilter===At)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,j[L.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,j[L.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,j[L.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,K[L.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,K[L.minFilter]),L.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,te[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===tn||L.minFilter!==cr&&L.minFilter!==At||L.type===En&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,i.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function ae(U,L){let V=!1;U.__webglInit===void 0&&(U.__webglInit=!0,L.addEventListener("dispose",A));let Q=L.source,ce=d.get(Q);ce===void 0&&(ce={},d.set(Q,ce));let $=P(L);if($!==U.__cacheKey){ce[$]===void 0&&(ce[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ce[$].usedTimes++;let he=ce[U.__cacheKey];he!==void 0&&(ce[U.__cacheKey].usedTimes--,he.usedTimes===0&&_(L)),U.__cacheKey=$,U.__webglTexture=ce[$].texture}return V}function me(U,L,V){return Math.floor(Math.floor(U/V)/L)}function Se(U,L,V,Q){let $=U.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,V,Q,L.data);else{$.sort((xe,Pe)=>xe.start-Pe.start);let he=0;for(let xe=1;xe<$.length;xe++){let Pe=$[he],je=$[xe],De=Pe.start+Pe.count,Ce=me(je.start,L.width,4),Je=me(Pe.start,L.width,4);je.start<=De+1&&Ce===Je&&me(je.start+je.count-1,L.width,4)===Ce?Pe.count=Math.max(Pe.count,je.start+je.count-Pe.start):(++he,$[he]=je)}$.length=he+1;let fe=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let xe=0,Pe=$.length;xe<Pe;xe++){let je=$[xe],De=Math.floor(je.start/4),Ce=Math.ceil(je.count/4),Je=De%L.width,X=Math.floor(De/L.width),we=Ce,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Je),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,Je,X,we,Ee,V,Q,L.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,fe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function Z(U,L,V){let Q=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Q=s.TEXTURE_3D);let ce=ae(U,L),$=L.source;t.bindTexture(Q,U.__webglTexture,s.TEXTURE0+V);let he=n.get($);if($.version!==he.__version||ce===!0){t.activeTexture(s.TEXTURE0+V);let fe=vt.getPrimaries(vt.workingColorSpace),ke=L.colorSpace===as?null:vt.getPrimaries(L.colorSpace),Ne=L.colorSpace===as||fe===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let xe=x(L.image,!1,i.maxTextureSize);xe=re(L,xe);let Pe=r.convert(L.format,L.colorSpace),je=r.convert(L.type),De=b(L.internalFormat,Pe,je,L.colorSpace,L.isVideoTexture);pe(Q,L);let Ce,Je=L.mipmaps,X=L.isVideoTexture!==!0,we=he.__version===void 0||ce===!0,Ee=$.dataReady,He=w(L,xe);if(L.isDepthTexture)De=M(L.format===So,L.type),we&&(X?t.texStorage2D(s.TEXTURE_2D,1,De,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,De,xe.width,xe.height,0,Pe,je,null));else if(L.isDataTexture)if(Je.length>0){X&&we&&t.texStorage2D(s.TEXTURE_2D,He,De,Je[0].width,Je[0].height);for(let be=0,ge=Je.length;be<ge;be++)Ce=Je[be],X?Ee&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Pe,je,Ce.data):t.texImage2D(s.TEXTURE_2D,be,De,Ce.width,Ce.height,0,Pe,je,Ce.data);L.generateMipmaps=!1}else X?(we&&t.texStorage2D(s.TEXTURE_2D,He,De,xe.width,xe.height),Ee&&Se(L,xe,Pe,je)):t.texImage2D(s.TEXTURE_2D,0,De,xe.width,xe.height,0,Pe,je,xe.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){X&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,De,Je[0].width,Je[0].height,xe.depth);for(let be=0,ge=Je.length;be<ge;be++)if(Ce=Je[be],L.format!==Nn)if(Pe!==null)if(X){if(Ee)if(L.layerUpdates.size>0){let Ge=Gf(Ce.width,Ce.height,L.format,L.type);for(let it of L.layerUpdates){let Et=Ce.data.subarray(it*Ge/Ce.data.BYTES_PER_ELEMENT,(it+1)*Ge/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,it,Ce.width,Ce.height,1,Pe,Et)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,xe.depth,Pe,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,De,Ce.width,Ce.height,xe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,xe.depth,Pe,je,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,De,Ce.width,Ce.height,xe.depth,0,Pe,je,Ce.data)}else{X&&we&&t.texStorage2D(s.TEXTURE_2D,He,De,Je[0].width,Je[0].height);for(let be=0,ge=Je.length;be<ge;be++)Ce=Je[be],L.format!==Nn?Pe!==null?X?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,be,De,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ee&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,Pe,je,Ce.data):t.texImage2D(s.TEXTURE_2D,be,De,Ce.width,Ce.height,0,Pe,je,Ce.data)}else if(L.isDataArrayTexture)if(X){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,De,xe.width,xe.height,xe.depth),Ee)if(L.layerUpdates.size>0){let be=Gf(xe.width,xe.height,L.format,L.type);for(let ge of L.layerUpdates){let Ge=xe.data.subarray(ge*be/xe.data.BYTES_PER_ELEMENT,(ge+1)*be/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,xe.width,xe.height,1,Pe,je,Ge)}L.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Pe,je,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,xe.width,xe.height,xe.depth,0,Pe,je,xe.data);else if(L.isData3DTexture)X?(we&&t.texStorage3D(s.TEXTURE_3D,He,De,xe.width,xe.height,xe.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Pe,je,xe.data)):t.texImage3D(s.TEXTURE_3D,0,De,xe.width,xe.height,xe.depth,0,Pe,je,xe.data);else if(L.isFramebufferTexture){if(we)if(X)t.texStorage2D(s.TEXTURE_2D,He,De,xe.width,xe.height);else{let be=xe.width,ge=xe.height;for(let Ge=0;Ge<He;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,De,be,ge,0,Pe,je,null),be>>=1,ge>>=1}}else if(Je.length>0){if(X&&we){let be=ie(Je[0]);t.texStorage2D(s.TEXTURE_2D,He,De,be.width,be.height)}for(let be=0,ge=Je.length;be<ge;be++)Ce=Je[be],X?Ee&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Pe,je,Ce):t.texImage2D(s.TEXTURE_2D,be,De,Pe,je,Ce);L.generateMipmaps=!1}else if(X){if(we){let be=ie(xe);t.texStorage2D(s.TEXTURE_2D,He,De,be.width,be.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,je,xe)}else t.texImage2D(s.TEXTURE_2D,0,De,Pe,je,xe);g(L)&&p(Q),he.__version=$.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function le(U,L,V){if(L.image.length!==6)return;let Q=ae(U,L),ce=L.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+V);let $=n.get(ce);if(ce.version!==$.__version||Q===!0){t.activeTexture(s.TEXTURE0+V);let he=vt.getPrimaries(vt.workingColorSpace),fe=L.colorSpace===as?null:vt.getPrimaries(L.colorSpace),ke=L.colorSpace===as||he===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ne=L.isCompressedTexture||L.image[0].isCompressedTexture,xe=L.image[0]&&L.image[0].isDataTexture,Pe=[];for(let ge=0;ge<6;ge++)!Ne&&!xe?Pe[ge]=x(L.image[ge],!0,i.maxCubemapSize):Pe[ge]=xe?L.image[ge].image:L.image[ge],Pe[ge]=re(L,Pe[ge]);let je=Pe[0],De=r.convert(L.format,L.colorSpace),Ce=r.convert(L.type),Je=b(L.internalFormat,De,Ce,L.colorSpace),X=L.isVideoTexture!==!0,we=$.__version===void 0||Q===!0,Ee=ce.dataReady,He=w(L,je);pe(s.TEXTURE_CUBE_MAP,L);let be;if(Ne){X&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,Je,je.width,je.height);for(let ge=0;ge<6;ge++){be=Pe[ge].mipmaps;for(let Ge=0;Ge<be.length;Ge++){let it=be[Ge];L.format!==Nn?De!==null?X?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,it.width,it.height,De,it.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,Je,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,it.width,it.height,De,Ce,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,Je,it.width,it.height,0,De,Ce,it.data)}}}else{if(be=L.mipmaps,X&&we){be.length>0&&He++;let ge=ie(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,Je,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(xe){X?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Pe[ge].width,Pe[ge].height,De,Ce,Pe[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Pe[ge].width,Pe[ge].height,0,De,Ce,Pe[ge].data);for(let Ge=0;Ge<be.length;Ge++){let Et=be[Ge].image[ge].image;X?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,Et.width,Et.height,De,Ce,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,Je,Et.width,Et.height,0,De,Ce,Et.data)}}else{X?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,De,Ce,Pe[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,De,Ce,Pe[ge]);for(let Ge=0;Ge<be.length;Ge++){let it=be[Ge];X?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,De,Ce,it.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,Je,De,Ce,it.image[ge])}}}g(L)&&p(s.TEXTURE_CUBE_MAP),$.__version=ce.version,L.onUpdate&&L.onUpdate(L)}U.__version=L.version}function ne(U,L,V,Q,ce,$){let he=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),ke=b(V.internalFormat,he,fe,V.colorSpace),Ne=n.get(L),xe=n.get(V);if(xe.__renderTarget=L,!Ne.__hasExternalTextures){let Pe=Math.max(1,L.width>>$),je=Math.max(1,L.height>>$);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,$,ke,Pe,je,L.depth,0,he,fe,null):t.texImage2D(ce,$,ke,Pe,je,0,he,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),W(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ce,xe.__webglTexture,0,Y(L)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ce,xe.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(U,L,V){if(s.bindRenderbuffer(s.RENDERBUFFER,U),L.depthBuffer){let Q=L.depthTexture,ce=Q&&Q.isDepthTexture?Q.type:null,$=M(L.stencilBuffer,ce),he=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=Y(L);W(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,$,L.width,L.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,$,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,$,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,U)}else{let Q=L.textures;for(let ce=0;ce<Q.length;ce++){let $=Q[ce],he=r.convert($.format,$.colorSpace),fe=r.convert($.type),ke=b($.internalFormat,he,fe,$.colorSpace),Ne=Y(L);V&&W(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,ke,L.width,L.height):W(L)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,ke,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,ke,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(U,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(L.depthTexture);Q.__renderTarget=L,(!Q.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),I(L.depthTexture,0);let ce=Q.__webglTexture,$=Y(L);if(L.depthTexture.format===io)W(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(L.depthTexture.format===So)W(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ze(U){let L=n.get(U),V=U.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==U.depthTexture){let Q=U.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Q){let ce=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Q.removeEventListener("dispose",ce)};Q.addEventListener("dispose",ce),L.__depthDisposeCallback=ce}L.__boundDepthTexture=Q}if(U.depthTexture&&!L.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Q=U.texture.mipmaps;Q&&Q.length>0?Te(L.__webglFramebuffer[0],U):Te(L.__webglFramebuffer,U)}else if(V){L.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[Q]),L.__webglDepthbuffer[Q]===void 0)L.__webglDepthbuffer[Q]=s.createRenderbuffer(),_e(L.__webglDepthbuffer[Q],U,!1);else{let ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,$)}}else{let Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),_e(L.__webglDepthbuffer,U,!1);else{let ce=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(U,L,V){let Q=n.get(U);L!==void 0&&ne(Q.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ze(U)}function B(U){let L=U.texture,V=n.get(U),Q=n.get(L);U.addEventListener("dispose",S);let ce=U.textures,$=U.isWebGLCubeRenderTarget===!0,he=ce.length>1;if(he||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=L.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(L.mipmaps&&L.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let ke=0;ke<L.mipmaps.length;ke++)V.__webglFramebuffer[fe][ke]=s.createFramebuffer()}else V.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<L.mipmaps.length;fe++)V.__webglFramebuffer[fe]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(he)for(let fe=0,ke=ce.length;fe<ke;fe++){let Ne=n.get(ce[fe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&W(U)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ce.length;fe++){let ke=ce[fe];V.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let Ne=r.convert(ke.format,ke.colorSpace),xe=r.convert(ke.type),Pe=b(ke.internalFormat,Ne,xe,ke.colorSpace,U.isXRRenderTarget===!0),je=Y(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Pe,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),pe(s.TEXTURE_CUBE_MAP,L);for(let fe=0;fe<6;fe++)if(L.mipmaps&&L.mipmaps.length>0)for(let ke=0;ke<L.mipmaps.length;ke++)ne(V.__webglFramebuffer[fe][ke],U,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke);else ne(V.__webglFramebuffer[fe],U,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(L)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let fe=0,ke=ce.length;fe<ke;fe++){let Ne=ce[fe],xe=n.get(Ne),Pe=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,xe.__webglTexture),pe(Pe,Ne),ne(V.__webglFramebuffer,U,Ne,s.COLOR_ATTACHMENT0+fe,Pe,0),g(Ne)&&p(Pe)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),pe(fe,L),L.mipmaps&&L.mipmaps.length>0)for(let ke=0;ke<L.mipmaps.length;ke++)ne(V.__webglFramebuffer[ke],U,L,s.COLOR_ATTACHMENT0,fe,ke);else ne(V.__webglFramebuffer,U,L,s.COLOR_ATTACHMENT0,fe,0);g(L)&&p(fe),t.unbindTexture()}U.depthBuffer&&ze(U)}function ve(U){let L=U.textures;for(let V=0,Q=L.length;V<Q;V++){let ce=L[V];if(g(ce)){let $=y(U),he=n.get(ce).__webglTexture;t.bindTexture($,he),p($),t.unbindTexture()}}}let ue=[],O=[];function H(U){if(U.samples>0){if(W(U)===!1){let L=U.textures,V=U.width,Q=U.height,ce=s.COLOR_BUFFER_BIT,$=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(U),fe=L.length>1;if(fe)for(let Ne=0;Ne<L.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let ke=U.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ne=0;Ne<L.length;Ne++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[Ne]);let xe=n.get(L[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,ce,s.NEAREST),c===!0&&(ue.length=0,O.length=0,ue.push(s.COLOR_ATTACHMENT0+Ne),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ue.push($),O.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Ne=0;Ne<L.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,he.__webglColorRenderbuffer[Ne]);let xe=n.get(L[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let L=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function Y(U){return Math.min(i.maxSamples,U.samples)}function W(U){let L=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function se(U){let L=o.render.frame;h.get(U)!==L&&(h.set(U,L),U.update())}function re(U,L){let V=U.colorSpace,Q=U.format,ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||V!==hn&&V!==as&&(vt.getTransfer(V)===Pt?(Q!==Nn||ce!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),L}function ie(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Ke,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=W}function g3(s,e){function t(n,i=as){let r,o=vt.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===Wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return s.BYTE;if(n===Ef)return s.SHORT;if(n===Mo)return s.UNSIGNED_SHORT;if(n===Gl)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===on)return s.HALF_FLOAT;if(n===Pf)return s.ALPHA;if(n===If)return s.RGB;if(n===Nn)return s.RGBA;if(n===io)return s.DEPTH_COMPONENT;if(n===So)return s.DEPTH_STENCIL;if(n===Qn)return s.RED;if(n===ql)return s.RED_INTEGER;if(n===Lf)return s.RG;if(n===jl)return s.RG_INTEGER;if(n===Yl)return s.RGBA_INTEGER;if(n===Xa||n===qa||n===ja||n===Ya)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Zl||n===Jl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===eh)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===th)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ih)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ph)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gh||n===xh||n===vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gh)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===yh||n===_h||n===Mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var x3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:x3,fragmentShader:v3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Zi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new nd,p={},y=t.getContextAttributes(),b=null,M=null,w=[],A=[],S=new de,T=null,_=new Ot;_.viewport=new Fe;let v=new Ot;v.viewport=new Fe;let R=[_,v],E=new Il,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=w[Z];return le===void 0&&(le=new lo,w[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=w[Z];return le===void 0&&(le=new lo,w[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=w[Z];return le===void 0&&(le=new lo,w[Z]=le),le.getHandSpace()};function I(Z){let le=A.indexOf(Z.inputSource);if(le===-1)return;let ne=w[le];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,l||o),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",N);for(let Z=0;Z<w.length;Z++){let le=A[Z];le!==null&&(A[Z]=null,w[Z].disconnect(le))}C=null,P=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(b),f=null,d=null,u=null,i=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",D),i.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,_e=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?So:io,_e=y.stencil?wo:Ei);let ze={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Wt(d.textureWidth,d.textureHeight,{format:Nn,type:yn,depthTexture:new Js(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Wt(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Z){for(let le=0;le<Z.removed.length;le++){let ne=Z.removed[le],_e=A.indexOf(ne);_e>=0&&(A[_e]=null,w[_e].disconnect(ne))}for(let le=0;le<Z.added.length;le++){let ne=Z.added[le],_e=A.indexOf(ne);if(_e===-1){for(let ze=0;ze<w.length;ze++)if(ze>=A.length){A.push(ne),_e=ze;break}else if(A[ze]===null){A[ze]=ne,_e=ze;break}if(_e===-1)break}let Te=w[_e];Te&&Te.connect(ne)}}let z=new k,j=new k;function K(Z,le,ne){z.setFromMatrixPosition(le.matrixWorld),j.setFromMatrixPosition(ne.matrixWorld);let _e=z.distanceTo(j),Te=le.projectionMatrix.elements,ze=ne.projectionMatrix.elements,Ke=Te[14]/(Te[10]-1),B=Te[14]/(Te[10]+1),ve=(Te[9]+1)/Te[5],ue=(Te[9]-1)/Te[5],O=(Te[8]-1)/Te[0],H=(ze[8]+1)/ze[0],Y=Ke*O,W=Ke*H,se=_e/(-O+H),re=se*-O;if(le.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(re),Z.translateZ(se),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Te[10]===-1)Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let ie=Ke+se,U=B+se,L=Y-re,V=W+(_e-re),Q=ve*B/U*ie,ce=ue*B/U*ie;Z.projectionMatrix.makePerspective(L,V,Q,ce,ie,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let le=Z.near,ne=Z.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),E.near=v.near=_.near=le,E.far=v.far=_.far=ne,(C!==E.near||P!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,P=E.far),E.layers.mask=Z.layers.mask|6,_.layers.mask=E.layers.mask&3,v.layers.mask=E.layers.mask&5;let _e=Z.parent,Te=E.cameras;te(E,_e);for(let ze=0;ze<Te.length;ze++)te(Te[ze],_e);Te.length===2?K(E,_,v):E.projectionMatrix.copy(_.projectionMatrix),pe(Z,E,_e)};function pe(Z,le,ne){ne===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(ne.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(Z){return p[Z]};let ae=null;function me(Z,le){if(h=le.getViewerPose(l||o),m=le,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let _e=!1;ne.length!==E.cameras.length&&(E.cameras.length=0,_e=!0);for(let B=0;B<ne.length;B++){let ve=ne[B],ue=null;if(f!==null)ue=f.getViewport(ve);else{let H=u.getViewSubImage(d,ve);ue=H.viewport,B===0&&(e.setRenderTargetTextures(M,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(M))}let O=R[B];O===void 0&&(O=new Ot,O.layers.enable(B),O.viewport=new Fe,R[B]=O),O.matrix.fromArray(ve.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(ve.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ue.x,ue.y,ue.width,ue.height),B===0&&(E.matrix.copy(O.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),_e===!0&&E.cameras.push(O)}let Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(ne[0]);B&&B.isValid&&B.texture&&g.init(B,i.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let B=0;B<ne.length;B++){let ve=ne[B].camera;if(ve){let ue=p[ve];ue||(ue=new wa,p[ve]=ue);let O=u.getCameraImage(ve);ue.sourceTexture=O}}}}for(let ne=0;ne<w.length;ne++){let _e=A[ne],Te=w[ne];_e!==null&&Te!==void 0&&Te.update(_e,le,l||o)}ae&&ae(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Se=new F0;Se.setAnimationLoop(me),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},ur=new vn,b3=new Ae;function y3(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bf(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,M=y.envMapRotation;b&&(g.envMap.value=b,ur.copy(M),ur.x*=-1,ur.y*=-1,ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(b3.makeRotationFromEuler(ur)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _3(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let M=b.program;n.uniformBlockBinding(y,M)}function l(y,b){let M=i[y.id];M===void 0&&(m(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(y,w);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let b=u();y.__bindingPointIndex=b;let M=s.createBuffer(),w=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,S=M.length;A<S;A++){let T=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,v=T.length;_<v;_++){let R=T[_];if(f(R,A,_,w)===!0){let E=R.__offset,C=Array.isArray(R.value)?R.value:[R.value],P=0;for(let I=0;I<C.length;I++){let D=C[I],N=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,E+P,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,E,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,b,M,w){let A=y.value,S=b+"_"+M;if(w[S]===void 0)return typeof A=="number"||typeof A=="boolean"?w[S]=A:w[S]=A.clone(),!0;{let T=w[S];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return w[S]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function m(y){let b=y.uniforms,M=0,w=16;for(let S=0,T=b.length;S<T;S++){let _=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,R=_.length;v<R;v++){let E=_[v],C=Array.isArray(E.value)?E.value:[E.value];for(let P=0,I=C.length;P<I;P++){let D=C[P],N=x(D),z=M%w,j=z%N.boundary,K=z+j;M+=j,K!==0&&w-K<N.storage&&(M+=w-K),E.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=M,M+=N.storage}}}let A=M%w;return A>0&&(M+=w-A),y.__size=M,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ph=class{constructor(e={}){let{canvas:t=n0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=pt;let A=0,S=0,T=null,_=-1,v=null,R=new Fe,E=new Fe,C=null,P=new ye(0),I=0,D=t.width,N=t.height,z=1,j=null,K=null,te=new Fe(0,0,D,N),pe=new Fe(0,0,D,N),ae=!1,me=new fo,Se=!1,Z=!1,le=new Ae,ne=new k,_e=new Fe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ke(){return T===null?z:1}let B=n;function ve(F,G){return t.getContext(F,G)}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let G="webgl2";if(B=ve(G,F),B===null)throw ve(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ue,O,H,Y,W,se,re,ie,U,L,V,Q,ce,$,he,fe,ke,Ne,xe,Pe,je,De,Ce,Je;function X(){ue=new By(B),ue.init(),De=new g3(B,ue),O=new Ly(B,ue,e,De),H=new p3(B,ue),O.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),Y=new Hy(B),W=new t3,se=new m3(B,ue,H,W,O,De,Y),re=new Fy(M),ie=new Ny(M),U=new Yv(B),Ce=new Py(B,U),L=new Oy(B,U,Y,Ce),V=new Wy(B,L,U,Y),xe=new Gy(B,O,se),fe=new Dy(W),Q=new e3(M,re,ie,ue,O,Ce,fe),ce=new y3(M,W),$=new i3,he=new l3(ue),Ne=new Cy(M,re,ie,H,V,f,c),ke=new f3(M,V,O),Je=new _3(B,Y,O,H),Pe=new Iy(B,ue,Y),je=new Vy(B,ue,Y),Y.programs=Q.programs,M.capabilities=O,M.extensions=ue,M.properties=W,M.renderLists=$,M.shadowMap=ke,M.state=H,M.info=Y}X();let we=new id(M,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let F=ue.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ue.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(D,N,!1))},this.getSize=function(F){return F.set(D,N)},this.setSize=function(F,G,J=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=F,N=G,t.width=Math.floor(F*z),t.height=Math.floor(G*z),J===!0&&(t.style.width=F+"px",t.style.height=G+"px"),this.setViewport(0,0,F,G)},this.getDrawingBufferSize=function(F){return F.set(D*z,N*z).floor()},this.setDrawingBufferSize=function(F,G,J){D=F,N=G,z=J,t.width=Math.floor(F*J),t.height=Math.floor(G*J),this.setViewport(0,0,F,G)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(te)},this.setViewport=function(F,G,J,ee){F.isVector4?te.set(F.x,F.y,F.z,F.w):te.set(F,G,J,ee),H.viewport(R.copy(te).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(pe)},this.setScissor=function(F,G,J,ee){F.isVector4?pe.set(F.x,F.y,F.z,F.w):pe.set(F,G,J,ee),H.scissor(E.copy(pe).multiplyScalar(z).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(F){H.setScissorTest(ae=F)},this.setOpaqueSort=function(F){j=F},this.setTransparentSort=function(F){K=F},this.getClearColor=function(F){return F.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(F=!0,G=!0,J=!0){let ee=0;if(F){let q=!1;if(T!==null){let Me=T.texture.format;q=Me===Yl||Me===jl||Me===ql}if(q){let Me=T.texture.type,Ie=Me===yn||Me===Ei||Me===Mo||Me===wo||Me===Wl||Me===Xl,Be=Ne.getClearColor(),Oe=Ne.getClearAlpha(),$e=Be.r,nt=Be.g,qe=Be.b;Ie?(m[0]=$e,m[1]=nt,m[2]=qe,m[3]=Oe,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=$e,x[1]=nt,x[2]=qe,x[3]=Oe,B.clearBufferiv(B.COLOR,0,x))}else ee|=B.COLOR_BUFFER_BIT}G&&(ee|=B.DEPTH_BUFFER_BIT),J&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne.dispose(),$.dispose(),he.dispose(),W.dispose(),re.dispose(),ie.dispose(),V.dispose(),Ce.dispose(),Je.dispose(),Q.dispose(),we.dispose(),we.removeEventListener("sessionstart",Yt),we.removeEventListener("sessionend",Bi),On.stop()};function Ee(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let F=Y.autoReset,G=ke.enabled,J=ke.autoUpdate,ee=ke.needsUpdate,q=ke.type;X(),Y.autoReset=F,ke.enabled=G,ke.autoUpdate=J,ke.needsUpdate=ee,ke.type=q}function be(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ge(F){let G=F.target;G.removeEventListener("dispose",ge),Ge(G)}function Ge(F){it(F),W.remove(F)}function it(F){let G=W.get(F).programs;G!==void 0&&(G.forEach(function(J){Q.releaseProgram(J)}),F.isShaderMaterial&&Q.releaseShaderCache(F))}this.renderBufferDirect=function(F,G,J,ee,q,Me){G===null&&(G=Te);let Ie=q.isMesh&&q.matrixWorld.determinant()<0,Be=Lc(F,G,J,ee,q);H.setMaterial(ee,Ie);let Oe=J.index,$e=1;if(ee.wireframe===!0){if(Oe=L.getWireframeAttribute(J),Oe===void 0)return;$e=2}let nt=J.drawRange,qe=J.attributes.position,st=nt.start*$e,yt=(nt.start+nt.count)*$e;Me!==null&&(st=Math.max(st,Me.start*$e),yt=Math.min(yt,(Me.start+Me.count)*$e)),Oe!==null?(st=Math.max(st,0),yt=Math.min(yt,Oe.count)):qe!=null&&(st=Math.max(st,0),yt=Math.min(yt,qe.count));let qt=yt-st;if(qt<0||qt===1/0)return;Ce.setup(q,ee,Be,J,Oe);let Nt,Dt=Pe;if(Oe!==null&&(Nt=U.get(Oe),Dt=je,Dt.setIndex(Nt)),q.isMesh)ee.wireframe===!0?(H.setLineWidth(ee.wireframeLinewidth*Ke()),Dt.setMode(B.LINES)):Dt.setMode(B.TRIANGLES);else if(q.isLine){let Qe=ee.linewidth;Qe===void 0&&(Qe=1),H.setLineWidth(Qe*Ke()),q.isLineSegments?Dt.setMode(B.LINES):q.isLineLoop?Dt.setMode(B.LINE_LOOP):Dt.setMode(B.LINE_STRIP)}else q.isPoints?Dt.setMode(B.POINTS):q.isSprite&&Dt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Qe=q._multiDrawStarts,Vt=q._multiDrawCounts,wt=q._multiDrawCount,jn=Oe?U.get(Oe).bytesPerElement:1,Ur=W.get(ee).currentProgram.getUniforms();for(let Yn=0;Yn<wt;Yn++)Ur.setValue(B,"_gl_DrawID",Yn),Dt.render(Qe[Yn]/jn,Vt[Yn])}else if(q.isInstancedMesh)Dt.renderInstances(st,qt,q.count);else if(J.isInstancedBufferGeometry){let Qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,Qe);Dt.renderInstances(st,qt,Vt)}else Dt.render(st,qt)};function Et(F,G,J){F.transparent===!0&&F.side===gt&&F.forceSinglePass===!1?(F.side=rn,F.needsUpdate=!0,Us(F,G,J),F.side=Jn,F.needsUpdate=!0,Us(F,G,J),F.side=gt):Us(F,G,J)}this.compile=function(F,G,J=null){J===null&&(J=F),p=he.get(J),p.init(G),b.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),F!==J&&F.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let ee=new Set;return F.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let Be=Me[Ie];Et(Be,J,q),ee.add(Be)}else Et(Me,J,q),ee.add(Me)}),p=b.pop(),ee},this.compileAsync=function(F,G,J=null){let ee=this.compile(F,G,J);return new Promise(q=>{function Me(){if(ee.forEach(function(Ie){W.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){q(F);return}setTimeout(Me,10)}ue.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let _t=null;function ii(F){_t&&_t(F)}function Yt(){On.stop()}function Bi(){On.start()}let On=new F0;On.setAnimationLoop(ii),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(F){_t=F,we.setAnimationLoop(F),F===null?On.stop():On.start()},we.addEventListener("sessionstart",Yt),we.addEventListener("sessionend",Bi),this.render=function(F,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(G),G=we.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,G,T),p=he.get(F,b.length),p.init(G),b.push(p),le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),me.setFromProjectionMatrix(le,mi,G.reversedDepth),Z=this.localClippingEnabled,Se=fe.init(this.clippingPlanes,Z),g=$.get(F,y.length),g.init(),y.push(g),we.enabled===!0&&we.isPresenting===!0){let Me=M.xr.getDepthSensingMesh();Me!==null&&ms(Me,G,-1/0,M.sortObjects)}ms(F,G,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(j,K),ze=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ze&&Ne.addToRenderList(g,F),this.info.render.frame++,Se===!0&&fe.beginShadows();let J=p.state.shadowsArray;ke.render(J,F,G),Se===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,q=g.transmissive;if(p.setupLights(),G.isArrayCamera){let Me=G.cameras;if(q.length>0)for(let Ie=0,Be=Me.length;Ie<Be;Ie++){let Oe=Me[Ie];Xo(ee,q,F,Oe)}ze&&Ne.render(F);for(let Ie=0,Be=Me.length;Ie<Be;Ie++){let Oe=Me[Ie];ks(g,F,Oe,Oe.viewport)}}else q.length>0&&Xo(ee,q,F,G),ze&&Ne.render(F),ks(g,F,G);T!==null&&S===0&&(se.updateMultisampleRenderTarget(T),se.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(M,F,G),Ce.resetDefaultState(),_=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Se===!0&&fe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ms(F,G,J,ee){if(F.visible===!1)return;if(F.layers.test(G.layers)){if(F.isGroup)J=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(G);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||me.intersectsSprite(F)){ee&&_e.setFromMatrixPosition(F.matrixWorld).applyMatrix4(le);let Ie=V.update(F),Be=F.material;Be.visible&&g.push(F,Ie,Be,J,_e.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||me.intersectsObject(F))){let Ie=V.update(F),Be=F.material;if(ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),_e.copy(F.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),_e.copy(Ie.boundingSphere.center)),_e.applyMatrix4(F.matrixWorld).applyMatrix4(le)),Array.isArray(Be)){let Oe=Ie.groups;for(let $e=0,nt=Oe.length;$e<nt;$e++){let qe=Oe[$e],st=Be[qe.materialIndex];st&&st.visible&&g.push(F,Ie,st,J,_e.z,qe)}}else Be.visible&&g.push(F,Ie,Be,J,_e.z,null)}}let Me=F.children;for(let Ie=0,Be=Me.length;Ie<Be;Ie++)ms(Me[Ie],G,J,ee)}function ks(F,G,J,ee){let q=F.opaque,Me=F.transmissive,Ie=F.transparent;p.setupLightsView(J),Se===!0&&fe.setGlobalState(M.clippingPlanes,J),ee&&H.viewport(R.copy(ee)),q.length>0&&gs(q,G,J),Me.length>0&&gs(Me,G,J),Ie.length>0&&gs(Ie,G,J),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Xo(F,G,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Wt(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?on:yn,minFilter:At,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||R;Me.setSize(Ie.z*M.transmissionResolutionScale,Ie.w*M.transmissionResolutionScale);let Be=M.getRenderTarget(),Oe=M.getActiveCubeFace(),$e=M.getActiveMipmapLevel();M.setRenderTarget(Me),M.getClearColor(P),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),ze&&Ne.render(J);let nt=M.toneMapping;M.toneMapping=os;let qe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Se===!0&&fe.setGlobalState(M.clippingPlanes,ee),gs(F,J,ee),se.updateMultisampleRenderTarget(Me),se.updateRenderTargetMipmap(Me),ue.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let yt=0,qt=G.length;yt<qt;yt++){let Nt=G[yt],Dt=Nt.object,Qe=Nt.geometry,Vt=Nt.material,wt=Nt.group;if(Vt.side===gt&&Dt.layers.test(ee.layers)){let jn=Vt.side;Vt.side=rn,Vt.needsUpdate=!0,Pc(Dt,J,ee,Qe,Vt,wt),Vt.side=jn,Vt.needsUpdate=!0,st=!0}}st===!0&&(se.updateMultisampleRenderTarget(Me),se.updateRenderTargetMipmap(Me))}M.setRenderTarget(Be,Oe,$e),M.setClearColor(P,I),qe!==void 0&&(ee.viewport=qe),M.toneMapping=nt}function gs(F,G,J){let ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,Me=F.length;q<Me;q++){let Ie=F[q],Be=Ie.object,Oe=Ie.geometry,$e=Ie.group,nt=Ie.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Be.layers.test(J.layers)&&Pc(Be,G,J,Oe,nt,$e)}}function Pc(F,G,J,ee,q,Me){F.onBeforeRender(M,G,J,ee,q,Me),F.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),q.onBeforeRender(M,G,J,ee,F,Me),q.transparent===!0&&q.side===gt&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,M.renderBufferDirect(J,G,ee,q,F,Me),q.side=Jn,q.needsUpdate=!0,M.renderBufferDirect(J,G,ee,q,F,Me),q.side=gt):M.renderBufferDirect(J,G,ee,q,F,Me),F.onAfterRender(M,G,J,ee,q,Me)}function Us(F,G,J){G.isScene!==!0&&(G=Te);let ee=W.get(F),q=p.state.lights,Me=p.state.shadowsArray,Ie=q.state.version,Be=Q.getParameters(F,q.state,Me,G,J),Oe=Q.getProgramCacheKey(Be),$e=ee.programs;ee.environment=F.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(F.isMeshStandardMaterial?ie:re).get(F.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&F.envMap===null?G.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",ge),$e=new Map,ee.programs=$e);let nt=$e.get(Oe);if(nt!==void 0){if(ee.currentProgram===nt&&ee.lightsStateVersion===Ie)return Ic(F,Be),nt}else Be.uniforms=Q.getUniforms(F),F.onBeforeCompile(Be,M),nt=Q.acquireProgram(Be,Oe),$e.set(Oe,nt),ee.uniforms=Be.uniforms;let qe=ee.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qe.clippingPlanes=fe.uniform),Ic(F,Be),ee.needsLights=Xe(F),ee.lightsStateVersion=Ie,ee.needsLights&&(qe.ambientLightColor.value=q.state.ambient,qe.lightProbe.value=q.state.probe,qe.directionalLights.value=q.state.directional,qe.directionalLightShadows.value=q.state.directionalShadow,qe.spotLights.value=q.state.spot,qe.spotLightShadows.value=q.state.spotShadow,qe.rectAreaLights.value=q.state.rectArea,qe.ltc_1.value=q.state.rectAreaLTC1,qe.ltc_2.value=q.state.rectAreaLTC2,qe.pointLights.value=q.state.point,qe.pointLightShadows.value=q.state.pointShadow,qe.hemisphereLights.value=q.state.hemi,qe.directionalShadowMap.value=q.state.directionalShadowMap,qe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qe.spotShadowMap.value=q.state.spotShadowMap,qe.spotLightMatrix.value=q.state.spotLightMatrix,qe.spotLightMap.value=q.state.spotLightMap,qe.pointShadowMap.value=q.state.pointShadowMap,qe.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=nt,ee.uniformsList=null,nt}function xs(F){if(F.uniformsList===null){let G=F.currentProgram.getUniforms();F.uniformsList=Ro.seqWithValue(G.seq,F.uniforms)}return F.uniformsList}function Ic(F,G){let J=W.get(F);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Lc(F,G,J,ee,q){G.isScene!==!0&&(G=Te),se.resetTextureUnits();let Me=G.fog,Ie=ee.isMeshStandardMaterial?G.environment:null,Be=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hn,Oe=(ee.isMeshStandardMaterial?ie:re).get(ee.envMap||Ie),$e=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,nt=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,yt=!!J.morphAttributes.color,qt=os;ee.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(qt=M.toneMapping);let Nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dt=Nt!==void 0?Nt.length:0,Qe=W.get(ee),Vt=p.state.lights;if(Se===!0&&(Z===!0||F!==v)){let Dn=F===v&&ee.id===_;fe.setState(ee,F,Dn)}let wt=!1;ee.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Vt.state.version||Qe.outputColorSpace!==Be||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isBatchedMesh&&Qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==Oe||ee.fog===!0&&Qe.fog!==Me||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==$e||Qe.vertexTangents!==nt||Qe.morphTargets!==qe||Qe.morphNormals!==st||Qe.morphColors!==yt||Qe.toneMapping!==qt||Qe.morphTargetsCount!==Dt)&&(wt=!0):(wt=!0,Qe.__version=ee.version);let jn=Qe.currentProgram;wt===!0&&(jn=Us(ee,G,q));let Ur=!1,Yn=!1,jo=!1,Ht=jn.getUniforms(),si=Qe.uniforms;if(H.useProgram(jn.program)&&(Ur=!0,Yn=!0,jo=!0),ee.id!==_&&(_=ee.id,Yn=!0),Ur||v!==F){H.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ht.setValue(B,"projectionMatrix",F.projectionMatrix),Ht.setValue(B,"viewMatrix",F.matrixWorldInverse);let Vn=Ht.map.cameraPosition;Vn!==void 0&&Vn.setValue(B,ne.setFromMatrixPosition(F.matrixWorld)),O.logarithmicDepthBuffer&&Ht.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ht.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),v!==F&&(v=F,Yn=!0,jo=!0)}if(q.isSkinnedMesh){Ht.setOptional(B,q,"bindMatrix"),Ht.setOptional(B,q,"bindMatrixInverse");let Dn=q.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ht.setValue(B,"boneTexture",Dn.boneTexture,se))}q.isBatchedMesh&&(Ht.setOptional(B,q,"batchingTexture"),Ht.setValue(B,"batchingTexture",q._matricesTexture,se),Ht.setOptional(B,q,"batchingIdTexture"),Ht.setValue(B,"batchingIdTexture",q._indirectTexture,se),Ht.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Ht.setValue(B,"batchingColorTexture",q._colorsTexture,se));let ri=J.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&xe.update(q,J,jn),(Yn||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,Ht.setValue(B,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(si.envMap.value=Oe,si.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(si.envMapIntensity.value=G.environmentIntensity),Yn&&(Ht.setValue(B,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&qo(si,jo),Me&&ee.fog===!0&&ce.refreshFogUniforms(si,Me),ce.refreshMaterialUniforms(si,ee,z,N,p.state.transmissionRenderTarget[F.id]),Ro.upload(B,xs(Qe),si,se)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ro.upload(B,xs(Qe),si,se),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ht.setValue(B,"center",q.center),Ht.setValue(B,"modelViewMatrix",q.modelViewMatrix),Ht.setValue(B,"normalMatrix",q.normalMatrix),Ht.setValue(B,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Dn=ee.uniformsGroups;for(let Vn=0,Su=Dn.length;Vn<Su;Vn++){let zs=Dn[Vn];Je.update(zs,jn),Je.bind(zs,jn)}}return jn}function qo(F,G){F.ambientLightColor.needsUpdate=G,F.lightProbe.needsUpdate=G,F.directionalLights.needsUpdate=G,F.directionalLightShadows.needsUpdate=G,F.pointLights.needsUpdate=G,F.pointLightShadows.needsUpdate=G,F.spotLights.needsUpdate=G,F.spotLightShadows.needsUpdate=G,F.rectAreaLights.needsUpdate=G,F.hemisphereLights.needsUpdate=G}function Xe(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,G,J){let ee=W.get(F);ee.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),W.get(F.texture).__webglTexture=G,W.get(F.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,G){let J=W.get(F);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let zt=B.createFramebuffer();this.setRenderTarget=function(F,G=0,J=0){T=F,A=G,S=J;let ee=!0,q=null,Me=!1,Ie=!1;if(F){let Oe=W.get(F);if(Oe.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(B.FRAMEBUFFER,null),ee=!1;else if(Oe.__webglFramebuffer===void 0)se.setupRenderTarget(F);else if(Oe.__hasExternalTextures)se.rebindTextures(F,W.get(F.texture).__webglTexture,W.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let qe=F.depthTexture;if(Oe.__boundDepthTexture!==qe){if(qe!==null&&W.has(qe)&&(F.width!==qe.image.width||F.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(F)}}let $e=F.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let nt=W.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(nt[G])?q=nt[G][J]:q=nt[G],Me=!0):F.samples>0&&se.useMultisampledRTT(F)===!1?q=W.get(F).__webglMultisampledFramebuffer:Array.isArray(nt)?q=nt[J]:q=nt,R.copy(F.viewport),E.copy(F.scissor),C=F.scissorTest}else R.copy(te).multiplyScalar(z).floor(),E.copy(pe).multiplyScalar(z).floor(),C=ae;if(J!==0&&(q=zt),H.bindFramebuffer(B.FRAMEBUFFER,q)&&ee&&H.drawBuffers(F,q),H.viewport(R),H.scissor(E),H.setScissorTest(C),Me){let Oe=W.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,J)}else if(Ie){let Oe=G;for(let $e=0;$e<F.textures.length;$e++){let nt=W.get(F.textures[$e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$e,nt.__webglTexture,J,Oe)}}else if(F!==null&&J!==0){let Oe=W.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Oe.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(F,G,J,ee,q,Me,Ie,Be=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=W.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){H.bindFramebuffer(B.FRAMEBUFFER,Oe);try{let $e=F.textures[Be],nt=$e.format,qe=$e.type;if(!O.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=F.width-ee&&J>=0&&J<=F.height-q&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(G,J,ee,q,De.convert(nt),De.convert(qe),Me))}finally{let $e=T!==null?W.get(T).__webglFramebuffer:null;H.bindFramebuffer(B.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,G,J,ee,q,Me,Ie,Be=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=W.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(G>=0&&G<=F.width-ee&&J>=0&&J<=F.height-q){H.bindFramebuffer(B.FRAMEBUFFER,Oe);let $e=F.textures[Be],nt=$e.format,qe=$e.type;if(!O.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(G,J,ee,q,De.convert(nt),De.convert(qe),0);let yt=T!==null?W.get(T).__webglFramebuffer:null;H.bindFramebuffer(B.FRAMEBUFFER,yt);let qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await i0(B,qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.deleteBuffer(st),B.deleteSync(qt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,G=null,J=0){let ee=Math.pow(2,-J),q=Math.floor(F.image.width*ee),Me=Math.floor(F.image.height*ee),Ie=G!==null?G.x:0,Be=G!==null?G.y:0;se.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ie,Be,q,Me),H.unbindTexture()};let Qt=B.createFramebuffer(),Mt=B.createFramebuffer();this.copyTextureToTexture=function(F,G,J=null,ee=null,q=0,Me=null){Me===null&&(q!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=q,q=0):Me=0);let Ie,Be,Oe,$e,nt,qe,st,yt,qt,Nt=F.isCompressedTexture?F.mipmaps[Me]:F.image;if(J!==null)Ie=J.max.x-J.min.x,Be=J.max.y-J.min.y,Oe=J.isBox3?J.max.z-J.min.z:1,$e=J.min.x,nt=J.min.y,qe=J.isBox3?J.min.z:0;else{let ri=Math.pow(2,-q);Ie=Math.floor(Nt.width*ri),Be=Math.floor(Nt.height*ri),F.isDataArrayTexture?Oe=Nt.depth:F.isData3DTexture?Oe=Math.floor(Nt.depth*ri):Oe=1,$e=0,nt=0,qe=0}ee!==null?(st=ee.x,yt=ee.y,qt=ee.z):(st=0,yt=0,qt=0);let Dt=De.convert(G.format),Qe=De.convert(G.type),Vt;G.isData3DTexture?(se.setTexture3D(G,0),Vt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(se.setTexture2DArray(G,0),Vt=B.TEXTURE_2D_ARRAY):(se.setTexture2D(G,0),Vt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let wt=B.getParameter(B.UNPACK_ROW_LENGTH),jn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ur=B.getParameter(B.UNPACK_SKIP_PIXELS),Yn=B.getParameter(B.UNPACK_SKIP_ROWS),jo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qe);let Ht=F.isDataArrayTexture||F.isData3DTexture,si=G.isDataArrayTexture||G.isData3DTexture;if(F.isDepthTexture){let ri=W.get(F),Dn=W.get(G),Vn=W.get(ri.__renderTarget),Su=W.get(Dn.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,Vn.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,Su.__webglFramebuffer);for(let zs=0;zs<Oe;zs++)Ht&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(F).__webglTexture,q,qe+zs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(G).__webglTexture,Me,qt+zs)),B.blitFramebuffer($e,nt,Ie,Be,st,yt,Ie,Be,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||F.isRenderTargetTexture||W.has(F)){let ri=W.get(F),Dn=W.get(G);H.bindFramebuffer(B.READ_FRAMEBUFFER,Qt),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mt);for(let Vn=0;Vn<Oe;Vn++)Ht?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ri.__webglTexture,q,qe+Vn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ri.__webglTexture,q),si?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,Me,qt+Vn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,Me),q!==0?B.blitFramebuffer($e,nt,Ie,Be,st,yt,Ie,Be,B.COLOR_BUFFER_BIT,B.NEAREST):si?B.copyTexSubImage3D(Vt,Me,st,yt,qt+Vn,$e,nt,Ie,Be):B.copyTexSubImage2D(Vt,Me,st,yt,$e,nt,Ie,Be);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else si?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(Vt,Me,st,yt,qt,Ie,Be,Oe,Dt,Qe,Nt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Me,st,yt,qt,Ie,Be,Oe,Dt,Nt.data):B.texSubImage3D(Vt,Me,st,yt,qt,Ie,Be,Oe,Dt,Qe,Nt):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,st,yt,Ie,Be,Dt,Qe,Nt.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,st,yt,Nt.width,Nt.height,Dt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,Me,st,yt,Ie,Be,Dt,Qe,Nt);B.pixelStorei(B.UNPACK_ROW_LENGTH,wt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ur),B.pixelStorei(B.UNPACK_SKIP_ROWS,Yn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jo),Me===0&&G.generateMipmaps&&B.generateMipmap(Vt),H.unbindTexture()},this.initRenderTarget=function(F){W.get(F).__webglFramebuffer===void 0&&se.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?se.setTextureCube(F,0):F.isData3DTexture?se.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?se.setTexture2DArray(F,0):se.setTexture2D(F,0),H.unbindTexture()},this.resetState=function(){A=0,S=0,T=null,H.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};function B0(s=document,e=Th){let t=s.querySelectorAll("script[data-bayside-asset]"),n=s.documentElement?.dataset?.publicRoot;if(n&&!t.length){let o=new URL(n,s.baseURI),a=s.documentElement.dataset.lightVersion;return e.setURLModifier(c=>{if(!c.startsWith("/assets/"))return c;let l=new URL(c.slice(1),o);return a&&/^\/assets\/(irradiance|air|trueno-light|city-light)\.bin$/.test(c)&&l.searchParams.set("v",a),l.href}),()=>e.setURLModifier(void 0)}if(!t.length)return;let i=new Map,r=new Map;for(let o of t)i.set("/assets/"+o.dataset.baysideAsset,o);return e.setURLModifier(o=>{if(r.has(o))return r.get(o);let a=i.get(o);if(!a)return o;let c=a.textContent,l=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(c):M3(c),h=URL.createObjectURL(new Blob([l],{type:a.type}));return r.set(o,h),i.delete(o),a.remove(),h}),()=>{for(let o of r.values())URL.revokeObjectURL(o);e.setURLModifier(void 0),r.clear()}}function M3(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function V0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new tt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=O0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=O0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function O0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new It(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function rd(s,e){if(e===Df)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===To||e===Ka){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===To)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Lh=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ns(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===q0){try{o[xt.KHR_BINARY_GLTF]=new Ed(e)}catch(u){i&&i(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new hd;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Rd(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new Cd;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new Pd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function w3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ye(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ir(h),l.distance=u;break;case"spot":l=new nr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hd=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let i=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(i)}},ud=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},fd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Sd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Td=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ad=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==hi.TRIANGLES&&l.mode!==hi.TRIANGLE_STRIP&&l.mode!==hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Ae,g=new k,p=new St,y=new k(1,1,1),b=new kt(m.geometry,m.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),b.setMatrixAt(M,x.compose(g,p,y));for(let M in c)if(M==="_COLOR_0"){let w=c[M];b.instanceColor=new bn(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);Lt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},q0="glTF",Ja=12,H0={JSON:1313821514,BIN:5130562},Ed=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==q0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ja,r=new DataView(e,Ja),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===H0.JSON){let l=new Uint8Array(e,Ja+o,a);this.content=n.decode(l)}else if(c===H0.BIN){let l=Ja+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Ld[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ld[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Po[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,hn,d)})})}},Cd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pd=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Dh=class extends Qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,y=1-g,b=p-d+u;for(let M=0;M!==a;M++){let w=o[x+M+a],A=o[x+M+c]*h,S=o[m+M+a],T=o[m+M]*h;r[M]=y*w+b*A+g*S+p*T}return r}},S3=new St,Id=class extends Dh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return S3.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},G0={9728:tn,9729:ot,9984:Hl,9985:_o,9986:cr,9987:At},W0={33071:Hn,33648:no,10497:Kt},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T3={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ue({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),s.DefaultMaterial}function pr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E3(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function R3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C3(s){let e,t=s.extensions&&s.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cd(t.attributes):e=s.indices+":"+cd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cd(s.targets[n]);return e}function cd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var I3=new Ae,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new w3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new er(this.options.manager):this.textureLoader=new Ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ns(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return pr(r,a,i),Ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=od[i.type],a=Po[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new It(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=od[i.type],l=Po[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(y);b||(x=new l(a,p*f,i.count*f/h),b=new As(x,f/h),t.cache.add(y,b)),g=new _i(b,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new It(x,c,m);if(i.sparse!==void 0){let p=od.SCALAR,y=Po[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new y(o[1],b,i.sparse.count*p),A=new l(o[2],M,i.sparse.count*c);a!==null&&(g=new It(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,T=w.length;S<T;S++){let _=w[S];if(g.setX(_,A[S*c]),c>=2&&g.setY(_,A[S*c+1]),c>=3&&g.setZ(_,A[S*c+2]),c>=4&&g.setW(_,A[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=G0[d.magFilter]||ot,h.minFilter=G0[d.minFilter]||At,h.wrapS=W0[d.wrapS]||Kt,h.wrapT=W0[d.wrapT]||Kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==ot,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new un(x);g.needsUpdate=!0,d(g)}),t.load(ss.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ci(u,o),u.userData.mimeType=o.mimeType||P3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new mo,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new po,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ue}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let u=i[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],hn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gt);let h=r.alphaMode||ad.OPAQUE;if(h===ad.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ad.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ut){let u=r.emissiveFactor;a.emissive=new ye().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&pr(i,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return X0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=C3(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=X0(new tt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?A3(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,y=l[f];if(g.mode===hi.TRIANGLES||g.mode===hi.TRIANGLE_STRIP||g.mode===hi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ba(x,y):new We(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===hi.TRIANGLE_STRIP?p.geometry=rd(p.geometry,Ka):g.mode===hi.TRIANGLE_FAN&&(p.geometry=rd(p.geometry,To));else if(g.mode===hi.LINES)p=new _a(x,y);else if(g.mode===hi.LINE_STRIP)p=new Ks(x,y);else if(g.mode===hi.LINE_LOOP)p=new Ma(x,y);else if(g.mode===hi.POINTS)p=new Zs(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&R3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),g.extensions&&pr(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&pr(i,u[0],r),u[0];let d=new rt;r.extensions&&pr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Ye.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new is(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ae;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ya(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,M=d.length;b<M;b++){let w=d[b],A=f[b],S=m[b],T=x[b],_=g[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let v=n._createAnimationTracks(w,A,S,T,_);if(v)for(let R=0;R<v.length;R++)p.push(v[R])}let y=new Na(r,void 0,p);return Ci(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,I3)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new uo:l.length>1?h=new rt:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ci(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let u=new Ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new rt;n.name&&(r.name=i.createUniqueName(n.name)),Ci(r,n),n.extensions&&pr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Un||d instanceof un)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Rs[r.path]===Rs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Rs[r.path]){case Rs.weights:l=wi;break;case Rs.rotation:l=Si;break;case Rs.translation:case Rs.scale:l=Ti;break;default:n.itemSize===1?l=wi:l=Ti;break}let h=i.interpolation!==void 0?T3[i.interpolation]:qs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Rs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Si?Id:Dh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L3(s,e,t){let n=e.attributes,i=new kn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let h=Dd(Po[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Dd(Po[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function X0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ld[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return vt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Ci(s,e),L3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?E3(s,e.targets,t):s})}var j0=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var M=p.charCodeAt(b);y[b]=M>96?M-97:M>64?M-39:M+4}for(var w=0,b=0;b<p.length;++b)y[w++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,w)}function c(p,y,b,M,w,A,S){var T=p.exports.sbrk,_=M+3&-4,v=T(_*w),R=T(A.length),E=new Uint8Array(p.exports.memory.buffer);E.set(A,R);var C=y(v,M,w,R,A.length);if(C==0&&S&&S(v,_,w),b.set(E.subarray(v,v+M*w)),T(v-T(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var M=b.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(b),w=u.length;w<p;++w)u[w]=f(M);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function x(p,y,b,M,w){for(var A=u[0],S=1;S<u.length;++S)u[S].pending<A.pending&&(A=u[S]);return new Promise(function(T,_){var v=new Uint8Array(b),R=++d;A.pending+=p,A.requests[R]={resolve:T,reject:_},A.object.postMessage({id:R,count:p,size:y,source:v,mode:M,filter:w},[v.buffer])})}function g(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(b){try{var M=new Uint8Array(y.count*y.size);c(b,b.exports[y.mode],M,y.count,y.size,y.source,b.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,b,M,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,b,M,r.exports[l[w]])},decodeIndexBuffer:function(p,y,b,M){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,b,M)},decodeIndexSequence:function(p,y,b,M){c(r,r.exports.meshopt_decodeIndexSequence,p,y,b,M)},decodeGltfBuffer:function(p,y,b,M,w,A){c(r,r.exports[h[w]],p,y,b,M,r.exports[l[A]])},decodeGltfBufferAsync:function(p,y,b,M,w){return u.length>0?x(p,y,b,h[M],l[w]):o.then(function(){var A=new Uint8Array(p*y);return c(r,r.exports[h[M]],A,p,y,b,r.exports[l[w]]),A})}}})();var Fh=class extends Ba{constructor(e){super(e),this.type=on}parse(e){let o=function(T,_){switch(T){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},u=function(T,_,v){_=_||1024;let E=T.pos,C=-1,P=0,I="",D=String.fromCharCode.apply(null,new Uint16Array(T.subarray(E,E+128)));for(;0>(C=D.indexOf(`
`))&&P<_&&E<T.byteLength;)I+=D,P+=D.length,E+=128,D+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(E,E+128)));return-1<C?(v!==!1&&(T.pos+=P+C+1),I+D.slice(0,C)):!1},d=function(T){let _=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},I,D;for((T.pos>=T.byteLength||!(I=u(T)))&&o(1,"no header found"),(D=I.match(_))||o(3,"bad initial token"),P.valid|=1,P.programtype=D[1],P.string+=I+`
`;I=u(T),I!==!1;){if(P.string+=I+`
`,I.charAt(0)==="#"){P.comments+=I+`
`;continue}if((D=I.match(v))&&(P.gamma=parseFloat(D[1])),(D=I.match(R))&&(P.exposure=parseFloat(D[1])),(D=I.match(E))&&(P.valid|=2,P.format=D[1]),(D=I.match(C))&&(P.valid|=4,P.height=parseInt(D[1],10),P.width=parseInt(D[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},f=function(T,_,v){let R=_;if(R<8||R>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);R!==(T[2]<<8|T[3])&&o(3,"wrong scanline width");let E=new Uint8Array(4*_*v);E.length||o(4,"unable to allocate buffer space");let C=0,P=0,I=4*R,D=new Uint8Array(4),N=new Uint8Array(I),z=v;for(;z>0&&P<T.byteLength;){P+4>T.byteLength&&o(1),D[0]=T[P++],D[1]=T[P++],D[2]=T[P++],D[3]=T[P++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=R)&&o(3,"bad rgbe scanline format");let j=0,K;for(;j<I&&P<T.byteLength;){K=T[P++];let pe=K>128;if(pe&&(K-=128),(K===0||j+K>I)&&o(3,"bad scanline data"),pe){let ae=T[P++];for(let me=0;me<K;me++)N[j++]=ae}else N.set(T.subarray(P,P+K),j),j+=K,P+=K}let te=R;for(let pe=0;pe<te;pe++){let ae=0;E[C]=N[pe+ae],ae+=R,E[C+1]=N[pe+ae],ae+=R,E[C+2]=N[pe+ae],ae+=R,E[C+3]=N[pe+ae],C+=4}z--}return E},m=function(T,_,v,R){let E=T[_+3],C=Math.pow(2,E-128)/255;v[R+0]=T[_+0]*C,v[R+1]=T[_+1]*C,v[R+2]=T[_+2]*C,v[R+3]=1},x=function(T,_,v,R){let E=T[_+3],C=Math.pow(2,E-128)/255;v[R+0]=Ts.toHalfFloat(Math.min(T[_+0]*C,65504)),v[R+1]=Ts.toHalfFloat(Math.min(T[_+1]*C,65504)),v[R+2]=Ts.toHalfFloat(Math.min(T[_+2]*C,65504)),v[R+3]=Ts.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),y=p.width,b=p.height,M=f(g.subarray(g.pos),y,b),w,A,S;switch(this.type){case En:S=M.length/4;let T=new Float32Array(S*4);for(let v=0;v<S;v++)m(M,v*4,T,v*4);w=T,A=En;break;case on:S=M.length/4;let _=new Uint16Array(S*4);for(let v=0;v<S;v++)x(M,v*4,_,v*4);w=_,A=on;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:b,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case En:case on:o.colorSpace=hn,o.minFilter=ot,o.magFilter=ot,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var Mn={halfTrack:.7095,height:.31114,front:-1.22539,rear:1.1637,radius:.311};function Pi(s,e){return Math.max(e?.handbrake||0,s.gear>0&&e?.brake||0)}function kd(s){return s.speed/Mn.radius*Math.sign(s.gear)}function Ud(s,e,t){if(!e||t<=0)return s.set(1,0,0,0);let n=Math.PI/4,i=r=>Math.min(n,Math.max(-n,r*t));return s.set(Math.cos(e.steerAngle),Math.sin(e.steerAngle),i(kd(e)),i(e.wheelSpin))}var Y0=`
  uniform vec4 rollMain,rollOther;
  uniform vec3 opticOrigin;
  uniform mat4 currentVP;
  bool spinWheel(vec3 p,vec4 frame,vec4 roll,vec2 uv,vec2 velocity,float z,inout vec3 color){
    vec2 offset=p.xz-frame.xy;
    vec2 vx=frame.zw,vz=vec2(-vx.y,vx.x);
    bool front=dot(offset,vz)<0.;
    float sweep=front?roll.z:roll.w;
    if(abs(sweep)<.026)return false;
    float side=sign(dot(offset,vx));
    vec2 hub=vx*side*${Mn.halfTrack}+vz*(front?${Mn.front}:${Mn.rear});
    vec2 longitudinal=front?vz*roll.x+vx*roll.y:vz;
    vec2 wheel=offset-hub;
    vec2 axleDir=vec2(longitudinal.y,-longitudinal.x);
    float lateral=dot(wheel,axleDir);
    vec2 radial=vec2(p.y-${Mn.height},dot(wheel,longitudinal));
    float radius=length(radial);
    if(abs(lateral)>.135||radius>.312||radius<.016)return false;
    // Through a gap in the spokes the depth belongs to the stationary brake
    // disc, or even the inside of the barrel. Move those samples along their
    // view ray to the face of the spokes before spinning them. This prevents
    // the blur's apparent centre from oscillating between depth layers.
    vec3 viewRay=p-opticOrigin;
    float faceCos=dot(viewRay.xz,axleDir);
    float tilt=smoothstep(.32,.68,abs(faceCos)/max(.01,length(viewRay)));
    float dish=mix(-.008,.03,smoothstep(.038,.138,radius));
    float faceStep=(side*dish-lateral)*sign(faceCos)/max(.015,abs(faceCos));
    faceStep*=tilt*(1.-smoothstep(.158,.208,radius));
    radial+=vec2(viewRay.y,dot(viewRay.xz,longitudinal))*faceStep;
    z*=1.+faceStep;
    float mask=(1.-smoothstep(.287,.312,radius))*(1.-smoothstep(.117,.135,abs(lateral)));
    mask*=smoothstep(.026,.093,abs(sweep))*smoothstep(.016,.05,radius);
    if(mask<.004)return false;
    const int segments=16;
    float inc=sweep/float(segments);
    mat2 spin=mat2(cos(inc),sin(inc),-sin(inc),cos(inc));
    float start=(.5-.5*float(segments))*inc;
    vec2 v=mat2(cos(start),sin(start),-sin(start),cos(start))*radial;
    vec3 sum=vec3(0.);
    float weight=0.;
    for(int i=0;i<segments;i++){
      float phase=(float(i)+.5)/float(segments)-.5;
      vec2 d=v-radial;
      vec4 delta=currentVP*vec4(longitudinal.x*d.y,d.x,longitudinal.y*d.y,0.);
      float w=max(.08,z+delta.w);
      vec2 q=uv+.5*(delta.xy-(2.*uv-1.)*delta.w)/w+velocity*phase;
      float visible=1.-smoothstep(.076,.18,abs(w-linearZ(q)));
      sum+=sampleFrame(q,.78)*visible;
      weight+=visible;
      v=spin*v;
    }
    color=mix(color,sum/max(.00001,weight),mask*smoothstep(0.,5.,weight));
    return true;
  }
`;var Io=(s,e,t)=>Math.max(e,Math.min(s,t)),zd=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function mr(s,e,t){let n=Io((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Nd=[0,15,24,34,45,56,70],K0=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost"],$a=class{constructor(e){this.car=e,this.previous={},this.visible={},this.reset()}reset(){this.beforeStep(),this.at(1)}beforeStep(){for(let e of K0)this.previous[e]=this.car[e]}at(e){let{car:t,visible:n,previous:i}=this;for(let r of K0)n[r]=i[r]+(t[r]-i[r])*e;return n.gear=t.gear,n.boosting=t.boosting,n}},Lo=class{constructor(){this.reset()}reset(e=0,t=0,n=0){this.x=e,this.z=t,this.heading=n,this.vx=this.vz=this.speed=0,this.steerAngle=this.yawRate=this.slip=this.drift=0,this.accel=this.lateralAccel=this.wheelSpin=0,this.gear=1,this.rpm=900,this.boost=1,this.boosting=this._empty=!1,this._steering=this._kick=this._swing=this._reverseDelay=0}step(e,{throttle:t=0,brake:n=0,steer:i=0,handbrake:r=0,boost:o=0},a=0){let c=Io(a,0,1),l=Math.sin(this.heading),h=Math.cos(this.heading),u=-l*this.vx-h*this.vz,d=-h*this.vx+l*this.vz,f=Math.hypot(this.vx,this.vz),m=u<0||f===0&&n>0&&!t&&!this._reverseDelay,x=m?-1:1,g=Math.atan2(-d*x,Math.max(.001,Math.abs(u)));this._reverseDelay=u>0?.23:Math.max(0,this._reverseDelay-e),this._steering=zd(this._steering,i,i?9:14,e);let p=Math.abs(this._steering),y=m?0:mr(5,13,f),b=t*mr(.48-.13*c,.96,p)*mr(9,17,f);this._kick=y?Math.max(r,this._kick-e*(.64-.1*c)):0;let M=Math.max((.48+.079*c)*b,.86*this._kick),w=this._steering*y*(.055+M),S=g*w>=0&&Math.abs(w)<Math.abs(g)?3.6-2*r:6.4,T=Io((w-g)*S,-2.1,2.1);this._swing=zd(this._swing,T,18,e);let _=y*mr(.11,.56,Math.abs(g)),v=.24*_,R=this._steering*(1-v)+Io(g/.5,-1,1)*v,E=(16+3.5*_+2*r)*(1-.125*c),C=x*R*Math.min(f/5.6,1.42,E/Math.max(1,f));this.lateralAccel=x*f*C,this.yawRate=C+this._swing*y,this.heading+=this.yawRate*e,o||(this._empty=!1),this.boosting=!!(o&&t&&!m&&!r&&!n&&!this._empty&&this.boost>0),this.boosting?(this.boost=Math.max(0,this.boost-e*.3),this.boost||(this._empty=!0)):this.boost=Math.min(1,this.boost+e*(.035*y+.24*_));let P=m?n:t,I=m?t:n,D=m?6.5*Math.max(0,1-f/13):10/(1+f*.026),N=.34+.0012*f*f+(1-P)*1.15,z=R*R*(1.1+.002*f*f)+Math.abs(g)*(.5+.012*f*f),j=r*(12-8*_*t),K=P*D+(this.boosting?8*o:0),te=Io(f+e*(K-N-z-(15-2.6*c)*I-j),0,73);this.accel=x*(te-f)/e,this.speed=te,this.slip=(g+this._swing*e)*mr(0,2,te),this.drift=m?0:mr(6,13,te)*mr(.13,.55,Math.abs(this.slip));let pe=this.heading-this.slip;this.vx=-x*te*Math.sin(pe),this.vz=-x*te*Math.cos(pe),this.x+=this.vx*e,this.z+=this.vz*e;let ae=Math.atan(2.6*R/Math.max(5.6,f*f/E));if(this.steerAngle=Io(ae-this.slip*.78,-.64,.64),this.wheelSpin=x*te/Mn.radius*(1+.23*this.drift*t)*(1-r),m)this.gear=-1;else{for(this.gear=Math.max(1,this.gear);this.gear<6&&te>Nd[this.gear];)this.gear++;for(;this.gear>1&&te<Nd[this.gear-1]*.84;)this.gear--}let me=7350*te/(m?15:Nd[this.gear]),Se=Math.max(900+1800*P,me+1250*this.drift*t);this.rpm=zd(this.rpm,Math.min(7800,Se),13,e)}};var Cn=10.4,gr=Object.freeze([111,459,562,787,1015,1308,1526,1760]),xn=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),ct=(s,e,t)=>Math.max(e,Math.min(t,s)),kh=class{constructor(){let e=[[0,186],[0,75],[0,-72],[0,-105],[-24,-191],[-121,-234],[-191,-216],[-218,-158],[-271,-119],[-360,-149],[-424,-104],[-413,-34],[-348,26],[-342,82],[-396,161],[-370,250],[-267,299],[-209,277],[-186,209],[-126,191],[-90,257],[-39,273],[0,233]],t=new Es(e.map(([n,i])=>new k(n,0,i)),!0);t.arcLengthDivisions=8192,this.length=t.getLength(),this.points=t.getSpacedPoints(Math.ceil(this.length/1.4)),this.points.pop(),this.step=this.length/this.points.length,this.points.forEach((n,i)=>{let r=this.points[(i+1)%this.points.length],o=this.points[(i+this.points.length-1)%this.points.length];n.heading=Math.atan2(o.x-r.x,o.z-r.z),n.dx=r.x-n.x,n.dz=r.z-n.z,n.invD2=1/(n.dx*n.dx+n.dz*n.dz)})}at(e,t=0){let n=(e%this.length+this.length)%this.length/this.step,i=Math.floor(n),r=n-i,o=this.points[i%this.points.length],a=this.points[(i+1)%this.points.length],c=o.heading+xn(a.heading,o.heading)*r;return{x:o.x+r*o.dx+Math.cos(c)*t,z:o.z+r*o.dz-Math.sin(c)*t,heading:c}}nearest(e,t){let n=1/0,i=0,r=0;for(let l=0;l<this.points.length;l++){let h=this.points[l],u=e-h.x,d=t-h.z;if(u*u+d*d>n+4)continue;let f=ct((h.dx*u+h.dz*d)*h.invD2,0,1),m=(u-h.dx*f)**2+(d-h.dz*f)**2;m<n&&(n=m,i=l,r=f)}let o=(i+r)*this.step,a=this.at(o),c=(e-a.x)*Math.cos(a.heading)-(t-a.z)*Math.sin(a.heading);return{...a,m:o,distance:Math.sqrt(n),lateral:c}}contain(e,t){let n=e.heading-t.heading,i=Cn-(Math.abs(Math.cos(n))*.83+Math.abs(Math.sin(n))*2.07+.09);if(t.distance<=i)return 0;let r=Math.sign(t.lateral),o=r*Math.cos(t.heading),a=-r*Math.sin(t.heading);e.x=t.x+o*i,e.z=t.z+a*i;let c=Math.max(0,e.vx*o+e.vz*a),l=1-Math.min(.67,c*.031+.007);e.vx=(e.vx-1.18*c*o)*l,e.vz=(e.vz-1.18*c*a)*l;let h=t.heading+(Math.cos(n)<0?Math.PI:0);return e.heading+=xn(h,e.heading)*Math.min(.84,.05+c*.042),c}};function D3(s,e,t){let n=s-e;return n-t*Math.round(n/t)}function F3(s,e){let t=e.x-s.x,n=e.z-s.z;if(t*t+n*n>21)return 0;let i=Math.cos(s.heading),r=Math.sin(s.heading),o=Math.cos(e.heading),a=Math.sin(e.heading),c=Math.abs(i*o+r*a),l=Math.abs(r*o-i*a),h=.84*(1+c)+2.09*l,u=2.09*(1+c)+.84*l,d=1/0,f=0,m=0;function x(b,M,w){let A=b*t+M*n,S=w-Math.abs(A);if(S<=0)return!0;if(S<d){let T=A<0?-1:1;d=S,f=T*b,m=T*M}return!1}if(x(i,-r,h)||x(o,-a,h)||x(r,i,u)||x(a,o,u))return 0;let g=d*.5+.001;s.x-=g*f,s.z-=g*m,e.x+=g*f,e.z+=g*m;let p=Math.max(0,(s.vx-e.vx)*f+(s.vz-e.vz)*m);if(!p)return 0;let y=.585*p;return s.vx-=y*f,s.vz-=y*m,e.vx+=y*f,e.vz+=y*m,p}var Uh=class{constructor(e,t=0){this.track=e,this.car=new Lo,this.best=t,this.active=!1,this.input={},this.link=this.longest=this.grace=0,this.near=!1,this.distance=0}reset(e,t){this.link=this.longest=this.grace=0,this.near=!1,this.hold=this.cooldown=this.time=0;let n=this.track.at(t.m+13,-2.25);this.car.reset(n.x,n.z,n.heading);let i=this.car.speed=e.speed;this.car.vx=-Math.sin(n.heading)*i,this.car.vz=-Math.cos(n.heading)*i,this.distance=Math.hypot(e.x-n.x,e.z-n.z),this.input={throttle:0,brake:0,handbrake:0,steer:0,boost:0}}step(e,t,n,i){if(!this.active)return 0;let{car:r,track:o,input:a}=this,c=o.nearest(r.x,r.z),l=D3(c.m,t.m,o.length),h=Math.max(9,.615*r.speed),u=xn(o.at(c.m+32).heading,c.heading),d=-1.52+.66*Math.sin(c.m*.018)-ct(u*1.44,-1.52,1.52),f=Math.abs(l)<11?ct(d-.46*(t.lateral-d),-5,5):d,m=o.at(c.m+h,f),x=Math.atan2(r.x-m.x,r.z-m.z),g=xn(x,r.heading-r.slip),p=Math.max(Math.abs(u),Math.abs(xn(o.at(c.m+51).heading,o.at(c.m+22).heading))),y=ct(Math.sqrt(434/Math.max(p,.09)),19.8,46)*(1-.064*n),b=Math.max(0,e.speed+(12+.22*e.speed-l)*.62),M=Math.min(y,b);a.steer=ct(2.64*g,-1,1),a.throttle=ct(.26+(M-r.speed)*.75,0,1),a.brake=r.speed>.5?ct((r.speed-M-1.35)*.45,0,.84):0,a.boost=+(l<-22&&p<.17&&M>r.speed+2),this.hold=Math.max(0,this.hold-i),this.cooldown=Math.max(0,this.cooldown-i),!this.cooldown&&Math.abs(a.steer)>.57&&r.speed>14&&Math.abs(c.lateral)<5.8&&(this.hold=.115,this.cooldown=1.58),a.handbrake=+(this.hold>0),Math.abs(a.steer)>.64&&r.speed<M+1.3&&!a.brake&&(a.throttle=1),r.step(i,a,n);let w=F3(e,r);o.contain(r,o.nearest(r.x,r.z)),this.distance=Math.hypot(e.x-r.x,e.z-r.z);let A=e.slip*r.slip>0&&Math.abs(xn(e.heading,r.heading))<.99;return this.near=this.distance<24&&Math.min(e.drift,r.drift)>.12&&A,this.time+=i,w>2.6?this.breakLink():this.near?(this.grace=1.55,this.link+=i,this.longest=Math.max(this.link,this.longest),this.best=Math.max(this.longest,this.best)):this.grace>0&&(this.grace-=i,this.grace<=0&&this.breakLink()),w}breakLink(){this.grace=this.link=0,this.near=!1}};var zh=class{constructor(e){this.track=e,this.hold=this.cooldown=0,this.input={brake:0,throttle:0,boost:0,back:0,handbrake:0,steer:0}}plan(e,t,n,i){let{track:r,input:o}=this,a=e.speed,c=Math.max(9,.57*a),l=b=>r.at(b).heading,h=44;for(let b=0;b<=77;b+=7){let M=t.m+b+12,w=Math.abs(xn(l(M+12),l(M-12)))/24,A=Math.sqrt((14.94-n*1.8)/Math.max(1e-4,w)+Math.max(0,b-9)*24);h=Math.min(h,Math.max(18,A))}let u=xn(l(t.m+32),t.heading),d=ct(-u*3,-2.72,2.72)+.72*Math.sin(t.m*.031)*Math.min(1,t.m/280),f=r.at(t.m+c,d),m=Math.atan2(e.x-f.x,e.z-f.z),x=xn(m,e.heading-e.slip),g=2*a/Math.max(c,1)*x,p=Math.min(1.42,(16+3.3*e.drift)/Math.max(1,a))*(1-.115*n),y=ct(g/Math.max(.4,p),-1,1);return this.cooldown=Math.max(0,this.cooldown-i),this.hold=Math.max(0,this.hold-i),!this.cooldown&&Math.abs(y)>.68&&a>17.4&&Math.abs(t.lateral)<4.8&&(this.hold=.116,this.cooldown=1.49),o.handbrake=+(this.hold>0),o.steer=y,o.throttle=ct(.42+(h-a)*.84,0,1),o.brake=ct((a-h-.73)*.65,0,.97),Math.abs(y)>.69&&a<h+1.05&&o.brake<.16&&(o.throttle=1),o.boost=+(t.m>695&&t.m<737&&a<h-3.4&&Math.abs(y)<.21),o}};function Z0(s){return!!(s.steer||s.handbrake||s.boost||s.throttle>.024||s.brake>.024)}function xr(s,e,t){let n=s.nearest(e.x,e.z);if(n.distance>9.64){let r=n.distance-9.64,o=Math.sign(n.lateral)*(9.64+.22*Math.tanh(r/.22));e.x=n.x+o*Math.cos(n.heading),e.z=n.z-o*Math.sin(n.heading);let a=(e.x-t.x)**2+(e.z-t.z)**2,c=.74+Math.sqrt(Math.max(0,4.08**2-a));e.y=Math.max(e.y+.82*ct(r,0,1),c)}let i=Math.abs(e.x)<14?1-Ye.smoothstep(Math.abs(e.z-186.35),1.83,5):0;e.y=ct(e.y,.23,5.68-.82*i)}var Nh=class{constructor(e,t,n){this.camera=e,this.track=n,this.mode=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.reset(),t.addEventListener("pointerdown",i=>{i.button!==0||this.mode>=2||this.blocked||(t.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),t.addEventListener("pointermove",i=>{this.drag?.id!==i.pointerId||this.blocked||(this.orbit+=(this.drag.x-i.clientX)*.007,this.height=ct(this.height+(i.clientY-this.drag.y)*.016,-.76,3.5),this.drag.x=i.clientX,this.drag.y=i.clientY)}),t.addEventListener("lostpointercapture",()=>{this.drag=null})}reset(){this.yaw=this.orbit=this.height=this.shake=this.nitro=0,this.preview=1}change(){return this.mode=(this.mode+1)%4,this.height=this.orbit=this.preview=0,["\u041F\u043E\u0433\u043E\u043D\u044F","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043A\u0430\u043C\u0435\u0440\u0430","\u041A\u0430\u043F\u043E\u0442","\u0418\u0437 \u0441\u0430\u043B\u043E\u043D\u0430"][this.mode]}update(e,t,n,i,r,o,a=0){let c=this.camera,l=c.aspect,h=this.mode===2&&!r,u=this.mode===1,d=1-Math.exp(-t*7),f=e.heading-e.slip*.84;this.yaw+=xn(f,this.yaw)*d,i&&(this.preview*=Math.exp(-t*3.5),this.drag||(this.orbit*=1-d,this.height*=1-d)),this.shake*=Math.exp(-t*9),this.nitro=Ye.damp(this.nitro,e.boosting?1:0,7,t);let m=this.preview,x=this.reduced?0:this.shake,g=this.orbit-m*(.412+(this.reduced?0:.061*Math.sin(n*.21))),p=ct(e.speed/54,0,1),y=r?e.heading+Math.PI:this.yaw+g,b=x*Math.sin(102*n),M=ct((1.48-l)*20,0,18),w=this.reduced?0:p*7+this.nitro*9;if(this.inside=this.mode===3&&!r&&!!o,c.near=this.inside?.055:h?.155:.42,this.inside){let A=this.reduced?0:ct(e.lateralAccel*66e-5,-.013,.013);c.position.set(.3668+A,1.07+b*.021,.275+ct(e.accel*.0014,-.03,.018)).applyMatrix4(o),c.quaternion.setFromRotationMatrix(o),c.rotateY(-e.slip*.38),c.rotateX(-.091+b*.014),c.fov=67.5+M*.85+w*.47}else if(h){let A=Math.sin(e.heading),S=Math.cos(e.heading);c.position.set(e.x-A*.77,1.116+b*.033,e.z-S*.77),c.lookAt(e.x-A*14,.52,e.z-S*14),c.fov=67+M+w}else{let A=ct(1/l-.85,0,2),S=(u?8:5.76)+.57*p+A*(2.67-m*.36)-m*.46,T=(u?3.56:2.01)+this.height+p*.27-m*.82,_=c.position;_.set(e.x+Math.sin(y)*S,T+b*.11,e.z+Math.cos(y)*S),xr(this.track,_,e);let v=r?-1:1,R=(1-m)*v*(u?2:1.27),E=r?0:a*(1-m)*(1-Ye.smoothstep(Math.abs(g),.25,1.2)),C=-m*Math.sin(g)*.78-.33*ct((1-l)*1.86,0,1)*E;c.lookAt(e.x-R*Math.sin(f)+C*Math.cos(y),.87+.13*m+E*(u?1.26:.72),e.z-R*Math.cos(f)-C*Math.sin(y)),c.fov=(u?56:49)-m*7+M+w+4.1*E}this.reduced||c.rotateZ(ct(-e.lateralAccel*.00145,-.037,.037)+b*.018),c.updateProjectionMatrix()}};var Bd=[{at:0,name:"depot",from:[-1.01,5.28,.65,36.5,.12,.77,-.05,0],to:[-.45,5.04,1.06,38,.2,.89,0,0],iris:.0045,focus:-1.08},{at:18,name:"bonnet",from:[2.48,5.12,.78,34,-.07,.74,-.05,.01],to:[2.98,4.76,.51,37,-.25,.64,-.11,-.012],iris:.0034,focus:-1.58},{at:64,name:"daylight",from:[.55,5.13,1.22,43,.67,.99,.12,.022],to:[.01,6.17,2.13,52,1.08,1.23,-.24,0]},{at:172,name:"suspension",from:[.12,6.04,1.84,53,1.15,1.33,-.56,0],to:[-.035,5.52,1.16,49,1.26,1.59,-.78,-.011]},{at:300,name:"landfall",from:[.051,6.91,1.33,49,1.32,2.08,-.78,-.017],to:[-.43,5.46,.68,55,.67,1.99,-.36,-.037]},{at:411,name:"quay",from:[-2.87,5.65,.67,34,.16,.79,-.14,.016],to:[-1.79,5.98,1.12,36,.13,.78,0,-.018],iris:.0026,focus:-1.08},{at:540,name:"crane",from:[-.79,7.1,2.01,44,.85,.82,.19,-.018],to:[.22,8.82,5.02,54,2.29,1.06,0,.022]},{at:653,name:"switchback",fixed:[693,-7.95,1.31,18.3]},{at:732,name:"shops",from:[.22,6.26,2.3,53,1.29,1.21,-.28,-.015],to:[-.21,6.51,1.34,46,1.04,1.13,-.14,.012]},{at:881,name:"market",from:[1.72,6.1,.88,35,-.08,.83,.11,-.021],to:[2.76,5.08,.62,39,-.16,.7,.05,-.009],iris:.0025,focus:-1.23},{at:1002,name:"promenade",from:[.95,5.38,.61,39,.11,.9,.15,.021],to:[.061,5.8,1.91,46,.94,1.12,0,.006]},{at:1132,name:"bay",from:[-2.93,6.81,3.23,40,-.21,.67,.32,0],to:[-2.29,5.09,.71,37,-.08,.73,.04,-.024],iris:.002,focus:-.89},{at:1241,name:"arches",from:[-.43,6.71,1.81,52,1.11,1.18,0,.016],to:[.32,5.75,.96,47,.82,1.29,.23,-.011]},{at:1426,name:"flyby",fixed:[1460,8.17,1.85,18.7]},{at:1493,name:"marina",from:[-1.63,5.81,.71,37,0,.72,.13,-.013],to:[-2.84,4.93,1.07,37,-.23,.77,0,.01],iris:.0032,focus:-.97},{at:1604,name:"hairpin",from:[.14,8,4.96,48,1.38,.6,.16,.019],to:[.86,6.15,1.61,42,.56,.83,.32,-.006]},{at:1720,name:"home",from:[-.42,6.42,2.14,51,1.48,1.03,.15,-.024],to:[0,5.47,1.12,44,.83,.92,0,0]}],{lerp:k3,smoothstep:U3,degToRad:J0,radToDeg:$0}=Ye,Bh=class{constructor(e){this.track=e,this.glass=new de,this.aim=new k,this.bokeh=null}place(e,t,n,i,r){let{track:o,aim:a}=this,c=n.m,l=e.position,h=Bd.findLastIndex(w=>c>=w.at),u=Bd[h],d=Bd[h+1]?.at??o.length,f=ct((c-u.at)/(d-u.at),0,1),m=h===0?(Math.sqrt(f+.02)-Math.sqrt(.02))/(Math.sqrt(1.02)-Math.sqrt(.02)):f,x=.46*m+.54*U3(m,0,1),g=ct(1.66/e.aspect,1,5),p=Math.min(1.49,Math.sqrt(g)),y=g**.98;this.fixed=!!u.fixed;let b,M=0;if(this.fixed){let[w,A,S,T]=u.fixed,_=o.at(w,A);l.set(_.x,S,_.z),a.set(t.x,.74,t.z),b=$0(2*Math.atan(Math.tan(J0(T*.5))*y))}else{let w=o.at(c-12),A=o.at(c+12),S=Math.atan2(w.x-A.x,w.z-A.z),T=S+.35*xn(t.heading-t.slip,S),_=P=>k3(u.from[P],u.to[P],x),v=T+_(0),R=_(1)*p,E=_(4),C=_(6);l.set(t.x+Math.sin(v)*R,_(2),t.z+Math.cos(v)*R),a.set(t.x-E*Math.sin(T)+C*Math.cos(T),_(5),t.z-E*Math.cos(T)-C*Math.sin(T)),b=$0(2*Math.atan(Math.tan(J0(.5*_(3)))*y/p)),M=_(7)-51e-5*t.lateralAccel}if(xr(o,l,t),e.lookAt(a),e.rotateZ(M),e.near=.29,e.fov=b,e.updateProjectionMatrix(),this.bokeh=null,r&&u.iris){let w=Math.hypot(l.x-t.x,l.y-.72,l.z-t.z);this.bokeh=this.glass.set(w+u.focus,u.iris/p)}return this.shutter=i>0?Math.min(.54,.0086/i):0,u.name}};var Cs=s=>Math.max(0,Math.min(1,s)),vr=()=>2*Math.random()-1,z3=2*Math.PI;function N3(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(e*1.38),e);for(let n=0;n<2;n++){let i=t.getChannelData(n);for(let[o,a]of[[6.12,.33],[12,.23],[18.4,.19],[22.1,-.28],[27.2,.38],[41.1,-.15],[55.7,.13]]){let c=Math.round((o+n*(.07+o*.011))/343*e);i[c]+=a,i[c+1]+=a*.27}let r=0;for(let o=Math.floor(e*.033);o<i.length;o++){let a=o/e;r+=(vr()-r)*(.42-.19*a),i[o]+=r*.025*Math.exp(-4.73*a)*Math.sqrt(48e3/e)}}return t}function B3(s,e){let t=Math.round(s.sampleRate*32/30),n=s.createBuffer(1,t,s.sampleRate),i=s.createBuffer(1,t,s.sampleRate),r=n.getChannelData(0),o=i.getChannelData(0),a=t/(32*e),c=Array.from({length:e},()=>1+.07*vr());for(let l=0;l<32*e;l++){let h=Math.round((l+.02*vr())*a)+t,u=c[l%e]*(1+.08*vr()),d=l%2?.6:1;for(let f=0;f<3*a;f++){let m=f/a,x=(h+f)%t,g=z3*m,p=u*(1-Math.exp(-50*m));r[x]+=p*Math.exp(-2.7*m)*(Math.sin(g)+.6*Math.sin(2.15*g)+.42*Math.sin(4.1*g)+.35*vr()),o[x]+=d*p*Math.exp(-1.6*m)*(Math.sin(.51*g)+.47*Math.sin(1.52*g)+.26*Math.sin(3.2*g))}}for(let l of[r,o]){let h=l.reduce((u,d)=>u+d,0)/t;for(let u=0;u<t;u++)l[u]=Math.tanh((l[u]-h)*1.85)}return[n,i]}var Oh=class{constructor(e=4){this.cylinders=e,this.muted=this.paused=!1,this.spool=this.throttle=this.cut=this.nextHit=0}unlock(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!e||this.disabled))try{this.ctx||this.setup(new e),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch(t){this.ctx?.close?.()?.catch(()=>{}),this.ctx=null,this.disabled=!0,console.warn("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",t)}}setMuted(e){this.muted=e,this.volume()}setPaused(e){this.paused=e,this.volume()}volume(){this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.paused?0:.61,this.ctx.currentTime,.015)}setup(e){this.ctx=e,this.bus=e.createGain(),this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=Math.min(17400,e.sampleRate*.45),this.cabin.Q.value=-.65,this.bus.connect(t).connect(this.cabin).connect(this.master).connect(e.destination);let n=e.createConvolver();n.normalize=!1,n.buffer=N3(e),this.room=e.createGain(),this.room.gain.value=0,this.bus.connect(n).connect(this.room).connect(t);let i=e.createChannelMerger(2),r=e.createGain();r.gain.value=.15,this.bus.connect(r);for(let l=0;l<2;l++){let h=e.createDelay(.1);h.delayTime.value=l?.049:.031,r.connect(h).connect(i,0,l)}i.connect(t),this.noise=e.createBuffer(1,3*e.sampleRate,e.sampleRate);let o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=vr();let[a,c]=B3(e,this.cylinders);this.ownPan=e.createStereoPanner(),this.ownGain=e.createGain(),this.ownPan.connect(this.ownGain).connect(this.bus),this.engine=this.layer("lowpass",.72,a,this.ownPan),this.partnerPan=e.createStereoPanner(),this.partnerPan.connect(this.bus),this.secondEngine=this.layer("lowpass",.67,a,this.partnerPan),this.intake=this.layer("lowpass",1.2,c,this.ownPan),this.combustion=this.layer("bandpass",.85,this.noise,this.ownPan),this.turbo=this.layer("bandpass",4,this.noise,this.ownPan),this.road=this.layer("lowpass",.55),this.rain=this.layer("bandpass",.52),this.spray=this.layer("highpass",.51),this.trainPan=e.createStereoPanner(),this.trainPan.connect(this.bus),this.flange=this.layer("bandpass",7.2,this.noise,this.trainPan),this.rail=this.layer("lowpass",.71,this.noise,this.trainPan),this.rubber=this.layer("bandpass",10,this.noise,this.ownPan),this.squeal=this.layer("bandpass",19,this.noise,this.ownPan),this.whistle=e.createOscillator(),this.whistleGain=e.createGain(),this.whistleGain.gain.value=0,this.whistle.connect(this.whistleGain).connect(this.ownPan),this.whistle.start(),this.volume()}layer(e,t,n=this.noise,i=this.bus){let r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;let o=this.ctx.createBiquadFilter();o.type=e,o.Q.value=t;let a=this.ctx.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(i),r.start(0,n===this.noise?Math.random()*n.duration:0),(c,l,h,u)=>{u&&r.playbackRate.setTargetAtTime(u,c,.023),o.frequency.setTargetAtTime(l,c,.035),a.gain.setTargetAtTime(h,c,.02)}}burst(e,t,n,i,r,o=!1){let a=this.ctx,c=o?a.createOscillator():a.createBufferSource(),l=a.createGain(),h=c;o||(c.buffer=this.noise,h=a.createBiquadFilter(),h.type="bandpass",h.Q.value=.9,c.connect(h)),h.frequency.setValueAtTime(t,e),h.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(l).connect(this.bus),c.start(e),c.stop(e+i)}crash(e){if(!this.ctx||this.paused||this.muted||e<1)return;let t=this.ctx.currentTime;if(t<this.nextHit)return;this.nextHit=t+.15;let n=Cs(e/14);this.burst(t,170,38,.27,.52*n,!0),this.burst(t,1900,140,.64,1.8*n),this.burst(t+.04,3800,850,.4,.57*n)}footfall(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;this.burst(t,76,32,1.34,.27*e,!0),this.burst(t+.024,206,49,1.73,1.79*e),this.burst(t+.061,510,109,.43,.55*e)}bellow(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;for(let[n,i,r]of[[0,89,.16],[.062,102,.105],[.18,156,.059]])this.burst(t+n,i,i*.48,2.61,.76*r*e,!0),this.burst(t+n,i*4.1,i*1.27,2.39,1.82*e)}collapse(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;this.burst(t,101,29,1.97,.49*e,!0),this.burst(t,1230,72,2.41,3.18*e),this.burst(t+.18,161,54,2.84,4.61*e);for(let n=0;n<8;n++){let i=n/8;this.burst(t+.04+i*i*1.78,2160-980*i,213+70*i,.81,.5*(1-i*.46)*e)}}update(e,{throttle:t=0,brake:n=0,handbrake:i=0},r,o,a,c,l,h){if(!this.ctx||this.paused||this.muted||this.ctx.state!=="running")return;let u=this.ctx.currentTime,d=o?.shelter||0,f=o?.rain||0;this.room.gain.setTargetAtTime(.42*d,u,.108),this.cabin.frequency.setTargetAtTime(a?3550:Math.min(17400,this.ctx.sampleRate*.45),u,.055);let m=Math.max(650,e.rpm),x=Cs(m/8e3),g=Cs(e.speed/65),p=e.boosting?1:0,y=e.gear>this.gear&&this.gear>0,b=this.throttle>.65&&t<.35;if(y&&(this.cut=u+.095),(y||b)&&this.spool>.32){this.burst(u,5200,1200,.5,.74*this.spool);for(let P=0;P<(y?1:3);P++){let I=u+.045+P*(.085+.022*vr()),D=this.spool/(P+1);this.burst(I,175,44,.12,.3*D,!0),this.burst(I,2900,280,.15,1.15*D)}this.spool*=.52}this.gear=e.gear,this.throttle=t;let M=u<this.cut?0:e.gear===-1?n:t;this.spool+=(M*Cs((x-.18)*1.7)-this.spool)*(1-Math.exp(-r*5));let w=h?.position||e,A=h?.heading??e.heading,S=Math.sqrt(h?.rate??1),T=(P,I,D)=>Math.max(-1,Math.min(1,(P*Math.cos(A)-I*Math.sin(A))/D)),_=1,v=1,R=0;if(h){let P=e.x-w.x,I=e.z-w.z,D=Math.max(1,Math.hypot(P,I));if(v=Cs(7/D)**.83,R=T(P,I,D),h.fixed){let N=(e.vx*P+e.vz*I)/D;_=343/(343+Math.min(85,Math.max(-85,N)))}}this.ownPan.pan.setTargetAtTime(R,u,.055),this.ownGain.gain.setTargetAtTime(v,u,.055);let E=m/3600*(1+(.015-.012*x)*Math.sin(17*u))*_*S;if(this.engine(u,340+1680*x+550*M,.2+.19*M+.07*x,E),this.intake(u,230+640*x,.08+.23*M,E),this.combustion(u,440+1170*x,.05+.34*x*M+.25*p),this.turbo(u,1500+2300*this.spool,.14*this.spool+.46*p),this.whistle.frequency.setTargetAtTime(920+2070*this.spool,u,.09),this.whistleGain.gain.setTargetAtTime(.012*this.spool,u,.08),this.road(u,370+g*1100,.43*g+.22*p),this.rain(u,a?1870:3520,(.096-.065*d)*f),this.spray(u,2800+910*g,(.066+.122*f)*g*(1-.56*d)),l?.active){let P=l.car,I=P.x-w.x,D=P.z-w.z,N=Math.max(1,Math.hypot(I,D)),z=Cs(7/N)*(.17+.095*l.input.throttle),j=(((h?.fixed?0:e.vx)-P.vx)*I+((h?.fixed?0:e.vz)-P.vz)*D)/N,K=343/(343-Math.min(86,Math.max(-86,j)));this.partnerPan.pan.setTargetAtTime(T(I,D,N),u,.046),this.secondEngine(u,342+P.rpm*.219,z,P.rpm/3600*K*S)}else this.secondEngine(u,380,0);if(c){let P=c.x-w.x,I=c.z-w.z,D=Math.hypot(P,I,c.y),N=(this.lastTrain-D)/Math.max(.01,r),z=this.lastTrain?343/(343-Math.max(-65,Math.min(65,N))):1;this.lastTrain=D;let j=Cs((103-D)/91)**2;this.trainPan.pan.setTargetAtTime(T(P,I,D),u,.057),this.flange(u,1623*z,.125*j,z),this.rail(u,367*z,.76*j*(.77+.23*Math.cos(49*u)),z)}let C=Math.max(e.drift,i*.68*Cs(e.speed/10));this.rubber(u,850+260*C+83*Math.sin(u*13),1.35*C),this.squeal(u,1880-270*C+110*Math.sin(u*21),.87*C)}};var Ps=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Qa=(s,e,t)=>{let n=Ps((t-s)/(e-s));return n*n*(3-2*n)};function Q0(s,e,t,n,i,r){let o=s.side,a=e.yawRate,c=-t*e.vx-n*e.vz+a*Mn.halfTrack*o,l=n*e.vx-t*e.vz+a*Mn.rear,h=e.wheelSpin*Mn.radius-c,u=Math.hypot(h,l),d=Ps(2370+105*e.accel+68*o*e.lateralAccel,820,4140),f=(.94-.29*r)*d*Qa(.78,4.38,u),m=u*f,x=.79+.017*e.speed+r*1.14,g=24+m/(77*x);s.temperature=Ps(g+(s.temperature-g)*Math.exp(-i*x),24,348),s.load=d,s.slip=u,s.scrub=l,s.spin=h;let p=Qa(2.61,11.3,u)*Qa(2400,17800,m),y=.22+.78*Qa(31,139,s.temperature);return p*y*(1-.43*r)*Ps(d/2190,.5,1.2)}var Gd=class{constructor(e=!1){let t=this.n=e?32:46,n=e?8:11,i=t*t*n;this.up=t*t,this.scale=(t-4)/32,this.h=n,this.active=new Uint16Array(i),this.count=0;for(let r of["mass","u","v","w","div","p","scratch"])this[r]=new Float32Array(i);this.delta=[0,1,t,t+1,t*t,t*t+1,t*t+t,t*t+t+1]}clear(e,t){let{active:n,mass:i,u:r,v:o,w:a,div:c,p:l,scratch:h}=this;for(let u=0;u<this.count;u++){let d=n[u];i[d]=r[d]=o[d]=a[d]=c[d]=l[d]=h[d]=0}this.count=0,this.x0=Math.floor(e*this.scale)-this.n/2,this.z0=Math.floor(t*this.scale)-this.n/2}scatter(e,t,n){let{n:i,scale:r,up:o,delta:a,active:c,mass:l,u:h,v:u,w:d}=this,f=e.x*r-this.x0,m=e.y*r+1,x=e.z*r-this.z0,g=Math.floor(f),p=Math.floor(m),y=Math.floor(x);if(g<1||g>=i-2||y<1||y>=i-2||p<1||p>=this.h-2){e.cell=-1;return}let b=f-g,M=x-y,w=m-p,A=1-b,S=1-M,T=1-w,_=e.cell=g+y*i+p*o,v=e.weights;v[0]=A*S*T,v[1]=b*S*T,v[2]=A*M*T,v[3]=b*M*T,v[4]=A*S*w,v[5]=b*S*w,v[6]=A*M*w,v[7]=b*M*w;for(let R=0;R<8;R++){let E=_+a[R],C=v[R];C<1e-5||(l[E]||(c[this.count++]=E),l[E]+=C,h[E]+=C*(e.vx-t),u[E]+=C*e.vy,d[E]+=C*(e.vz-n))}}project(){let{n:e,up:t,active:n,count:i,mass:r,u:o,v:a,w:c,div:l}=this,h=this.p,u=this.scratch;for(let d=0;d<i;d++){let f=n[d],m=1/(r[f]+.053);o[f]*=m,a[f]*=m,c[f]*=m}for(let d=0;d<i;d++){let f=n[d];l[f]=o[f]-o[f-1]+(a[f]-a[f-t])+(c[f]-c[f-e])}for(let d=0;d<8;d++){for(let m=0;m<i;m++){let x=n[m];u[x]=(h[x+1]+h[x-1]+h[x+t]+h[x-t]+h[x+e]+h[x-e]-l[x])/6}let f=h;h=u,u=f}for(let d=0;d<i;d++){let f=n[d];o[f]-=h[f+1]-h[f],a[f]-=h[f+t]-h[f],c[f]-=h[f+e]-h[f],f>=t&&f<2*t&&a[f]<0&&(a[f]=0)}}gather(e,t,n,i){if(e.cell<0)return;let{delta:r,u:o,v:a,w:c}=this,l=0,h=0,u=0;for(let d=0;d<8;d++){let f=e.cell+r[d],m=e.weights[d];l+=o[f]*m,h+=a[f]*m,u+=c[f]*m}e.vx+=i*(t+l-e.vx),e.vy+=i*(h-e.vy),e.vz+=i*(n+u-e.vz)}},eg=30,Od=1/eg,Vd=s=>Math.floor(s*eg+1e-6),Hd=6,Vh=class{constructor(e,t=!1){this.grid=new Gd(t),this.batch=e,this.archive=new Array(e.logSize),this.packets=Array.from({length:e.capacity},()=>({weights:new Float32Array(8)})),this.active=new Uint16Array(e.capacity),this.windX=1,this.windZ=.26,e.born=(n,i)=>this.birth(n,i),this.reset()}reset(){for(let e of this.packets)e.end=-1;this.grid.clear(0,0),this.tick=this.count=0}birth(e,t){var c;let n=this.batch.buffer.array,i=12*e,r=this.packets[e];if(n[i+3]<=0){r.end=-1;return}let o=r.start=n[i+11];r.end=o+n[i+7],r.x=n[i],r.y=n[i+1],r.z=n[i+2],r.vx=n[i+4],r.vy=n[i+5],r.vz=n[i+6],r.heat=Ps(.28+n[i+8]*1.48,.33,1.21),r.seed=n[i+9];let a=(c=this.archive)[t]??(c[t]={history:new Float32Array(96*Hd)});a.first=Vd(o),a.n=0,r.row=a}advance(e,t,n,i){let r=Vd(e),o=Math.sin(t.heading),a=Math.cos(t.heading),c=i?Math.cos(i.heading):0,l=i?-Math.sin(i.heading):0,h=n?.rain||0,u=n?.shelter||0,{grid:d,packets:f,active:m}=this;for(this.tick=Math.max(this.tick,r-96);this.tick<r;){let x=++this.tick*Od,g=t.x-t.vx*(e-x),p=t.z-t.vz*(e-x),y=(1-.91*u)*(1+.71*h),b=(this.windX+.27*Math.sin(x*.74+p*.038))*y,M=(this.windZ+.28*Math.sin(x*.84-g*.043))*y,w=0;d.clear(g,p);for(let A=0;A<f.length;A++){let S=f[A];if(S.end<=x||S.start>=x)continue;let T=S.dt=Math.min(Od,x-S.start);m[w++]=A,S.x+=T*S.vx,S.y+=T*S.vy,S.z+=T*S.vz,S.y<.089&&(S.y=.089,S.vy=Math.max(S.vy,0));let _=S.x-g,v=S.z-p,R=o*_+a*v,E=a*_-o*v,C=R-Mn.rear;if(i&&S.y<.84&&Math.abs(C)<10){let pe=(S.x-i.x)*c+(S.z-i.z)*l;if(Math.abs(pe)>Cn-.075){let ae=pe-Ps(pe,-Cn+.075,Cn-.075),me=S.vx*c+S.vz*l;S.x-=ae*c,S.z-=ae*l,me*pe>0&&(S.vx-=1.14*me*c,S.vz-=1.14*me*l,S.vy+=.48*Math.abs(me))}}if(C>-.46&&C<.95&&Math.abs(E)<.87&&S.y<1.07){let pe=(E<0?-1:1)*(.877-Math.abs(E));S.x+=a*pe,S.z-=o*pe}let P=x-S.start,I=t.speed*.124*Math.exp(-1.92*P)*Ps(1-Math.abs(E)*.162),D=1-Math.exp(-T*(1.35+h*.49)),N=Math.exp(-T*(1.22+h*.58));S.heat*=N;let z=.94*x+.46*S.z+.31*S.y,j=.7*x+.62*S.x-.35*S.y,K=0,te=0;if(C>0&&C<18&&Math.abs(E)<5){let pe=Math.min(7,t.speed*.236)*Math.exp(-.16*C)*Qa(0,1.42,C),ae=S.y-.58-.028*C;for(let me=-1;me<=1;me+=2){let Se=E-me*(.96+.072*C),Z=-me*pe/(.49+Se*Se+ae*ae);K-=ae*Z,te+=Se*Z}}S.vx+=(b-o*I+.41*Math.sin(z)-S.vx)*D+T*a*K,S.vz+=(M-a*I+.4*Math.cos(j)-S.vz)*D-T*o*K,S.vy+=T*(4.38*S.heat+.57+.59*Math.sin(j+z)+te-1.18*S.vy),d.scatter(S,b,M)}w&&d.project();for(let A=0;A<w;A++){let S=f[m[A]],T=S.row;d.gather(S,b,M,1-Math.exp(-4.8*S.dt));let _=(this.tick-T.first-1)*Hd,v=T.history;_<0||_>=v.length||(T.n=this.tick-T.first,v[_]=S.x,v[_+1]=S.y,v[_+2]=S.z,v[_+3]=S.vx,v[_+4]=S.vy,v[_+5]=S.vz)}}this.present(e,!1)}present(e,t){let{buffer:n,mesh:i,selected:r,log:o}=this.batch,a=i.geometry.instanceCount,c=n.array,l=Vd(e);this.count=0;for(let h=0;h<a;h++){let u=h*12;if(c[u+3]<=0||e-c[u+11]>=c[u+7]||e<c[u+11]-1e-4)continue;let d=t?r[a-1-h]:h,f=t?this.archive[d]:this.packets[h].row;if(!f)continue;let m=Ps(l-f.first,0,f.n),x=m?f.history:t?o:c,g=m?(m-1)*Hd:d*12,p=Math.max(0,e-(m?(f.first+m)*Od:c[u+11]));if(!m&&!t){let y=this.packets[h];c[u]=y.x+p*y.vx,c[u+1]=y.y+p*y.vy,c[u+2]=y.z+p*y.vz}else c[u]=x[g]+p*x[g+3+(m?0:1)],c[u+1]=x[g+1]+p*x[g+4+(m?0:1)],c[u+2]=x[g+2]+p*x[g+5+(m?0:1)];this.count++}this.count&&(n.clearUpdateRanges(),n.addUpdateRange(0,a*12),n.needsUpdate=!0)}};var tg=new sn(1,1,1),O3=new Mi(.5,.5,1,10),V3=new k(0,1,0),H3=new St,oe=(s,e,t)=>new k(s,e,t),an=(s,e,t)=>new St().setFromEuler(new vn(s,e,t,"YXZ"));function ht(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Pn(s,e){let t=new Map,n=new ye,i=new Ae,r=new k,o=new k,a=new St,c=new k;function l(m,x,g,p,y,b,M){let w=[m.id,x.id,M].join("/");t.has(w)||t.set(w,{geometry:m,material:x,casts:M,matrices:[],colors:[]});let A=t.get(w),S=Array.isArray(g)?n.fromArray(g):n.set(g);A.colors.push(S.r,S.g,S.b),i.compose(p,b,y).toArray(A.matrices,A.matrices.length)}function h(m,x,g,p,y,b,M,w,A=H3,S=!0){l(tg,m,x,o.set(g,p,y),c.set(b,M,w),A,S)}function u(m,x,g,p,y,b=0,M=!1){r.subVectors(p,g);let w=r.length();w<.001||l(b?tg:O3,m,x,o.lerpVectors(g,p,.5),c.set(y,w,b||y),a.setFromUnitVectors(V3,r.normalize()),M)}function d(m,x,g,p,y=!1){for(let b=1;b<g.length;b++)u(m,x,g[b-1],g[b],p,0,y)}function f(){for(let m of t.values()){let x=new kt(m.geometry,m.material,m.colors.length/3);x.instanceMatrix.array.set(m.matrices),x.instanceColor=new bn(new Float32Array(m.colors),3),x.castShadow=m.casts&&!m.material.transparent&&!m.material.isMeshBasicMaterial,x.receiveShadow=!!m.material.isMeshStandardMaterial,x.name=e+" / "+m.material.name,m.material.isMeshBasicMaterial&&(x.userData.lightSource=!0),s.add(x)}}return{block:h,strut:u,run:d,commit:f}}function Ii(s,e,t,n=.4){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Xt(i);return r.colorSpace=pt,r.anisotropy=8,new Ue({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.44})}var cn=Math.random,ec=s=>Math.max(0,Math.min(1,s));function G3(){let s=ht(68901),e=128,t=new Uint8Array(e*e),n=Float32Array.from({length:4096},s),i=(a,c)=>n[(c&63)*64+(a&63)];function r(a,c){let l=Math.floor(a),h=Math.floor(c),u=a-l,d=c-h,f=u*u*(3-2*u),m=d*d*(3-2*d),x=(1-f)*i(l,h)+f*i(l+1,h),g=(1-f)*i(l,h+1)+f*i(l+1,h+1);return x+(g-x)*m}for(let a=0;a<t.length;a++){let c=(a%e+.5)*2/e-1,l=(Math.floor(a/e)+.5)*2/e-1,h=2.7*c+r(4*c,4*l),u=2.7*l+r(4*c+9,4*l),d=0;for(let m=1;m<=16;m*=2)d+=(r(m*h,m*u)-.5)/m;let f=ec(1-c*c-l*l);t[a]=255*ec(f*(f+d*1.2))}let o=new jt(t,e,e,Qn);return o.generateMipmaps=!0,o.minFilter=At,o.magFilter=ot,o.needsUpdate=!0,o}var tc=class{constructor(e,t,n,i,r,o,a){this.capacity=n,this.clock=t,this.track=o===1,this.limit=this.track?24:o===2?3.45:2.5,this.logSize=this.track?12288:o===2?3072:4608,this.log=new Float32Array(this.logSize*12),this.selected=new Uint16Array(n);let c=new rr,l=new Tt;c.index=l.index,c.setAttribute("position",l.attributes.position),this.buffer=new Ga(new Float32Array(n*12),12),this.buffer.setUsage(_n);for(let[u,d]of["a","b","c"].entries())c.setAttribute(d,new _i(this.buffer,4,u*4));let h=new mt({uniforms:{clock:t,cloud:{value:a},ambientMist:{value:new k(1,1,1)}},transparent:!0,depthWrite:!1,side:gt,blending:o===3?zn:Ki,vertexShader:`
        uniform float clock;
        uniform vec3 ambientMist;
        attribute vec4 a, b, c;
        varying vec2 coord;
        varying vec4 tint;
        void main() {
          float age = clock - c.w;
          coord = position.xy + 0.5;
          ${i}
        }`,fragmentShader:`
        uniform sampler2D cloud;
        varying vec2 coord;
        varying vec4 tint;
        void main() {
          ${r}
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});h.forceSinglePass=!0,this.mesh=new We(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=o,e.add(this.mesh),this.reset()}reset(){this.logIndex=this.count=0,this.snapshot=null,this.head=this.mesh.geometry.instanceCount=0,this.until=0,this.mesh.visible=!1,this.buffer.clearUpdateRanges()}emit(e,t,n,i,r,o,a,c,l,h,u,d,f=this.clock.value){let m=this.buffer.array,x=this.head*12;m[x]=t,m[x+1]=n,m[x+2]=i,m[x+3]=r,m[x+4]=o,m[x+5]=a,m[x+6]=c,m[x+7]=l,m[x+8]=h,m[x+9]=u,m[x+10]=d,m[x+11]=f;for(let p=0;p<12;p++)this.log[this.logIndex*12+p]=m[x+p];this.born?.(this.head,this.logIndex),this.logIndex=(this.logIndex+1)%this.logSize,this.count=Math.min(this.logSize,this.count+1),this.buffer.addUpdateRange(x,12),this.buffer.needsUpdate=!0,this.head=(this.head+1)%this.capacity;let g=this.mesh.geometry;g.instanceCount=Math.min(g.instanceCount+1,this.capacity),this.until=Math.max(this.until,f+e),this.mesh.visible=!0}seek(){let{buffer:e,mesh:t,selected:n,log:i,logSize:r,clock:o}=this;this.snapshot??(this.snapshot={data:e.array.slice(),count:t.geometry.instanceCount,visible:t.visible});let a=0;for(let c=0;c<this.count&&a<this.capacity;c++){let l=(this.logIndex+r-1-c)%r,h=l*12,u=o.value-i[h+11];if(u>this.limit)break;u>=-1e-4&&(this.track||u<i[h+7])&&(n[a++]=l)}for(let c=0;c<a;c++){let l=n[a-1-c]*12;for(let h=0;h<12;h++)e.array[c*12+h]=i[l+h]}t.geometry.instanceCount=a,t.visible=a>0,e.clearUpdateRanges(),a&&e.addUpdateRange(0,12*a),e.needsUpdate=!0}resume(){this.snapshot&&(this.buffer.array.set(this.snapshot.data),this.buffer.clearUpdateRanges(),this.buffer.needsUpdate=!0,this.mesh.geometry.instanceCount=this.snapshot.count,this.mesh.visible=this.snapshot.visible,this.snapshot=null)}},W3=`
  float t = age / b.w;
  if (t >= 1.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  bool mist = a.w < 0.0;
  float spin = c.y + age * sin(5.7 * c.y);
  vec3 pos = a.xyz;
  if(mist){
    pos+=b.xyz*(1.-exp(-1.9*age))/1.9;
    pos.y+=.04*age;
    pos.xz+=vec2(sin(spin),cos(spin))*age*.3;
  }
  float size = abs(a.w) * (1.0 + (mist ? 1.35 : 4.27) * sqrt(max(t,0.0)));
  vec2 offset = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * position.xy * size;
  offset.y *= mist ? 0.35 : 0.81;
  vec4 eye = modelViewMatrix * vec4(pos, 1.0);
  eye.xy += offset;
  gl_Position = projectionMatrix * eye;
  // Thin out particles between the camera and the car. Soften the road seam.
  float height = pos.y + dot(viewMatrix[1].xy, offset);
  float alpha = c.x * (1.0 - t) * smoothstep(1.1, 4.1, -eye.z)
              * smoothstep(-0.02, 0.14, height);
  vec3 light = mix(vec3(0.20,0.255,0.32), vec3(0.58,0.66,0.76), 0.55 + offset.y / size);
  // The nearby volume carries most of the opacity. The billboards provide
  // wisps, mirror detail and the distant trail after it leaves the local grid.
  alpha *= mix(.29,1.,smoothstep(8.,21.,-eye.z));
  light *= ambientMist;
  light += vec3(0.42, 0.032, 0.009) * c.z * exp(-age * 6.0);
  tint = vec4(light, alpha);
`,X3=`
  float density = texture2D(cloud, coord).r;
  gl_FragColor = vec4(tint.rgb * (0.83 + density * 0.27), tint.a * density);
`,q3=`
  float t = age / b.w;
  bool spark = a.w > 0.0;
  float gravity = 17.5;
  float hit = (b.y + sqrt(b.y*b.y + 2.0 * gravity * a.y)) / gravity;
  float bounce = spark ? 0.42 * (gravity * hit - b.y) : 0.0;
  if (t >= 1.0 || age > hit + 2.0 * bounce / gravity) {
    gl_Position = vec4(2.,2.,2.,1.); return;
  }
  vec3 pos = a.xyz + age * b.xyz;
  pos.y -= 0.5 * gravity * age * age;
  float vy = b.y - gravity * age;
  if (age > hit) {
    float u = age - hit;
    pos.y = bounce * u - 0.5 * gravity * u * u;
    vy = bounce - gravity * u;
  }
  vec3 velocity = vec3(b.x, vy, b.z);
  vec4 head = modelViewMatrix * vec4(pos, 1.);
  vec4 tail = modelViewMatrix * vec4(pos - c.y * velocity, 1.);
  vec2 dir = normalize(tail.xy * head.z - head.xy * tail.z + vec2(0.00001,0.));
  vec4 eye = mix(tail, head, coord.x);
  eye.xy += vec2(-dir.y, dir.x) * position.y * abs(a.w);
  gl_Position = projectionMatrix * eye;
  vec3 color = spark ? mix(vec3(4.0,0.45,0.04), vec3(9.0,4.3,0.9), c.z*(1.0-t))
                     : vec3(0.32,0.47,0.63);
  tint = vec4(color, c.x * (1.0 - t*t) * smoothstep(0.7, 2.8, -eye.z));
`,j3=`
  float falloff = 1.0 - abs(2.0 * coord.y - 1.0);
  gl_FragColor = vec4(tint.rgb, tint.a * falloff * smoothstep(0.,0.9,coord.x));
`,Y3=`
  if (age >= 24.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 edge = mix(a, b, coord.y);
  vec2 p = edge.xy + edge.zw * position.x * 2.0;
  vec4 eye = modelViewMatrix * vec4(p.x, 0.012, p.y, 1.);
  gl_Position = projectionMatrix * eye;
  coord.y = mix(c.x, c.y, coord.y);
  float fade = (1.0 - smoothstep(15.0, 24.0, age)) * (1.0 - smoothstep(25., 72., -eye.z));
  tint = vec4(0.005,0.008,0.012,c.z * fade);
`,K3=`
  float x = coord.x;
  float outer = smoothstep(0.,0.09,min(x, 1.0-x));
  float grooves = smoothstep(0.06,0.17,abs(fract(x*4.0 + 0.5) - 0.5));
  float rubber = 0.8 + 0.1*sin(93.0*x) + 0.1*sin(68.0*coord.y + abs(x-0.5)*12.0);
  gl_FragColor = vec4(tint.rgb, tint.a * outer * rubber * (0.52 + 0.48*grooves));
`,nc=class{constructor(e,t=!1,n=713){this.clock={value:0},this.tracks=new tc(e,this.clock,3072,Y3,K3,1),this.clouds=new tc(e,this.clock,544,W3,X3,2,G3()),this.flow=new Vh(this.clouds,t),this.seed=n,this.streaks=new tc(e,this.clock,256,q3,j3,3),this.wheels=[{side:-1},{side:1}],this.reset()}reset(){this.liveTime=null,this.clock.value=0,this.tracks.reset(),this.clouds.reset(),this.flow.reset(),this.smokeRandom=ht(this.seed),this.streaks.reset();for(let e of this.wheels)e.mark=!1,e.temperature=24,e.load=e.slip=e.scrub=e.spin=e.rate=0,e.smoke=e.drops=e.mist=e.length=0}rewind(e){this.liveTime??(this.liveTime=this.clock.value),this.clock.value=this.liveTime-e;for(let t of[this.tracks,this.clouds,this.streaks])t.seek();this.flow.present(this.clock.value,!0)}resume(){if(this.liveTime!=null){this.clock.value=this.liveTime,this.liveTime=null;for(let e of[this.tracks,this.clouds,this.streaks])e.resume();this.flow.present(this.clock.value,!1)}}impact(e,t,n,i,r){let o=ec(r/18);for(let a=0;a<70*o;a++){let c=cn()*Math.PI*2,l=1+cn()*(3+8*o),h=.12+cn()*.44,u=.15+cn()*.53;this.streaks.emit(u,e,.13+cn()*.26,t,.018+cn()*.032,n*h+Math.cos(c)*l,cn()*4.8,i*h+Math.sin(c)*l,u,1,.009+cn()*.026,cn())}}update(e,t,n,i,r){if(n<=0)return;if(this.clock.value+=n,i){let b=i.day*(1-.71*i.shelter);this.clouds.mesh.material.uniforms.ambientMist.value.set(.058+b*1.05,.09+b*.96,.134+b*.85)}for(let b of[this.clouds,this.streaks,this.tracks])this.clock.value>=b.until&&(b.mesh.visible=!1);let o=Math.sin(e.heading),a=Math.cos(e.heading),c=e.heading-e.slip,l=ec((e.speed-3)/24),h=l*(i?(i.wetness+.47*i.rain)*(1-.58*i.shelter):1),u=Math.max(e.drift,(t.handbrake||0)*l*.74),d=.098+.046*u,f=d*Math.cos(c),m=-d*Math.sin(c),x=.28+.72*Pi(e,t),g=Math.min(n,.092),p=i?ec(.28*i.wetness+.72*i.rain)*(1-.92*i.shelter):0,y=this.smokeRandom;for(let b of this.wheels){let M=b.side,w=e.x+o*Mn.rear+a*M*Mn.halfTrack,A=e.z+a*Mn.rear-o*M*Mn.halfTrack,S=b.mark?Math.hypot(w-b.x,A-b.z):0;u<.09?b.mark=!1:(!b.mark||S>.32)&&(b.mark&&S<5&&(this.tracks.emit(24,b.x,b.z,b.nx,b.nz,w,A,f,m,b.length,b.length+S,.72*u),b.length=(b.length+S)%1e3),Object.assign(b,{mark:!0,x:w,z:A,nx:f,nz:m}));let T=Q0(b,e,o,a,n,p);b.rate=Math.min(62,(23+e.speed*1.08)*T),b.smoke+=g*b.rate;let _=e.vx+e.yawRate*(A-e.z),v=e.vz-e.yawRate*(w-e.x);for(;b.smoke>=1;){b.smoke--;let R=b.smoke/b.rate,E=this.clock.value-R,C=M*(.84+y()*1.14)-.14*b.scrub,P=.13*b.spin+.43+y()*.56,I=.16+.17*y(),D=_*I+o*P+a*C,N=v*I+a*P-o*C,z=(.76+y()*.39)*(.79+.29*T),j=(2.09+y()*.93)*(1-.16*p),K=w-_*R+o*.094+a*M*.058,te=A-v*R+a*.094-o*M*.058;this.clouds.emit(j,K,.115+y()*.067,te,z,D,.46+y()*.74,N,j,.56*T,y()*6.283,x,E)}for(b.mist+=g*22*h,b.drops+=g*105*h;b.mist>=1||b.drops>=1;){let R=cn()*g,E=w-e.vx*R,C=A-e.vz*R,P=b.drops>=1,I=M*(cn()+.2)*(P?2.4:1.35),D=P?.28+cn()*.53:.12+cn()*.22,N=e.vx*D+a*I,z=e.vz*D-o*I;if(P){b.drops--;let j=.12+cn()*.25;this.streaks.emit(j,E,.09,C,-.014,N,cn()*2.1,z,j,h*.44,.006+cn()*.009,0)}else{b.mist--;let j=.25+cn()*.24;this.clouds.emit(j,E,.12,C,-.82*(.84+cn()*.62),N,cn(),z,j,.18*h,cn()*6.28,x,this.clock.value-R)}}}this.flow.advance(this.clock.value,e,i,r)}};var Rt=Object.freeze({rows:4096,road:56,width:128,curb:4,probeCols:12,probeRows:1024,probeHeights:[.58,2.55],lateral:10.4,probeSpan:9.75,sun:[.53,.18,-1],hall:{lo:102,hi:206,side:13.6,bay:8}}),ng=[[0,[-13.57,0,206],[0,0,-104],[0,14,0],[1,0,0]],[512,[13.57,0,102],[0,0,104],[0,14,0],[-1,0,0]],[1024,[-13.6,11.8,206],[0,0,-104],[13.6,4.7,0],[.327,-.945,0]],[1536,[13.6,11.8,102],[0,0,104],[-13.6,4.7,0],[-.327,-.945,0]],[2048,[-13.6,.04,206],[0,0,-104],[4,0,0],[0,1,0]],[2560,[13.6,.04,102],[0,0,104],[-4,0,0],[0,1,0]]],ig=512,br=Object.freeze({shape:[256,12,256],base:[-464,0,-296],span:[512,18,640]});function ln(s,e,t,n,i,r=[0,-1,0]){var a;((a=s.userData).sources??(a.sources=[])).push([...e,...t.map(c=>c*n),i,...r])}var ei=new k(...Rt.sun).normalize(),Wd=class{constructor(e){let t=this.n=48*e;this.scale=e,this.bytes=new Uint8Array(t*t),this.texture=new jt(this.bytes,t,t,Qn),this.texture.magFilter=this.texture.minFilter=ot,this.texture.needsUpdate=!0}project(e,t,n,i,r,o){let{n:a,scale:c,bytes:l}=this,h=1/c,u=e+16-ei.x*t/ei.y,d=n-ei.z*t/ei.y,f=Math.hypot(i,r*ei.x/ei.y),m=Math.hypot(i,r*ei.z/ei.y),x=Math.max(0,Math.ceil((u-f)*c-.5)),g=Math.min(a-1,Math.floor((u+f)*c-.5)),p=Math.max(0,Math.ceil((d-m)*c-.5)),y=Math.min(a-1,Math.floor((d+m)*c-.5)),b=1/(i*i),M=1/(r*r),w=1/(b+(M-b)*ei.y*ei.y);for(let A=p;A<=y;A++){let S=(A+.5)*h-n,T=A*a,_=1-b*S*S-M*t*t,v=M*ei.y*t-b*ei.z*S;for(let R=x;R<=g;R++){let E=(R+.5)*h-e-16,C=v-b*ei.x*E,P=_-b*E*E+C*C*w;if(P<=0)continue;let I=Math.sqrt(P*w),D=C*w/I;if(D<=-1)continue;let N=D>=1?16/15:8/15+D*(1+D*D*(.2*D*D-2/3)),z=48*o*P*P*I*N;l[T+R]=Math.min(255,l[T+R]+Math.round(z))}}}},Hh=class{constructor(e=!1){let t=this.n=e?64:96,n=this.h=e?12:18;this.scale=t/32,this.shadow=new Wd(this.scale),this.bytes=new Uint8Array(t*n*t),this.texture=new li(this.bytes,t,n,t),this.texture.format=Qn,this.texture.magFilter=this.texture.minFilter=ot,this.texture.needsUpdate=!0,this.anchor=new k,this.active=!1,this.uniforms={wheelMist:{value:this.texture},mistOrigin:{value:this.anchor},mistActive:{value:!1},secondMotor:{value:new Fe},rearPower:{value:new de}}}update(e,t,n,i,r,o){let{scale:a,anchor:c,uniforms:l}=this,h=t.clouds.mesh.visible||!!n?.clouds.mesh.visible;if(this.active=l.mistActive.value=h,l.rearPower.value.set(.32+.68*Pi(e,r),n?.32+.68*Pi(i,o):0),n&&l.secondMotor.value.set(i.x,i.z,Math.cos(i.heading),Math.sin(i.heading)),!h)return;let u=d=>Math.floor(d*a)/a-16;c.set(u(e.x),0,u(e.z)),this.bytes.fill(0),this.shadow.bytes.fill(0),t.clouds.mesh.visible&&this.add(t),n?.clouds.mesh.visible&&this.add(n),this.shadow.texture.needsUpdate=!0,this.texture.needsUpdate=!0}add(e){let t=e.clouds.buffer.array,n=e.clock.value,i=e.clouds.mesh.geometry.instanceCount,{scale:r,anchor:o}=this;for(let a=0;a<12*i;a+=12){let c=n-t[a+11],l=t[a+7];if(c>=l||c<-1e-4)continue;let h=t[a+3]<0,u=h?(1-Math.exp(-1.9*c))/1.9:0,d=h?t[a+9]+c*Math.sin(5.7*t[a+9]):0,f=t[a]+(h?t[a+4]*u+Math.sin(d)*c*.3:0)-o.x,m=t[a+2]+(h?t[a+6]*u+Math.cos(d)*c*.3:0)-o.z;if(f<0||f>32||m<0||m>32)continue;let x=t[a+1]+(h?t[a+5]*u+.04*c:0),g=Math.min(1,Math.max(0,c/l)),p=.54*Math.abs(t[a+3])*(1+(h?1.35:4.27)*Math.sqrt(g)),y=p*(h?.43:.88),b=Math.min(1,f*.46,m*.46,(32-f)*.46,(32-m)*.46),M=(h?.76:1.13)*t[a+8]*(1-g)*b/p,w=Math.max(.92,p*r),A=Math.max(.87,y*r);this.deposit(f*r-.5,x*r-.5,m*r-.5,w,A,M),this.shadow.project(f,x,m,w/r,A/r,M)}}deposit(e,t,n,i,r,o){let{n:a,h:c,bytes:l}=this,h=Math.max(0,Math.ceil(e-i)),u=Math.min(a-1,Math.floor(e+i)),d=Math.max(0,Math.ceil(t-r)),f=Math.min(c-1,Math.floor(t+r)),m=Math.max(0,Math.ceil(n-i)),x=Math.min(a-1,Math.floor(n+i)),g=1/(i*i),p=1/(r*r);for(let y=m;y<=x;y++)for(let b=d;b<=f;b++){let M=a*(c*y+b),w=1-(y-n)**2*g-(b-t)**2*p;if(!(w<=0))for(let A=h;A<=u;A++){let S=w-(A-e)**2*g;S>0&&(l[M+A]=Math.min(255,l[M+A]+Math.round(63.75*o*S*S)))}}}};var Gh=class{constructor(e,t=0,n=0){this.length=e,this.record=t,this.bestLap=n,this.reset()}reset(){this.outlap=!1,this.total=this.lapTime=this.progress=this.last=0,this.lap=1,this.cancel()}join(e){this.reset(),this.progress=this.last=e,this.outlap=e>0}cancel(){this.streak=this.grace=this.chain=0,this.multiplier=1}bank(){let e=Math.round(this.chain);return this.total+=e,this.record=Math.max(this.record,this.total),this.cancel(),e}update(e,t,n,i){let r=t-this.last;r>this.length/2&&(r-=this.length),r<-this.length/2&&(r+=this.length),this.last=t,this.progress+=r,this.lapTime+=n;let o={};return i>3.3?(this.chain>3&&(o.lost=!0),this.cancel()):e.drift>.1&&e.speed>7?(this.streak+=n*e.drift,this.multiplier=ct(1+Math.floor(this.streak/1.04),1,5),this.grace=1.55,this.chain+=n*e.speed*e.drift*this.multiplier*12):this.grace>0&&(this.grace-=n,this.grace<=0&&(o.points=this.bank())),this.progress>=this.length-.005&&(this.progress-=this.length,this.outlap?this.outlap=!1:(this.lap++,o.lapTime=this.lapTime,this.bestLap=this.bestLap?Math.min(this.lapTime,this.bestLap):this.lapTime),this.lapTime=0,o.points=this.bank()),o}};var yr=class s extends We{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,i=t.color!==void 0?new ye(t.color):new ye(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new ai,u=new k,d=new k,f=new k,m=new Ae,x=new k(0,0,-1),g=new Fe,p=new k,y=new k,b=new Fe,M=new Ae,w=this.camera,A=new Wt(r,o,{samples:l,type:on}),S=new mt({name:c.name!==void 0?c.name:"unspecified",uniforms:Sh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=A.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(T,_,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),y.subVectors(d,x),y.reflect(u).negate(),y.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(u),w.lookAt(y),w.far=v.far,w.updateMatrixWorld(),w.projectionMatrix.copy(v.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=w.projectionMatrix;b.x=(Math.sign(g.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(g.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],g.multiplyScalar(2/g.dot(b)),E.elements[2]=g.x,E.elements[6]=g.y,E.elements[10]=g.z+1-a,E.elements[14]=g.w,n.visible=!1;let C=T.getRenderTarget(),P=T.xr.enabled,I=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(A),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(_,w),T.xr.enabled=P,T.shadowMap.autoUpdate=I,T.setRenderTarget(C);let D=v.viewport;D!==void 0&&T.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}};yr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function sg(s,e,{block:t,strut:n,run:i},r,o){let a=ht(8960),c=new Ue({name:"Tyre stock",roughness:.91,metalness:.02}),l=new Ue({name:"Tool steel",roughness:.52,metalness:.39}),h=new Ue({name:"Wooden pallets",roughness:.82});for(let C of[c,l,h])C.userData.lightChart="props";let u=1646628,d=11019804,f=10591630,m=12369068,x=13089175,g=[d,1790283,3426665,8536618],p=[[.201,-.078],[.203,-.097],[.213,-.103],[.228,-.098],[.267,-.109],[.289,-.104],[.309,-.084],[.315,-.058],[.306,-.053],[.315,-.048],[.315,-.006],[.306,-.001],[.315,.004],[.315,.049],[.306,.054],[.315,.059],[.309,.084],[.289,.104],[.267,.109],[.228,.098],[.213,.103],[.203,.097],[.201,.078],[.291,.065],[.291,-.065],[.201,-.078]],y=new Fa(p.map(([C,P])=>new de(C,P)),24),b=[],M=new ye;function w(C,P,I,D,N=!1){let z=an(N?Math.PI/2:0,D,0),j=new Ae().compose(oe(C,P,I),z,oe(1,1,1));b.push([j,.012+a()*.013])}let A=[[-1,106,1],[-1,122,2],[-1,146,3],[-1,162,0],[-1,178,2],[-1,194,1],[1,114,2],[1,130,0],[1,138,3],[1,154,1],[1,170,2],[1,186,0]];for(let[C,P,I]of A){let D=g[I],N=(ae,me,Se)=>oe(C*(12.22-ae),me,P+C*Se),z=(ae,me,Se,Z,le,ne,_e,Te,ze=!1,Ke=0)=>{let B=N(Se,Z,le);t(ae,me,B.x,B.y,B.z,ne,_e,Te,Ke?an(0,Ke,0):void 0,ze)},j=(...ae)=>z(l,...ae),K=(ae,me,Se,Z=u)=>n(l,Z,N(...ae),N(...me),Se);if(I===0||I===2){j(D,0,.676,-.81,.75,1.1,1.67,!0),j(u,.38,.693,-.81,.02,1.02,1.53),j(f,0,1.245,-.81,.86,.074,1.736);for(let me=0;me<7;me++){let Se=a()<.17?.05+.23*a():0,Z=1.093-me*.138;j(D,.334+Se,Z,-.81,.15,.124,1.483),j(m,.422+Se,Z+.048,-.81,.026,.022,1.42)}for(let me of[-1,1])for(let Se of[-1,1])z(c,u,.29*me,.06,-.81+.63*Se,.11,.142,.099);for(let me=0;me<4;me++){let Se=-1.406+me*.156;K([.19,1.28,Se],[.19,1.53,Se],.096,[x,d,3363681,f][me]),K([.19,1.52,Se],[.19,1.57,Se],.049,me%2?u:d)}j(8859686,.18,1.371,-.32,.33,.207,.243),K([.32,1.367,-.32],[.522,1.367,-.32],.053,f),K([.52,1.214,-.14],[.52,1.491,-.451],.023,m);let ae=I===0?[1,.47,.224]:[.461,.89,1];K([-.286,1.28,-1.44],[-.44,1.97,-1.44],.036),K([-.44,1.97,-1.44],[.22,2.11,-1.05],.036),j(u,.212,2.087,-1.046,.24,.153,.566,!0),z(o,ae.map(me=>me*5.72),.212,2.004,-1.046,.211,.029,.519),ln(s,N(.212,1.95,-1.046).toArray(),ae,11.2,.37,[-C*.54,-1,.03])}else{for(let ae of[.248,.947,1.642,2.332])j(5267555,-.15,ae,-.77,.89,.066,1.91,!0);for(let ae of[.264,-.559])for(let me of[-1.68,.145])j(5923419,ae,1.212,me,.055,2.39,.056,!0);K([-.565,.22,-1.61],[-.565,2.315,.136],.031),K([-.565,.22,.136],[-.565,2.315,-1.61],.031);for(let ae=0;ae<3;ae++)for(let me=0;me<3;me++){if(a()<.19)continue;let Se=.219+a()*.313,Z=.291+.693*ae+Se*.5,le=-1.354+.592*me,ne=a()*.114;z(h,a()<.52?9201479:11766104,-.174+ne,Z,le,.598,Se,.537,!0),z(h,x,.129+ne,Z,le,.013,Se,.053),j(x,.133+ne,Z+.037,le+.116,.012,.081,.129)}}for(let ae=0;ae<3;ae++)z(h,6900015,-.083,.034,.73+ae*.824,1.03,.122,.132);for(let ae=0;ae<6;ae++)z(h,ae%2?9136967:7623990,-.084,.126,.673+ae*.331,1.03,.073,.282);if(I===1)for(let ae=0;ae<6;ae++){let me=N(-.097,.485,.936+.216*ae);w(me.x,me.y,me.z,0,!0)}else for(let ae of[1.043,1.806]){let me=3+Math.floor(a()*5);for(let Se=0;Se<me;Se++){let Z=N(-.06+.069*a(),.271+Se*.216,ae+.056*a());w(Z.x,Z.y,Z.z,a()*.25)}}let te=N(-.04,2.32,-2.174),pe=[];for(let ae=0;ae<=72;ae++){let me=ae*Math.PI/12;pe.push(oe(te.x+C*.0022*ae,te.y-.47+.475*Math.cos(me),te.z+.288*Math.sin(me)))}pe.push(N(.189,1.16,-1.89),N(.31,.67,-1.78),N(.34,.21,-1.62)),i(r,I%2?9516571:2238249,pe,.029),K([-.91,2.336,-2.174],[.26,2.336,-2.174],.067,f)}let S=new kt(y,c,b.length);S.name="Service / spare tyres",b.forEach(([C,P],I)=>{S.setMatrixAt(I,C),S.setColorAt(I,M.setScalar(P))}),S.castShadow=S.receiveShadow=!0;let T=[],_=[0,2,4,7,15,18,20,22,24,25],v=p.length;for(let C=0;C<24;C+=2)for(let P=1;P<_.length;P++){let I=C*v+_[P-1],D=I+2*v,N=(C+2)*v+_[P],z=N-2*v;T.push(I,D,z,N,z,D)}let R=y.index,E=new Ji(T,1);S.onBeforeRender=(C,P,I)=>{let D=I.position;y.index=Math.abs(D.x)>48||D.z<59||D.z>249||D.y<0||I.parent?.isCubeCamera?E:R},S.onBeforeShadow=()=>{y.index=E},S.onAfterRender=S.onAfterShadow=()=>{y.index=R},e.add(S)}function rg(s){let e=new Ue({name:"Salt-etched panes",roughness:.27,metalness:.22,transparent:!0,opacity:.233,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{etched:{value:s.concrete},worn:{value:s.cracks}}),t.vertexShader=`varying vec4 pane;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 ctr=instanceMatrix[3].xyz;
      float seed=fract(dot(ctr,vec3(.619,.973,.581)));
      pane=vec4(position.zy+.5,seed,fract(seed*33.817));
    `),t.fragmentShader=`varying vec4 pane; uniform sampler2D etched,worn;
`+t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 point=mix(pane.xy,1.-pane.xy,step(vec2(.5),pane.zw));
        vec2 edge=min(point,1.-point);
        vec2 q=pane.xy+pane.zw;
        float distanceEdge=min(edge.x,edge.y);
        vec2 pix=fwidth(point);
        float fade=1.-smoothstep(.039,.31,max(pix.x,pix.y));
        float scale=texture2D(etched,q*.53).g;
        float stain=texture2D(worn,q*vec2(.63,.114)).g;
        float run=texture2D(etched,q*vec2(1.3,.021)).g;
        float salt=clamp(stain*2.+scale*.53+run*.417,0.,1.);
        float crust=(1.-smoothstep(.008,.117+stain*.44,distanceEdge))*salt*fade;
        float breakLine=dot(point,vec2(.7+.39*pane.w,.93))+.081*scale+.157*stain+
          .024*sin(37.*point.y+5.*point.x)-.612;
        float missing=step(.828,pane.z);
        float chip=(1.-smoothstep(.004,.011+pix.x,abs(breakLine)))*missing*fade;
        diffuseColor.a=clamp(diffuseColor.a*(.41+.93*pane.w)+crust*.318+chip*.47,.115,.826);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.231,.129),crust*.75);
        diffuseColor.rgb+=vec3(.34,.402,.452)*chip;
        if(missing>.5&&breakLine<0.)discard;
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.136+.21*salt+.44*crust-.124*chip,.19,.83);
      `)},e}var{lo:ic,hi:qh,side:jh,bay:Wh}=Rt.hall,_r=2172201,Is=3753803,Xh=8665129,og=3762018,ag=12091456;var cg=9737094,Xd=15242793,lg=[4.75,5.8,6],Z3=[8.7,2.75,.47],hg=[7.8,.075,.012];function cs(s,e){let t=Ye.smoothstep;return t(e,ic-8,ic+7)*(1-t(e,qh-7,qh+8))*(1-t(Math.abs(s),jh-1,jh+4))}function J3(){return Ii(1536,208,(s,e,t)=>{s.fillStyle="#152e33",s.fillRect(0,0,e,t),s.strokeStyle="#bcc3ae",s.lineWidth=4,s.strokeRect(9,9,e-18,t-18),s.fillStyle="#f8ab47",s.fillRect(16,16,202,176),s.fillStyle="#132630",s.font="900 161px Arial",s.fillText("07",26,161),s.fillStyle="#ecebdd",s.font="700 93px sans-serif",s.fillText("\u6771\u6E7E\u57E0\u982D  \u8377\u5F79\u4E0A\u5C4B",290,106),s.font="bold 47px Arial",s.fillText("E A S T   P I E R     /     T R A N S I T   S H E D",298,170),s.fillStyle="#f8ab47",s.fillRect(1216,29,4,151),s.textAlign="center",s.font="900 93px Arial",s.fillText("\u2191  \u2191",1375,145)},.32)}function $3(){return Ii(512,768,(s,e,t)=>{s.fillStyle="#e1dfbf",s.fillRect(0,0,e,t),s.fillStyle="#c1331c",s.fillRect(12,12,e-24,144),s.fillStyle="#fff",s.font="900 90px sans-serif",s.textAlign="center",s.fillText("\u706B\u6C17\u53B3\u7981",256,114),s.strokeStyle="#ac301c",s.lineWidth=30,s.beginPath(),s.arc(256,383,169,0,Math.PI*2),s.stroke(),s.fillStyle="#25282e",s.beginPath(),s.moveTo(252,234),s.bezierCurveTo(385,347,211,340,349,346),s.bezierCurveTo(375,583,100,539,171,364),s.bezierCurveTo(175,433,247,339,252,234),s.fill(),s.beginPath(),s.moveTo(130,261),s.lineTo(381,498),s.stroke(),s.font="bold 37px Arial",s.fillText("NO OPEN FLAMES",256,644),s.font="bold 39px sans-serif",s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916\u7ACB\u5165\u7981\u6B62",256,712);let n=ht(127);for(let i=0;i<6500;i++)s.fillStyle=i%5?"#3e30211f":"#ddd7c24b",s.fillRect(e*n(),t*n(),n()*6,n()*5)},.08)}function ug(s,e){let t=new rt;t.name="East Pier \u2022 Transit Shed 07";let n=Pn(t,"Transit shed"),{block:i,strut:r,run:o,commit:a}=n,c=ht(1248),l=(p,y,b)=>new Ue({name:p,roughness:y,metalness:b}),h=l("Oxidized metal",.59,.48),u=l("Painted concrete",.85,.01),d=rg(e),f=new ut({name:"Luminous tubes"}),m=J3(),x=$3(),g=Ii(512,192,(p,y,b)=>{p.fillStyle="#1c191a",p.fillRect(0,0,y,b),p.strokeStyle="#eda23d",p.lineWidth=6,p.strokeRect(12,12,y-24,b-24),p.fillStyle="#efa538",p.font="bold 117px Arial",p.textAlign="center",p.fillText("12.5 t",256,134)},.13);h.userData.wear="paint",u.userData.wear="masonry",h.userData.lightChart=u.userData.lightChart="hall";for(let p of[-1,1]){let y=jh*p,b=an(0,-p*Math.PI/2,0),M=(S,T,_,v=0,R=!1,E=Is)=>r(h,E,S,T,_,v,R),w=(S,T,_,v,R,E,C,P,I=!1)=>i(h,S,T,_,v,R,E,C,P,I);i(u,6843494,p*12.13,-.55,154,3.38,1.04,104),i(u,7432536,y+p*.21,1.04,154,.42,2.08,104),i(u,11906454,y+p*.21,11.33,154,.42,1.66,104),i(u,3165777,y-p*.03,.93,154,.045,1.51,104),w(Xd,y-p*.062,1.78,154,.024,.073,104),w(_r,y-p*.045,2.12,154,.33,.115,104);let A=an(0,0,-p*Math.atan2(4.7,13.6));for(let S=0;S<10;S++){let T=(S+.5)/10;i(h,S%3?5329743:5656131,p*(1-T)*13.6,11.967+4.7*T,154,1.466,.15,104,A),w(Is,p*(1-T)*13.6,11.74+4.7*T,154,.19,.19,104,A,!0)}i(h,_r,y-p*.08,10.49,154,.42,.26,104),i(h,og,y-p*.41,8.58,154,.74,.32,104),w(ag,y-p*.91,8.53,154,.34,.055,104);for(let S=ic;S<=qh;S+=Wh){let T=y-p*.53;i(h,Is,T,5.94,S,1.04,11.88,.16);for(let C of[-.52,.52])i(h,og,T+C,5.83,S,.097,11.66,.58),w(5662043,T+C-p*.055,5.67,S,.05,11.24,.05);i(u,9012596,T,.448,S,1.58,.895,1.34),w(Xh,T,.927,S,1.38,.134,.98);for(let C of[1.3,5.36,8.49,11.17]){w(4608589,T-p*.615,C,S,.11,.62,.59);for(let P of[-.196,.196])for(let I of[-.176,.176])w(cg,T-p*.691,C+I,S+P,.07,.058,.058)}let _=oe(y-p*.83,8.9,S);M(_,oe(p*8.98,11.68,S),.31,.31,!0),M(oe(y,11.68,S),oe(0,16.38,S),.35,.38,!0),M(oe(y,11.56,S),oe(0,11.56,S),.23,.22,!0);for(let C=0;C<9;C++){let P=I=>oe(p*(jh-I*1.51),I%2?11.5+.517*I:11.58,S);M(P(C),P(C+1),.13,.14,!0),C%2&&M(P(C),oe(P(C).x,11.64,S),.068,.074,!0)}if(S===qh)break;let v=S+4,R=p<0&&[118,134,166,182].includes(S),E=R?6.62:2.18;for(let C=1;C<7;C++)i(h,Is,y,(10.48+E)/2,S+C*Wh/7,.14,10.48-E,.069);for(let C=1;C<=5;C++)2.18+1.385*C>=E&&i(h,Is,y,2.18+1.385*C,v,.14,.064,8);if(R){i(h,8549730,y+p*.09,4.35,v,.22,4.51,7.86);for(let C=0;C<25;C++)w(4275768,y-p*.043,2.24+.175*C,v,.058,.043,7.72);w(Xh,y-p*.07,6.6,v,.42,.43,7.84)}for(let C=0;C<7;C++)for(let P=0;P<6;P++){let I=2.873+1.385*P;if(I<E||c()<.26)continue;let D=c();i(d,D<.25?9678246:D<.7?7901842:12963243,y+p*.075,I,S+(C+.5)*Wh/7,.022,1.318,1.08,void 0,!1)}S%24===6&&(M(oe(y-p*.1,2.18,S),oe(y-p*.1,10.43,S+8),.096,.09,!0),M(oe(y-p*.1,2.18,S+8),oe(y-p*.1,10.43,S),.096,.09,!0)),(S-ic)%16===0&&(i(x,16777215,T-p*.73,3.6,S,.644,.967,.027,b,!1),w(Is,T-p*.94,5.66,S,.57,.16,1.38),i(f,Z3,T-p*1.176,5.54,S,.195,.124,1.174,void 0,!1),ln(s,[T-p*1.198,5.39,S],[1,.414,.108],31,.61,[-p*.65,-1,0]));for(let C=0;C<3;C++){let P=2.53+.313*C;M(oe(y-p*1.23,P,S),oe(y-p*1.23,P,S+Wh),.153-.03*C,0,!0,[Xh,_r,cg][C]);for(let I of[.42,4,7.38])M(oe(y-p*1.23,P,S+I),oe(y-p*1.23,P,S+I+.083),.218-.03*C,0,!1,ag)}if(c()<.42){let C=y-p*1.34;o(h,Xh,[oe(C,2.52,S+.6),oe(C,2.79,S+.3),oe(C,6.36,S+.3),oe(C,6.65,S+1),oe(C,6.65,S+6.76),oe(C,6.27,S+7.15),oe(C,2.55,S+7.15)],.118),w(_r,C,4.65,S+.3,.45,.77,.62),i(f,hg,C-p*.233,4.82,S+.3,.018,.032,.273,void 0,!1)}for(let C=0;C<2;C++){let P=[],I=.33+c()*.8;for(let D=0;D<=8;D++)P.push(oe(y-p*(1.46+C*.11),7.74-I*Math.sin(D/8*Math.PI),S+D));o(h,_r,P,.048)}for(let C of[-2,2]){let P=p*6.88,I=v+C,D=c()<.13;M(oe(P,11.59,I),oe(P,9.39,I),.049),w(Is,P,9.39,I,.44,.17,2.77,void 0,!0),i(f,D?5725276:lg,P,9.276,I,.33,.077,2.56,void 0,!1),D||ln(s,[P,9.125,I],[.56,.787,1],26,1.24)}w(Is,p*11.97,7.145,v,2.11,.119,8,void 0,!0),w(10374692,p*10.93,7.23,v,.074,.173,8);for(let C of[7.77,8.3])M(oe(10.91*p,C,S),oe(10.91*p,C,S+8),.058,0,!1,Xd);for(let C=0;C<4;C++)w(12415797,p*10.91,7.78,S+C*2,.063,1.12,.067)}for(let S=0;S<8;S++){let T=ic+4+S*13;i(u,6708826,p*12,-4.4,T,2.12,8.65,2.22)}}for(let p of[126,178]){for(let b of[-1.27,1.27]){i(h,11751201,0,9.34,p+b,25.73,1.174,.47);for(let M of[8.74,9.93])i(h,14383401,0,M,p+b,25.97,.131,.74);for(let M=-12;M<=12;M++)i(h,8861460,M,9.34,p+b,.072,1.06,.69,void 0,!1)}let y=p===126?-7.64:9.06;i(h,5257257,y,10.19,p,3.76,.92,3.56),i(h,14980402,y,8.426,p,2.45,.56,2.66);for(let b of[-1,1])r(h,_r,oe(y+b*.33,8.3,p),oe(y+b*.21,6.81,p),.056),i(f,hg,y+b*.98,8.11,p+1.22,.143,.113,.143,void 0,!1);i(h,Xd,y,6.71,p,.79,.6,.55),i(g,16777215,y,9.38,p+1.67,2.41,.92,.043,void 0,!1)}i(m,16777215,-.32,8.1,180,11.78,1.589,.115);for(let p of[-5,0,5])i(h,_r,p,8.41,179.68,.113,1.94,.077),i(f,lg,p,8.964,180.106,1.2,.055,.095,void 0,!1);return sg(s,t,n,h,f),a(),s.add(t),t}function qd(){let s=[],e=[],t=[],n=new ye;function i(o,a,c,l=20,h=12){let u=new Es(a.map(([x,g,p])=>oe(x,g,p))),d=s.length/3,f=oe(...c),m=new k;for(let x=0;x<=l;x++){let g=x/l,p=u.getPoint(g),y=u.getTangent(g);f.addScaledVector(y,-y.dot(f)).normalize(),m.crossVectors(y,f).normalize();let b=g*(a.length-1),M=Math.min(a.length-2,Math.floor(b)),w=A=>Ye.lerp(a[M][A],a[M+1][A],b-M);n.set(o);for(let A=0;A<h;A++){let S=2*Math.PI*A/h,T=p.clone().addScaledVector(f,w(3)*Math.cos(S)).addScaledVector(m,w(4)*Math.sin(S));s.push(...T.toArray());let _=1-.062*Math.cos(8*S)-.12*Math.sin(g*Math.PI)**8;if(e.push(n.r*_,n.g*_,n.b*_),x>0){let v=d+x*h+A,R=d+x*h+(A+1)%h;t.push(v-h,R-h,v,R-h,R,v)}}}}function r(){let o=new tt;return o.setAttribute("position",new Re(s,3)),o.setAttribute("color",new Re(e,3)),o.setIndex(t),o.computeVertexNormals(),o}return{piece:i,build:r}}var sc=2106152,rc=1118742,fg=4145992,Q3=12894388,dg=12924954;function eM(){let{piece:s,build:e}=qd(),t=[0,1,0];s(sc,[[.199,-.053,.103,.026,.023],[.18,-.028,.067,.037,.027],[.164,-.006,.035,.047,.023],[.165,.002,.021,.045,.016],[.183,.003,.013,.039,.012],[.186,.004,.009,.03,.004]],t),s(fg,[[.2,-.05,.103,.019,.015],[.191,-.027,.073,.032,.022],[.181,-.003,.043,.038,.013],[.187,.005,.027,.031,.006],[.19,.005,.021,.014,.001]],t);for(let n=0;n<4;n++){let i=.033-.021*n,r=.158-i*i*2.7,o=[.0108,.0111,.0101,.0091][n];s(n===0?fg:sc,[[r+.005,i-.009,.036,o,o],[r+.022,i,.022,o,o*1.1],[r+.025,i,0,o,o],[r+.014,i+.001,-.019,o,o],[r-.004,i+.002,-.023,o,o*.92],[r-.016,i+.003,-.014,o*.78,o*.81],[r-.016,i+.003,-.01,.003,.002]],t,21),s(rc,[[r+.02,i,.025,o*.68,o*.57],[r+.028,i,.019,o*.92,o*.77],[r+.031,i,.01,o*.78,o*.48],[r+.031,i,.005,o*.32,.001]],t,8)}s(sc,[[.169,-.016,.055,.023,.02],[.146,-.004,.03,.019,.016],[.142,.014,.016,.014,.015],[.141,.037,.006,.013,.012],[.141,.053,-.003,.011,.011],[.141,.057,-.003,.004,.002]],[1,0,0]);for(let n=0;n<2;n++){let i=n?1:-1;s(n?dg:Q3,[[.207,-.043+i*.021,.094,.002,.002],[.207,-.022+i*.028,.065,.0028,.0028],[.19,.002+i*.034,.043,.0022,.0022],[.19,.009+i*.033,.025,.001,.001]],t,14,6)}for(let[n,i]of[sc,rc,dg,rc].entries()){let r=.091+n*.0095;s(i,[[.2,-.05,r,.036,.032],[.201,-.054,r+.004,.038,.035],[.203,-.056,r+.011,.037,.033]],[1,0,0],4)}return e()}function tM(){let{piece:s,build:e}=qd(),t=[];for(let n=0;n<=22;n++){let i=n/22,r=.036+.031*i+.005*Math.sin(i*54)+.002*Math.cos(i*103);t.push([0,i,0,r,r*.9])}return s(1579553,t,[1,0,0],55,18),e()}function pg(s,e){let t=eM(),n=tM(),i=new Ue({name:"Stitched driving gloves",vertexColors:!0,roughness:.83,metalness:.022,emissive:526344,side:gt}),r=oe(0,1,0),o=[];for(let c of[-1,1]){let l=new We(t,i);l.scale.x=c;let h=c*.195;l.rotation.z=h,s.add(l);let u=oe(.204,-.056,.12),d=new We(n,i);e.add(d),o.push({glove:l,forearm:d,wrist:u,elbow:oe(.367+c*.232,.523,.136)})}let a=new k;return c=>{s.updateMatrix();for(let{glove:l,forearm:h,wrist:u,elbow:d}of o)l.visible=h.visible=c,c&&(l.updateMatrix(),h.position.copy(u).applyMatrix4(l.matrix).applyMatrix4(s.matrix),a.subVectors(d,h.position),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(r,a.normalize()))}}function nM(){let{piece:s,build:e}=qd(),t=[1,0,0];s(sc,[[0,.357,.15,.071,.055],[0,.418,.147,.143,.099],[0,.582,.168,.149,.119],[0,.767,.231,.179,.129],[0,.816,.259,.193,.112],[0,.86,.26,.125,.089],[0,.882,.26,.031,.044]],t,26,18);for(let n of[-1,1]){let i=n*.161,r=n*.092;s(rc,[[i*.71,.84,.247,.054,.053],[i,.802,.231,.082,.082],[n*.195,.714,.192,.069,.064],[n*.216,.602,.147,.062,.068],[n*.232,.523,.136,.064,.056],[n*.235,.493,.132,.022,.025]],t,18,13),s(8726551,[[r,.463,.088,.022,.011],[r*.81,.619,.051,.025,.012],[r,.764,.105,.026,.011],[r,.854,.169,.026,.013],[r,.87,.26,.025,.012],[r,.842,.362,.022,.014]],t,18,9),s(11248263,[[i,.831,.18,.011,.008],[n*.217,.819,.213,.012,.01],[n*.24,.724,.146,.011,.009],[n*.26,.61,.117,.008,.008]],[0,0,1],12,8)}return s(rc,[[0,.817,.258,.074,.067],[0,.849,.252,.084,.079],[0,.945,.237,.073,.071]],t),e()}function iM(){let s=[],e=[],t=[],n=[],i=[[-.143,.064,.114,.04],[-.137,.089,.152,.08],[-.128,.106,.165,.102],[-.119,.113,.17,.116],[-.092,.126,.174,.125],[-.061,.131,.166,.137],[-.044,.132,.159,.145],[-.033,.132,.157,.148],[.006,.133,.153,.152],[.048,.13,.141,.143],[.059,.126,.136,.14],[.065,.123,.127,.139],[.088,.112,.111,.13],[.115,.093,.086,.101],[.138,.068,.061,.072],[.149,.046,.036,.045],[.155,.012,.01,.017],[.156,2e-4,2e-4,2e-4]],r=72,o=new ye;for(let d=0;d<i.length-1;d++)for(let f=0;f<r;f++){let m=(f+.5-r/2)*2*Math.PI/r,x=Math.abs(m)<1.44,g=d>=6&&d<=9&&x,p=x&&(d===6||d===9||Math.abs(m)>1.306&&g),y=d===2||d===10,b=d===4&&Math.abs(m)<.4||d===11&&Math.abs(Math.abs(m)-.61)<.095,M=Math.abs(m)>.61&&Math.abs(m)<.887&&d>10,w=p||b||d===0?1053463:g?1515818:y?12990489:M?3159610:15392714,A=s.length/3;for(let[S,T]of[[f,d],[f+1,d],[f+1,d+1],[f,d+1]]){let[_,v,R,E]=i[T],C=(S-r/2)*2*Math.PI/r,P=Math.cos(C),I=g?1.022:1;s.push(v*Math.sin(C)*I,_,-P*(P>0?R:E)*I),o.set(w),e.push(o.r,o.g,o.b),n.push(g?1:0)}t.push(A,A+2,A+1,A,A+3,A+2)}let a=new tt;a.setAttribute("position",new Re(s,3)),a.setAttribute("color",new Re(e,3)),a.setAttribute("visor",new Re(n,1)),a.setIndex(t),a.computeVertexNormals();let c=a.attributes.position,l=a.attributes.normal,h=new Map,u=[];for(let d=0;d<c.count;d++){let f=[c.getX(d),c.getY(d),c.getZ(d)].map(m=>Math.round(m*1e4)).join();u.push(f),h.has(f)||h.set(f,new k),h.get(f).add(new k().fromBufferAttribute(l,d))}for(let d of h.values())d.normalize();for(let d=0;d<u.length;d++){let f=h.get(u[d]);l.setXYZ(d,f.x,f.y,f.z)}return a}function mg(s){let e=new rt;e.name="Pilot",e.position.x=.3668;let t=new Ue({name:"Harness and suit",vertexColors:!0,side:gt,roughness:.87}),n=new Ue({name:"Enamel and visor",vertexColors:!0,roughness:.24,metalness:.14,envMapIntensity:.41});n.onBeforeCompile=o=>{o.vertexShader=`attribute float visor;varying float reflective;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
reflective=visor;`),o.fragmentShader=`varying float reflective;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.29,.123,reflective);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.117,.79,reflective);")};let i=new We(iM(),n);i.name="Full-face helmet";let r=new We(nM(),t);return r.receiveShadow=i.receiveShadow=!0,e.add(r,i),s.add(e),(o,a)=>{e.visible=!a;let c=Ye.clamp(o.lateralAccel/18,-1,1),l=Ye.clamp(o.accel/15,-1,1);i.position.set(c*.014,1.043,.247+.008*l),i.rotation.set(.046+l*.035,.16*c-.68*o.slip,-.088*c,"YXZ")}}function sM(s){let e=document.createElement("canvas");e.width=896,e.height=224;let t=e.getContext("2d"),n=new Xt(e);n.colorSpace=pt,n.anisotropy=4;let i=new We(new Tt(.278,.0695),new ut({name:"Fluorescent digital cluster",map:n,color:new ye(1.34,1.43,1.46)}));i.position.set(.3668,.795,-.534),i.rotation.x=-.19,s.add(i);let r="#60ffdf",o="#0f2725",a="#ff612c",c=[63,6,91,79,102,109,125,7,127,111];function l(u,d,f){let m=c[f]||0;t.save(),t.translate(u,d),t.transform(1,0,-.079,1,0,0);for(let[x,[g,p,y]]of[[4,0,0],[63,4,1],[63,72,1],[4,135,0],[0,72,1],[0,4,1],[4,67,0]].entries())t.save(),t.translate(g,p),y&&t.rotate(Math.PI/2),t.fillStyle=m&1<<x?r:o,t.beginPath(),t.moveTo(0,0),t.lineTo(7,-7),t.lineTo(50,-7),t.lineTo(57,0),t.lineTo(50,7),t.lineTo(7,7),t.closePath(),t.fill(),t.restore();t.restore()}let h="";return(u,d)=>{if(i.visible=d,!d)return;let f=Math.round(u.speed*3.6),m=Math.round(u.rpm/200),x=[f,m,u.gear,Math.round(u.boost*12)].join("/");if(h!==x){h=x,t.fillStyle="#060c0c",t.fillRect(0,0,896,224),t.textAlign="left",t.fillStyle=r,t.font="bold 22px Arial",t.fillText("\xD71000 r/min",24,38);for(let g=0;g<=40;g++){let p=28+g*6.6,y=14+75*Math.pow(g/40,1.7);t.fillStyle=g<=m?g<33?r:a:o,t.fillRect(p,157-y,5,y),g%5===0&&(t.fillStyle=g<33?r:a,t.fillText(g/5,p-4,188),t.fillRect(p,145-y,6,7))}l(337,39,f>=100?Math.floor(f/100):-1),l(420,39,f>=10?Math.floor(f/10)%10:-1),l(503,39,f%10),t.fillStyle=r,t.font="bold 22px Arial",t.fillText("km/h",494,205),t.fillStyle=m>34?a:"#e0eee3",t.font="bold 87px monospace",t.fillText(u.gear<0?"R":u.gear,632,128),t.font="bold 19px Arial",t.fillText("N\u2082O",638,196);for(let g=0;g<12;g++)t.fillStyle=g/12<u.boost?r:o,t.fillRect(638+g*17,146,14,20);n.needsUpdate=!0}}}var ls={low:.069,range:1.505,rate:5.62,axes:[-.059,.538]};function rM(s){let e=new rt;e.name="Windshield linkage";let t=new Ue({name:"Wiper blade",color:1382688,roughness:.56,metalness:.27}),n=new sn(1,1,1),i=[];for(let h of ls.axes)for(let[u,d,f,m]of[[0,.363,.011,.017],[.12,.37,.008,.007],[.37,.632,.008,.007]]){let x=new We(n,t);e.add(x),i.push({pivot:h,from:u,to:d,width:f,offset:m,blade:x})}s.add(e);let r=oe(0,0,0),o=oe(0,0,0),a=oe(0,0,0),c=oe(1,0,0);function l(h,u,d,f,m){let x=u-Math.cos(f)*d,g=d*Math.sin(f);return h.set(x,.865+g*.5+m,-.778+g*.866+.193*x*x-m*.45)}return(h,u)=>{if(e.visible=u,!u)return;let d=ls.low+.5*ls.range*(1-Math.cos(h));for(let{pivot:f,from:m,to:x,width:g,offset:p,blade:y}of i)l(r,f,m,d,p),l(o,f,x,d,p),a.subVectors(o,r),y.position.lerpVectors(r,o,.5),y.scale.set(a.length()+.005,g,g),y.quaternion.setFromUnitVectors(c,a.normalize())}}function gg(s,e,t){let n=e.getObjectByName("SteeringWheel"),i=new rt;i.name="Steering hub",n.getWorldPosition(i.position),n.getWorldQuaternion(i.quaternion),s.add(i),i.attach(n);let r=i.quaternion.clone(),o=pg(i,s),a=mg(s),c=sM(s),l=rM(s),h=new We(new sn(.016,.029,.027),new Ue({name:"Centre marker",color:16296244,roughness:.69,emissive:4334596}));h.position.set(0,.158,-.003),i.add(h);let u=oe(0,0,1),d=new St,f=0;return(m,x,g,p)=>{f=Ye.damp(f,1.16*Math.tanh(m.steerAngle*3.8),19,x),i.quaternion.copy(r).multiply(d.setFromAxisAngle(u,f)),t.visible=!g,o(!0),a(m,g),c(m,g),l(p.wipePhase,p.rain>.025)}}var xg=`
  uniform mat4 clipToCabin;
  uniform vec3 driverEye;
  uniform vec2 windshield;
  vec3 beadNoise(vec2 cell){
    vec3 p=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.xxy+p.yzz)*p.zyx);
  }
  float residual(vec2 p,float x){
    vec2 d=p-vec2(x,0.);
    float rad=length(d);
    if(rad>.634||rad<.119)return 1.;
    float angle=atan(d.y,-d.x);
    float fraction=(angle-${ls.low})/${ls.range};
    if(fraction>1.||fraction<0.)return 1.;
    float phase=acos(clamp(1.-2.*fraction,-1.,1.));
    float t=windshield.y;
    float elapsed=min(mod(t-phase,6.2831853),mod(t+phase,6.2831853));
    return .032+.968*smoothstep(0.,4.45,elapsed);
  }
  vec3 lenses(vec2 coord,float seconds,float density){
    vec2 id=floor(coord);
    vec3 seed=beadNoise(id);
    float age=fract(seconds*.19+seed.z);
    vec2 offset=fract(coord)-.5-(seed.xy-.5)*.64;
    offset.y+=.085*age*age;
    offset.y*=.81;
    float size=.057+.082*seed.y;
    float d=length(offset)/size;
    float alive=smoothstep(.01,.19,age)*(1.-smoothstep(.77,1.,age));
    float bevel=max(fwidth(d)*.72,.079);
    float coverage=(1.-smoothstep(1.-bevel,1.+bevel,d))*alive;
    coverage*=smoothstep(seed.x-.035,seed.x+.085,density);
    return vec3(coverage*offset/size,coverage);
  }
  vec3 wetWindshield(vec3 color,vec2 uv,float z){
    vec4 v=clipToCabin*vec4(uv*2.-1.,1.,1.);
    vec3 ray=normalize(v.xyz/v.w-driverEye);
    float f=.5*ray.z-.866*ray.y;
    if(f>-.045||z<.39)return color;
    float t=(.866*(driverEye.y-.865)-.5*(driverEye.z+.778))/f;
    float x=driverEye.x+ray.x*t;
    t+=.097*x*x/f;
    vec3 hit=driverEye+t*ray;
    vec2 p=vec2(hit.x,2.*(hit.y-.865));
    if(p.y<0.||p.y>.695||abs(p.x)>.713-.24*p.y||t<0.)return color;
    float density=windshield.x*min(residual(p,${ls.axes[0]}),residual(p,${ls.axes[1]}));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`;var oc=["\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0430\u0441","\u041D\u043E\u0447\u043D\u043E\u0439 \u043B\u0438\u0432\u0435\u043D\u044C","\u0421\u0438\u043D\u0438\u0435 \u0441\u0443\u043C\u0435\u0440\u043A\u0438"],Li=class{constructor(e=0){this.index=e%oc.length,this.rain=+(this.index===1),this.night=this.index===1?1:this.index===2?.8:0,this.day=this.index===1?.046:this.index===2?.22:1,this.sun=this.index===0?1:0,this.electric=this.index===1?1.23:this.index===2?1:.32,this.shelter=0,this.wetness=.81,this.uniform={value:new Fe},this.change=0,this.wipePhase=0,this.glassWet=0,this.update({x:0,z:186},0)}get name(){return oc[this.index]}next(){this.index=(this.index+1)%oc.length,this.change=2.5}update(e,t){let n=this.index,i=this.change?1-Math.exp(-t*3.35):1,r=(o,a)=>o+(a-o)*i;this.night=r(this.night,n===1?1:n===2?.8:0),this.rain=r(this.rain,n===1?1:0),this.sun=r(this.sun,n===0?1:0),this.electric=r(this.electric,n===1?1.23:n===2?1:.32),this.day=r(this.day,n===1?.046:n===2?.22:1),this.wetness=r(this.wetness,n===1?1:n===2?.64:.81),this.shelter=cs(e.x,e.z),this.glassWet=Ye.damp(this.glassWet,this.rain*(1-this.shelter),1.3,t),this.rain>.025?this.wipePhase=(this.wipePhase+t*ls.rate)%(2*Math.PI):this.wipePhase=0,this.change=Math.max(0,this.change-t),this.uniform.value.set(this.night,this.rain,this.wetness,this.sun)}};var oM=gr.slice(1).reduce((s,e,t)=>s+"+"+(e-gr[t]).toFixed(1)+"*step("+((e+gr[t])*.5-22).toFixed(1)+",v)",(gr[0]-22).toFixed(1));function aM(s){let e=[],t=[],n=[];for(let r=0;r<=s.points.length;r++){let o=r*s.step;for(let c of[-1,1]){let l=c*(Cn+.08),h=s.at(o,l);e.push(h.x,-h.z,0),t.push(l,o)}let a=2*r;r&&n.push(a-2,a-1,a,a,a-1,a+1)}let i=new tt;return i.setAttribute("position",new Re(e,3)),i.setAttribute("uv",new Re(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function vg(s,e,t,n=new Li,i=null){let r=new yr(aM(e),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.001});r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r.renderOrder=-1;let o=r.onBeforeRender,a={value:1};r.onBeforeRender=function(g,p,y){let b=y.projectionMatrix.elements;a.value=.5*Math.abs(b[5]);let M=b[8],w=b[9];b[8]=b[9]=0;try{o.call(this,g,p,y)}finally{b[8]=M,b[9]=w}};let c=r.getRenderTarget();c.texture.generateMipmaps=!0,c.texture.minFilter=At;let{textureMatrix:l,tDiffuse:h}=r.material.uniforms,u=new Fe,d=new Fe,f=new de,m={value:0},x={value:0};r.material=new Ue({map:t.asphalt,normalMap:t.normal,normalScale:new de(.37,.37),roughnessMap:t.roughness,roughness:.62,envMapIntensity:.12});for(let g of[t.asphalt,t.roughness,t.normal])g.repeat.setScalar(1/5.1);return r.material.onBeforeCompile=g=>{Object.assign(g.uniforms,{textureMatrix:l,mirrorTex:h,oldTar:{value:t.cracks},pose:{value:u},brake:m,clock:x,focalScale:a,climate:n.uniform,plumeShadow:{value:i?.shadow.texture??null},mistOrigin:i?.uniforms.mistOrigin??{value:new k},mistActive:i?.uniforms.mistActive??{value:!1},partnerPose:{value:d},partnerState:{value:f}}),g.vertexShader=`
      uniform mat4 textureMatrix;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
    `+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projMirror = textureMatrix * vec4(position,1.);
      lane = uv;
      roadXZ = vec2(position.x,-position.y);
    `),g.fragmentShader=`
      uniform sampler2D mirrorTex;
      uniform sampler2D oldTar,plumeShadow;
      uniform bool mistActive;
      uniform vec3 mistOrigin;
      uniform vec4 pose;
      uniform vec4 partnerPose;
      uniform vec2 partnerState;
      uniform float brake,clock,focalScale;
      uniform vec4 climate;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
      float sunThroughSmoke(){
        if(!mistActive||climate.w<.001)return 1.;
        vec2 uv=(roadXZ-mistOrigin.xz+vec2(16.,0.))/48.;
        vec2 d=.5-abs(uv-.5);
        float edge=min(d.x,d.y);
        if(edge<=0.)return 1.;
        float tau=textureLod(plumeShadow,uv,0.).r*(255./48.);
        return mix(1.,exp(-tau),smoothstep(0.,.048,edge));
      }
      float stripe(float d, float width, float pixel) {
        // Difference of two integrated edges. In the distance a narrow
        // marking loses contrast in proportion to its projected area.
        return smoothstep(-pixel,pixel,d+width)-smoothstep(-pixel,pixel,d-width);
      }
      float repeatPaint(float s,float pitch,float halfWidth,float pixel){
        float d=mod(s+pitch*.5,pitch)-pitch*.5;
        float c=stripe(d,halfWidth,pixel);
        return mix(c,2.*halfWidth/pitch,smoothstep(.18,.4,pixel/pitch));
      }
      float directionArrow(float v,float across,float px,float pv){
        float along=v-(${oM});
        float stem=stripe(across,.163,px)*stripe(along+.28,2.39,pv);
        float delta=along+across*2.06;
        float head=stripe(delta-2.142,.613,pv+2.06*px)*stripe(across,.924,px);
        return max(head,stem)*(1.-smoothstep(.58,2.,pv));
      }
      vec3 footprint(vec3 lit,vec4 frame,float stopping){
        vec2 delta=roadXZ-frame.xy;
        vec2 local=vec2(dot(delta,frame.zw),dot(delta,vec2(-frame.w,frame.z)));
        float d=length(vec2(max(abs(local.x)-.53,0.),max(abs(local.y)-1.32,0.)));
        vec2 patchOffset=vec2((abs(local.x)-.7103)*.87,abs(local.y+.031)-1.1945);
        float contact=smoothstep(.08,.267,length(patchOffset));
        lit*=(.128+.872*smoothstep(.07,.77,d))*(.042+.958*contact);
        vec2 rear=vec2((abs(local.x)-.5)*1.7,(local.y-2.3)*.68);
        lit+=vec3(.156,.001,.0003)*exp(-dot(rear,rear)*1.8)*(.45+stopping);
        return lit;
      }
      // Intersect the lamp-to-asphalt segment with the other car's lower
      // body in local coordinates. Rays passing under the sill remain lit.
      float beamVisibility(vec3 lamp){
        if(partnerState.x<.5)return 1.;
        vec3 origin=cameraPosition+transpose(mat3(viewMatrix))*lamp;
        vec2 a=origin.xz-pose.xy,b=origin.xz-partnerPose.xy;
        vec4 frame=dot(a,a)<dot(b,b)?partnerPose:pose;
        vec2 ref=origin.xz-frame.xy;
        vec3 d=vec3(roadXZ.x-origin.x,-origin.y,roadXZ.y-origin.z);
        mat2 turn=mat2(frame.z,-frame.w,frame.w,frame.z);
        vec2 start=turn*ref;
        vec3 p=vec3(start.x,origin.y-.54,start.y);
        d.xz=turn*d.xz;
        vec3 inv=(2.*step(vec3(0.),d)-1.)/max(abs(d),vec3(.00001));
        vec3 extent=vec3(.838,.392,2.03);
        vec3 A=(-extent-p)*inv,B=(extent-p)*inv;
        vec3 lo=min(A,B),hi=max(A,B);
        float enter=max(0.,max(max(lo.x,lo.y),lo.z));
        float leave=min(1.,min(min(hi.x,hi.y),hi.z));
        return 1.-.98*smoothstep(.0,.245,(leave-enter)*length(d));
      }
      vec3 scatter(vec2 p){
        vec3 j=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        j+=dot(j,j.yzx+33.33);
        return fract((j.xxy+j.yzz)*j.zyx);
      }
      // A tapered travelling ring, zero at the cell boundary. Two independent
      // sets of impacts avoid lockstep repeated circles when standing still.
      vec2 ring(vec2 p,float t){
        vec3 seed=scatter(floor(p));
        vec2 d=fract(p)-.5-(seed.xy-.5)*.33;
        float age=fract(t+seed.z);
        float radius=length(d);
        float dh=radius-age*.316;
        float wave=cos(dh*119.)*exp(-abs(dh)*32.)*(1.-age);
        return d/max(.001,radius)*wave*smoothstep(0.,.095,age);
      }
    `+g.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float v=lane.y;
      float x=abs(lane.x);
      float pixel=max(.002,fwidth(lane.x)*.67);
      float gauge=max(.004,fwidth(v)*.66);
      float closeRange=1.-smoothstep(.11,.62,gauge);
      vec3 cracked = texture2D(oldTar,roadXZ*.112).rgb;
      float wear = texture2D(map,roadXZ*vec2(.07,.13)).g;
      float big = texture2D(oldTar, roadXZ*.031).g;
      float grit = texture2D(roughnessMap,vRoughnessMapUv).g;
      float shed=(1.-smoothstep(${Rt.hall.side-1},${Rt.hall.side},abs(roadXZ.x)))*
        smoothstep(${Rt.hall.lo}.,${Rt.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${Rt.hall.hi-3}.,${Rt.hall.hi}.,roadXZ.y));
      float rain=climate.y*(1.-shed);
      float damp=climate.z-.113*shed;
      float rut=abs(mod(lane.x+2.95,5.9)-2.95);
      float wornTracks=1.-smoothstep(.086,.36,abs(rut-.78));
      // Long aggregate changes and wheel-polished bands change how a film
      // of water catches the light. Keep the shape fixed in road space.
      float polish=texture2D(oldTar,vec2(lane.x*.079,v*.011)).g;
      float pathPressure=smoothstep(.047,.178,polish);
      float dampStrip=smoothstep(.17,.64,abs(rut-.767))-.41;
      float patchU=lane.x+.27*sin(v*.073)+.086*sin(v*.339);
      float lanePatch=repeatPaint(patchU-1.83,7.59,1.11,pixel);
      float laneLength=repeatPaint(v+2.37*lane.x,81.4,4.05,gauge+pixel*2.37);
      float asphaltPatch=lanePatch*laneLength*closeRange;
      float repaired=sin(v*.39+lane.x*.9)*.15+.043*sin(3.32*v-lane.x)+.096*(cracked.g-.15);
      float tarCoat=repeatPaint(patchU+repaired-2.92,7.59,.031,pixel+.086*gauge);
      tarCoat*=smoothstep(.061,.135,polish)*(1.-smoothstep(.05,.31,gauge));
      float tide=texture2D(oldTar,roadXZ*vec2(.046,.037)+.219).b;
      float basin=wear*.32+big*1.15+tide*.62-cracked.r*.48+.024*wornTracks
        +.045*(pathPressure-.5)-.027*asphaltPatch-.022*dampStrip;
      float flood=basin+(damp-.81)*.38;
      float lip=.037+min(.068,fwidth(flood)*.63);
      float water=smoothstep(.227-lip,.227+lip,flood);
      vec2 splash=vec2(0.);
      if(rain>.005){
        vec2 impacts=ring(roadXZ*1.78,clock*1.43)+ring(roadXZ.yx*2.21+.27,clock*1.89).yx;
        splash=rain*impacts*(1.-smoothstep(6.,26.,length(vViewPosition)));
      }
      // Three lanes, ribbed shoulder, broken enamel, expansion strips.
      float dash=repeatPaint(v-.05,11.,2.05,gauge);
      float paint=max(stripe(x-8.82,.095,pixel),stripe(x-2.95,.084,pixel)*dash);
      float guide=directionArrow(v,rut,pixel,gauge)*(1.-smoothstep(7.11,8.,x));
      float eye=repeatPaint(v-3.22,22.,.066,gauge)*stripe(x-2.95,.061,pixel)*closeRange;
      float baseEye=repeatPaint(v-3.22,22.,.103,gauge)*stripe(x-2.95,.092,pixel)*closeRange;
      // Old timing paint has been ground into the aggregate by launches.
      float front=stripe(v-2.68,.168,gauge);
      float boxEdge=stripe(rut-1.25,.061,pixel)*(1.-smoothstep(1.35,1.44,abs(v-.85)));
      float boxTop=stripe(v-2.22,.061,gauge)*(1.-smoothstep(1.23,1.28,rut));
      paint=max(paint,max(max(boxEdge,boxTop),front)*(1.-smoothstep(8.55,8.64,x)));
      float border = stripe(x-9.22,.065,pixel);
      float rumble=stripe(x-9.84,.51,pixel)*repeatPaint(v+.75,3.,.75,gauge);
      float join=repeatPaint(v-17.5,49.,.048,gauge);
      float steelEdge=repeatPaint(v-17.5,49.,.131,gauge)-repeatPaint(v-17.5,49.,.073,gauge);
      float groove = .96*wornTracks;
      float arc = .9*sin(v*.091)+2.65*sin(v*.035);
      float rubber=stripe(abs(lane.x-arc)-.715,.095,pixel+.056);
      float driftDistance=length((roadXZ-vec2(1.53,151.83))*vec2(1.,.87));
      float scuff=stripe(abs(driftDistance-5.47)-.71,.113,.045+pixel)*
        smoothstep(.01,.17,big+wear*.74)*(1.-smoothstep(.06,.31,gauge));
      // Bolted slot drains with inset metal frames along the shoulder.
      float drainZ=mod(v+sign(lane.x)*3.33,18.72)-9.36;
      vec2 channel=abs(vec2(x-9.52,drainZ));
      float rim=stripe(channel.x,.247,pixel)*stripe(channel.y,.583,gauge);
      float inset=stripe(channel.x,.206,pixel)*stripe(channel.y,.544,gauge);
      float slots=stripe(mod(drainZ+.045,.09)-.045,.029,min(.041,gauge))*
        (1.-stripe(channel.x,.019,pixel))*(1.-smoothstep(.025,.082,gauge));
      float bolt=(1.-smoothstep(.013,.021+pixel,length(channel-vec2(.224,.557))))*closeRange;
      diffuseColor.rgb *= (.225 + min(1.,cracked.r*4.)*.38 + big*.3)
        *(1.16-.31*damp-.29*water)
        *(1.-.3*groove-.46*rubber*smoothstep(.1,.65,sin(v*.063)))*(1.-.39*scuff)
        *(1.-.28*asphaltPatch-.45*tarCoat)*(.91+.17*pathPressure);
      float chips = smoothstep(.015,.18,cracked.g+diffuseColor.g*.54);
      paint=max(paint,guide*(.45+.54*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.65,.62),paint*(.26+.74*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.31,.04),border*chips);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.057,.016),rumble*.8*chips);
      diffuseColor.rgb*=1.-.64*join;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.112,.124,.134),steelEdge*.89);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.052,.051,.049),baseEye);
      vec3 grate=mix(vec3(.142,.101,.073),vec3(.048,.054,.067),grit)+vec3(.18)*bolt;
      diffuseColor.rgb=mix(diffuseColor.rgb,grate,rim)*(1.-.94*inset*slots);
      // Water runs into the expansion seal and into low ground by the curb.
      water=max(water,join*.82)*(1.-rim);
      float curbAO = 1.-.84*smoothstep(9.48,10.54,x);
      diffuseColor.rgb *= curbAO;
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=clamp(.605+1.58*(grit-.925)-.121*damp-.291*water+paint*.19
        +.091*asphaltPatch-.117*tarCoat+(1.-water)*(.053*dampStrip-.038*pathPressure),.177,.89);
      roughnessFactor=mix(roughnessFactor,.331,steelEdge);
      roughnessFactor=mix(roughnessFactor,.316+.54*inset*slots,rim);
    `).replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      metalnessFactor+=max(.66*rim*(1.-slots*inset),.67*steelEdge);
    `).replace("#include <normal_fragment_maps>",`
      vec3 roadPlanar=normal;
      #include <normal_fragment_maps>
      vec3 disturbance=mat3(viewMatrix)*vec3(splash.x,0.,splash.y);
      normal=normalize(mix(normal,roadPlanar,max(water*.89,.61*steelEdge))+disturbance*.068);
      // The GGX distribution uses roughness squared. Integrate the normal
      // field within one fragment before evaluating reflected sun and bulbs.
      vec3 gradH=dFdx(normal),gradV=dFdy(normal);
      float variance=dot(gradH,gradH)+dot(gradV,gradV);
      roughnessFactor=sqrt(sqrt(pow4(roughnessFactor)+min(.016,.16*variance)));
    `).replace("#include <opaque_fragment>",`
      vec2 q = projMirror.xy/projMirror.w;
      float grazing = 1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      vec2 grain = texture2D(normalMap,vNormalMapUv).rg-.5;
      vec2 waves = texture2D(normalMap,roadXZ*.083).rg-.5;
      float distanceFade=1.-.81*smoothstep(6.,41.,length(vViewPosition));
      vec2 wobble=(grain*.047+waves*.023)*vec2(.39,1.)*(1.-water*.78)*distanceFade;
      wobble+=splash*vec2(.003,.006);
      vec2 texel=1./vec2(textureSize(mirrorTex,0));
      vec2 lookup=q+wobble;
      vec2 dx=dFdx(lookup)/texel,dy=dFdy(lookup)/texel;
      float footprintMip=.5*log2(max(1.,.32*max(dot(dx,dx),dot(dy,dy))));
      // A rough puddle scatters a given angular width even when the render
      // target doubles in height. Retain a 1.34-level floor for small mirrors.
      float angular=clamp(log2(focalScale/(texel.y*346.)),0.,2.17);
      float blur=clamp(max(roughnessFactor*5.57+.32+angular,footprintMip),1.34+angular,3.9+angular);
      vec2 elongate=vec2(0.,texel.y*exp2(blur)*.86);
      vec3 reflected=.48*textureLod(mirrorTex,lookup,blur).rgb+
        .26*(textureLod(mirrorTex,lookup-elongate,blur).rgb+textureLod(mirrorTex,lookup+elongate,blur).rgb);
      reflected/=1.+.115*max(max(reflected.r,reflected.g),reflected.b);
      float fresnel = .049+.87*pow(grazing,3.64);
      float gloss = clamp((.16+.255*damp+water*.51)*(1.-paint*.37),.1,.98)*(1.-.935*slots*inset);
      outgoingLight = mix(outgoingLight,reflected*curbAO,fresnel*gloss);
      // Recessed studs return more incident light at night. No additional
      // subpixel geometry or unfiltered self-illuminated fragment.
      outgoingLight+=vec3(.73,.705,.546)*eye*(.24+.63*climate.x);
      // The sprung body casts a diffuse footprint and four tight contacts.
      outgoingLight=footprint(outgoingLight,pose,brake);
      if(partnerState.x>.5)outgoingLight=footprint(outgoingLight,partnerPose,partnerState.y);
      #include <opaque_fragment>
    `)},s.add(r),{road:r,mirror:c,update(g,p,y=0,b){if(x.value=y,u.set(g.x,g.z,Math.cos(g.heading),-Math.sin(g.heading)),m.value=Pi(g,p),f.x=b?.active?1:0,b?.active){let M=b.car;d.set(M.x,M.z,Math.cos(M.heading),-Math.sin(M.heading)),f.y=Pi(M,b.input)}}}}var bg=`
  vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);
  vec3 rX=cross(sY,normal),rY=cross(normal,sX);
  float detS=dot(sX,rX);
  vec3 slope=sign(detS)*(dFdx(heightS)*rX+dFdy(heightS)*rY);
  normal=normalize(normal-clamp(slope/max(abs(detS),.000001),vec3(-.21),vec3(.21)));
`,cM=`
  vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 size=vec2(abs(normal.x)>.55?sizes.z:sizes.x,abs(normal.y)>.55?sizes.z:sizes.y);
  vec2 pitch=vec2(4.,1.)*panelScale;
  vec2 sheet=size*uv/pitch;
  float saltSeed=fract(dot(instanceMatrix[3].xyz,vec3(.355,.177,.268)));
  saltSurface=vec4(sheet+vec2(saltSeed,0.),saltSeed,uv.y);
`,lM=`
  vec2 span=saltSurface.xy;
  vec2 part=fract(span);
  vec2 tiled=vec2(span.x,bandStart+.014+.222*part.y);
  vec2 derivative=vec2(1.,.222);
  vec3 grain=textureGrad(saltSheet,tiled,dFdx(span)*derivative,dFdy(span)*derivative).rgb;
  vec2 gap=min(part,1.-part)*vec2(4.,1.);
  vec2 aa=max(vec2(.0001),fwidth(span)*vec2(4.,1.));
  vec2 joint=(1.-smoothstep(vec2(.002),.011+aa,gap))*(1.-smoothstep(.006,.058,aa));
  float seam=max(joint.x,joint.y);
  float broad=smoothstep(.05,.74,saltSurface.w);
  float saltMask=1.-smoothstep(.036,.21,max(aa.x,aa.y));
  float rust=smoothstep(.018,.14,grain.r-grain.b);
  vec3 hue=grain*recovery;
  vec3 modulation=mix(vec3(1.),clamp(hue,vec3(.16),vec3(1.68)),saltMask);
  diffuseColor.rgb*=modulation*(.86+.2*saltSurface.z)*(.82+.18*broad);
  diffuseColor.rgb*=1.-.43*seam;
  float heightS=(grain.g*.005-seam*.002)*saltMask;
`;function ti(s,e,t){if(s.userData.structural=!0,!e)return s;let[n,i,r]=[[.75,1.6,[2.18,2.33,2.59]],[.25,.94,[9.7,4.45,3.89]],[0,.72,[2.04,11.5,21.5]]][t];return s.customProgramCacheKey=()=>"viaduct-cladding-v1",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{saltSheet:{value:e},bandStart:{value:n},panelScale:{value:i},recovery:{value:r}}),o.vertexShader=`varying vec4 saltSurface; uniform float panelScale;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+cM),o.fragmentShader=`varying vec4 saltSurface; uniform sampler2D saltSheet; uniform vec3 recovery; uniform float bandStart;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+lM).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+saltMask*(.13*rust-.058*grain.g),.37,.95);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bg)},s}function yg(s,e,t,n){if(!e)return s;let i=t/n;return s.customProgramCacheKey=()=>"jersey-wall-v1",s.onBeforeCompile=r=>{r.uniforms.saltSheet={value:e},r.uniforms.panelPitch={value:i},r.vertexShader=`varying vec2 concreteMeters;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
concreteMeters=vec2(uv.x*3.,position.y);`),r.fragmentShader=`uniform sampler2D saltSheet; uniform float panelPitch; varying vec2 concreteMeters;
`+r.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float course=concreteMeters.x/panelPitch;
        float edge=abs(fract(course+.5)-.5)*panelPitch;
        float thick=max(.001,fwidth(concreteMeters.x));
        float level=concreteMeters.y;
        float ypx=max(.001,fwidth(level));
        float nearPanel=1.-smoothstep(.11,.64,thick);
        float seam=(1.-smoothstep(.004,.024+thick,edge))*(1.-smoothstep(.028,.15,thick));
        float p=fract(sin(floor(course)*41.69)*3456.714);
        vec2 sw=vec2(course,.515+.214*clamp((level+.05)/.83,.0,1.));
        vec3 old=textureGrad(saltSheet,sw+vec2(.66*p,0.),dFdx(sw),dFdy(sw)).rgb;
        float modulation=mix(.52,1.25,p);
        vec3 scar=mix(vec3(.19),old,nearPanel*min(1.,modulation));
        float darkToe=1.-smoothstep(.036,.197,level);
        float drip=exp(-edge*4.7)*(.55+.45*p)*smoothstep(.17,.75,level);
        float line=(1.-smoothstep(.023,.028+ypx,abs(level-.526)))*(1.-smoothstep(.045,.13,ypx));
        vec3 stone=mix(diffuseColor.rgb,scar*vec3(.87,.84,.8),.63);
        float chipped=smoothstep(.038,.19,old.g)*(.14+.68*p);
        stone=mix(stone,vec3(.56,.47,.27),line*chipped*.78);
        diffuseColor.rgb=stone*(1.-.8*seam)*(1.-.4*drip*nearPanel)*(1.-.45*darkToe);
        float heightS=nearPanel*(old.g*.014-.009*seam);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bg).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor-.31*darkToe-.17*drip,.33,.9);`)},s}var Do=3490643,xi=5989480,Mr=8550761,ac=1581867,Di=11549217,Fo=10198159,hM=9657390,_g=15114814,cc=[3.3,1.58,.48],Yh=[1.16,1.76,2.1];function Fi(s){let e=s.onBeforeCompile,t=s.customProgramCacheKey();return s.customProgramCacheKey=()=>t+"|salt-air",s.onBeforeCompile=function(n,i){e.call(this,n,i),n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        float dPort=max(0.,vFogDepth-34.);
        float dayPort=smoothstep(.07,.37,fogColor.r);
        float aPort=1.-exp(-dPort*(.00125+max(0.,fogDensity-.00237))-.0000015*dPort*dPort);
        vec3 skyPort=mix(vec3(.018,.029,.057),vec3(.172,.166,.199),dayPort);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,skyPort,aPort);
      #endif
    `)},s}function uM(s,e){let t=new Ue({name:"Wharf elevations",map:s||null,metalness:.15,roughness:.67});return s?(t.customProgramCacheKey=()=>"industrial-wall-v1",t.onBeforeCompile=n=>{n.uniforms.worksClimate=e?.uniform||{value:new Fe(0,0,0,1)},n.fragmentShader=`uniform vec4 worksClimate;
`+n.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float lum=max(diffuseColor.g,.7*diffuseColor.r);
        float tungsten=smoothstep(.17,.39,diffuseColor.r-diffuseColor.b);
        float windowLight=max(smoothstep(.56,.93,lum),tungsten*smoothstep(.32,.7,lum));
        float edge=clamp(fract(vMapUv.y*4.)*3.,0.,1.);
        diffuseColor.rgb*=.63+.29*edge;
        totalEmissiveRadiance+=diffuseColor.rgb*windowLight*(1.1+worksClimate.x*2.6);
        float heightMetal=min(lum,.62)*.013;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.5+.34*lum-.13*worksClimate.y,.35,.84);`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec3 r1=cross(dy,normal),r2=cross(normal,dx);
        float d=dot(dx,r1);
        vec3 grad=sign(d)*(r1*dFdx(heightMetal)+r2*dFdy(heightMetal));
        normal=normalize(normal-clamp(grad/max(abs(d),1.e-6),vec3(-.19),vec3(.19)));
      `)},Fi(t)):t}function fM(s){let e=new Ue({name:"Tidal concrete",roughness:.78,metalness:.03});return s.bridge?(e.customProgramCacheKey=()=>"tideline-v1",e.onBeforeCompile=t=>{t.uniforms.salt={value:s.bridge},t.fragmentShader=`uniform sampler2D salt;
`+t.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 base=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      float u=(base.x+base.z)*.082;
      float h=base.y+7.5;
      vec3 stain=texture2D(salt,vec2(u,.747+.208*clamp((h+.62)*.264,.13,1.))).rgb;
      float alga=1.-smoothstep(.47,1.25,h+.56*stain.r);
      float band=1.-smoothstep(.1,.31,abs(h-.83+stain.r*.24));
      float seam=abs(fract(u*1.1+.5)-.5);
      float cut=(1.-smoothstep(.002,.009+fwidth(u),seam))*(1.-smoothstep(.008,.04,fwidth(u)));
      diffuseColor.rgb*=(.34+1.98*stain)*(1.-.46*cut);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.18,.32,.253),alga);
      diffuseColor.rgb+=vec3(.069,.068,.041)*band*stain.g;
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor-=.38*alga;`)},Fi(e)):e}function Mg(s,e={},t){let n=ht(33226),{block:i,strut:r,run:o,commit:a}=Pn(s,"Tideway"),c=Fi(new Ue({name:"Dock iron",roughness:.67,metalness:.32})),l=ti(new Ue({name:"Red lead primer",roughness:.6,metalness:.33}),e.bridge,2);delete l.userData.structural,Fi(l);let h=fM(e),u=new ut({name:"Channel lights"}),d=uM(e.freight,t),f=[],m=[],x=[];function g(w,A,S,T,_,v,R){let E=f.length/3,C=w-v*T*.5,P=w+v*T*.5,I=1-(R+.986)*.25,D=1-(R+.022)*.25;f.push(C,A,S,P,A,S,P,A+_,S,C,A+_,S),m.push(.009,I,.991,I,.991,D,.009,D),x.push(E,E+1,E+2,E,E+2,E+3)}function p(w,A,S,T,_,v,R){let E=Math.max(1,Math.round(T/(_*3.41))),C=(T-.34)/E;for(let P=0;P<E;P++){let I=w+(P-(E-1)*.5)*C;g(I,A,S,C,_,v,(R+P)%4);let D=I+C*.22;if(_>10){i(c,Do,D,A+_+.87,S-v*4.5,7.8,1.7,5);for(let N=0;N<4;N++)i(c,Fo,D,A+_+.39+N*.35,S-v*1.96,7,.13,.26);i(c,xi,D,A+_+1.84,S-v*4.5,8.7,.17,5.6)}for(let N of[-1,1]){let z=I+N*C*.28;i(c,ac,z,A+_*.62,S+.31*v,2.8,.177,1.12),i(u,n()<.29?Yh:cc,z,A+_*.62-.14,S+.77*v,2.26,.12,.14);for(let j of[-1,1])r(c,xi,oe(z+j,A+_*.62+.49,S),oe(z+j,A+_*.62,S+v*.76),.09)}}for(let P=0;P<=E;P++){let I=w+(P-E*.5)*C;i(c,xi,I,A+_*.5,S+v*.078,.52,_,.38);let D=I+(P===E?-.42:.42);o(c,Fo,[oe(D,A+.23,S+v*.59),oe(D,A+.62,S+v*.28),oe(D,A+_-.46,S+v*.28),oe(D,A+_-.16,S+v*.59)],.159);for(let N=2;N<_;N+=4)i(c,ac,D,A+N,S+.28*v,.24,.078,.249)}i(c,Fo,w,A+_-.07,S+v*.44,T+.67,.19,.45)}function y(w,A,S,T,_){let v=A-w,R=(w+A)*.5;i(h,9800573,R,_-2.23,S+.06*T,v,4.31,.57),i(c,Do,R,_-.4,S+.39*T,v,.23,.25);for(let E=0,C=w+3;C<A-2;E++,C+=5.4){if(E%7===4){for(let P of[-1,1])o(c,_g,[oe(C+.42*P,_-3.32,S+T*.69),oe(C+.42*P,_+.31,S+T*.69),oe(C+.42*P,_+.52,S+T*.53),oe(C+.42*P,_+.52,S-.79*T),oe(C+.42*P,_,S-.81*T)],.106);for(let P=0;P<11;P++)i(c,hM,C,_+.16-P*.32,S+T*.68,.86,.058,.11)}else E%3===0?(i(c,ac,C,_-.86,S+T*.5,2.3,1.3,.68),i(c,2435370,C,_-1,S+T*.94,1.9,.88,.38),r(c,xi,oe(C,_,S-T*1.1),oe(C,_+.57,S-T*1.1),.47),i(c,_g,C+.1,_+.55,S-T*1.1,.85,.27,.56)):i(c,Mr,C,_-1.72,S+T*.362,.42,3.36,.61);E%5===1&&(i(c,Do,C,_+.62,S-T*.1,.24,1.24,.25),i(u,T>0?Yh:cc,C,_+1.31,S-T*.1,.391,.34,.38),i(c,xi,C,_+1.52,S-T*.1,.43,.084,.42))}}function b(){let v=(R,E,C=0)=>oe(417+R*8.6,14.5+50*(1-E*E)+C,-205+E*80.5);i(c,Do,417,14.5-1.35,-205,2*8.6,2.6,2*80.5);for(let R of[-1,1]){let E=-205+80.5*R;i(h,Mr,417,-.6,E,26,16,8.3),i(h,Fo,417,9,E,21,3.3,7.6),i(h,Mr,417,14.5-2.07,E+R*6.5,18,3.94,13),i(u,R>0?[.18,3.9,2.4]:[6.2,.22,.06],417-13.06,5,E,.4,.62,.75);for(let C of[-1,1]){let P=417+C*8.6;i(c,ac,P,14.5-2.54,E,3.82,3.4,4.46),!(R>0)&&(i(l,Di,P,14.5-.95,-205,1.34,3.23,2*80.5+.62),i(c,xi,P+C*.73,14.5-1.62,-205,.56,.49,2*80.5+.61),i(c,Mr,P-C*1.3,14.5+.41,-205,.51,1.5,2*80.5))}}for(let R=-16;R<=16;R++){let E=R/16;for(let C of[-1,1]){let P=v(C,E);if(R<16){let I=v(C,E+.0625);r(l,Di,P,I,2.31,2.31),r(l,Di,v(C,E,2.04),v(C,E+1/16,2.04),2.57,.57),r(l,Di,P,v(C,E+1/16,2.04),.47,.5)}if(Math.abs(R)<16){let I=oe(P.x,14.82,P.z);if(r(c,xi,P,I,.27),i(l,Di,P.x,14.5+1.61,P.z,.84,2.98,.72),R%2===0){let D=P.x+C*.93;r(c,xi,oe(D,14.5,P.z),oe(D,14.5+5.91,P.z),.2),i(u,cc,D,14.5+6.01,P.z,.69,.36,.41)}}R%4===0&&(i(l,9317401,P.x,P.y+.7,P.z,2.74,3.6,1.19),i(u,[5.9,.083,.03],P.x,P.y+2.85,P.z,.4,.63,.5))}if(Math.abs(R)<14){r(l,Di,v(-1,E),v(1,E),.83,.64);for(let C of[-1,1])r(l,Di,v(C,E),v(-C,E+1/16),.36,.41)}}for(let R=-12;R<=12;R++){let E=-205+R*6.48;i(l,Di,417,14.5-2.1,E,19.3,1.92,.53);for(let C of[-1,1])i(l,Di,417+C*9.14,14.5-.77,E,.17,3.23,.36),R%4===0&&i(u,Yh,417+9.29*C,14.5-1.43,E,.18,.21,1.6)}i(c,Do,417,14.5-1.34,115.5,17.3,2.63,455);for(let R of[-1,1])i(l,Di,417+R*8.55,14.5-.7,115.5,1.26,2.56,455);for(let R=-99;R<345;R+=32)i(h,Mr,417,2.54,R,4.87,16.7,3.29),i(c,Fo,417,10.63,R,17.72,2.31,4.5),i(u,cc,417-9.3,14.4,R,.31,.34,1.13)}function M(){b(),y(66,438,-122,-1,-4.5),y(-254,-64,-68,-1,-4.5),y(-461,492,-290,1,-4.7),y(-457,433,342,-1,-4.7);for(let[S,T,_]of[[-400,53,1],[-251,59,0],[98,45,2],[175,54,3],[312,65,0],[383,38,2]]){let R=6.38+n()*2.24,E=-3.45;i(h,Mr,S,E-.59,-283,T+5,1.16,19),i(c,xi,S,E+R/2,-278-4.77,T,R,9.1),i(c,Do,S,E+R+.27,-278-4.33,T+1.63,.56,11.52),p(S,E,-278,T,R,1,_);for(let C=-T*.5;C<T*.5+1;C+=4.83)i(h,Mr,S+C,-6.49,-278+3.13,.92,4.9,1.32),i(c,ac,S+C,-5.36,-278+4.21,.53,2.97,.93),i(c,Fo,S+C,E+.53,-278+3.47,.087,1.09,.084);for(let C of[.52,1.06])i(c,xi,S,E+C,-278+3.47,T,.079,.081);for(let C of[-1,1]){let P=S+C*(T*.5-1.6);i(c,xi,P,E+1.97,-278+2.5,.17,4,.18),i(u,C<0?cc:Yh,P,E+4,-278+2.5,.46,.27,.5)}}a();let w=new tt;w.setAttribute("position",new Re(f,3)),w.setAttribute("uv",new Re(m,2)),w.setIndex(x),w.computeVertexNormals();let A=new We(w,d);A.name="Quay / loading bays, refrigeration, brick and offices",s.add(A)}return{elevation:p,complete:M}}var wg=[[.964,.266,25.4,.128,.73,.18],[.621,-.784,13.71,.061,.64,6.11],[.338,.941,8.38,.044,.56,1.92],[.821,.571,4.7,.024,.44,3.77]].map(([s,e,t,n,i,r])=>{let o=2*Math.PI/t,a=Math.hypot(s,e);return{x:s/a,z:e/a,length:t,A:n,Q:i,phase:r,k:o,omega:Math.sqrt(9.81*o)}});function jd(s,e,t,n,i){let r=.69+.57*n,o=s,a=e,c=0;for(let l of wg){let h=l.k*(l.x*s+l.z*e)-t*l.omega+l.phase,u=r*l.A*l.Q*Math.cos(h);o+=u*l.x,a+=u*l.z,c+=r*l.A*Math.sin(h)}return i.set(o,c,a)}var Ls=s=>"vec4("+wg.map(e=>e[s].toFixed(9)).join(",")+")",Yd=`
  uniform float time;
  const vec4 waveX=${Ls("x")},waveZ=${Ls("z")};
  const vec4 waveLength=${Ls("length")},waveK=${Ls("k")};
  const vec4 orbit=${Ls("Q")},height=${Ls("A")};
  vec4 swell(vec2 p){
    return waveK*(waveX*p.x+waveZ*p.y)-time*${Ls("omega")}+${Ls("phase")};
  }
`;var hc=-7.5,Kh=3554882,Kd=11615772,hs=12698551,Sg=1123118,lc=1382171,Zh=[3.1,1.54,.53],Tg=[2.5,2.78,2.9],Eg=-204;function Ag(s,e){let t=s*.037+1.96,n=Math.cos(t),i=Math.sin(t),r=Math.hypot(142*i,38*n);return e.set(224+142*n,Eg+38*i,-142*i/r,38*n/r)}function dM(s){let e=[[-12,2.95,1.84],[-10.7,4.37,1.92],[-6.31,4.72,1.99],[.4,4.94,2.37],[4.87,4.86,2.64],[8.43,4.13,3.06],[10.8,3.07,3.56],[12.64,1.4,3.91],[13.1,.05,3.96]],t=[],n=[],i=[],r=[5648427,9450011,10040601,1848640,2178372,1451561,1254185,11972e3,4211525],o=new ye;for(let l=0;l<e.length;l++){let[h,u,d]=e[l],f=[[0,-1.78],[.8*u,-1.32],[.91*u,.32],[.958*u,.41],[.997*u,d-.42],[1.052*u,d-.37],[1.052*u,d-.03],[.99*u,d+.12],[0,d+.12]];for(let m=0;m<2;m++)for(let x=0;x<f.length;x++){t.push((1-2*m)*f[x][0],f[x][1],h),o.set(r[x]);let g=t.length/3-1,p=g-f.length*2;n.push(o.r,o.g,o.b),l&&x&&(m?i.push(p-1,g-1,p,p,g-1,g):i.push(p-1,p,g-1,p,g,g-1)),!l&&m&&x&&i.push(g-f.length-1,g-1,g,g-f.length-1,g,g-f.length)}}let a=new tt;a.setAttribute("position",new Re(t,3)),a.setAttribute("color",new Re(n,3)),a.setIndex(i),a.computeVertexNormals();let c=new We(a,Fi(new Ue({name:"Pilot cutter hull",side:gt,vertexColors:!0,roughness:.52,metalness:.37})));s.add(c)}function Rg(s){let e=new rt;e.name="Pilot cutter K-18";let t=Pn(e,"Cutter"),{block:n,strut:i,run:r}=t,o=Fi(new Ue({name:"Marine paint",metalness:.21,roughness:.59})),a=new ut({name:"Mast signals"}),c=(w,...A)=>n(o,w,...A),l=(w,A,S=.079,T=hs)=>i(o,T,oe(...w),oe(...A),S),h=(w,A,S,T,_=.22,v=.24,R=.21)=>n(a,w,A,S,T,_,v,R);dM(e),c(Kd,0,4.59,1.87,6.13,4.71,9.76),c(Kh,0,7.13,2.04,7.13,.46,10.51),c(hs,0,8.88,2.17,6.66,3.43,7.65),c(Sg,0,9.19,2.33,6.87,1.89,7.72),c(Kh,0,10.31,2.29,7.92,.39,8.37),c(hs,0,10.66,2.29,7.49,.32,8.19),c(Kd,0,11.05,2,2.7,.57,2.02);let u=[];for(let w of[-1,1]){c(Kd,w*2.12,6.16,-3.8,1.63,6.34,1.43),c(lc,w*2.12,9.69,-3.86,1.73,1.48,1.54),l([w*2.12,10.27,-3.86],[w*2.16,11.54,-4.37],.64,Kh);for(let A=0;A<5;A++)c(hs,w*3.49,9.22,-1.48+1.9*A,.21,1.96,.16),c(hs,-3.32+A*1.66,9.22,2.33+w*3.88,.22,1.89,.18),c(Sg,w*3.13,5.29,-1.82+A*1.69,.17,.93,.89);for(let A=0;A<5;A++){let S=A*3.93-8.1;for(let T of[-1,1])l([w*4.82,1.84,S+T*.34],[w*4.21,3.12,S+T*.85],.099,lc);u.push(new Ae().makeRotationY(Math.PI*.5).setPosition(w*(4.93-(A===4?.4:0)),1.23,S))}h(Zh,w*3.47,9.2,.37,.033,1.62,1.46),h(Zh,w*.81,9.24,6.22,1.34,1.51,.106),h(w<0?[5,.18,.056]:[.12,4.8,2.41],w*3.55,11.1,3.77,.34,.49,.48);for(let A=0;A<8;A++){let S=-10.7+A*2.57,T=2.1+Math.max(0,S+4)*.095;l([w*4.07,T,S],[w*4.07,T+1.17,S])}r(o,hs,[oe(w*4.07,3.27,-10.7),oe(w*4.07,3.27,-4),oe(w*4.07,4.34,7.29),oe(w*2.56,4.87,10.64),oe(0,5,12.24)],.11),l([w*2.7,10.52,2.22],[0,14.2,2.29],.124,Kh),l([w*1.33,2.06,-8],[w*1.33,3.26,-8],.64,lc),h(Zh,w*2.65,7.25,-3.29,.76,.17,.22)}l([0,11,2.3],[0,17.85,2.3],.18,hs);for(let w=0;w<3;w++)c(hs,0,12.71+w*1.76,2.29,5.12-w*1.44,.12,.17);h(Tg,0,17.99,2.3,.38,.37,.37),h(Tg,0,13.61,2.39,.26,.26,.27),h(Zh,0,3.74,-11.27,.32,.31,.24);let d=new kt(new Ua(.78,.23,6,16),new Ue({color:lc,roughness:.84}),u.length);u.forEach((w,A)=>d.setMatrixAt(A,w)),e.add(d),t.commit(),e.traverse(w=>{w.isMesh&&(w.castShadow=w.receiveShadow=!1,w.userData.mobile=w.userData.skipBake=!0)}),s.add(e);let f=new rt,m=Pn(f,"Moorings"),x=[];for(let[w,A]of[49,162,288,394].entries())for(let S of[-1,1]){let T=Eg+S*(58+3*Math.sin(w));x.push({x:A,z:T,point:new k});let _=S===1?12075551:3311214,v=S===1?[6,.32,.11]:[.17,4.7,2.96],R=(E,C,P,I)=>m.strut(o,I,oe(A,E,T),oe(A,C,T),P);R(-.64,.45,2.04,lc),R(.42,.91,1.86,_),R(.88,2.16,.77,hs),R(2.15,2.91,.86,_),m.block(a,v,A,3.03,T,.32,.33,.32)}m.commit(),f.position.y=hc;let g=f.children.map(w=>{w.castShadow=!1,w.userData.skipBake=w.userData.mobile=!0,w.instanceMatrix.setUsage(_n),w.computeBoundingSphere(),w.boundingSphere.radius+=.64;let A=[];for(let S=0;S<w.count;S++){let T=new Ae;w.getMatrixAt(S,T);let[_,v,R]=new k().setFromMatrixPosition(T).toArray(),E=x.find(C=>Math.hypot(C.x-_,C.z-R)<.01);A.push({m:T,y:v,anchor:E})}return{mesh:w,parts:A}});s.add(f);let p=new Fe,y=Array.from({length:7},()=>new Fe),b=new k;function M(w,A=0){Ag(w,p);for(let C=0;C<y.length;C++)Ag(w-C*1.86,y[C]);let S=(C,P)=>jd(p.x+C*p.z+P*p.w,p.y+C*p.w-P*p.z,w,A,b).y,T=S(8,0),_=S(-8,0),v=S(0,-3.62),R=S(0,3.62),E=.19*(T+_+v+R)+.24*S(0,0);e.position.set(p.x,hc+E,p.y),e.rotation.set(Math.atan((_-T)/16),Math.atan2(p.z,p.w),Math.atan((R-v)/7.24),"YXZ");for(let C of x)jd(C.x,C.z,w,A,C.point);for(let{mesh:C,parts:P}of g){for(let I=0;I<P.length;I++){let{m:D,y:N,anchor:z}=P[I],j=z.point;C.setMatrixAt(I,D.setPosition(j.x,N+j.y,j.z))}C.instanceMatrix.needsUpdate=!0}}return M(0),{root:e,stations:f,tow:p,trail:y,cruise:M}}var Cg=7,Zd;function pM(){if(Zd)return Zd;let s=ht(4583),e=256,t=new Float32Array(e*e*4),n=new Float32Array(e);for(let o=0;o<e;o++)n[o]=Math.sin(2*Math.PI*o/e);for(let o=0;o<68;o++){let a=.34+s()*.91-s()*.91+o%2*1.38,c=3+Math.pow(s(),1.85)*67,l=Math.round(Math.cos(a)*c),h=Math.round(Math.sin(a)*c),u=Math.floor(e*s()),d=.114/(1+c*.018);for(let f=0;f<e;f++)for(let m=0;m<e;m++){let x=(f*e+m)*4+o%2*2,g=n[u+l*m+h*f&255]*d/c;t[x]+=l*g,t[x+1]+=h*g}}let i=Uint8Array.from(t,o=>Math.round(Ye.clamp(127.5+147*o,0,255))),r=new jt(i,e,e,Nn);return r.wrapS=r.wrapT=Kt,r.minFilter=At,r.magFilter=ot,r.generateMipmaps=!0,r.needsUpdate=!0,Zd=r}var mM=Yd+`
  uniform float segments;
  varying vec2 rest;
  uniform vec4 conditions;
  uniform mat4 textureMatrix;
  uniform bool portView;
  varying vec3 point;
  varying vec4 uvFlat;
  void main(){
    vec2 cell=position.xy;
    vec2 r=cell*cell;
    vec2 stillWater=cell*(42.+1564.*r*r*r)+vec2(cameraPosition.x,-cameraPosition.z);
    rest=vec2(stillWater.x,-stillWater.y);
    vec3 p=vec3(stillWater,0.);
    if(portView){
      vec2 spacing=(42.+10948.*r*r*r)*(2./segments);
      vec4 width=max(spacing.x*abs(waveX),spacing.y*abs(waveZ));
      vec4 a=swell(rest);
      vec4 h=(.69+.57*conditions.y)*height*(1.-smoothstep(vec4(.19),vec4(.48),width/waveLength));
      vec4 q=h*orbit*cos(a);
      p+=vec3(dot(q,waveX),-dot(q,waveZ),dot(h,sin(a)));
    }
    uvFlat=textureMatrix*vec4(p.xy,0.,1.);
    point=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }
`,gM=Yd+`
  varying vec2 rest;
  varying vec3 point;
  varying vec4 uvFlat;
  uniform vec4 tow,wash[7];
  uniform mat4 textureMatrix;
  uniform sampler2D port,spectrum;
  uniform bool portView;
  uniform float sharpness;
  float bank(vec2 p,vec4 limits){
    vec2 d=max(limits.xy-p,p-limits.zw);
    return length(max(d,0.))+min(0.,max(d.x,d.y));
  }
  float coast(vec2 p){
    float m=min(p.y+290.,342.-p.y);
    m=min(m,p.x+475.);
    m=min(m,516.-p.x);
    m=min(m,bank(p,vec4(66.,-122.,438.,339.)));
    m=min(m,bank(p,vec4(-254.,-68.,-64.,148.)));
    m=min(m,bank(p,vec4(29.,-108.,57.,78.)));
    m=min(m,bank(vec2(p.x,abs(p.y+205.)),vec4(404.,76.35,430.,84.65)));
    return max(0.,m);
  }
  // Width, travelled distance, shortest distance to the hull. Include the
  // curving Kelvin arms and the narrow aerated path left by the screws.
  vec3 wake(vec2 p,float grain,float footprint){
    if(length(p-tow.xy)>96.)return vec3(0.);
    vec2 offset=p-tow.xy;
    float along=dot(offset,tow.zw);
    float abeam=abs(dot(offset,vec2(tow.w,-tow.z)));
    float bow=length(vec2(abeam*.96,max(0.,along+2.)*.37))-4.8;
    float swellArm=abs(abeam-.326*(12.4-along));
    float foam=0.;
    float r=100.,progress=0.;
    for(int j=0;j<6;j++){
      vec2 a=wash[j].xy-wash[j].zw*11.2;
      vec2 b=wash[j+1].xy-wash[j+1].zw*11.2;
      vec2 ab=b-a;
      float k=clamp(dot(p-a,ab)/max(.1,dot(ab,ab)),0.,1.);
      float d=length(p-a-k*ab);
      if(d<r){r=d;progress=(float(j)+k)/6.;}
    }
    float turbulence=grain*1.93-.87;
    float life=1.-smoothstep(.23,1.,progress);
    float churn=(1.-smoothstep(.64,4.82+5.84*progress+footprint,r+turbulence*2.3))*life;
    float V=(1.-smoothstep(.17,1.59+footprint,swellArm+turbulence))*
      smoothstep(-65.,-6.,along)*(1.-smoothstep(11.,14.,along));
    float rim=(1.-smoothstep(.15,1.7+footprint,abs(bow)+turbulence))*smoothstep(-14.,-8.,along);
    float lee=(1.-smoothstep(-.9,3.,bow))*smoothstep(-20.,-9.,along);
    foam=(churn*.81+V*.64+rim*.91)*smoothstep(.257,.73,grain);
    return vec3(clamp(foam,0.,1.),churn+V,lee);
  }
  void main(){
    vec3 ray=point-cameraPosition;
    float range=length(ray);
    ray/=range;
    vec2 p=point.xz;
    vec4 a=swell(rest);
    vec4 dx=dFdx(a),dy=dFdy(a);
    vec4 pass=1.-smoothstep(vec4(1.),vec4(5.),abs(dx)+abs(dy));
    vec4 amp=height*waveK*pass*(.69+.57*conditions.y);
    vec4 s=cos(a)*amp;
    // Solve the two tangents of the parametric surface for the world
    // space gradient. The horizontal drift sharpens the crests.
    vec4 curvature=orbit*sin(a)*amp;
    vec2 d=vec2(dot(s,waveX),dot(s,waveZ));
    float xx=1.-dot(curvature,waveX*waveX),zz=1.-dot(curvature,waveZ*waveZ);
    float xz=dot(curvature,waveX*waveZ);
    vec2 slope=mat2(zz,xz,xz,xx)*d/max(.5,xx*zz-xz*xz);
    vec2 q=p+vec2(time*-.58,time*-.14);
    vec4 broad=texture2D(spectrum,q*.037);
    vec4 fine=texture2D(spectrum,(p+vec2(.16,-.28)*time)*.151);
    vec2 chop=broad.xy+fine.zw-.999;
    vec2 ripple=fine.xy+broad.zw-.999;
    float grain=clamp(.36*broad.x+.26*broad.w+.38*fine.y,0.,1.);
    float shore=coast(p);
    float footprint=min(length(dFdx(point)),length(dFdy(point)));
    vec3 trail=wake(p,grain,footprint);
    float wind=.86+.44*conditions.y;
    slope+=wind*(.63+trail.y)*(.092*chop+.064*ripple);
    // Short waves returning from harbour walls interfere with the incoming
    // swell. Limit the return by distance, footprint and incident height.
    float shorePass=1.-smoothstep(.44,2.6,max(length(dFdx(point)),length(dFdy(point))));
    float runup=0.;
    if(shore<11.&&shorePass>.0){
      vec2 g=vec2(coast(p+vec2(.18,0.))-coast(p-vec2(.18,0.)),
        coast(p+vec2(0.,.18))-coast(p-vec2(0.,.18)));
      vec2 normal=g/max(.01,length(g));
      float phase=shore*1.15-3.36*time+dot(p-.53*shore*normal,vec2(.29,.11));
      float returnWave=exp(-.27*shore)*shorePass*(1.-smoothstep(7.,11.,shore));
      float crest=sin(phase)*.5+dot(sin(a),pass*vec4(.22,.15,.09,.04));
      slope+=normal*returnWave*(.047*cos(phase)+.019*cos(2.31*phase));
      runup=returnWave*smoothstep(-.26,.62,crest);
    }
    vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 R=reflect(ray,N);
    float fresnel=.023+.95*pow(1.-clamp(dot(-ray,N),0.,1.),5.);
    vec3 env=sky(R);
    vec3 image=env;
    if(portView){
      vec2 stillWater=uvFlat.xy/max(.0001,uvFlat.w);
      vec4 tilted=textureMatrix*vec4(R.x,-R.z,R.y,0.);
      vec2 warp=tilted.xy/max(.001,tilted.w)-stillWater;
      // A harbour wall very close to the reflected point has little parallax.
      // Limit the displacement before the horizon and screen-edge transitions.
      float travel=mix(.19,.83,smoothstep(.3,64.,shore));
      vec2 v=stillWater+clamp(warp,vec2(-.064,-.108),vec2(.064,.108))*travel;
      vec2 border=min(v,1.-v);
      float good=smoothstep(.002,.045,min(border.x,border.y));
      float scattering=1.-dot(pass,vec4(.25));
      float lod=clamp(sharpness+wind*.29+.51*grain+1.01*scattering+.77*trail.y,.68,3.79);
      vec2 stepY=vec2(.00013,.00146+.0034*scattering+.0021*trail.y);
      vec3 detail=textureLod(port,v,lod).rgb*.46;
      detail+=.27*(textureLod(port,v-stepY,lod+.36).rgb+textureLod(port,v+stepY,lod+.36).rgb);
      image=mix(env,detail,good);
    }
    float shade=1.-exp(-shore*.061);
    vec3 scatter=mix(vec3(.011,.046,.061),vec3(.002,.009,.017),conditions.x);
    scatter*=.32+.68*shade;
    vec3 c=mix(scatter,image,.235+.72*fresnel);
    c*=mix(.46,1.,smoothstep(.0,7.,shore))*(1.-.42*trail.z);
    float foam=(1.-smoothstep(.22,1.41+runup,shore+grain*.88))*(.42+runup*.57)+trail.x;
    vec3 light=mix(vec3(.53,.61,.653),vec3(.052,.088,.118),conditions.x);
    c=mix(c,light,clamp(foam*(.44+.62*grain),0.,.92));
    // Grazing glints are broad highlights filtered by the unresolved waves.
    float sigma=.0089+.022*conditions.y+.009*(1.-pass.z);
    float lobe=clamp(dot(R,sun),0.,1.);
    float glint=exp((lobe-1.)/sigma);
    float visibility=smoothstep(.092,.51,dot(image,vec3(.51,.36,.13)));
    c+=vec3(.57,.294,.093)*conditions.w*glint*visibility*(.49+grain);
    float mist=1.-exp(-max(0.,range-97.)*(.00084+.00059*conditions.y));
    vec3 haze=mix(vec3(.193,.177,.209),vec3(.015,.029,.051),conditions.x);
    gl_FragColor=vec4(mix(c,haze,mist),1.);
  }
`;function Pg(s,e,t,n){let i=n?82:148,r=new yr(new Tt(2,2,i,i),{textureWidth:640,textureHeight:360,multisample:0,clipBias:2e-4});r.name="Tide / tidal channel",r.frustumCulled=!1,r.renderOrder=1,r.rotation.x=-Math.PI*.5,r.position.y=hc,r.camera.layers.set(Cg);let{textureMatrix:o,tDiffuse:a}=r.material.uniforms,c=r.getRenderTarget();c.texture.minFilter=At,c.texture.generateMipmaps=!0,c.texture.name="Waterfront reflection";let l=Rg(s),h={value:!1},u={value:.27},d=r.onBeforeRender;r.material.dispose(),r.material=new mt({name:"Tide / wind waves and wake",uniforms:{...e,segments:{value:i},textureMatrix:o,port:a,spectrum:{value:pM()},tow:{value:l.tow},wash:{value:l.trail},sharpness:u,portView:h},vertexShader:mM,fragmentShader:t+gM}),s.add(r);let f;r.onBeforeRender=function(g,p,y){if(h.value=y===f&&y.position.y>hc+.1,!h.value)return;let b=y.projectionMatrix.elements,M=b[8],w=b[9];b[8]=b[9]=0;try{d.call(r,g,p,y)}finally{b[8]=M,b[9]=w}};function m(g,p){f=g,c.texture.type=p,s.traverse(y=>{y.isReflector||y===r||y.userData.foliage||(y.isLight||y.isMesh||y.isPoints)&&y.layers.enable(Cg)})}function x(g,p,y){let b=Math.min(n?.34:y?.535:.39,Math.sqrt((y?634880:251904)/(g*p))),M=Math.max(2,Math.round(g*b));c.setSize(M,Math.max(2,Math.round(p*b))),u.value=xM(M)}return{tug:l,bind:m,resize:x,mesh:r,mirror:c,update:g=>l.cruise(g,e.conditions?.value.y??0)}}var xM=s=>Math.max(.12,.37+Math.log2(s/960));var wn=new k(...Rt.sun).normalize(),Jd=.687-Math.atan2(wn.z,wn.x),Lg=Jd,Ig=`
  uniform sampler2D panorama;
  uniform vec3 sun;
  uniform float rotation;
  uniform vec4 conditions;
  vec3 sky(vec3 ray){
    vec2 st = vec2(fract(.5+(atan(ray.z,ray.x)+rotation)*.15915494),
                   .5 + asin(clamp(ray.y-sun.y+.033,-1.,1.))*.3183099);
    vec3 hdr = texture2D(panorama,st).rgb;
    float day = max(dot(sun,ray),0.);
    vec3 dusk = mix(vec3(.104,.168,.298),vec3(.49,.225,.12),pow(day,7.));
    float lum=dot(hdr,vec3(.3,.6,.1));
    vec3 clouds=vec3(.016,.037,.081)*min(.68,lum*.45)+vec3(.003,.006,.009);
    vec3 color = mix(hdr*dusk,clouds,conditions.x);
    color += conditions.w*vec3(1.,.45,.12)*(.22*pow(day,85.)+1.23*pow(day,1600.));
    color += conditions.w*vec3(27.,16.,5.)*smoothstep(.999953,.99998,day);
    return mix(mix(vec3(.378,.303,.339),vec3(.025,.039,.067),conditions.x),color,smoothstep(-.031,.074,ray.y));
  }
`;function Dg(s,e,t,n=new Li){e.mapping=yo,s.environment=e,s.environmentIntensity=.22,s.environmentRotation.y=Jd,s.fog=new xa(11049378,.0028);let i={panorama:{value:e},sun:{value:wn},rotation:{value:Jd},time:{value:0},conditions:n.uniform},r=new We(new Qs(1,36,18),new mt({side:rn,uniforms:i,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:Ig+`
      varying vec3 ray;
      void main(){ gl_FragColor=vec4(sky(normalize(ray)),1.); }`}));r.frustumCulled=!1,r.renderOrder=-10,s.add(r);let o=Pg(s,i,Ig,t),a=new sr(new ye(1,4.48/8.6,1.85/8.6),8.6);a.castShadow=!0,a.shadow.autoUpdate=!1;let c=t?27:39;Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:.5,far:250}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.setScalar(t?1024:2048),a.shadow.bias=-58e-6,a.shadow.normalBias=.019,a.shadow.radius=2;let l=new Oa(11323647,8217704,.51),h=new ye(12560801),u=new ye(2372939),d=Array.from({length:t?2:4},()=>new ir(16777215,0,24,2));s.add(a,a.target,l,...d);let f=[],m=new k(1/0,1/0,1/0),x=new k(-wn.z,0,wn.x).normalize(),g=new k().crossVectors(wn,x),p=2*c/a.shadow.mapSize.x,y=(b,M,w=!1)=>{i.time.value=M,o.update(M),s.userData.signCar?.value.set(b.x,b.z,Math.sin(b.heading),Math.cos(b.heading)),s.environmentIntensity=.16*n.day,s.fog.color.copy(h).lerp(u,n.night),s.fog.density=.00237+92e-5*n.rain,l.intensity=.43*n.day+.037,a.intensity=8.6*n.sun;let A=Math.hypot(b.x-m.x,b.z-m.z)>.011||Math.abs(b.heading-m.y)>.006;a.shadow.needsUpdate=!a.shadow.map||(A||w)&&n.sun>1e-4,a.shadow.needsUpdate&&m.set(b.x,b.heading,b.z),a.target.position.set(b.x,0,b.z);for(let _ of[x,g]){let v=a.target.position.dot(_);a.target.position.addScaledVector(_,Math.round(v/p)*p-v)}a.position.copy(a.target.position).addScaledVector(wn,140);let S=s.userData.sources||[];if(f.length!==S.length){f.length=0;for(let _ of S)f.push({point:_,brightness:Math.max(_[3],_[4],_[5])})}for(let _ of f){let v=_.point,R=(v[0]-b.x)**2+(v[2]-b.z)**2+(v[1]-1.2)**2;_.score=_.brightness*Math.max(0,1-R/729)/(R+1)}f.sort((_,v)=>v.score-_.score);let T=f[d.length]?.score||0;for(let _=0;_<d.length;_++){let v=d[_],R=f[_];if(!R||R.score<.001){v.intensity=0;continue}let E=R.point;v.position.fromArray(E),v.color.fromArray(E,3),v.intensity=n.electric*Ye.smoothstep(R.score,T,T*1.76+.037)}};return y.sunLight=a,y.tide=o,y}function Fg(s,e,t,n,i,r,o){let a=Array.from({length:3},()=>({target:new co(n?128:256,{generateMipmaps:!0,minFilter:At,type:i}),center:new k})),c=new $d(a),l=new ao(.37,1100,a[0].target),h={localSky:{value:a[0].target.texture},probeCenter:{value:a[0].center},oldSky:{value:a[0].target.texture},oldCenter:{value:a[0].center},skyMix:{value:1}};function u(){let{previous:g,current:p}=c;h.localSky.value=p.target.texture,h.probeCenter.value=p.center,h.oldSky.value=g.target.texture,h.oldCenter.value=g.center,h.skyMix.value=c.mix}let d=new We(t.geometry,new mt({name:"Road in secondary cameras",uniforms:{...r.uniforms,paving:{value:t.material.map},weather:o.uniform,fogColor:{value:e.fog.color}},vertexShader:`
      varying vec2 lane;
      varying float depth;
      void main(){
        lane=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        depth=-p.z;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D solarMap,practicalMap,paving;
      uniform float inverseLength,useBake;
      uniform vec2 energy;
      uniform vec3 fogColor;
      uniform vec4 weather;
      varying vec2 lane;
      varying float depth;
      void main(){
        float x=abs(lane.x);
        vec2 uv=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);
        vec3 a=texture2D(solarMap,uv).rgb;
        vec4 b=texture2D(practicalMap,uv);
        vec3 e=mix(vec3(.16*energy.x+.025),4.*(a*a*energy.x+b.rgb*b.rgb*energy.y),useBake);
        e+=vec3(.429,.224,.092)*weather.w*b.a;
        float width=max(.007,fwidth(x)*.64);
        float along=max(.01,fwidth(lane.y)*.67);
        float d=mod(lane.y+5.45,11.)-5.5;
        float dash=smoothstep(-along,along,d+2.05)-smoothstep(-along,along,d-2.05);
        dash=mix(dash,4.1/11.,smoothstep(2.,4.4,along));
        vec2 band=vec2(x-8.82,x-2.95);
        vec2 lines=smoothstep(-width,width,band+.084)-smoothstep(-width,width,band-.084);
        vec3 ground=texture2D(paving,lane*.196).rgb*.36;
        ground=mix(ground,vec3(.59),max(lines.x,lines.y*dash));
        gl_FragColor=vec4(mix(ground*e+.008,fogColor,smoothstep(54.,405.,depth)),1.);
      }`}));d.rotation.copy(t.rotation),d.visible=!1,e.add(d);let f=new k;function m(g,p){let y=s.getRenderTarget(),b=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,g.visible=t.visible=!1,d.visible=!0;try{p()}finally{g.visible=t.visible=!0,d.visible=!1,s.setRenderTarget(y),s.shadowMap.autoUpdate=b}}function x(g,p,y){m(g,()=>{s.setRenderTarget(y),s.render(e,p)})}return{uniforms:h,behind:x,refresh(g,p,y,b,M,w){if(f.set(g.position.x,1.07,g.position.z),p||!c.current){c.reset(f),l.position.copy(f),l.renderTarget=c.current.target,l.renderTarget.texture.generateMipmaps=!0,m(g,()=>l.update(s,e)),u();return}if(M===0)return;let A=w?1:b.speed>18?2:1,S=Math.min(.18,4.3*M/A);f.x+=S*b.vx,f.z+=S*b.vz,c.advance(f,A,y,(_,v)=>{l.position.copy(_.center),l.updateMatrixWorld(),_.target.texture.generateMipmaps=v===5,m(g,()=>{s.setRenderTarget(_.target,v),s.render(e,l.children[v])})})&&u()}}}var $d=class{constructor(e){this.maps=e}reset(e){this.current=this.previous=this.maps[0],this.staging=this.maps[1],this.current.center.copy(e),this.face=0,this.mix=1,this.unsettled=!1}advance(e,t,n,i){let r=this.mix;if(this.mix=Math.min(1,r+t/6),n&&(this.unsettled=!0),!this.face){if(!this.unsettled&&this.current.center.distanceToSquared(e)<.35*.35)return this.mix!==r;this.unsettled=n,this.staging.center.copy(e)}for(let o=0;o<t;o++)if(i(this.staging,this.face),++this.face===6){this.previous=this.current,this.current=this.staging,this.staging=this.maps.find(a=>a!==this.current&&a!==this.previous),this.mix=0,this.face=0;break}return!0}};function kg(s,e,t,n){let i=t?68:128,r=new Wt(Math.round(i*3.53),i,{type:n}),o=new We(new Tt(.182,.0505),new mt({name:"Rear view",uniforms:{rearImage:{value:r.texture}},vertexShader:`
      varying vec2 mirrorUV;
      void main(){
        mirrorUV=vec2(1.-uv.x,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 mirrorUV;
      uniform sampler2D rearImage;
      void main(){
        vec2 d=abs(mirrorUV-.5)*vec2(3.6,1.);
        float edge=length(max(d-vec2(1.7,.4),vec2(0.)));
        if(edge>.1)discard;
        vec3 c=texture2D(rearImage,mirrorUV).rgb;
        gl_FragColor=vec4(c*vec3(.73,.817,.88)*(1.-.21*dot(d*.49,d*.49))+.006,1.);
      }`}));o.position.set(0,1.127,-.154),o.rotation.set(.168,.192,0,"YXZ"),o.layers.set(1),s.suspension.add(o);let a=new Ot(21.5,3.53,.12,830),c=!1;return(l,h,u,d,f)=>{o.visible=h,h&&(!c||f||u%(d?4:2)===0)&&(a.position.set(l.x+1.89*Math.sin(l.heading),1.071,l.z+1.89*Math.cos(l.heading)),a.rotation.set(-.037,l.heading+Math.PI,0,"YXZ"),e.behind(s.rig,a,r)),c=h}}function vM(){let s=[],e=[],t=[],n=[],i=[];for(let u=0;u<4;u++){let d=u===0||u===3?1:-1,f=u<2?1:-1;for(let m=0;m<=5;m++){let x=(u+m/5)*Math.PI*.5;i.push([d*.46,f*.445,.04*Math.cos(x),.055*Math.sin(x)])}}let o=(u,d,f)=>{let[m,x,g,p]=i[u%i.length];return[m+g*d,x+p*d,f]},a=(u,d,f)=>{let m=new k().subVectors(oe(...d),oe(...u)).cross(oe(...f).sub(oe(...u))).normalize();t.push(...u,...d,...f);for(let x=0;x<3;x++)n.push(m.x,m.y,m.z)},c=[[.74,-.5],[.95,-.41],[1,-.25],[1,.3],[.91,.5],[.68,.5],[.64,.39]];for(let u=0;u<i.length;u++){for(let d of[[0,0,.39],o(u,.64,.39),o(u+1,.64,.39)])s.push(...d),e.push(.5+d[0]/.9712,.5+d[1]/.9604);a([0,0,-.5],o(u+1,...c[0]),o(u,...c[0]));for(let d=1;d<c.length;d++){let f=o(u,...c[d-1]),m=o(u+1,...c[d-1]),x=o(u+1,...c[d]),g=o(u,...c[d]);a(f,m,g),a(m,x,g)}}let l=new tt,h=new tt;return l.setAttribute("position",new Re(s,3)),l.setAttribute("uv",new Re(e,2)),l.computeVertexNormals(),h.setAttribute("position",new Re(t,3)),h.setAttribute("normal",new Re(n,3)),{plate:l,lip:h}}function Qd(s,e,t,n,i,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d"),c=ht(724+e);a.save(),n(a,e,t),a.restore();let l=a.createLinearGradient(0,0,0,t);for(let[d,f]of[[0,"#16170a40"],[.03,"#839fa613"],[.22,"#fffad701"],[.81,"#15171804"],[1,"#30221450"]])l.addColorStop(d,f);a.fillStyle=l,a.fillRect(0,0,e,t);for(let d=0;d<210;d++){a.fillStyle=d%3?"#3121150d":"#eef7fa08";let f=c()*e,m=c()*t*.33;a.fillRect(f,-m,c()*3+.4,c()*t)}for(let d=0;d<e*t/90;d++){let f=c()*e,m=c()**2*t;a.fillStyle=d%5?"#23242826":"#f3efda25",a.fillRect(f,d%3?t-m:m,.6+c()*2.8,.6+c()*2)}for(let d of[.065,.935])for(let f of[.245,.755]){for(let[m,x,g]of[[.014,.003,"#101315ac"],[.012,0,"#7c8989"],[.008,-.002,"#bccacc"],[.003,0,"#454447"]])a.beginPath(),a.arc(d*e,(f+x)*t,t*m,0,Math.PI*2),a.fillStyle=g,a.fill();a.fillStyle="#4833201e",a.fillRect(d*e-2,f*t+7,5,c()*t*.12)}let h=new Xt(o);h.colorSpace=pt,h.anisotropy=8,h.wrapS=h.wrapT=Hn;let u=new Ue({name:s,map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:i,roughness:.54,metalness:.045});return u.customProgramCacheKey=()=>"return-sheet-v2",u.onBeforeCompile=d=>{d.uniforms.signCar=r,d.fragmentShader=`uniform vec4 signCar;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      vec3 toCamera=transpose(mat3(viewMatrix))*vViewPosition;
      vec3 toLight=vec3(signCar.x,0.66,signCar.y)-cameraPosition+toCamera;
      float range2=max(1.,dot(toLight,toLight));
      vec3 axis=toLight*inversesqrt(range2);
      float beam=smoothstep(.78,.978,dot(axis.xz,signCar.zw));
      float sourceCos=dot(axis,transpose(mat3(viewMatrix))*normal);
      float align=dot(normalize(toCamera),axis);
      float returned=smoothstep(.05,.73,sourceCos)*smoothstep(.93,.998,align);
      totalEmissiveRadiance+=diffuseColor.rgb*beam*returned*(1.66/(1.+.00049*range2));
    `)},u}function bM(s,e,t,n){s.fillStyle="#07594b",s.fillRect(0,0,1152,400),s.lineWidth=6,s.strokeStyle="#f4f6ed",s.lineJoin="round",s.beginPath(),s.roundRect(15,15,1122,370,16),s.stroke(),s.fillStyle="#eff1e7",s.textAlign="left",s.font='bold 127px "Hiragino Sans",sans-serif',s.fillText(e,291,185,529),s.font="600 71px Arial",s.fillText(t,294,307,540),s.lineWidth=8,s.beginPath(),s.arc(979,143,78,0,Math.PI*2),s.stroke(),s.font="bold 76px Arial",s.textAlign="center",s.fillText(n,979,171),s.beginPath(),s.moveTo(164,311),s.lineTo(164,91),s.moveTo(90,174),s.lineTo(164,89),s.lineTo(237,174),s.lineWidth=32,s.stroke(),s.fillStyle="#e3ead1",s.font="600 50px Arial",s.fillText("C1",979,307)}function yM(s,e){s.fillStyle="#171e21",s.fillRect(0,0,768,512),s.lineWidth=6,s.strokeStyle="#e5b757",s.beginPath(),s.roundRect(13,13,742,486,20),s.stroke(),s.fillStyle="#ffb125",e<0&&(s.translate(768,0),s.scale(-1,1));for(let t of[86,384])s.beginPath(),s.moveTo(t,49),s.lineTo(t+142,49),s.lineTo(t+299,256),s.lineTo(t+142,463),s.lineTo(t,463),s.lineTo(t+157,256),s.closePath(),s.fill()}function Ug(s,{put:e,box:t,beam:n},i,r){let{plate:o,lip:a}=vM(),c=s.userData.signCar={value:new Fe(0,0,0,1)},l=new Ue({name:"Rolled zinc edge and reverse",color:8620164,metalness:.56,roughness:.48}),h=[["\u6E7E \u5CB8 \u7DDA","Bayshore","B"],["\u65B0\u3000\u6E2F","Shinko","K5"],["\u5927 \u9ED2 \u753A","Daikoku","K1"],["\u6A2A\u3000\u6D5C","Yokohama","K3"]].map(m=>Qd("Exit / "+m[1],1152,400,x=>bM(x,...m),.29,c)),u=[-1,1].map(m=>Qd("Bend / "+m,768,512,x=>yM(x,m),.36,c)),d=[50,100,150].map(m=>Qd("Brake / "+m,512,384,(x,g,p)=>{x.fillStyle="#efeee3",x.fillRect(0,0,g,p),x.fillStyle="#1c2024",x.textAlign="center",x.font="bold 212px Arial",x.fillText(m,256,257),x.fillStyle="#d34321",x.fillRect(0,309,g,75)},.17,c));function f(m,x,g,p,y,b,M=!1){let w=an(0,g,0),A=oe(p,y,b),S=(T,_,v)=>oe(T,_,v).applyQuaternion(w).add(x);e(a,l,x,A,w,!0),e(o,m,x,A,w,!1);for(let T of[-1,1]){let _=y*.245*T;if(t(i,S(0,_,-b*.5-.027),p*.94,.071,.068,g),t(r,S(0,_+.033,-b*.5-.036),p*.94,.009,.081,g),M){t(l,S(0,_,-b*.5-.178),.22,.091,.042,g);for(let v of[-1,1])t(r,S(.082*v,_,-b*.5-.18),.031,.036,.073,g)}}if(M){let T=-b*.5-.112,_=.78-x.y;n(i,S(0,_,T),S(0,y*.41,T),.097),t(l,S(0,_+.038,T),.247,.076,.247,g),t(r,S(0,_+.11,T),.16,.11,.16,g);for(let v of[-1,1])for(let R of[-1,1])t(i,S(.092*R,_+.083,T+.092*v),.029,.032,.029,g)}else for(let T=-3;T<=3;T++)t(i,S(T*1.2,0,-b*.5-.114),.091,y*.96,.096,g)}return{bend:(m,x,g)=>f(u[g>0?0:1],m,x,1.59,1.075,.067,!0),distance:(m,x,g)=>f(d[g],m,x,.91,.673,.056,!0),exit:(m,x,g)=>f(h[g%4],m,x,8.21,2.9,.146)}}var _M=`
  uniform vec4 lampViewport;
  varying vec4 lampFootprint;
  float det2(vec2 a,vec2 b){ return abs(a.x*b.y-a.y*b.x); }
  void diffuser(inout vec4 viewPos,inout vec4 clipPos){
    mat4 frame=modelViewMatrix*instanceMatrix;
    vec3 p=frame[3].xyz;
    // Avoid exploding perspective derivatives when a lamp passes the eye
    // outside the frustum. Long strips can still enter it through either end.
    vec3 bound=.5*(abs(frame[0].xyz)+abs(frame[1].xyz)+abs(frame[2].xyz));
    vec2 side=(abs(p.xy)-bound.xy)*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    if(p.z>-.05 || max(side.x,side.y)>(-p.z+bound.z)*1.08){
      clipPos=vec4(2.,2.,2.,1.);
      lampFootprint=vec4(0.);
      return;
    }
    vec2 viewport=lampViewport.zw;
    vec2 scale=-.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/p.z;
    vec3 u=frame[0].xyz,v=frame[1].xyz,w=frame[2].xyz;
    // Project the complete solid, including the side visible at grazing angles.
    vec2 x=scale*(u.xy-p.xy*(u.z/p.z));
    vec2 y=scale*(v.xy-p.xy*(v.z/p.z));
    vec2 z=scale*(w.xy-p.xy*(w.z/p.z));
    float area=det2(x,y)+det2(y,z)+det2(z,x);
    vec2 axis=length(v)>3.*max(length(u),length(w))?y:
             (length(w)>3.*max(length(u),length(v))?z:x);
    vec2 a=dot(axis,axis)>.0000001?normalize(axis):vec2(1.,0.);
    vec2 b=vec2(-a.y,a.x);
    float span=max(.0001,abs(dot(x,a))+abs(dot(y,a))+abs(dot(z,a)));
    vec2 radius=.5*vec2(span,area/span);
    vec2 local=position.xy*2.*(radius+1.501);
    lampFootprint=vec4(local,radius);
    // Place the optical surface on the front of the lens, keeping the
    // original direction to its centre for each view and reflection.
    float face=.5*(abs(u.z)+abs(v.z)+abs(w.z));
    // A grazing-angle sample can otherwise hit the casing half a pixel
    // in front of the emitting face. Bound the support to the lens filter
    // and keep depth testing for independent objects in the foreground.
    float footprint=1./max(abs(scale.y),.001);
    float shift=min(.023,footprint/max(4.,max(abs(p.x),abs(p.y))));
    face+=min(2.8,-p.z*shift)*(1.-smoothstep(1.,3.,min(radius.x,radius.y)));
    viewPos=vec4(p*max(.2,1.+face/p.z),1.);
    clipPos=projectionMatrix*viewPos;
    clipPos.xy+=(a*local.x+b*local.y)*2./viewport*clipPos.w;
  }
`,MM=`
  varying vec4 lampFootprint;
  // Integral from -infinity to t. The difference across both edges is
  // continuous even for a 0.05 pixel high lens crossing a sample centre.
  vec2 integratedLight(vec2 t){
    vec2 a=abs(t),k=max(1.5-a,0.);
    vec2 tail=mix(.5-.75*a+a*a*a/3.,k*k*k/6.,step(.5,a));
    return mix(tail,1.-tail,step(vec2(0.),t));
  }
  float lampCoverage(){
    vec2 p=abs(lampFootprint.xy),r=lampFootprint.zw;
    vec2 coverage=integratedLight(r-p)-integratedLight(-r-p);
    return clamp(coverage.x*coverage.y,0.,1.);
  }
`;function ep(s){let e={value:new Fe(0,0,1,1)};return s.name="Road light \u2022 area filter",s.transparent=!0,s.depthWrite=!1,s.customProgramCacheKey=()=>"road-led-area-v1",s.onBeforeRender=t=>t.getCurrentViewport(e.value),s.onBeforeCompile=t=>{t.uniforms.lampViewport=e,t.vertexShader=_M+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
diffuser(mvPosition,gl_Position);`),t.fragmentShader=MM+t.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=lampCoverage();
#include <opaque_fragment>`)},s}function zg(s,e){let t=new tt,n=[],i=[],r=[],o=[];for(let h=0;h<s.length;h+=3){let u=n.length/3;for(let[d,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(s[h],s[h+1],s[h+2]),i.push(e[h],e[h+1],e[h+2]),r.push(d,f);o.push(u,u+1,u+2,u,u+2,u+3)}t.setAttribute("position",new Re(n,3)),t.setAttribute("color",new Re(i,3)),t.setAttribute("uv",new Re(r,2)),t.setIndex(o);let a={value:new Fe},c=new mt({name:"Aviation and harbour lights",vertexColors:!0,transparent:!0,blending:zn,depthWrite:!1,uniforms:{lampViewport:a},vertexShader:`
      uniform vec4 lampViewport;
      varying vec3 power;
      varying vec2 pointPx;
      varying vec4 lobes;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float d=max(.5,-eye.z);
        float px=.5*lampViewport.w*projectionMatrix[1][1]/d;
        vec2 raw=px*vec2(.21,.505);
        vec2 variance=raw*raw+.3481;
        lobes=vec4(-.5/variance,vec2(.308,.028)*raw*raw/variance);
        pointPx=uv*(3.75*sqrt(variance.y));
        power=color*exp(-.00000152*d*d);
        gl_Position=projectionMatrix*eye;
        gl_Position.xy+=pointPx*2./lampViewport.zw*gl_Position.w;
      }`,fragmentShader:`
      varying vec3 power;
      varying vec2 pointPx;
      varying vec4 lobes;
      void main(){
        vec2 profile=exp(lobes.xy*dot(pointPx,pointPx));
        gl_FragColor=vec4(power*dot(profile,lobes.zw),1.);
      }`});c.onBeforeRender=h=>h.getCurrentViewport(a.value);let l=new We(t,c);return l.name="Rooftop signals",l.renderOrder=-3,l}function Ng(s){let e=[];s.traverse(a=>{!a.isInstancedMesh||a.geometry.type!=="BoxGeometry"||(a.userData.lightSource||a.name.endsWith(" lighting"))&&a.material.isMeshBasicMaterial&&!a.material.map&&!a.material.transparent&&e.push(a)});let t=new Ae,n=new k,i=new ye,r=new Tt(1,1),o=0;for(let a of e){let c=[],l=[];for(let d=0;d<a.count;d++){a.getMatrixAt(d,t);let[,f,m]=n.setFromMatrixScale(t).toArray().sort((g,p)=>g-p);(f<=.46&&m<=7?c:l).push(d)}if(!c.length)continue;let h=new kt(r,ep(a.material.clone()),c.length);h.renderOrder=-4,h.name=a.name+" / diffusers",h.userData.lightSource=!0,h.position.copy(a.position),h.quaternion.copy(a.quaternion),h.scale.copy(a.scale);let u=(d,f)=>{for(let[m,x]of f.entries())a.getMatrixAt(x,t),d.setMatrixAt(m,t),a.instanceColor&&(a.getColorAt(x,i),d.setColorAt(m,i));d.count=f.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere()};u(h,c),a.parent.add(h),l.length?u(a,l):a.removeFromParent(),o+=c.length}return o}function Bg(s){return Ii(384,768,(e,t,n)=>{e.fillStyle="#1d3036",e.fillRect(0,0,t,n),e.strokeStyle="#bcbeb0",e.lineWidth=7,e.strokeRect(12,12,t-24,n-24),e.textAlign="center",e.fillStyle="#dece9c",e.font="900 57px sans-serif",e.fillText("\u6771\u6E7E\u5927\u6A4B",192,97),e.fillRect(44,135,296,7),e.fillStyle="#e9e3cc",e.font="900 230px Arial",e.fillText("P"+s,192,392,321),e.fillStyle="#ec6e32",e.fillRect(19,456,346,103),e.fillStyle="#27272a",e.font="900 58px Arial",e.fillText("12.0 m",192,530),e.fillStyle="#becccc",e.font="bold 34px Arial",e.fillText("EAST BAY   /   03",192,634);for(let i=0;i<12;i++)e.fillRect(49+i*24,680,12,i%5?30:48);for(let i of[28,t-28])for(let r of[28,n-28])e.fillStyle="#687570",e.beginPath(),e.arc(i,r,9,0,2*Math.PI),e.fill()},.09)}function Og(s,e,{steel:t,dark:n,rust:i,warm:r}){let{box:o,beam:a}=s,c=ti(new Ue({name:"Marine enamel",color:4815489,roughness:.58,metalness:.32}),e.bridge,1),l=new Ue({name:"Rubber bellows",color:2106150,roughness:.76}),h=new Ue({name:"Weathered safety yellow",color:12023852,roughness:.64,metalness:.23}),u=[Bg(1),Bg(2)],d=(x,g)=>{let p=x*11.65;o(c,oe(p,-.31,g),1.54,.71,107,0,!0);for(let y of[-.593,.028])o(t,oe(p,y,g),1.71,.094,107);for(let y of[1,-1]){let b=p+x*(.71+y*.072);a(y===1?i:n,oe(b,.19,g-53.5),oe(b,.19,g+53.5),.122)}for(let y=-15;y<15;y++){let b=g+(y+.5)*107/30;a(n,oe(x*10.83,-1.51,b),oe(x*12.38,-.23,b),.28,!1,.21),o(n,oe(p+.725*x,.13,b),.49,.34,.134)}};function f(x,g){for(let p of[1,-1]){let y=x+p*1.98,b=(M,w,A=0)=>oe(M,w,y+A*p);for(let M of[12.55,13.49])o(c,b(0,M),24.38,.175,.529,0,!0),o(t,b(0,M-.087),24.48,.05,.613);for(let M=-6;M<=6;M++){let w=M*1.98;o(n,b(w,13.02),.148,1.18,.24),o(c,b(w,12.596,.225),.366,.343,.168),M<6&&a(c,b(w,12.58),b(w+1.98,13.47),.117,!0,.121)}o(n,b(0,13.59,.51),24.06,.095,1.44);for(let M of[14.08,14.62])a(M<14.5?t:h,b(-12,M,1.14),b(12,M,1.14),.066);for(let M=-12;M<=12;M+=1.5)o(t,b(M,14.1,1.14),.061,1.11,.061);for(let M=-9;M<=9;M+=6)o(n,b(M,12.429,.12),1.43,.153,.321),o(r,b(M,12.329,.174),1.19,.065,.219),o(t,b(M,12.41,-.23),.122,.21,.675)}for(let p=-5;p<=5;p++)o(n,oe(p*1.98,13.311,x),.16,.457,3.94,0,!0);for(let p of[-1,1]){let y=(b,M,w=0)=>oe(b*p,M,x+w);d(p,x),o(n,y(13,.275),2.68,.55,4.114,0,!0),o(c,y(13,.799),2.535,.502,4.003);for(let b of[1.074,5.86,11.61])o(t,y(13,b),2.42,.143,3.88),o(n,y(13,b+.094),2.371,.066,3.836);for(let b of[-1,1]){let M=b*1.948;o(c,y(12.19,7.24,M),.31,12.56,.241,0,!0),o(i,y(13.88,7.24,M),.194,12.55,.211);for(let w=0;w<5;w++)o(i,y(12.18,1.57+w*.79,M+.14*b),.325,.34,.068);for(let w=0;w<8;w++)o(t,y(12.19,1.49+1.51*w,M+b*.134),.38,.13,.094);o(n,y(13.023,6.52,b*1.949),1.396,2.633,.163),o(u[g],y(13.023,6.52,b*2.048),1.317,2.551,.062,b===1?0:Math.PI)}for(let b of[-.315,.315])a(t,y(11.648,.46,b),y(11.648,14.27,b),.082),a(n,y(11.743,1.12,b+1.124),y(11.743,12.56,b+1.124),.17);for(let b=0;b<38;b++)a(t,y(11.651,1.01+b*.34,-.312),y(11.651,1.01+b*.34,.312),.045);for(let b=0;b<6;b++){let M=1.327+b*2.12;for(let w of[-.314,.314])o(n,y(11.764,M,w),.339,.13,.13);o(c,y(11.754,M,1.1),.32,.149,1.18)}o(c,y(11.36,10.668),1.3,.228,3.09,0,!0);for(let b of[-1,1]){a(c,y(11.84,9.31,b*1.37),y(10.87,10.57,b*1.37),.144,!0,.12),o(h,y(10.831,11.16,b*1.402),.091,1.12,.091);for(let M of[11.25,11.69])a(h,y(10.83,M,b*1.402),y(11.96,M,b*1.402),.071)}for(let b of[11.25,11.69])a(h,y(10.83,b,-1.402),y(10.83,b,1.402),.071);for(let b=0;b<5;b++){let M=19.17+7.1*b,w=13-(M-13)*10.9/41;o(c,y(w,M),2.58,.42,3.99,0,!0),o(t,y(w,M+.26),2.44,.113,3.895)}o(n,y(2.1,55.78),2.57,.206,3.87),a(t,y(1.36,55.75),y(1.36,59.73),.144)}}function m(x,g,p){let y=g.clone().sub(x),b=y.length(),M=A=>x.clone().addScaledVector(y,A),w=(A,S,T,_)=>a(A,M(S-_/(2*b)),M(S+_/(2*b)),T);o(c,oe(x.x,.23,x.z),.962,.31,1.029,0,!0),o(n,oe(x.x,.407,x.z),.847,.089,.912),w(l,.019,.585,.84),w(t,.027,.669,.16),w(c,.038,.471,.444),w(n,.045,.516,.108),w(i,.053,.327,.29),w(l,.077,.323,.17),w(t,.085,.344,.132),p&&w(n,.091,.198,.307);for(let A of[-1,1])for(let S of[-1,1])o(t,oe(x.x+A*.352,.491,x.z+.37*S),.102,.093,.106)}return{portal:f,anchor:m}}var Zt=(s,e,t)=>new k(s,e,t),ni=(s,e,t=0,n=0)=>Zt(s.x+Math.cos(s.heading)*t-Math.sin(s.heading)*n,e,s.z-Math.sin(s.heading)*t-Math.cos(s.heading)*n),wM=Zt(0,1,0),SM=Zt(0,1,0),Vg=s=>new St().setFromAxisAngle(SM,s),uc=(s,e=.44,t=.52)=>new Ue({color:s,roughness:e,metalness:t}),fc=(s,e)=>new ut({color:new ye(s).multiplyScalar(e)});function TM(s,e){let t=new sn,n=new Mi(.5,.5,1,8),i=new Tt(1,1),r=new Map;function o(a,c,l,h,u,d){let f=a.id+"-"+c.id+"-"+d;r.has(f)||r.set(f,{shape:a,mat:c,shadow:d,matrices:[]}),r.get(f).matrices.push(new Ae().compose(l,u,h))}return{put:o,box:(a,c,l,h,u,d=0,f=!1)=>o(t,a,c,Zt(l,h,u),Vg(d),f),beam:(a,c,l,h,u=!1,d=0)=>{let f=l.clone().sub(c),m=Zt(h,f.length(),d||h),x=new St().setFromUnitVectors(wM,f.normalize());o(d?t:n,a,c.clone().lerp(l,.5),m,x,u)},commit(){for(let{mat:a,shape:c,matrices:l,shadow:h}of r.values()){let u=!e&&c===t&&a.isMeshBasicMaterial,d=new kt(u?i:c,u?ep(a.clone()):a,l.length);u&&(d.renderOrder=-4),l.forEach((f,m)=>d.setMatrixAt(m,f)),d.castShadow=h,d.receiveShadow=!a.isMeshBasicMaterial,s.add(d)}}}}function AM(s,e,t,n=.18){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Xt(i);return r.colorSpace=pt,r.anisotropy=8,new Ue({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.53})}function EM(s,e,t){let n=[],i=[],r=[],o=[],a=[],c=[[0,-.18,.21],[0,.19,.36],[.24,.55,.62],[.29,.78,.76],[.61,.78,1],[.61,-.35,.38]];for(let d of[-1,1])for(let f=0;f<=e.points.length;f++){let m=f*e.step,x=e.at(m);for(let[g,[p,y,b]]of c.entries()){let M=ni(x,y,(Cn+p)*d),w=n.length/3,A=c.length;n.push(...M.toArray()),i.push(m/3,(y+p)/2),a.push((d<0?56:60)+Ye.clamp(y/.78*4,.5,3.5),m/e.length),o.push(b*.84,b*.92,b),f&&g&&r.push(w-A-1,w-1,w,w-A-1,w,w-A)}}let l=new tt;l.setAttribute("position",new Re(n,3)),l.setAttribute("uv",new Re(i,2)),l.setAttribute("bakeUV",new Re(a,2)),l.setAttribute("color",new Re(o,3)),l.setIndex(r),l.computeVertexNormals();let h=new Ue({map:t.concrete,normalMap:t.concreteNormal,vertexColors:!0,normalScale:new de(.42,.42),side:gt,roughness:.8});h.userData.lightChart="barrier",yg(h,t.bridge,e.length,Math.ceil(e.length/3.7));let u=new We(l,h);u.castShadow=u.receiveShadow=!0,s.add(u)}function Hg(s,e,t,{bake:n=!1}={}){let i=TM(s,n),{put:r,box:o,beam:a,commit:c}=i,l=uc(7964294,.55,.48),h=uc(3423039,.68,.35),u=ti(uc(11946026,.62,.37),t.bridge,2),d=ti(uc(11578531,.81,.03),t.bridge,0),f=uc(8817549,.67,.22),m=fc(16760436,9),x=fc(10347519,6),g=fc(16722195,5),p=fc(16741390,2.7),y=Og({box:o,beam:a},t,{steel:l,dark:h,rust:u,warm:m}),b=Ug(s,i,l,h);EM(s,e,t);for(let _ of[359,562,803,1050,1380,1590]){let v=Math.sign(xn(e.at(_+19).heading,e.at(_-18).heading));for(let R=0;R<3;R++){let E=e.at(_-50*(R+1),v*(Cn+.295));b.distance(ni(E,1.73),E.heading-v*.18,R)}}let M=AM(1536,162,(_,v,R)=>{_.fillStyle="#11171e",_.fillRect(0,0,v,R),_.fillStyle="#eee",_.textAlign="center",_.font="italic 900 112px Arial",_.fillText("BAYSIDE   86",768,123);for(let E of[38,1183])for(let C=0;C<10;C++)_.fillStyle=C%3===0?"#b32914":"#ff5730",_.beginPath(),_.moveTo(E+C*27,138),_.lineTo(E+19+C*27,138),_.lineTo(E+67+C*27,24),_.lineTo(E+48+C*27,24),_.closePath(),_.fill()},.68),w=e.at(-.35);for(let _ of[-1,1])o(h,ni(w,3.36,11.05*_),.49,6.84,.66,w.heading,!0),o(p,ni(w,3.34,10.78*_),.062,5.18,.068,w.heading);o(h,ni(w,6),22.6,1.93,.57,w.heading,!0),r(new Tt,M,ni(w,6,0,-.318),Zt(17.61,1.86,1),Vg(w.heading),!1);let A=fc(15201279,3.34),S=(_,v,R,E,C,P,I)=>o(_,ni(w,R,v,-E),C,P,I,w.heading);for(let _ of[5.072,6.932])S(l,0,_,.353,22.18,.071,.14);for(let _=-2;_<=2;_++){let v=_*3.86;S(h,v,5.025,.45,2.22,.182,.224),S(A,v,5.012,.573,2.07,.06,.03),S(l,v,4.941,.505,2.27,.037,.348);for(let R of[-1,1])S(l,v+R*.884,5.096,.41,.08,.198,.217),S(h,v+R*.52,5.006,.599,.038,.083,.039)}for(let _ of[5.28,6.81])S(l,0,_,-.341,21.58,.079,.116);for(let _=-6;_<=6;_++){let v=_*1.66;S(l,v,6,-.353,.082,1.83,.123),S(h,v+.224,5.66,-.39,.339,.52,.193),S(p,v+.226,5.781,-.49,.132,.045,.013);for(let R of[5.44,6.57])S(h,v,R,-.437,.169,.16,.074)}for(let _ of[-1,1]){let v=_*9.78;for(let R of[5.53,6,6.47]){S(l,v,R,.378,1.08,.338,.152),S(h,v,R,.47,.982,.282,.12);for(let E=-2;E<=2;E++)S(g,v+E*.18,R,.54,.122,.138,.032)}}for(let _ of[-1,1]){let v=(E,C,P=.45)=>ni(e.at(E),C,(Cn+P)*_),R=Math.ceil(e.length/3.7);for(let E=0;E<R;E++){let C=e.length*E/R,P=C+e.length/R,I=e.at(C),N=xn(e.at(C+14).heading,e.at(C-14).heading)*_>.34;if(o(l,v(C,.95),.113,.49,.11,I.heading),a(l,v(C,1.13),v(P,1.13),.101),o(h,v(C,.37,.11),.046,.77,.033,I.heading),E%2===0&&(o(h,v(C,.67,.244),.086,.152,.362,I.heading),o(_>0?p:x,v(C,.67,.184),.055,.096,.27,I.heading)),N&&E%2===0&&b.bend(v(C,1.881,.247),I.heading-_*.595,_),C>480&&C<656||C>970&&C<1120||C>1330&&C<1480){o(l,v(C,1.83),.105,2.48,.072,I.heading);for(let z=0;z<6;z++)a(f,v(C,1.41+z*.32),v(P,1.41+z*.32),.032)}}for(let E=7;E<e.length;E+=32){if(E<85||E>e.length-22)continue;let C=e.at(E),P=(I,D,N=0)=>ni(C,I,_*D,N);o(h,P(1.32,10.91),.32,1.29,.32,C.heading),o(l,P(.83,10.91),.446,.087,.579,C.heading),o(l,P(1.28,10.74),.034,.55,.238,C.heading),o(h,P(1.382,10.716),.03,.08,.124,C.heading);for(let I of[-1,1])o(l,P(.92,10.797,I*.224),.088,.114,.081,C.heading);for(let I of[1.95,4.36,7.931])a(h,P(I-.073,10.91),P(I+.073,10.91),I<2?.36:.237);a(l,P(.72,10.91),P(8.1,10.91),.164,!0),a(l,P(8.07,10.91),P(9.18,10.08),.137,!0),a(l,P(9.16,10.1),P(9.52,8.27),.13),o(h,P(9.52,8.04),1.88,.145,.53,C.heading),o(l,P(9.641,8.18),1.47,.126,.427,C.heading),o(h,P(9.75,8.493),.68,.097,.326,C.heading);for(let I of[-1,1])o(l,P(9.472,8.037,I*.249),1.91,.077,.042,C.heading);o(m,P(9.438,8.02),1.61,.044,.434,C.heading),ln(s,P(9.32,8.02).toArray(),[1,.486,.186],88,.87,[-_*.22*Math.cos(C.heading),-1,_*.22*Math.sin(C.heading)]),o(u,P(1.77,10.912),.203,.42,.199,C.heading)}}for(let _=0;_<e.length;_+=6){let v=e.at(_+3);o(h,ni(v,-1.11),22.1,2.09,9.25,v.heading),_%36===0&&(o(d,ni(v,-5.68),5.8,7.2,3.6,v.heading),o(d,ni(v,-2.78),17,1.48,3.6,v.heading))}gr.forEach((_,v)=>{let R=e.at(_),E=R.heading,C=(P,I,D=0)=>ni(R,I,P,D);for(let P of[-1,1]){a(l,C(P*11.11,-.1),C(P*11.11,9),.39,!0);for(let D of[6.1,8.8])a(l,C(P*11.11,D),C(0,D),.27,!0);for(let D=0;D<7;D++)a(l,C(D*1.58*P,D%2?8.8:6.1),C((D+1)*1.58*P,D%2?6.1:8.8),.098);let I=P*4.47;b.exit(C(I,7.54,-.355),E,v+(P===1?1:0));for(let D of[-2.42,2.42])o(l,C(I+D,9.05,-.76),.105,.085,1.16,E),o(x,C(I+D,9.018,-1.27),1.19,.082,.29,E),ln(s,C(I+D,8.909,-1.27).toArray(),[.49,.81,1],13,.53);o(g,C(P*11.11,9.11),.2,.22,.2,E)}});for(let[_,v]of[37,-70].entries()){y.portal(v,_);for(let R of[-1,1]){let E=(C,P,I=0)=>Zt(R*C,P,v+I);a(d,E(13,-9),E(13,14),2.25,!0,3.7),a(d,E(13,13),E(2.1,54),2.22,!0,3.62),a(l,E(11.95,13,1.84),E(1.15,53,1.84),.26);for(let C of[-1,1]){let P=I=>E(12.9-10.35*I,14+39*I,C*1.873);for(let I=0;I<16;I++)a(x,P(I/16),P((I+.973)/16),.099,!1,.059)}o(u,E(2.1,54.8),2.26,1.9,3.63),o(g,E(2.1,55.91),.37,.56,.38);for(let C of[-1,1])for(let P=0;P<13;P++){let I=26+P*2.17,D=E(13-(I-13)*10.9/41,I,C*1.71),N=E(11.59,.1,C*(9+P*3.63));a(f,D,N,.114),a(l,N,N.clone().lerp(D,.087),.28),y.anchor(N,D,P%3===0),P%3===0&&o(m,N.clone().lerp(D,.092),.23,.15,.22)}}o(d,Zt(0,53,v),5.45,2,3.65),o(d,Zt(0,14.2,v),26.58,1.28,3.66,0,!0);for(let R of[-1,1])o(h,Zt(0,13.59,v+R*3.222),24.05,.106,.095),o(x,Zt(0,13.59,v+R*3.301),24,.037,.036)}let T=-39;for(let _=-575;_<T;_+=13){o(d,Zt(_,11.15,5),13.03,1.6,8.36,0,!0);for(let v of[-1,1])o(l,Zt(_,12.42,5+v*4.06),13.01,1.16,.19),o(h,Zt(_,10.31,5+v*3.2),13.03,.37,.46),o(p,Zt(_,12.39,5+v*4.16),.3,.14,.06),a(h,Zt(_,12.5,5+v*3.88),Zt(_,17.88,5+v*3.88),.104);o(h,Zt(_,17.84,5),.129,.14,8),o(h,Zt(_,17.35,5),13.12,.055,.045),e.nearest(_,5).distance>17&&_%26===-3&&(o(d,Zt(_,.95,5),2.39,19.18,4.4),o(d,Zt(_,9.69,5),3.49,1.27,7.6))}c()}var Ut=(s,e=1)=>new ye(s).multiplyScalar(e),Ze=Ut(3422275),Jt=Ut(2107185),wr=Ut(16756307,2.4),ko=Ut(12444415,1.72),Sr=Ut(16722449,3.9),Jh=null,Tr={kind:-2},$h=s=>({kind:8+s}),Wn=(s,e,t=3.62)=>({kind:s,seed:e,floorHeight:t}),RM=[["\u6681\u904B\u8F38","AKATSUKI     /     TRANSIT","#0a4950","#f5eecf"],["\u6771\u6E7E\u88FD\u9244","TOH-WAN    STEEL","#8d2414","#ffdb9b"],["\u73C8\u7432  \u5F25\u751F","KISSA    YAYOI","#1a1919","#fc854c"],["\u6D5C\u98A8\u30DB\u30C6\u30EB","HAMAKAZE    HOTEL","#1b2f47","#fedba2"],["\u6771\u6D0B\u96FB\u6A5F","TOYO     ELECTRIC","#092139","#7caad0"],["\u9752\u8449\u5009\u5EAB","A O B A      /      F R E I G H T","#153126","#bed7ac"],["\u30E2\u30FC\u30BF\u30FC\u5546\u4F1A","KAI    MOTOR    WORKS","#391b19","#ed5722"],["\u6F6E\u898B\u6E2F","S H I O M I     B A Y","#092936","#99e5de"]];function CM(){let s=document.createElement("canvas");s.width=1024,s.height=2048;let e=s.getContext("2d");for(let[n,[i,r,o,a]]of RM.entries()){let c=n*256;e.fillStyle=o,e.fillRect(0,c,1024,256),e.strokeStyle=a,e.lineWidth=6,e.strokeRect(18,c+17,988,222),e.lineWidth=2,e.strokeRect(29,c+28,966,200),e.fillStyle=a,e.font='900 136px "Hiragino Sans", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,512,c+107,908),e.font="bold 31px Arial",e.fillText(r,512,c+198,904),e.fillStyle="#02060b5c";for(let l=0;l<32;l++)e.fillRect(0,c+8*l,1024,2);for(let l=0;l<8;l++)e.fillRect(l*128,c,2,256)}let t=new Xt(s);return t.colorSpace=pt,t.anisotropy=4,t}function Gg(s,e,t){let n=new ut({vertexColors:!0,fog:!1,name:"Bayside elevations"});n.userData.bakeTint=new ye(.095,.112,.134);let i=CM();return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{offices:{value:s.office},homes:{value:s.homes},windowSky:{value:s.hdr},skyAngle:{value:Lg},cityAtlas:s.cityAtlas,cityEnergy:s.energy||{value:new de(1,.32)},sunBake:s.useBake||{value:0},flashA:{value:t?.[0].flash??new Fe(0,0,0,0)},flashB:{value:t?.[1].flash??new Fe(0,0,0,0)},stone:{value:s.concrete},lettering:{value:i},citySky:e?.uniform??{value:new Fe},solar:{value:wn}}),r.vertexShader=`
      attribute vec2 faceStyle;
      attribute vec2 facadePixel;
      varying vec2 facadeLux;
      #ifdef USE_INSTANCING
        attribute vec3 damage;
      #endif
      varying vec2 tile;
      varying vec2 address;
      varying vec3 pigment,world,axis;
      void main(){
        mat4 model=modelMatrix;
        vec3 P=position;
        tile=uv;
        pigment=color;
        #ifdef USE_INSTANCING
          model=model*instanceMatrix;
          if(faceStyle.x>=0.)tile+=damage.xy;
          // Crack open the edges, then expose the charred underside. Noise
          // is a function of the rest position, never of the frame number.
          float bend=sin(dot(P,vec3(1.17,5.82,1.27))+damage.x);
          P.xz*=1.-damage.z*(.19+.19*bend);
          P.y+=damage.z*bend*.86;
          pigment*=1.-.75*damage.z;
        #endif
        vec4 p=model*vec4(P,1.);
        world=p.xyz;
        axis=normalize(mat3(model)*normal);
        address=faceStyle;
        facadeLux=facadePixel;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,r.fragmentShader=`
      uniform sampler2D offices,homes,stone,lettering,windowSky,cityAtlas;
      uniform vec2 cityEnergy;
      uniform float sunBake;
      varying vec2 facadeLux;
      uniform float skyAngle;
      uniform vec4 citySky,flashA,flashB;
      uniform vec3 solar;
      varying vec2 tile,address;
      varying vec3 pigment,world,axis;
      float dice(vec2 v){
        vec3 a=fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float incident(vec4 F,vec3 n){
        vec3 l=F.xyz-world;
        return F.w*(.1+max(0.,dot(l,n))*inversesqrt(max(.01,dot(l,l))))/(1.+.004*dot(l,l));
      }
      vec3 weatherLight(vec3 lit,float dist,vec3 view){
        float h=max(0.,world.y);
        float noon=citySky.w;
        float facing=pow(max(0.,dot(solar,-view)),5.);
        float layer=exp(-h*.012);
        float d=max(0.,dist-54.);
        float fog=1.-exp(-d*(.00081+.00091*layer+.00079*citySky.y)-.00000145*d*d);
        vec3 haze=mix(vec3(.132,.145,.198),vec3(.013,.024,.052),citySky.x);
        haze+=vec3(.212,.098,.042)*facing*noon;
        haze+=vec3(.062,.026,.012)*layer*(.26+.74*noon);
        return mix(lit,haze,fog);
      }
      void main(){
        float style=floor(address.x+.5);
        float variant=address.y;
        vec3 eye=cameraPosition-world;
        float dist=length(eye);
        vec3 V=eye/max(.001,dist);
        vec3 n=normalize(axis);
        float night=citySky.x;
        float sunlight=citySky.w;
        float occlusion=.36+.64*smoothstep(-6.,44.,world.y);
        float sunlit=max(dot(n,solar),0.)*sunlight*smoothstep(-4.,50.,world.y+variant*20.);
        vec3 sky=mix(vec3(.58,.69,.93),vec3(.063,.116,.214),night);
        vec3 light=sky*(.64+.17*n.y)+vec3(1.75,.81,.37)*sunlit;
        vec3 c;
        if(style>=8.){
          vec2 uv=vec2(.004+.992*tile.x,1.-(style-8.+.995-.99*tile.y)/8.);
          vec3 art=texture2D(lettering,uv).rgb;
          c=art*(1.5+2.1*night)*pigment+.003;
        }else if(style>=0.){
          // A chart follows the metres of this face, never its repeating
          // window texture. Moving debris keeps the analytic lighting path.
          float fixedWall=step(.5,facadeLux.y)*sunBake;
          vec4 cache=textureLod(cityAtlas,(facadeLux+.5)/vec2(textureSize(cityAtlas,0)),0.);
          vec3 bounceLight=4.*cache.rgb*cache.rgb;
          float openSky=clamp(.09+6.73*bounceLight.b,0.,1.);
          float direct=max(0.,dot(n,solar))*sunlight*cache.a;
          vec3 illuminated=sky*.15+2.58*bounceLight*cityEnergy.x+
            vec3(2.34,1.22,.503)*direct;
          light=mix(light,illuminated,fixedWall);
          occlusion=mix(occlusion,.52+.48*openSky,fixedWall);
          vec2 block=floor(tile);
          vec2 uv=fract(tile);
          float r=dice(block+variant*79.);
          float turn=step(.51,r);
          uv.x=mix(uv.x,1.-uv.x,turn);
          vec2 corner=vec2(mod(style,2.),1.-mod(floor(style*.5),2.));
          vec2 st=(corner+.009+uv*.982)*.5;
          vec2 dx=dFdx(tile)*.491,dy=dFdy(tile)*.491;
          vec3 photo=style<3.5?textureGrad(offices,st,dx,dy).rgb:textureGrad(homes,st,dx,dy).rgb;
          float hot=smoothstep(.027,.196,photo.r-photo.b*.91)*smoothstep(.092,.48,photo.g+.38*photo.r);
          float cold=smoothstep(.44,.94,min(photo.r,photo.g));
          float bulb=max(hot,cold*.63);
          vec2 footprint=fwidth(tile)*vec2(3.,5.);
          float roomPixels=max(footprint.x,footprint.y);
          float resolved=1.-smoothstep(.12,.68,roomPixels);
          float neighbour=mix(.49,dice(floor(tile*vec2(3.,5.))+variant*122.),resolved);
          float on=smoothstep(.18,.69,neighbour+.17*r);
          // Distant tenants no longer turn a whole pixel on and off as a
          // window crosses its centre. Keep a fraction of their average flux.
          float energy=mix(.64,.14+.86*on,resolved);
          float emissive=energy*mix(min(.38,photo.r*.98+photo.g*.33),bulb,resolved);
          vec3 tenant=mix(vec3(1.,.85,.71),vec3(.83,.97,1.21),smoothstep(.37,.97,neighbour));
          vec3 indoor=tenant*photo*emissive*(.78+2.66*night);
          float glass=1.-smoothstep(.05,.24,photo.g);
          float thin=clamp(1.-dot(n,V),0.,1.);
          vec3 refl=reflect(-V,n);
          float spec=smoothstep(-.34,.24,refl.y);
          vec3 skyTint=mix(vec3(.075,.114,.167),vec3(.018,.035,.062),night);
          vec3 reflected=skyTint*(.15+.69*spec)*(.13+pow(thin,3.));
          reflected+=vec3(.28,.133,.049)*pow(max(0.,dot(refl,solar)),36.)*sunlight*
            mix(1.,cache.a,fixedWall)*(.21+min(1.,photo.b*5.));
          float module=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
          float joint=1.-.28*(1.-smoothstep(.001,.015+.07*roomPixels,module))*resolved;
          float low=mix(.98,mix(.84,1.12,r),resolved);
          // Faint deposits run below the lintels. Clouds and vertical
          // variations in sky colour remain coherent across many buildings.
          vec2 runoff=vec2((world.x+world.z)*.11,world.y*.012);
          float patina=texture2D(stone,runoff).g;
          float overhang=.78+.22*smoothstep(.01,.27,fract(1.-tile.y*5.));
          float shade=mix(1.,overhang*clamp(.84+.51*patina,.86,1.1),.62*resolved);
          float highSky=smoothstep(.025,.41,refl.y);
          reflected*=.79+.66*highSky;
          // Sample the same oriented HDR sky as the main view. The first
          // 6 degrees around the horizon are filled by the opposite shore.
          vec2 skyUV=vec2(fract(.5+(atan(refl.z,refl.x)+skyAngle)*.15915494),
            .5+asin(clamp(refl.y-solar.y+.033,-1.,1.))*.3183099);
          vec3 clouds=textureLod(windowSky,skyUV,0.).rgb;
          vec3 clearGlass=min(clouds,vec3(2.88))*
            mix(vec3(.11,.122,.166),vec3(.009,.017,.029),night);
          reflected+=clearGlass*highSky*(.19+.59*thin*thin);
          c=(photo*light*pigment*low*shade+glass*reflected)*occlusion*joint+indoor;
        }else if(style< -2.5){
          // A narrow luminous strip in a single solid parapet. Integrate
          // its coverage across the pixel and keep its area at distance.
          float px=max(.0001,fwidth(tile.y));
          float band=tile.y-.5;
          float w=.5*variant;
          float inside=clamp((min(band+.5*px,w)-max(band-.5*px,-w))/px,0.,1.);
          float amount=mix(inside,variant,smoothstep(.37,1.,px));
          c=mix(vec3(.017,.022,.033)*light,pigment*(.67+.56*night),amount);
        }else if(style< -1.5){
          c=pigment*(texture2D(stone,tile).rgb+.04)*light;
        }else{
          float power=max(max(pigment.r,pigment.g),pigment.b);
          float source=smoothstep(.62,1.4,power);
          c=pigment*mix(light*occlusion,vec3(.67+.56*night),source);
        }
        c+=vec3(1.,.245,.046)*(incident(flashA,n)+incident(flashB,n))*(.71+c*2.);
        gl_FragColor=vec4(weatherLight(c,dist,V),1.);
      }
    `},n}var PM=[18.8,22,21,19,16.5,15.1,17.6,18],IM=[5,6,5,5,5,3,5,5];function Ar(){let s=[],e=[],t=[],n=[],i=[];function r(c,l,h,u,d,f=Jh,m=1,x=1){let g=s.length/3;s.push(...c,...l,...h,...u);for(let b of[x,x,1,1])e.push(d.r*b*m,d.g*b*m,d.b*b*m),n.push(f?.kind??-1,f?.seed||0);let p=1,y=1;if(f?.kind>=0&&f.kind<8){let b=Math.hypot(l[0]-c[0],l[2]-c[2]);p=Math.max(.25,Math.round(b/PM[f.kind]*2)*.5),y=Math.max(.2,Math.abs(u[1]-c[1])/(f.floorHeight*IM[f.kind]))}else f?.kind===-2&&(p=Math.hypot(l[0]-c[0],l[2]-c[2])*.13,y=(u[1]-c[1])*.13);t.push(0,0,p,0,p,y,0,y),i.push(g,g+1,g+2,g,g+2,g+3)}function o(c,l,h,u,d,f,m,x=Jh,g=m,p=0){let y=u*.5,b=f*.5,M=Math.min(y*.74,b*.74,p),w=M?[[M-y,b],[y-M,b],[y,b-M],[y,M-b],[y-M,-b],[M-y,-b],[-y,M-b],[-y,b-M]]:[[-y,b],[y,b],[y,-b],[-y,-b]],A=w.map(([_,v])=>[c+_,l,h+v]),S=w.map(([_,v])=>[c+_,l+d,h+v]),T=w.length;for(let _=0;_<T;_++){let v=(_+1)%T,R=x?.kind>=0&&x.kind<8,E=M&&_%2===1&&M<2.2;r(A[_],A[v],S[v],S[_],E?Ze:m,E?null:x,R?.88+.12*Math.cos(_*6.283/T):.79+.21*Math.cos(_*6.283/T),R?.77:.91)}for(let[_,v]of[[S,!0],[A.slice().reverse(),!1]]){let R=s.length/3;for(let E of _){s.push(...E),n.push(-1,0),t.push(0,0);let C=v?1:.48;e.push(g.r*C,g.g*C,g.b*C)}for(let E=1;E<T-1;E++)i.push(R,R+E,R+E+1)}}function a(c){let l=new tt;return l.setAttribute("position",new Re(s,3)),l.setAttribute("color",new Re(e,3)),l.setAttribute("uv",new Re(t,2)),l.setAttribute("faceStyle",new Re(n,2)),l.setAttribute("facadePixel",new Ji(new Uint16Array(s.length/3*2),2)),l.setIndex(i),l.computeVertexNormals(),new We(l,c)}return{block:o,quad:r,mesh:a}}var Ds=1024,LM=1.6,DM=943080258;function FM(s,e){let t=[],n=new k,i=new k,r=new k;s.updateWorldMatrix(!0,!0),s.traverse(u=>{if(!u.isMesh||u.isInstancedMesh)return;let d=u.geometry,{position:f,faceStyle:m}=d.attributes;if(!m)return;let x=u.userData.facadeSpacing||LM,g=(p,y)=>1+Math.ceil(Math.round(p.distanceTo(y)*1e3)/(x*1e3));for(let p=0;p<f.count;p+=4){let y=m.getX(p);y>=0&&y<8&&(n.fromBufferAttribute(f,p),i.fromBufferAttribute(f,p+1),r.fromBufferAttribute(f,p+3),t.push({o:u,i:p,w:g(n,i),h:g(n,r)}))}}),t.sort((u,d)=>d.h-u.h||d.w-u.w);let o=0,a=1,c=0,l=0,h=17;for(let{o:u,i:d,w:f,h:m}of t){if(o+f>Ds&&(a+=c,o=0,c=0),f<2||m<2||f>Ds||a+m>Ds)throw Error("\u041F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");c=Math.max(c,m);let{position:x,facadePixel:g}=u.geometry.attributes;n.fromBufferAttribute(x,d).applyMatrix4(u.matrixWorld),i.fromBufferAttribute(x,d+1).applyMatrix4(u.matrixWorld).sub(n),r.fromBufferAttribute(x,d+3).applyMatrix4(u.matrixWorld).sub(n);for(let p of[o,a,f,m,n.x,n.y,n.z,i.x,i.z,r.y])h=Math.imul(h^Math.round(p*1e3),16777619)>>>0;e?e(o,a,f,m,n,i,r):(g.setXY(d,o,a),g.setXY(d+1,o+f-1,a),g.setXY(d+2,o+f-1,a+m-1),g.setXY(d+3,o,a+m-1)),l+=f*m,o+=f}return[DM,Ds,t.length,l,h]}function Wg(s,e){if(e.byteLength!==24+Ds*Ds*4)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");let t=new Uint32Array(e,0,6);if(!t[5]||!FM(s).every((i,r)=>i===t[r]))throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0433\u043E\u0440\u043E\u0434\u0443");let n=new jt(new Uint8Array(e,24),Ds,Ds);return n.minFilter=n.magFilter=ot,n.needsUpdate=!0,n}function kM({block:s},e){s(337,10.25,-95,18,1.65,58,Ze),s(337,19.9,-95,19,1,58,Jt),s(337,20.9,-95,14,.6,54,Ze),s(337,-4.7,-119,18,24.6,10,Ut(16773855),Wn(2,e()),Ze);for(let t of[-1,1]){s(337+t*6.65,11.9,-95,4.7,.63,58,Ze),s(337+t*4.65,12.53,-95,.31,.06,58,wr),s(337+t*6,19.55,-95,.55,.35,58,ko),s(337+t*8.75,12.53,-95,.5,1.3,58,Ze);for(let n=0;n<6;n++){let i=-68-10*n;s(337+t*6,-4.7,i,1.55,15,1.55,Ze),s(337+t*8.75,12.4,i,.5,7.5,.56,Ze),s(337+t*8.75,16.6,i-4.75,.5,.3,9.5,Ze)}}s(337,19.8,-65.93,19.2,.27,.36,wr)}function UM(s,e){let{block:t,quad:n}=s,i=Ut(16738332,1.36),r=Ut(11678738,.89),o=Ut(16771278,2);t(0,-4.7,0,68,6,68,Ze),t(0,1.3,0,44,10,42,Jt),t(0,9.4,0,44.8,.55,42.8,wr);function c(h,u,d,f){let m=new k().subVectors(u,h).normalize(),x=Math.abs(m.y)>.9?new k(1,0,0):new k(0,1,0);x.cross(m).normalize();let g=new k().crossVectors(m,x),p=M=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([w,A])=>M.clone().addScaledVector(x,w*d/2).addScaledVector(g,A*d/2).toArray()),y=p(h),b=p(u);for(let M=0;M<4;M++){let w=(M+1)%4;n(y[M],y[w],b[w],b[M],f,Jh,M%2?.55:1)}}let l=[[1.3,30],[13,24],[24,19],[33,15.4],[42,12.5],[50,10.5],[58,9],[65,8],[72,7],[79,6.6],[87,6],[94,5.6],[101,5],[108,4.4],[115,3.8],[122,3.2],[128,2.7],[135,2.1],[142,1.65]].map(([h,u])=>[[u,u],[-u,u],[-u,-u],[u,-u]].map(([d,f])=>new k(d,h,f)));for(let h=1;h<l.length;h++){let u=l[h-1],d=l[h],f=h<6?.9:h<14?.55:.37;for(let m=0;m<4;m++){let x=(m+1)%4;if(c(u[m],d[m],2.1*f,i),c(d[m],d[x],f,i),h>2)c(u[m],d[x],f,r),c(u[x],d[m],f,r);else{let g=new k().subVectors(u[x],u[m]).normalize();for(let p of[m,x]){let y=p===m?1:-1,b=u[p].clone().addScaledVector(g,y*(h===1?5:9)),M=d[p].clone().addScaledVector(g,y*(h===1?9:19));c(b,M,1.4,i),c(b,d[p],f,r)}}}}for(let[h,u,d]of[[71,22,8],[121,11,5]]){t(0,h,0,u,d,u,r),t(0,h+1.4,0,u+.4,d*.48,u+.4,Jt);for(let f=0;f<2;f++)t(0,h+1.6+f*d*.3,0,u+.6,.86,u+.6,o);t(0,h+d,0,u+1.4,.94,u+1.4,i);for(let f of[-u/2,u/2])e(f,h+d+1.2,u/2,Sr)}for(let h=0;h<9;h++){let u=3.3-.32*h;t(0,142+h*4,0,u,4,u,h%2?o:r)}t(0,178,0,.72,1.55,.72,r),e(0,180,0,Sr),e(0,142,1.8,o)}var Qh=[11984122,10798302,15852240,8623531,15067638,15320228],eu=Ut(9274752),dc=Ut(2236973),zM=Ut(13616296),NM=Ut(16034129,1.9),tp=Ut(6314323),pn=-4.7,Xg=[0,1,2,3,4,6,7];function qg(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=1.5+o()*4,u=e+(o()-.5)*n*.29;if(l(u,r,t,n*.39,h,i*.42,Ze),l(u,r+h,t,n*.42,.32,i*.46,Jt),!c){let d=2+Math.floor(o()*3);for(let f=0;f<d;f++){let m=e+(f-(d-1)/2)*2.36;l(m,r,t-i*.34,1.85,1.3,2.16,tp),l(m,r+1.3,t-i*.34,1.62,.19,1.78,Jt)}if(o()<.45){let f=e-n*.31,m=t+i*.26;for(let x of[-1,1])l(f+x*1.16,r,m,.29,2.15,2.8,Jt);l(f,r+2.15,m,3.6,3.42,3.6,eu,null,Ze,1.04),l(f,r+5.57,m,3.9,.38,3.9,Ze,null,Ze,1.12)}}if(c||o()<.23){let d=r+h+.32,f=(c?7:2)+o()*12;if(l(u,d,t,.65,f*.39,.65,Ze),l(u,d+f*.39,t,.32,f*.61,.32,tp),a(u,d+f+.29,t,Sr),c)for(let m of[-1,1])l(u+1.05*m,d+f*.27,t,1.69,.23,.27,Jt),l(u+1.816*m,d+f*.218,t,.36,2.35,.59,eu)}}function BM(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=Math.floor(o()*5),u=h===3?Math.min(n,i)*.24:.72+o()*.92,d=[3,0,2,0,7][h],f=Ut(Qh[Math.floor(o()*Qh.length)],.64+.61*o()),m=c<3,x=h===0?3:h===2?1:2,g=h%2===0?NM:ko,p=pn,y=3.16+o()*.68,b=Wn(d,o(),y),M=Math.max(6,r*(.09+o()*.12));l(e,p,t,n,M,i,f,Wn(1,o(),3.7),Jt,.64),p+=M;for(let w=0;w<=x;w++){let A=w===0,S=A?(r-M)*(.68+.13*o()):(r+pn-p)/(x-w+1);if(l(e,p,t,n+.34,.86,i+.34,dc,null,Ze,u),A?(n*=.91,i*=.92):(n*=h===0?.76:.88,i*=.82),l(e,p+.86,t,n,S-.86,i,f,b,Jt,u),m&&h===0)for(let T of[-1,1]){let _=e+T*(n*.5-u-1.13);l(_,p+.86,t+i*.5+.18,1.23,S-.86,.64,Ze)}p+=S}if(h===0||h===4){l(e,p,t,n+.78,.59,i+.78,Jt,null,Ze,u),p+=.59;let w=Math.max(5,Math.floor(n/1.44)),A=h===0?5.8:2.6;l(e,p,t,n*.93,A,i*.93,g,null,Ze,u);for(let S=0;S<w;S++)l(e+((S+.5)/w-.5)*(n*.89-u),p,t+i*.465+.21,.57,A+.77,.66,Ze);p+=A,l(e,p,t,n+.56,.64,i+.56,Jt,null,Ze,u),p+=.64}else l(e,p,t,n+.78,1.76,i+.78,g,{kind:-3,seed:.53/1.76},Ze,u),p+=1.76;qg(s,e,t,n,i,p,o,a,!0)}function OM(s,e,t,n,i,r,o,a,c,l){let{block:h,quad:u}=s,d=Xg[Math.floor(Xg.length*o())],f=Ut(Qh[Math.floor(o()*Qh.length)],.61+.58*o()),m=4.62+o()*.7;h(e,pn,t,n,m,i,f,Wn(3,o(),4.5),Jt);let x=pn+m;h(e,x,t,n+.71,.63,i+.81,Ze);let g=r-m-.63,p=Wn(d,o(),3.05+o()*.59),y=d===0||d===3?1.51:0,b=x+.63+g,M=c<2&&o()<.58,w=M?n-5.15:n,A=M?e-2.575:e;if(h(A,x+.63,t,w,g,i,f,p,Jt,y),M){let S=e+n*.5-2.575;h(S,x+.63,t-1.27,5.15,g+2.7,i-2.54,f,Wn(5,o(),4.25),dc),h(S,b+2.7,t-1.27,5.43,.31,i-2.21,Ze)}if(h(A,b,t,w+.27,.6,i+.36,Jt,null,Ze,y),c<2){let S=t+i*.5;if(d===4||d===7){let T=Math.round(g/(p.floorHeight*1.03));for(let _=1;_<T;_++){let v=b-g+g*_/T;h(A,v,S+.35,w+.12,.27,.83,_%2?eu:Ze)}}if(o()<.44){let T=1.25+o()*.955;for(let _ of[-1,1])h(A+_*(w*.5-1.48),x+.64,S+.38,.46,g,.93,Ze);h(A,x+.34,S+.74,w-1.51,.74,T,o()<.5?wr:ko,{kind:-3,seed:.14/.74},Ze)}}if(c<3&&qg(s,A,t,w,i,b+.6,o,a,!1),c<2&&w>13&&o()<.34){let S=Math.floor(o()*8),T=Math.min(19,w*.69),_=T/4,v=A+(o()-.5)*w*.18,R=b+1.48,E=t+i*.5+1.08;for(let C of[-1,1])h(v+C*T*.34,b+.6,E-1.54,.32,_+1.61,.38,Ze);h(v,R-.24,E-1.18,T+.48,_+.48,1.18,Jt),u([v-T*.5,R,E],[v+T*.5,R,E],[v+T*.5,R+_,E],[v-T*.5,R+_,E],Ut(16777215,.65+.18*o()),$h(S))}}function VM({block:s},e,t,n,i){let r=Ut(12044232),o=Ut(7581896),a=Ut(16764809,1.12);s(e,pn,t,93,7.2,39,Ze,Wn(5,n(),3.6),dc,1.5);for(let c=0;c<19;c++){let l=86*Math.sqrt(1-Math.pow((c+.65)/19,1.61)),h=pn+7.2+6.35*c,u=e-43+l*.5;s(u,h,t,l,5.52,29.4,o,Wn(0,n(),2.75),Ze,1.1),s(u,h+5.52,t,l+1.2,.83,30.7,r,null,Ze,1.5),s(u,h+5.37,t+14.94,l-2,.17,.4,c%4===1?a:Jt);for(let d of[-1,1])s(e-43+l,h+3.6,t+9.4*d,.45,3.6,.45,dc)}s(e-45,pn,t,7.2,142,33,r,Wn(1,n(),3.2),Ze),s(e-45,137.3,t,4.5,7.8,30,Jt),s(e-45,145.1,t,1.2,14,1.2,dc),i(e-45,159.5,t,Sr);for(let c of[-1,1])s(e-45+2.9*c,pn,t+16.85,.76,142,.85,Ze),s(e-45+2.9*c,35,t+17.28,.36,102,.17,a)}function jg(s,e,t={},n){let i=ht(43901),r={value:null},o=Gg({...t,cityAtlas:r},e,n),a=[],c=[],l=new rt;l.name="Harbour skyline";let h={towers:0,blocks:0};s.add(l);let u=Ar(),d=ht(3435);for(let m=0;m<5;m++){let x=-116+m*18.6,g=9+d()*4,p=9+d()*8,y=-301-g*.5;u.block(x,pn,y,17.18,p,g,Ut(14081760),Wn(m%2?6:5,d(),3.3),Ze,.41),u.block(x,pn+p,y,17.53,.48,g+.43,Ze),u.block(x+2,pn+p+.48,y-1,6.3,2.58,4.7,eu,Tr,Ze);for(let b of[-1,1])u.block(x+5.1*b,pn+p+.48,y+1,.71,d()*6+2.5,.76,Ze),u.block(x+5.13*b,pn+.13,-296.7,.182,6.27,.21,Ze),u.block(x+5.13*b,pn+6.4,-296.4,.27,.23,1.22,wr)}let f=u.mesh(o);f.name="Quay buildings",l.add(f);for(let[m,x,g,p,y,b]of[["north",-900,-290,0,1400,260],["west",-475,342,Math.PI/2,587,205],["south",440,342,Math.PI,902,243],["tower",42,-330,0,0,0],["island",516,-476,-Math.PI/2,912,186]]){let M=function(S,T,_,v){a.push(x+S*Math.cos(p)+_*Math.sin(p),T,g-S*Math.sin(p)+_*Math.cos(p)),c.push(v.r,v.g,v.b)},w=Math.max(1,Math.ceil(y/215)),A=y/w;for(let S=0;S<w;S++){let T=Ar(),{block:_}=T,v=S*A,R=v+A;if(m==="tower")UM(T,M);else{m==="west"&&v<=337&&R>337&&kM(T,i),_((v+R)*.5,-10,-b/2,A,5.3,b,zM,Tr,Ze),_((v+R)*.5,pn,-.77,A,.66,1.54,tp);for(let I=v+9;I<R;I+=32)_(I,pn-1.95,.29,.59,2.42,.62,Ze),_(I,pn,-2.12,.22,5.5,.22,Ze),_(I,pn+5.5,-1.86,.7,.2,.96,Ze),M(I,pn+5.72,-1.3,wr);m==="island"&&v<=281&&R>281&&(VM(T,281,-31,i,M),h.towers++);let C=Math.floor(b/46),P=(b-7)/C;for(let I=0;I<C;I++)for(let D=v+4;D<R-18;){let N=Math.min(R-D-3,18+i()*29),z=18+i()*(P-24),j=D+N/2,K=-7-P*(I+.5)+i()*2-.96,te=j+x;if(D+=N+4.6+i()*9,m==="north"&&Math.abs(te-42)<39+N/2&&K>-111||m==="north"&&te+N/2>-178&&te-N/2<9&&K>-135||m==="west"&&Math.abs(j-337)<12+N/2&&I<3||m==="island"&&I===0&&Math.abs(j-281)<51+N*.5)continue;let pe=m==="north"&&te>94&&te<273-.35*K,me=!pe&&I>0&&i()<(I===1?.24:.44)?68+i()*92:14+i()*(I?41:23);pe&&(me=10+i()*13),m==="island"&&Math.abs(j-281)<80&&(me=Math.min(me,28+i()*27)),m==="north"&&K<-155&&Math.abs(te-(186-g-K)*.53)<N*.5+11&&(me=Math.min(me,(186-g-K)*.18-27)),m==="north"&&te>-156&&te<106&&(me=Math.min(me,42+i()*22)),me>62?(BM(T,j,K,N,z,me,i,M,I),h.towers++):(OM(T,j,K,N,z,me,i,M,I,m),h.blocks++)}}let E=T.mesh(o);E.name="Skyline / "+m+" / "+S,m==="island"&&(E.userData.facadeSpacing=2.65),E.position.set(x,0,g),E.rotation.y=p,l.add(E)}}return l.add(zg(a,c)),l.userData=h,t.cityLight&&(r.value=Wg(l,t.cityLight)),l}var In=(s,e,t)=>new k(s,e,t),Uo=3164747,vi=3687496,tu=726296,Xn=5792608,Er=13413757,Yg=16750121,Rr=6773835,nu=10704937;function us(s,e,t,n=8){let i=ht(n),r=[],o=[],a=[],c=[],l=[];function h(m,x,g=16,p=0,y=.03){let b=new ye(x),M=r.length/3,w=In(0,1,0),A=In(1,0,0),S=null,T=null,_=0,v=m.map(([I,D,N])=>In(I,D,N)),R=v[1].clone().sub(v[0]).normalize(),E=Math.abs(R.x)<.93?A:w,C=m.reduce((I,D)=>Math.max(I,D[3]),0),P=Array.from({length:g},()=>1+(i()-.5)*y);for(let I=0;I<m.length;I++){let D=v[I],N=v[Math.min(I+1,v.length-1)].clone().sub(v[Math.max(I-1,0)]).normalize();T?(T.applyQuaternion(new St().setFromUnitVectors(S,N)),_+=v[I-1].distanceTo(D)):T=E.clone().addScaledVector(N,-E.dot(N)).normalize();let z=new k().crossVectors(N,T).normalize();S=N;let[,,,j,K=j,te=1]=m[I];for(let pe=0;pe<g;pe++){let ae=2*Math.PI*pe/g,me=P[pe]*(1+y*(Math.sin(5*ae+.17*I)+.6*Math.cos(9*ae-.51*I))),Se=D.clone().addScaledVector(T,Math.cos(ae)*j*me).addScaledVector(z,Math.sin(ae)*K*me);r.push(...Se.toArray());let Z=te*(.91+i()*.18);if(a.push(b.r*Z,b.g*Z,b.b*Z),c.push(p),l.push(C*6.28*pe/(g*14),_/14),I){let le=M+I*g,ne=(pe+1)%g;o.push(le+pe-g,le+ne-g,le+pe,le+ne-g,le+ne,le+pe)}}}}function u(m,x,g,p,y,b,M,w=0,A=14){let S=[];for(let T=0;T<=8;T++){let _=(T/8-.5)*Math.PI;S.push([m,x+Math.sin(_)*y,g,Math.cos(_)*p,Math.cos(_)*b,.68+.31*T/8])}h(S,M,A,w,w?0:.036)}function d(m,x,g,p,y,b=0,M=.043){let w=[];for(let A=0;A<=7;A++){let S=A/7,T=1-S,_=m.map((R,E)=>T*T*R+2*T*S*x[E]+S*S*g[E]),v=p*(.017+Math.pow(T,.79));w.push([..._,v,v*.86,.68+.41*S])}h(w,y,p<1?6:10,b,M)}function f(m=null){let x=new tt;for(let[y,b,M]of[["position",r,3],["color",a,3],["glow",c,1],["uv",l,2]])x.setAttribute(y,new Re(b,M));let g=new Float32Array(r.length/3);if(m)for(let y=0;y<g.length;y++)g[y]=m(r[3*y],r[3*y+1],r[3*y+2]);else g.fill(-1);x.setAttribute("hinge",new It(g,1)),x.setIndex(o),x.computeVertexNormals();let p=new We(x,e);return m&&(p.frustumCulled=!1),p.name=t,p.userData.skipBake=!0,s.add(p),p}return{loft:h,bulb:u,spine:d,finish:f}}function Kg(s,e,t){return new mt({name:"Leviathan / tidal scales",vertexColors:!0,side:gt,uniforms:{bulk:{value:Array.from({length:16},()=>new Fe)},spine:{value:Array.from({length:24},()=>new Ae)},skin:{value:e},sky:s.uniform,solar:{value:wn},tide:{value:0},strikeA:{value:t[0].flash},strikeB:{value:t[1].flash}},vertexShader:`
      attribute float glow,hinge;
      uniform mat4 spine[24];
      varying float emission;
      varying vec3 P,N,C,rest,restNormal;
      void main(){
        C=color;emission=glow;restNormal=normal;
        vec4 p=vec4(position,1.);
        vec3 n=normal;
        if(hinge>=0.){
          int i=int(hinge);
          float f=fract(hinge);
          mat4 skinning=spine[i]*(1.-f)+spine[i+1]*f;
          p=skinning*p;
          n=mat3(skinning)*n;
        }
        vec4 w=modelMatrix*p;
        P=w.xyz;rest=position;
        N=normalize(transpose(mat3(viewMatrix))*normalMatrix*n);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform sampler2D skin;
      uniform vec4 sky,strikeA,strikeB,bulk[16];
      uniform vec3 solar;
      varying vec3 P,N,C,rest,restNormal;
      vec3 hide(vec3 p,vec3 w){
        return texture2D(skin,p.xy,.81).rgb*w.z+texture2D(skin,p.zy,.81).rgb*w.x+texture2D(skin,p.zx,.81).rgb*w.y;
      }
      // Differentiate a prefiltered displacement in the rest frame. Quad
      // derivatives of the sampled colour can jump when a scale crosses
      // the hardware's two-by-two fragment boundary on a grazing surface.
      float relief(vec3 p,vec3 w,vec3 u,vec3 v){
        return textureGrad(skin,p.xy,u.xy,v.xy).g*w.z+
               textureGrad(skin,p.zy,u.zy,v.zy).g*w.x+
               textureGrad(skin,p.zx,u.zx,v.zx).g*w.y;
      }
      float rise(vec3 p,vec3 w,vec3 u,vec3 v,vec3 stepUV){
        return relief(p+stepUV,w,u,v)-relief(p-stepUV,w,u,v);
      }
      vec2 visibility(vec3 n){
        float openness=1.,lit=1.;
        for(int i=0;i<16;i++){
          vec3 r=bulk[i].xyz-P;
          float d2=dot(r,r)+.001,rad=bulk[i].w;
          float k=clamp(rad*rad/d2,0.,1.);
          float lambert=clamp(.23*k+dot(n,r)*inversesqrt(d2),0.,1.);
          openness*=1.-.77*lambert*k;
          float align=dot(r,solar);
          float softness=rad*.24+max(align,0.)*.042;
          float miss=sqrt(max(.01,d2-align*align));
          float blocked=(1.-smoothstep(rad-softness,rad+softness,miss))*smoothstep(.0,rad*.7,align);
          lit*=1.-.9*blocked;
        }
        return vec2(openness,lit);
      }
      uniform float tide;
      varying float emission;
      float lightFrom(vec4 source,vec3 n){
        vec3 delta=source.xyz-P;
        return source.w*(.38+.62*max(0.,dot(normalize(delta),n)))/(1.+.0023*dot(delta,delta));
      }
      void main(){
        vec3 view=normalize(cameraPosition-P);
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 weight=pow(abs(restNormal),vec3(3.));
        weight/=max(.001,weight.x+weight.y+weight.z);
        vec3 albedo=hide(rest*.0208,weight)*.84+hide(rest*.0721,weight)*.28;
        vec2 vis=visibility(n);
        vec3 rx=cross(dFdy(P),n),ry=cross(n,dFdx(P));
        float det=dot(rx,dFdx(P));
        vec3 tex=rest*.0208;
        vec3 dx=dFdx(tex),dy=dFdy(tex);
        float filterWidth=mix(2.93,2.24,smoothstep(.13,.48,min(length(dx),length(dy))*48.08));
        vec3 u=dx*filterWidth,v=dy*filterWidth;
        float hx=rise(tex,weight,u,v,dx*1.21);
        float hy=rise(tex,weight,u,v,dy*1.21);
        vec3 slope=(rx*hx+ry*hy)*sign(det)*mix(.58,.18,smoothstep(.12,.45,C.g))/max(.00001,abs(det));
        n=normalize(n-slope*inversesqrt(1.+3.5*dot(slope,slope)));
        float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float direct=clamp(dot(solar,n),0.,1.)*vis.y;
        float edge=clamp(.22+.8*dot(n,normalize(vec3(-.57,.6,.16))),.0,1.);
        float hit=lightFrom(strikeA,n)+lightFrom(strikeB,n);
        vec3 key=vec3(3.24,1.74,.72)*sky.w*direct;
        vec3 fill=mix(vec3(.18,.27,.35),vec3(.037,.074,.14),sky.x);
        float salt=smoothstep(.24,.74,albedo.g);
        float wet=1.-smoothstep(-2.,40.,P.y);
        vec3 dermis=(albedo*6.88+.19)*C+vec3(.073,.067,.049)*salt;
        dermis*=.28+.72*vis.x;
        dermis*=1.-.28*wet;
        vec3 c=dermis*(key+fill*(.38+.62*n.y+edge*1.75)+vec3(12.3,4.9,1.83)*hit);
        float sunGlint=pow(max(0.,dot(n,normalize(view+solar))),17.);
        float skyGlint=pow(max(0.,dot(n,normalize(view+vec3(-.51,.86,.04)))),28.);
        c+=sky.w*vec3(1.,.51,.2)*(.47*sunGlint*vis.y+.67*rim*direct);
        c+=vec3(.076,.111,.136)*(rim*edge+skyGlint)*(.78+.47*wet)*vis.x;
        float scattering=pow(max(0.,dot(-view,solar)),9.);
        c+=rim*scattering*sky.w*vec3(.68,.28,.095)*smoothstep(.09,.62,albedo.r);
        if(emission>.001)c=C*emission*(.96+.04*sin(tide*1.8)+hit*.6);
        float d=length(P-cameraPosition);
        float fog=1.-exp(-(.0008+.00059*sky.y)*max(0.,d-66.)-.00000081*d*d-.26*exp(-max(P.y,0.)*.071));
        vec3 haze=mix(vec3(.11,.127,.168),vec3(.012,.028,.049),sky.x);
        haze+=vec3(.18,.068,.023)*sky.w*pow(max(0.,dot(-view,solar)),5.);
        gl_FragColor=vec4(mix(c,haze,fog),1.);
      }`})}var HM=6234397,GM=4200217,np=9798245,qn=4739922;function WM(s,e){let t=us(s,e,"Estuarine skull",937),n=ht(219);t.loft([[0,2,-12,1],[0,2,-9,9.5,8],[0,2,-5,12.9,10],[0,2,1,13.1,10.3],[0,2,6,11.85,9.8],[0,2,10,10.2,7.7],[0,2,15,8.5,5.7],[0,2,21,7.1,4.36],[0,2,25,6.95,4.18],[0,2,27,6,3.48],[0,2,28.7,4.2,2.67],[0,2,29.6,.06]],vi,36,0,.033),t.loft([[0,-4.9,2,3,.4],[0,-4.61,7,10,2.3],[0,-4.41,14,8.5,1.8],[0,-3.65,20,7.15,1.49],[0,-2.81,25.3,6.1,1.52],[0,-2,27,3.7,1.02],[0,-1.64,28,.12]],GM,23,0,.013),t.bulb(0,-6.4,5,8.42,4.35,5.2,2493967);let i=us(s,e,"Mandible",1702);i.loft([[0,-1,-4,3],[0,-1,1,11.5,5.5],[0,-1,6,10.81,5.15],[0,-1,15,8.86,4],[0,-1,21,7.12,3.19],[0,-1,24.21,6,3.49],[0,-1,26.31,3.31,2.6],[0,-1,27,.14]],qn,29,0,.032),i.loft([[0,2.2,0,2],[0,2.2,6,10.23,3.1],[0,2.2,14,8.47,2.27],[0,2.2,20,6.23,1.83],[0,2.2,24,5.26,1.44],[0,2.2,26,.21]],HM,22),i.bulb(0,3.45,12.09,5.84,2.78,9.17,9580073);for(let a=0;a<5;a++){let c=4.8+3*a;i.bulb(0,-4.86+a*.37,c,9.14-a*.59,1.92,2.3,Rr)}for(let a of[-1,1]){t.loft([[a*3,6,12,1.7],[a*6.5,8.1,9.61,3.3],[a*7.4,10.36,6,4.64,3.06],[a*7.7,12.7,1,4.12,3.32],[a*8.71,14.39,-4.5,3.21,2.85],[a*10.18,16.45,-9.1,2.26,1.9],[a*11.5,20.23,-15.9,.16]],Xn,16,0,.061),t.spine([a*8.5,12.6,-.4],[a*11,15.8,-9],[a*12.25,20.7,-17.05],1.94,np),t.bulb(a*10.04,.86,2.96,4.1,7.33,6.75,Uo),t.spine([a*11,-1.9,9],[a*16,2.1,.8],[a*16.7,5.74,-8.89],2.85,Xn),t.loft([[a*10,-4.98,4.29,1.14],[a*10.92,-4.33,7,2.19,3.35],[a*8.69,-3.55,13.18,2.07,2.9],[a*6.9,-2.49,21,1.81,2.44],[a*5.52,-1.29,25.39,1.62,2],[a*2,-.52,28.6,.35]],Xn,13),t.bulb(a*9.36,5.21,9.12,3.11,2.64,2.07,tu),t.bulb(a*10.16,5.41,10.18,1.94,1.22,1.62,Yg,3.71,19),t.bulb(a*10.44,5.33,11.6,.43,1.07,.45,tu),t.bulb(a*10.12,5.85,11.64,.27,.23,.28,16771506,8),t.loft([[a*5.16,5.99,13.07,.37],[a*7.6,6.23,11.66,1.68],[a*10.4,7.23,10.48,1.56],[a*12.5,8.7,6.79,2.31],[a*13.8,9.38,2.31,.12]],qn,13,0,.049),t.spine([a*7.3,3.11,11.73],[a*12.8,3.6,11.53],[a*13.28,6.82,7.92],.96,Rr),t.bulb(a*4.76,4.78,24,2.54,1.99,3.14,Xn),t.bulb(a*5.33,5.61,25.48,1.41,1.14,1.56,tu),t.spine([a*3.88,5.85,26.4],[a*3.95,6.79,24.86],[a*6.49,6.12,24.34],.66,qn);for(let c=0;c<5;c++){let l=12+2.59*c;t.bulb(a*(4.93-.42*c),7.48-c*.4,l,1.39,1.22,2.23,c%2===0?qn:Xn),t.spine([a*11.4,2.35-c*1.92,1.7-c*.28],[a*(15-c*.46),1.44-c*1.92,-3.88-c*.28],[a*(15.27-c*.51),1.13-c*1.94,-10.39-c*.61],1.69,c<2?qn:Rr)}for(let c=0;c<12;c++){let l=8.8+c*1.55,h=10.19-.253*c-.057*Math.max(0,c-8)**2,u=-5.83+.209*c,d=c===7||c===9?4.41:1.7+n()*1.49;t.spine([a*h,u,l],[a*(h+.31),u-d*.61,l+.23],[a*(h-.39),u-d,l-.72],c===7?1.14:.82,Er),i.spine([a*(h-.96),3.29,l-.34],[a*(h-.94),4.66,l],[a*(h-1.18),5.09+n(),l-1.11],.67,Er)}for(let c=0;c<4;c++){let l=1.07+1.54*c,h=27.74-.156*c*c;t.spine([a*l,-1.7,h],[a*l,-3.95,h+.39],[a*l*.91,-5.5-n()*1.02,h-.45],.94,Er),i.spine([a*l,2.71,h-2.55],[a*l,4.13,h-2.6],[a*l*.79,5.34+n(),h-3.03],.79,Er)}i.spine([a*10,-1.25,2.3],[a*11.75,-3.25,3.7],[a*11.71,-5.91,-3.22],2.94,Rr)}let r=t.finish(),o=i.finish();return r.add(o),o.position.set(0,-8.43,1),{head:r,jaw:o}}function Zg(s,e){let t=us(s,e,"Ribcage",137);t.loft([[0,-12,-3,4.3,7],[0,-7,-2,13.4,13.8],[0,0,-1,18.8,15.6],[0,9,1,17.2,16.5],[0,18,3,17.97,17.36],[0,26,5,20.2,17.1],[0,32,6,19.11,14.6],[0,37,7,14.28,11.5],[0,41,7.55,8.4,8.3],[0,44,8,2]],Uo,38,0,.042);let n=[];for(let f=0;f<17;f++){let m=f/16,x=Math.sin(m*Math.PI)**.64;for(let[g,p,y]of[[0,-.42,.46],[.48,.04,.81],[1.21,.32,1],[2.24,.06,.77]]){let b=-7.8+f*2.49+g;n.push([0,b,8.36+6.5*m+3.8*x,6.85+7.1*x+p,5.51+p,y])}}t.loft(n,qn,30,0,.035);let i=ht(892);for(let f of[-1,1]){t.bulb(f*12.4,.4,-1,9.35,12.17,13.52,vi),t.bulb(f*15.72,27.31,3,9.93,10.17,11.58,vi);for(let m=0;m<9;m++){let x=-3.3+4.25*m,g=13+2.34*Math.sin(.43*m);for(let p=0;p<6;p++){let y=.32+p*.201+.088*i(),b=f*(g+2.03)*Math.sin(y),M=(16.57-m*.28)*Math.cos(y)+2.07+m*.53,w=1.14+i()*.93;t.bulb(b,x+2*y+i()*.45,M,w,1.97,w*.81,p%3===2?qn:Xn,0,8)}t.spine([f*16.93,x,4],[f*(19+m*.28),x+.9,-1],[f*16.4,x+1.65,-9.92],1.8,Xn)}for(let m=0;m<4;m++)t.loft([[f*10,31+m,16,2],[f*15,35.51-m*.02,11-m*3.01,3.69,2.8],[f*18.61,36.72-m*.38,6-m*4,3.27],[f*17.4,38.7-m*.42,-1-m*4,.17]],m%2?vi:Xn,13),t.spine([f*13,27+m*2,16-m*.47],[f*23.43,30+m*2,9-m*.87],[f*24.58,29.39+m,-2.14-m*2],.85+m*.14,nu)}let r=t.finish(),o=us(r,e,"Flexible neck",23),a=[];for(let f=-2;f<=12;f++){let m=12.9-3.17*Math.sin(f*.237);if(a.push([0,f*2,0,m,m*1.11]),f>=0&&f<11){o.bulb(0,f*2,m*.85,m*.69,2.53,m*.46,f%3===2?qn:Rr,0,13);for(let x of[-1,1]){let g=x*.83*m;o.spine([g,f*2,m*.51],[g*1.68,2*f-2,.23*m],[g*1.42,f*2-4.55,-m*.86],1.95,f%3===0?vi:Xn),f>3&&o.spine([g*1.08,f*2,m*.56],[g*1.71,2*f-1.45,.22*m],[g*1.29,f*2-4,-m*.67],.92,nu)}}}o.loft(a,vi,30,0,.054);let c=o.finish((f,m)=>17+Ye.clamp(m/4,0,5.999));c.position.set(0,32,7);let l=WM(c,e),h=us(r,e,"Swimming tail",237),u=[];for(let f=0;f<=48;f++){let m=f/48,x=-f*2.4,g=.09+13.4*(1-m)**1.37,p=Math.sin(m*Math.PI)**3;if(u.push([0,0,x,g*.93,g+3.14*p]),f%2===0&&f<44)for(let y of[-1,1])h.spine([y*g*.76,g*.31,x],[y*g*1.05,g*.39,x-2.8],[y*g*.83,g*.41,x-5.76],g*.19,Xn),h.spine([y*g*.67,g*-.24,x],[y*g*1.05,-g*.22,x-1.66],[y*g*.69,-g*.17,x-6.92],g*.12,nu)}return h.loft(u,Uo,25,0,.047),h.loft(Array.from({length:17},(f,m)=>[0,1.18+6.1*Math.sin(m*.179),-43-m*4.35,1.7-m*.1,2.8+3.86*Math.sin(m*.225)]),qn,11),h.finish((f,m,x)=>Ye.clamp(-x/7.2,0,15.999)).position.set(0,1,-7),{torso:r,...l}}function iu(s,e,t,n,i,r,o){let a=us(s,e,t+" "+n,o),c=i,l=r,h=t==="Shin",u=t==="Forearm",d=t==="Thigh"||t==="Upper arm";a.loft([[0,-l*.82,0,l*.12],[0,-l*.54,0,l*.85],[0,0,0,l],[0,c*.18,0,l*(d?1.12:.96),l*1.02],[0,c*.39,0,l*(h?.84:.93)],[0,c*.63,0,l*(d?.78:.62)],[0,c*.82,0,l*.61],[0,c*.94,0,l*.63],[0,c,0,l*.69],[0,c+l*.36,0,l*.55],[0,c+l*.6,0,.25]],vi,19,0,.043);for(let f of[-1,1])a.loft([[f*l*.53,0,0,l*.42],[f*l*.66,c*.24,0,l*.52,l*.69],[f*l*.5,c*.47,0,l*(h?.32:.47),l*.56],[f*l*.23,c*.69,0,l*.28],[f*l*.19,c,0,l*.34]],f===n?Uo:qn,10);if(d){let f=ht(901+o);for(let m=0;m<9;m++)for(let x=0;x<4;x++){let g=m*.76+.21*x,p=x*.129,y=c*p,b=l*(.97-.25*p),M=l*(.14+.11*f());a.bulb(Math.cos(g)*b,y+f()*.76,Math.sin(g)*b,M,M*1.37,M,m%3===0?qn:vi,0,8)}}if(u||h)for(let f=0;f<5;f++){let m=1.1+f*c*.154,x=l*(1-f*.094);a.loft([[0,m-c*.04,0,x*.87],[0,m+c*.051,0,x*1.12],[0,m+c*.12,0,x*.94]],f===1?Xn:qn,14,0,.084),a.spine([x*.85*n,m,0],[x*1.32*n,m+.04*c,-.3],[x*1.46*n,m+.16*c,-.7],l*.21,Xn)}return a.finish()}function XM(s,e,t){let n=us(s,e,"Planted foot "+t,810+t);n.bulb(0,.26,2.2,6.42,3.25,8.12,vi);for(let i=-1;i<=1;i++){let r=13.9-2.09*Math.abs(i);n.loft([[i*2,.4,1,3],[i*3.54,.24,6,2.88,2.64],[i*4.24,-.42,9,2.77,1.96],[i*4.88,-.45,r,2.08,1.64]],qn),n.spine([i*4.88,-.39,r-.87],[i*5.17,.19,r+3.45],[i*5.41,-2.67,r+5.12],1.85,np)}return n.spine([t*4.71,1.96,0],[t*9.26,2.56,-1.83],[t*9.58,-.29,-4.95],1.53,Er),n.finish()}var ip=[0,-15.72,3.12];function qM(s,e,t){let n=us(s,e,"Grasping hand "+t,921+t);n.loft([[0,3.73,0,.42],[0,.43,0,4.51,4.3],[0,-3.87,1,6.52,3.82],[0,-6.38,1.78,6.57,3.3],[0,-8.14,2,4.72,1.63],[0,-8.36,2,1]],vi,20),n.spine([-t*3,-2.1,1],[-t*7.3,-3.14,5],[-t*5.87,-7.75,7.18],2.47,Rr),n.spine([-t*6.12,-5.94,6.31],[-t*6.6,-8.04,8.29],[-t*3.43,-10.85,8.6],1.23,np);for(let i=-1;i<=1;i++){let r=-11.8+Math.abs(i)*1.38;n.loft([[i*3.27,-3.4,1.41,1.78],[i*4.38,-6.2,1.36,2.46],[i*4.74,-8.7,1.74,1.94],[i*4.62,r,2.06,1.64],[i*4.33,r-.76,1.97,1.18]],i===1?Uo:qn,13),n.bulb(i*4.59,-6.2,.29,1.92,2.38,1.44,Xn),n.spine([i*4.53,r+.46,2],[i*4.77,r-2.98,1.06],i?[i*3.56,r-3.78,4.39]:ip,1.67,Er)}return n.finish()}function Jg(s,e,t){let n=[],i=[];for(let r of[-1,1])n.push({s:r,upper:iu(s,e,"Thigh",r,25,10.87,31+r),lower:iu(s,e,"Shin",r,24,7.49,18+r),foot:XM(s,e,r)}),i.push({s:r,action:t.find(o=>o.side===r),upper:iu(s,e,"Upper arm",r,25.8,8.37,73+r),lower:iu(s,e,"Forearm",r,23.3,6.41,65+r),palm:qM(s,e,r)});return{legs:n,arms:i}}var jM=In(0,1,0),{smoothstep:No,clamp:YM,lerp:$g}=Ye,zo=In(),Qg=In(),Bo=In(),bi=(s,e,t,n,i)=>No(s,e,t)*(1-No(s,n,i));function KM(s,e,t,n,i,r){zo.subVectors(e,s);let o=Math.max(1e-4,zo.length());zo.multiplyScalar(1/o);let a=(n*n-i*i+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-a*a));return Qg.copy(t).addScaledVector(zo,-t.dot(zo)).normalize(),r.copy(s).addScaledVector(zo,a).addScaledVector(Qg,c)}function e1(s,e,t){s.position.copy(e),s.quaternion.setFromUnitVectors(jM,Bo.subVectors(t,e).normalize())}function t1(s,e,t,n,i,r,o,a){Bo.subVectors(n,t);let c=Bo.length();(c>r+o-.08||c<Math.abs(r-o)+.1)&&n.copy(t).addScaledVector(Bo,YM(c,Math.abs(r-o)+.1,r+o-.08)/c),KM(t,n,i,r,o,a),e1(s,t,a),e1(e,a,n)}var pc=[{side:1,lift:.47,land:2.16,x:-53,z:-345},{side:-1,lift:4.46,land:6.15,x:-108,z:-334},{side:1,lift:8.2,land:10.44,x:-67,z:-333.5}];function ZM(s,e,t){t.set(-85+s*13,-1.71,-363+s*5);let n=0;for(let i of pc){if(i.side!==s||e<i.lift)continue;let r=No(e,i.lift,i.land);n=4*r*(1-r),t.set($g(t.x,i.x,r)+s*n*2.53,-1.71+10.4*n,$g(t.z,i.z,r))}return n}function JM(s,e,t,n){let i=new St,r=s.uniforms.spine.value,o=new St,a=new vn(0,0,0,"YXZ"),c=In(),l=In(),h=In(1,1,1);return(u,d,f,m,x,g)=>{i.copy(e.quaternion).invert(),c.set(0,0,0);for(let p=0;p<=16;p++){let y=p/16,b=u-2.52*y,M=.06+2.79*y+.22*m*(1-y)+.21*Math.sin(1.02*b-.5)*(.38+y),w=-.62+1.66*y+(.062+.23*y)*Math.sin(b*1.87-1.3);o.setFromEuler(a.set(w,M,.09*Math.sin(b),"YXZ")).premultiply(i),l.set(0,0,7.2*p).applyQuaternion(o).add(c),r[p].compose(l,o,h),c.add(Bo.set(0,0,-7.2).applyQuaternion(o))}c.set(0,0,0);for(let p=0;p<=6;p++){let y=p/6,b=.28+.82*y-.31*x+.17*g+.052*Math.sin(u*1.45-.65*y);o.setFromEuler(a.set(b,f*y,-.22*f,"YXZ")),l.set(0,-4*p,0).applyQuaternion(o).add(c),r[17+p].compose(l,o,h),p<6&&c.add(Bo.set(0,4,0).applyQuaternion(o))}t.position.copy(c),t.rotation.set(-.068-.35*x+.16*g+.05*d,f+.12*Math.sin(u*.89),-.1*f+.059*Math.cos(.83*u),"YXZ"),n.rotation.x=.048+.033*Math.sin(u*1.71)+.59*x+.093*g}}function n1(s,e,t,n){let i=Kg(e,t.hide,n),{torso:r,head:o,jaw:a}=Zg(s,i),{legs:c,arms:l}=Jg(s,i,n),h=JM(i,r,o,a),u=In(),d=In(),f=In(),m=In(),x=In(),g=(y,b,M)=>d.set(y,b,M).applyQuaternion(r.quaternion).add(r.position),p=[[r,0,0,0,14],[r,0,16,3,16.2],[r,0,28,5.74,17],[o,0,-7,-8,9.5],[o,0,1,1,10.8],[o,0,2,16,6.29],[a,0,-1,7,6.44],[a,0,-1,19,4.01]];for(let{s:y,upper:b,lower:M,palm:w}of l)p.push([b,0,6,0,7.3],[M,0,5,0,5.88],[w,0,-3,1,4.1],[r,y*12,0,0,9.05]);return function(b){i.uniforms.tide.value=b;let M=Math.sin(b*1.43),w=0,A=0,S=0,T=0,_=0,v=0,R=0;for(let I of n){let D=b-I.at,N=bi(D,-2.49,-.96,-.68,.07),z=bi(D,-.64,.16,.48,1.84);w+=I.side*(.61*bi(D,-2.72,-1.28,.25,2.12)+.2*z),A+=I.side*(.72*N-z),S+=N,T+=z,_+=bi(D,-2.36,-1.71,-.67,.14)*(1+.054*Math.sin(D*9.2))}for(let I of pc)v+=bi(b,I.lift,I.lift+.54,I.land-.65,I.land),R+=bi(b,I.land-.23,I.land+.09,I.land+.16,I.land+.73);let E=No(b,.37,3.73)*11+No(b,4.2,7.7)*11+No(b,8.57,12.4)*10,C=17*bi(b,1.51,3.5,4.02,6.62)-12*bi(b,4.91,6.86,8.37,11.3);r.position.set(-84+C+1.7*Math.sin(.92*b),30.2+1.14*M+1.64*v+2.41*S-4.11*T-2.32*R,-364+E);let P=.23+.43*w+.13*Math.cos(b*.63);r.rotation.set(.108+.152*T-.119*S+.03*M,P,.148*A+.032*M,"YXZ"),h(b,M,.39+.98*w,P,_,T);for(let{s:I,upper:D,lower:N,foot:z}of c){let j=ZM(I,b,z.position);z.rotation.set(.39*j,I*.21+.14,-I*.073*j,"YXZ"),t1(D,N,g(I*12.2,-1.79,-1.4),z.position,f.set(I*.49,.08,1),25,24,u)}for(let{s:I,action:D,upper:N,lower:z,palm:j}of l){let K=b-D.at,te=bi(K,-2.34,-.87,-.57,.01),pe=bi(K,-2.07,-.25,.83,2.78),ae=bi(K,0,.46,.75,2.51),me=Math.sin(b*.79+2*I),Se=g(I*16.76,28.25,6.12);x.set(I*(8.3+me*3),-22.3+1.39*me,17.21+3.9*me).applyQuaternion(r.quaternion).add(Se),j.rotation.set(-.45+.42*pe-.7*te+.285*ae,I*(.2-.17*pe),I*(-.18+.16*pe+.53*te),"YXZ"),m.fromArray(ip).applyQuaternion(j.quaternion),j.position.set(D.x+I*2.6*te,D.h-2.16+19.1*te-13.5*ae,D.z-7.28*te+4.1*ae).sub(m).lerp(x,1-pe),t1(N,z,Se,j.position,f.set(I*.77,-.32+.81*te,-.89),25.8,23.3,u)}r.updateWorldMatrix(!0,!0);for(let I=0;I<p.length;I++){let[D,N,z,j,K]=p[I];D.parent===s&&D!==r&&D.updateWorldMatrix(!1,!1);let te=d.set(N,z,j).applyMatrix4(D.matrixWorld);i.uniforms.bulk.value[I].set(te.x,te.y,te.z,K)}}}var sp=Ut(9077114),su=Ut(2631729),rp=Ut(16182753),ru=15.7,ki=Ye.smoothstep,$M=Ye.clamp;function QM(s,e,t,n){let i=e.side===1?15:18,r=6,o=9.22,a=(e.h-r)/i,c=11.84,l=Ar(),h=Ar(),u=Ar();h.block(0,-4.7,0,31,10.1,26,rp,Wn(6,.29,3.46),Ze,.43),h.block(0,5.4,0,31.6,.6,26.6,sp,Tr),h.block(0,4.2,13.2,18,.21,.4,ko);for(let w of[-1,1])h.block(w*13.31,5.99,0,.9,11+n()*9,3.45,Ze);let d=h.mesh(t);s.add(d);let f=Wn(e.side===1?0:2,.481,a);l.block(0,-a/2+.16,0,o-.07,a-.29,c-.07,rp,f,su,.21),l.block(0,-a/2,0,o-.011,.16,c-.011,sp,Tr,su),l.block(0,a/2-.13,0,o-.01,.121,c-.01,Ze);for(let w of[-1,1])l.block(w*(o/2-.17),-a/2+.16,0,.22,a-.29,c-.013,Ze),l.block(w*o*.29,-a/2+.16,0,.12,a-.29,c-.014,Jt);let m=6*i,x=new kt(l.mesh(t).geometry,t,m),g=new bn(new Float32Array(m*3),3);x.geometry.setAttribute("damage",g),g.setUsage(_n),x.name="Seismic joints",x.instanceMatrix.setUsage(_n),x.boundingSphere=new nn(new k(0,26,0),99),s.add(x),u.block(0,0,0,28.21,.83,24.4,Ze),u.block(.75,.83,-1,18.6,4.76,11.5,sp,Tr,Jt,.28);for(let w=-1;w<=1;w++)u.block(6*w,5.59,-.33,5.02,1.34,5.3,su),u.block(6*w,6.93,-.33,4.74,.3,4.82,Ze);for(let w=-1;w<=1;w++)u.block(w*7,.83,9,.22,6.28,.18,Ze);u.block(0,2.25,9.3,19,5.6,.78,su),u.quad([-9.3,2.48,9.73],[9.3,2.48,9.73],[9.3,7.66,9.73],[-9.3,7.66,9.73],rp,$h(e.side===1?1:7)),u.block(-11,.83,-7,.241,12.3,.24,Ze),u.block(-11,13.13,-7,.43,.33,.42,Sr);let p=u.mesh(t);p.name="Escaping roof deck",s.add(p);let y=[];for(let w=0;w<i;w++)for(let A=-1;A<=1;A++)for(let S=0;S<=1;S++){let T=(w+1)/i,_=r+(w+.5)*a,v=(1-T)*1.21+n()*.24+(A*e.side>0?.1:0);y.push({x:A*o,y:_,z:(S-.5)*c,delay:v,vx:(A*5.5-e.side*3+(n()-.5)*6.2)*T,vy:-4.2-n()*7+Math.abs(A)*T*9,vz:((S-.5)*9+n()*4)*T,seed:n(),rx:(S-.5)*.84+n()*.87,ry:n()*.92-.46,rz:e.side*.41-A*.72+n()*.72,stop:3.5+n()*5+T*3.2})}let b=new Lt,M=-1;return function(A){let S=$M(A,0,5);if(M===S)return;M=S;for(let[_,v]of y.entries()){let R=Math.max(0,S-v.delay),E=(v.vy+Math.sqrt(v.vy*v.vy+2*ru*Math.max(0,v.y-v.stop)))/ru,C=Math.min(E,R),P=Math.max(0,R-E),I=P*Math.exp(-9*P)*7,D=C*(.75+.18*C)+I*.17;b.position.set(v.x+v.vx*C,v.y+v.vy*C-ru*.5*C*C+I,v.z+v.vz*C),b.rotation.set(v.rx*D,v.ry*D,v.rz*D,"ZXY"),b.updateMatrix(),g.setXYZ(_,_%6*.5,Math.floor(_/6)*.2,ki(C,0,.55)*(.2+.8*v.seed)),x.setMatrixAt(_,b.matrix)}g.needsUpdate=x.instanceMatrix.needsUpdate=!0;let T=Math.min(S,Math.sqrt((e.h-4)/9.4));p.position.set(-e.side*5.4*T,e.h-9.4*T*T,3.9*T),p.rotation.set(.34*T,.18*T,.79*T*e.side)}}function ew(){let e=ht(55984),t=new li(Uint8Array.from({length:1024*32},()=>e()*255),32,32,32);return t.format=Qn,t.magFilter=t.minFilter=ot,t.wrapS=t.wrapT=t.wrapR=Kt,t.needsUpdate=!0,t}function i1(s,e,t,n,i,r){let o=e.land!=null,a=o?r?12:24:r?36:65,c=new Tt(2,2),l=new bn(new Float32Array(3*a),3).setUsage(_n);c.setAttribute("plume",l);let h=new mt({name:"Concrete dust and fuel vapour",depthWrite:!1,transparent:!0,uniforms:{noiseField:{value:n},sky:t.uniform,t:{value:0},light:{value:e.flash}},vertexShader:`
      attribute vec3 plume;
      varying vec2 local;
      varying vec3 params,center;
      varying float radius;
      void main(){
        mat4 tr=modelMatrix*instanceMatrix;
        vec4 anchor=tr[3];
        center=anchor.xyz;
        params=plume;
        local=position.xy;
        radius=tr[0][0];
        gl_Position=projectionMatrix*(viewMatrix*anchor+vec4(local*radius,0.,0.));
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D noiseField;
      uniform vec4 sky,light;
      uniform float t;
      varying vec2 local;
      varying vec3 params,center;
      varying float radius;
      float field(vec3 p){
        return texture(noiseField,p).r*.54+texture(noiseField,p*2.28).r*.27+
          texture(noiseField,p*4.31).r*.13+texture(noiseField,p*8.76).r*.06;
      }
      void main(){
        float d=dot(local,local);
        if(d>1.)discard;
        float seed=params.z;
        float life=params.y;
        float burn=params.x;
        vec3 v=vec3(local,sqrt(1.-d));
        vec3 p=transpose(mat3(viewMatrix))*v;
        vec3 q=p*.093+vec3(seed,t*-.024+seed*.62,t*.012);
        float n=field(q);
        float body=1.-d+(n-.5)*1.82-.22;
        float alpha=smoothstep(.0,.87,body)*life*(1.-smoothstep(.71,1.,d));
        if(alpha<.004)discard;
        vec3 normal=normalize(p+.42*(n-.5));
        float key=.5+.5*dot(normal,vec3(.61,.65,-.36));
        float occlusion=clamp(.86-n*1.28+key*.79,.13,1.);
        vec3 delta=light.xyz-center-p*radius*.6;
        float scatter=light.w/(1.+.0019*dot(delta,delta));
        vec3 ash=mix(vec3(.27,.23,.205),vec3(.026,.032,.046),sky.x);
        vec3 daylight=vec3(.39,.22,.076)*sky.w*key;
        vec3 glow=vec3(1.7,.3,.038)*scatter;
        vec3 c=(ash+daylight+glow)*occlusion;
        float core=clamp((body*.61+.59-n)*burn,0.,1.);
        vec3 flame=mix(vec3(1.1,.119,.012),vec3(6.4,2.64,.36),core*core);
        c=mix(c*.69,c,1.-burn)+flame*core*core;
        float fog=1.-exp(-max(0.,distance(cameraPosition,center)-55.)*.00127);
        c=mix(c,mix(vec3(.211,.18,.174),vec3(.012,.025,.047),sky.x),fog);
        gl_FragColor=vec4(c,alpha);
      }`}),u=new kt(c,h,a);u.instanceMatrix.setUsage(_n),u.boundingSphere=new nn(new k(0,48,0),134),u.name=o?"Quay footfall":"Rolling dust",u.renderOrder=2,s.add(u);let d=[];for(let m=0;m<a;m++){let x=i()*Math.PI*2;if(o){let b=(m+i())*Math.PI*2/a,M=6+i()*7;d.push({fire:!1,base:!0,delay:i()*.21,life:2.6+i()*1.62,x:Math.cos(b)*M,z:Math.sin(b)*M,seed:i()*4.25,r:5.9+i()*6.58,y:-3.14,vy:1.47+i()*3.18});continue}let g=m>=a*.7,p=m%2===0&&!g,y=(p?7:g?2:4)+i()*8;d.push({fire:g,base:p,delay:p?.93+i()*.87:g?(m%4===0?1.54:0)+i()*.45:i()*1.45,life:(g?1.71:p?9.03:7.1)*(.76+i()*.64),x:Math.cos(x)*y,z:Math.sin(x)*y,seed:i()*4.25,r:(p?27:g?15:17)*(.64+.58*i()),y:p?6.22:e.h-(g?i()*12:i()*26),vy:p?i()*2.81:2.8+i()*5.29})}d.sort((m,x)=>m.z-x.z);let f=new Ae;return function(x){if(u.visible=x>0&&x<(o?4.44:16),!u.visible)return;let g=0;h.uniforms.t.value=x;for(let p of d){let y=x-p.delay;if(y<=0||y>=p.life)continue;let b=y/p.life,M=1-Math.exp(-y*(o?3.34:p.fire?4.4:1.39)),w=1-Math.exp(-y*1.28),A=p.base?0:Math.min(25,p.delay*p.delay*16),S=p.vy*y*(.8+.3*b),T=(1-ki(b,p.fire?.37:.42,1))*ki(y,0,.118),_=p.r*M*(.86+.63*b);f.makeScale(_,_,_).setPosition(p.x*(.51+1.41*w)+y*3.72+Math.sin(p.seed+y*1.39)*y,p.y+S-A,p.z*(.66+w)+y*.86+2.8),u.setMatrixAt(g,f);let v=o?.47*(1-.76*t.rain):p.fire?.92:.72;l.setXYZ(g,o?0:(p.fire?1:.14)*(1-ki(b,.11,.79)),T*v,p.seed),g++}u.count=g,u.instanceMatrix.needsUpdate=l.needsUpdate=!0}}function tw(s,e,t,n){let i=n?185:414,r=new ka(1,0),o=new ut({fog:!0}),a=new kt(r,o,i);a.name="Facade fragments",a.instanceMatrix.setUsage(_n),a.boundingSphere=new nn(new k(0,33,0),153),s.add(a);let c=[];for(let h=0;h<i;h++){let u=h%5===0,d=t()*Math.PI*2,f=7+t()*25,m=t()**2*1.67+.2,x=t()**2*1.68;c.push({delay:x,dx:Math.cos(d),dz:Math.sin(d),h:e.h-t()*10-x**2*12,speed:f,vy:t()*25-6,rate:1+t()*5,w:u?.29:m*.56,h2:u?1.23:m,d:m*.4,flame:u});let g=t();a.setColorAt(h,u?new ye(5.7,.98,.086):g<.78?new ye(.028,.023,.022):new ye(.45,.44,.49))}let l=new Lt;return function(u){if(a.visible=u>0&&u<7.4,!!a.visible){for(let[d,f]of c.entries()){let m=u-f.delay,x=f.h+f.vy*m-.5*ru*m*m;if(m<=0||x<-3)l.position.setScalar(0),l.quaternion.identity(),l.scale.setScalar(0);else{let g=4.6+f.speed*m/(1+m*.25),p=1-ki(m,f.flame?.74:2.8,f.flame?1.78:4.6);l.scale.set(f.w*p,f.h2*p,f.d*p),l.position.set(g*f.dx-e.side*2*m,x,g*f.dz),l.rotation.set(f.rate*m,m*4.71,f.rate*.71*m)}l.updateMatrix(),a.setMatrixAt(d,l.matrix)}a.instanceMatrix.needsUpdate=!0}}}function s1(s,e,t,n,i,r=[]){let o=ew(),a=e.map(c=>{let l=ht(817+c.side),h=new rt;h.name=c.side>0?"North Quay offices":"Shipyard elevator",h.position.set(c.x,0,c.z),s.add(h);let u=QM(h,c,t,l),d=i1(h,c,n,o,l,i),f=tw(h,c,l,i);return m=>{let x=m-c.at,g=c.h-4-31*ki(x,.58,2.28),p=ki(x,-.06,.19)*(1-ki(x,.22,1.67))+.47*ki(x,1.43,1.8)*(1-ki(x,1.8,3.45));c.flash.set(c.x,g,c.z+6,p*3.51),u(x),d(x),f(x)}});for(let c of r){let l=new rt;l.position.set(c.x,0,c.z+2.2),s.add(l);let h=e.find(d=>d.side===c.side).flash,u=i1(l,{land:c.land,flash:h},n,o,ht(126+c.x),i);a.push(d=>u(d-c.land))}return c=>{for(let l of a)l(c)}}var r1=[3.92,7.18];function o1(){return[{side:1,x:-15,z:-319,h:52,at:r1[0],flash:new Fe(0,0,0,0)},{side:-1,x:-145,z:-325,h:61,at:r1[1],flash:new Fe(0,0,0,0)}]}var ou=class{constructor(e=!0){this.enabled=e,this.reset()}reset(){this.history=[{time:-1/0,start:null}]}toggle(e,t){this.enabled=!this.enabled,this.reset(),this.enabled&&e>=74&&e<=530&&this.history.push({time:t,start:t})}tick(e,t,n){if(!this.enabled||!n)return;let i=this.history.at(-1).start!==null,r=e>=74&&e<371,o=e>925&&e<1190;(i&&o||!i&&r)&&(this.history.push({time:t,start:r?t:null}),this.history.length>5&&this.history.shift())}at(e){if(!this.enabled)return-1/0;for(let t=this.history.length-1;t>=0;t--){let n=this.history[t];if(e>=n.time)return n.start===null?null:e-n.start}return null}};function a1(s,e,t,n,i,r){let o=s1(s,n,i,e,r,pc),a=new rt;a.name="Undertow",s.add(a);let c=n1(a,e,t,n),l=-1/0;return function(u,d,f,m,x){a.visible=u!==-1/0;let g=u??-1;if(a.visible){let p=-.11*Math.sin(d*.8)-.54;c(Ye.lerp(p,g,Ye.smoothstep(g,0,.455)))}if(o(g),x>0&&g>l&&g-l<.16){if(a.visible)for(let p of pc){let y=Math.hypot(f.x-p.x,f.z-p.z),b=p.land+Math.min(1.8,y/343);l<b&&g>=b&&m.footfall?.(Ye.clamp(180/Math.max(y,1),.1,1))}for(let p of n){let y=Math.hypot(f.x-p.x,f.z-p.z),b=p.at+Math.min(1.8,y/343),M=b-2.02,w=Ye.clamp(219/Math.max(y,1),.14,1);l<M&&g>=M&&m.bellow(w),l<b&&g>=b&&m.collapse(w)}}return l=g,g>=0&&g<17&&f.z<134&&f.x>-247}}function c1(s){let{smoothstep:e}=Ye;return e(s,56,156)*(1+.89*e(s,222,338))*(1-e(s,371,464))}var at=-4.5,bt=4147537,au=2503227,Cr=1515301,Bt=8752785,$t=14539986,mn=12862502,Fs=14918191,Pr=1848126,Ui=16756051,cu=14349567,mc=16721424,l1=new k(0,1,0);function nw(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function iw(s,e,t,n,i){let r=document.createElement("canvas");r.width=1024,r.height=512;let o=r.getContext("2d"),a=(h,u,d,f,m)=>{o.fillStyle=m,o.fillRect(h,u,d,f)},c=(h,u,d,f,m=n)=>{o.fillStyle=m,o.font=f,o.fillText(d,h,u)};a(0,0,1024,512,s),t&&(c(82,129,t,"italic 900 85px Arial, sans-serif"),a(65,140,246,6,n),a(61,151,180,4,n));for(let h of[0,218]){for(let d=19;d<1001;d+=23)a(d,h+9,9,198,"#0002"),a(d,h+9,3,198,"#0004"),a(d+10,h+9,2,198,"#ffffff47");for(let d=0;d<280;d++){let f=i()*1024,m=i()**4*165;a(f,h+9,1+i()*4,m,"#44251617"),a(f,h+208-m*.5,1.5,m*.5,"#1e181126")}let u=o.createLinearGradient(0,h,0,h+216);u.addColorStop(0,"#080505cc"),u.addColorStop(.15,"#0000"),u.addColorStop(.7,"#0000"),u.addColorStop(1,"#19110899"),a(0,h,1024,216,u),a(0,h,1024,3,"#f9f3e84d"),a(0,h+209,1024,4,"#ffffff2d");for(let d of[0,1006])a(d,h,18,216,"#14131057"),a(d+3,h+2,9,8,"#131818"),a(d+3,h+204,9,8,"#131818")}c(903,39,e+" 7812","bold 15px monospace"),c(906,57,"45G1","13px monospace"),a(900,157,40,29,"#ffd06f"),a(904,167,31,4,"#3f3931");for(let h=0;h<8;h++)a(25+h*137,201,22,5,"#ffd36e");a(805,218,219,218,s);for(let h=235;h<428;h+=42)a(813,h,199,13,"#0807063d"),a(813,h+13,199,3,"#ffffff45");a(911,218,5,215,"#161b1b");for(let h of[833,887,935,985])a(h-4,224,12,202,"#0006"),a(h,224,4,202,"#999a91"),a(h,224,1,202,"#d9d7c7"),a(h-7,383,20,6,"#ccc6b8");c(939,262,e,"bold 13px monospace"),c(940,274,"22G1","10px monospace");let l=new Xt(r);return l.colorSpace=pt,l.anisotropy=4,l}function sw(){let s=new sn(1,1,1),e=s.attributes.uv;for(let t=0;t<e.count;t++){let n=Math.floor(t/4),i=n<2,r=n===2||n===3,o=i?808:2,a=i||r?220:2,c=i?211:r?797:1020;e.setXY(t,(o+e.getX(t)*c)/1024,1-(a+(1-e.getY(t))*212)/512)}return s}function rw(){let s=new Uint8Array(16384);for(let t=0;t<4096;t++){let n=(t%64-31.5)/32,i=(Math.floor(t/64)-31.5)/32,r=Math.max(0,1-n*n-i*i);s.set([255,255,255,Math.round(255*r**3)],t*4)}let e=new jt(s,64,64);return e.magFilter=ot,e.needsUpdate=!0,e}function h1(s,e,t,n){let i=t.shutter,r=new rt;r.name="Port";let o=Mg(r,t,n),a=nw(971),c=[],l=new sn(1,1,1),h=new Mi(.5,.5,1,24),u=new Tt(1,1).rotateX(-Math.PI/2),d=new Ue({roughness:.64,metalness:.28}),f=new Ue({map:i,roughness:.7,metalness:.19});f.color.setRGB(1.74,1.83,1.85),Fi(d),Fi(f);let m=new ut,x=new ut({map:rw(),transparent:!0,depthWrite:!1,blending:zn,opacity:.33}),g=new ut({transparent:!0,opacity:.44,depthWrite:!1,color:1514529});function p(O,H,Y){let W={name:O,geometry:H,material:Y,matrices:[],colors:[]};return c.push(W),W}function y(O,H,Y,W,se,re,ie,U,L=b,V=1){O.matrices.push(new Ae().compose(w.set(Y,W,se),L,A.set(re,ie,U))),O.colors.push(new ye(H).multiplyScalar(V))}let b=new St,M=new St().setFromAxisAngle(l1,Math.PI/2),w=new k,A=new k,S=new k,T=new St,_=p("Cladding",l,f),v=p("Floodlight spill",u,x),R=p("Contact shadows",u,g),E=(...O)=>y(j,...O),C=(...O)=>y(_,...O),P=(O,H,Y,W,se,re,ie,U=3)=>y(K,O,H,Y,W,se,re,ie,b,U),I=(O,H,Y,W,se,re)=>y(te,O,H,Y,W,se,re,se),D=(O,H,Y,W,se=at)=>y(R,16777215,O,se+.024,H,Y,1,W),N=(O,H,Y,W,se=at)=>y(v,Ui,O,se+.045,H,Y,1,W);function z(O,H,Y,W,se,re,ie,U,L=U){S.set(se-H,re-Y,ie-W);let V=S.length();T.setFromUnitVectors(l1,S.normalize()),E(O,(H+se)*.5,(Y+re)*.5,(W+ie)*.5,U,V,L,T)}let j,K,te;function pe(O){j=p(O+" structures",l,d),K=p(O+" lighting",l,m),te=p(O+" vessels",h,d)}let ae=sw(),me=[["#943b28","TSYU","TOYO","#e9e7d8"],["#2f536f","HKTU","HOKUTO","#d7e3ec"],["#c4c2b6","JMLU","\u6D77\u904B","#263848"],["#17726f","KSCU","KAISEI","#eee3bd"],["#b3542f","HKEU","","#fff8d5"],["#414958","NCRU","NORTH","#f3cb5a"]].map(([O,H,Y,W])=>p("Container "+H,ae,new Ue({map:iw(O,H,Y,W,a),roughness:.76,metalness:.15})));function Se(O,H,Y,W=!1,se=at){Y>0&&D(O,H,W?3.1:13,W?13:3.1,se);for(let L=0;L<Y;L++){let V=me[Math.floor(a()*me.length)];y(V,16777215,O,se+2.59*(L+.5),H,12.19,2.59,2.44,W?M:b,(.7+a()*.36)*(L+1===Y?1:.78))}}function Z(O,H,Y,W){let se=(O+H)*.5,re=(Y+W)*.5,ie=H-O,U=W-Y;E(5395544,se,at-2.2,re,ie,4.4,U);for(let L of[O,H]){E(Bt,L,at-.3,re,1.4,.6,U);for(let V=Y+4;V<W-2;V+=9)E(Cr,L,at-1.7,V,2.2,2.7,1.45),E(Fs,L,at-.23,V,1.55,.48,2.6),E(bt,L,at+.3,V,.48,.6,.58),E(Fs,L,at+.68,V,.64,.17,.78)}for(let L of[Y,W]){E(Bt,se,at-.25,L,ie,.5,1.35);for(let V=O+4;V<H-2;V+=10)E(Cr,V,at-1.7,L,1.5,2.7,2.2),E(Fs,V,at-.23,L,2.6,.48,1.55)}}function le(O,H,Y,W){let L=H*Math.PI/180,V=ce=>74-Math.cos(L)*ce,Q=ce=>31.5+Math.sin(L)*ce;for(let ce of[-1,1]){let $=O+ce*9,he=O+ce*5;for(let fe of[74,104]){D(fe,$,5,13),E(bt,fe,at+1.05,$,2.7,1.7,11);for(let ke=-2;ke<=2;ke++)E(Cr,fe,at+.62,$+ke*2,3,1.24,1.3);E(mn,fe,at+2.4,$,2.95,1.35,9.2),z(mn,fe,at+2.9,$,fe,31.5,he,1.9,2.1),z($t,fe,9.5,$-ce*1.3,fe,15,$-ce*1.95,2.06,2.24),E(mn,fe,8.8,$,2.85,1.5,4.9),P(Ui,fe,7.94,$+ce*1.7,1.1,.35,.55,5),N(fe,$,15,17)}E(mn,89,9,$,30,1.7,1.65),z(mn,74,9.5,$,89,31.5,he,.98),z(mn,104,9.5,$,89,31.5,he,.98),z(mn,74,31.5,he,83,57,he,1.32),z(mn,102,31.5,he,83,57,he,1.32),z($t,79,45,he,83,57,he,1.4),z($t,92,45,he,83,57,he,1.4);for(let fe of[112,127])z(au,83,57,he,fe,31.5+2.4,he,.17);for(let fe of[50*.5,50*.98])z(au,83,57,he,V(fe),Q(fe)+2.6,he,.16);for(let fe of[!1,!0]){let Ne=xe=>fe?[V(50*xe/14),Q(50*xe/14)]:[74+54*xe/14,31.5];for(let xe=0;xe<14;xe++){let[Pe,je]=Ne(xe),[De,Ce]=Ne(xe+1),Je=fe&&Math.floor(xe/3)%2?$t:mn;for(let X of[0,2.7])z(Je,Pe,je+X,he,De,Ce+X,he,.52,.69);z(Je,Pe,je+(xe%2?0:2.7),he,De,Ce+(xe%2?2.7:0),he,.29),ce===1&&xe%2===0&&E(Je,Pe,je,O,.54,.6,10)}}E($t,101,31.5+3,he,54,.21,.43),E(Bt,101,31.5+4.1,he,54,.1,.12);for(let fe=0;fe<14;fe++)E(Bt,74+fe*4,31.5+3.55,he,.11,1.16,.1);E(mn,83,57,he,2.4,2.6,2.4),P(mc,83,57+1.7,he,.47,.82,.47,8);for(let fe of[75,96,116])E(au,fe,31.5-.53,he,2,.6,1.24),P(cu,fe,31.5-.92,he,1.9,.25,1.2,5);P(mc,V(50),Q(50)+2.96,he,.5,.72,.5,7)}E(mn,83,57-.85,O,1.6,1.9,10),E($t,83,57+1.15,O,3,.25,12.6),E(bt,83,57+3.5,O,.14,5,.14),E(mn,V(50),Q(50),O,1,.87,10.7),E(mn,V(50),Q(50)+2.6,O,.76,.76,10.7),E(mn,128,31.5+1.2,O,1.2,3.3,11),C($t,110,31.5+5.65,O,17,5.8,8.9),E(bt,110,31.5+8.56,O,17.8,.48,9.8);for(let ce of[-1,1]){E(Pr,110,31.5+6.44,O+ce*4.49,15.7,1.5,.12);for(let $=-3;$<=3;$++)E(Bt,110+$*2.17,31.5+6.44,O+ce*4.58,.12,1.57,.13);E($t,101.7,15,O+ce*6.8,.15,33,.15),E($t,100.8,15,O+ce*6.8,.15,33,.15);for(let $=0;$<44;$++)E(Bt,101.25,-1+$*.74,O+ce*6.8,.94,.13,.1)}E(bt,122,31.5-2.8,O,8,5.6,8.8),E($t,Y,31.5-1.12,O,7.1,1.8,12.5),E($t,Y,31.5-3.54,O+5.64,3.62,3.24,3.28),E(Pr,Y,31.5-3.45,O+5.64,3.76,2.12,3.39);for(let ce of[-1,1])for(let $ of[-1,1])z(Cr,Y+ce*2.24,31.5-2,O+$*4.1,Y+ce*1.17,W,O+$*5.3,.09);E(Fs,Y,W,O,2.9,1.25,12.6),E(au,Y,W+.79,O,1.7,.6,9.6);for(let ce of[-5.3,5.3])P(Ui,Y,W+.45,O+ce,3.01,.24,.48);W>15&&Se(Y,O,1,!0,W-3.22)}function ne(O,H,Y,W){let se=at+Y;E(Bt,O,se-Y/2,H,.4,Y,.4),E(bt,O,se,H,4.2,1.3,2.45),E(Bt,O,se+.73,H,4.45,.15,2.8);for(let re of[-1,1]){for(let ie=-1;ie<2;ie++)P(W,O+1.35*ie,se,H+re*1.3,1.06,.85,.21,5);P(W,O+re*2.15,se,H,.22,.84,1.95,5)}N(O,H,28,28)}function _e(O,H,Y,W,se,re){let ie=at+se;D(O,H,Y+3,W+3),C(10396835,O,at+se/2,H,Y,se,W),E(bt,O,ie,H,Y+1.5,1,W+1.4),E(re,O,ie-1.1,H,Y+.24,.94,W+.24);for(let U of[-1,1]){let L=O<0?2:O<300?0:1;o.elevation(O,at,H+U*(W/2+.19),Y,se-1.58,U,L);for(let V=-W/2+4;V<W/2-3;V+=9){let Q=O+U*Y/2;C(5397859,Q,at+2.5,H+V,.28,5,6.7),E(bt,Q,at+5.5,H+V,.68,.33,7.2),P(Ui,Q,at+5.22,H+V,.56,.21,2.6),se>=10&&(E(Pr,Q,ie-3.22,H+V,.25,1.93,8.7),a()>.64&&P(cu,Q+U*.17,ie-3.22,H+V,.16,1.75,2,.86)),E(Bt,Q,at+se/2,H+V-4,.66,se,.42),U===-1&&N(Q-3,H+V,9,11)}for(let V=-W/2+5;V<W/2;V+=13)E(bt,O+U*Y*.28,ie+1,H+V,3.1,1.7,2.4),E(Bt,O+U*Y*.28,ie+2,H+V,3.45,.35,2.7)}}function Te(){let Y=new xo;Y.moveTo(-12,109),Y.lineTo(-13.5,91),Y.lineTo(-13.5,-51),Y.quadraticCurveTo(-13.5,-76,0,-88),Y.quadraticCurveTo(13.5,-76,13.5,-51),Y.lineTo(13.5,91),Y.lineTo(12,109),Y.closePath();let W=new Da(Y,{depth:7.4,bevelSegments:2,bevelThickness:.24,bevelSize:.34}).rotateX(-Math.PI/2),se=new We(W,new Ue({color:2110017,roughness:.61,metalness:.32}));se.name="Container ship",se.position.set(43,-1.7-7.65,0),r.add(se),E($t,43,-1.7+8.5,-87,17,17,14),E($t,43,-1.7+17.6,-85,25.2,3.7,10),E(bt,43,-1.7+19.58,-85,26.2,.56,10.8),E(Pr,43,-1.7+17.78,-85,25.45,1.75,10.23);for(let re=-6;re<=6;re++)E($t,43+re*2,-1.7+17.78,-79.84,.14,1.78,.2),re%3===0&&P(Ui,43+re*2+1,-1.7+17.78,-79.86,1.68,1.57,.13,.7);for(let re=1;re<6;re++){E(Bt,43,-1.7+re*3,-87,20,.3,16);for(let ie=-3;ie<=3;ie++)E(Pr,43+ie*2.3,-1.7+re*3-1.1,-80,1.1,1,.17),E(Pr,43,-1.7+re*3-1.1,-87+ie*2,17.16,.82,.95)}E(Bt,43,-1.7+25,-85,.42,11,.42);for(let re of[21,24,26])E($t,43,-1.7+re,-85,31-re,.26,.26);P(mc,43,-1.7+30.5,-85,.44,.55,.44,6),E(mn,45,-1.7+9.8,-99,6,19.6,5),E(Cr,45,-1.7+19.8,-99,6.2,3.1,5.2);for(let re=0;re<3;re++)I(bt,43+.6+re*1.4,-1.7+22,-99,.9,2.4);for(let re of[-1,1]){E(mn,43+re*13.86,-7,-20,.1,1.1,142),E(Bt,43+re*13.62,-1.7+.07,-20,.38,.48,142);for(let ie=-90;ie<51;ie+=4)E($t,43+re*13.5,-1.7+.62,ie,.1,1.24,.1);E($t,43+re*13.5,-1.7+1.18,-20,.1,.1,142);for(let ie=-66;ie<=56;ie+=24.8)E(bt,43+re*12,-1.7+2,ie,.72,4,.72),P(Ui,43+re*12,-1.7+4,ie,.77,.48,.77)}for(let re=0;re<10;re++){let ie=2+Math.floor(a()*3);for(let U=-4;U<=4;U++)Se(43+U*2.51,-61+re*12.45,ie-(a()<.28?1:0),!0,-1.7)}E($t,43,-1.7+5,79,.48,10,.48),P(Ui,43,-1.7+10,79,.7,.7,.7);for(let re of[-1,1])z(bt,43,-1.7+8,79,43+re*4,-1.7,74,.11),z(Cr,51,-1.7,re*70,66,at+.74,re*89,.19)}function ze(O,H,Y,W,se){let re=Y*.5,ie=at+W;I(se,O,ie-W/2,H,Y,W),I(bt,O,at+.56,H,Y+.44,1.12),I(Bt,O,ie,H,Y+.78,.42),I(bt,O,ie+.42,H,Y-3.2,.32),I(mn,O,ie-2,H,Y+.13,.82);for(let U=1;U<5;U++)I(Bt,O,at+U*W/5,H,Y+.11,.13);for(let U=0;U<24;U++){let L=U*Math.PI/12,V=(U+1)*Math.PI/12,Q=O+Math.sin(L)*re,ce=H+Math.cos(L)*re;E(bt,Q,ie+.8,ce,.12,1.5,.12),z(bt,Q,ie+1.5,ce,O+Math.sin(V)*re,ie+1.5,H+Math.cos(V)*re,.12)}for(let U of[-.6,.6])E(bt,O+re+.45,ie-W/2,H+U,.14,W+3.2,.14);for(let U=1;U<W+2;U+=.64)E(Bt,O+re+.45,at+U,H,.14,.13,1.32);I(bt,O-re*.62,ie+1.3,H-1,1.4,2.3),P(mc,O-re*.62,ie+2.6,H-1,.33,.5,.33,5)}function Ke(O,H,Y){I(bt,O,at+6,H,7,12);for(let W=0;W<9;W++){let se=(Y-12)/9,re=at+12+(W+.5)*se,ie=5.9-W*.26;if(I(W%2?$t:mn,O,re,H,ie,se),I(Bt,O,re+se/2,H,ie+.35,.28),W%3===2){I(bt,O,re+se/2,H,ie+2.3,.51);for(let U of[-1,1])P(mc,O+U*(ie/2+1),re+se/2+.5,H,.45,.64,.45,7)}}I(Cr,O,at+Y,H,3.72,.82),z(bt,O-3.8,at,H,O-2.45,at+Y,H,.44)}function B(){pe("East quay"),Z(66,438,-122,339);for(let O of[74,104])E(bt,O,at+.12,108.5,1.34,.22,461),E(Bt,O,at+.25,108.5,.28,.14,461),E(Fs,O-2.8,at+.02,108.5,.22,.03,461);for(let O of[-116,-13,127,208,298])ne(113,O,24,Ui);for(let O of[-80,6,92,178,264]){_e(238,O,68,67,12+a()*6,6190468),_e(357,O,84,72,17+a()*9,mn),ne(192,O,20,cu);for(let H=0;H<4;H++)for(let Y=0;Y<17;Y++)a()<.13||Se(125+H*16,O-24+Y*2.86,2+Math.floor(a()*4))}for(let O of[-110,-42,-2,54,126,171,213,301,326])for(let H=0;H<7;H++){let Y=1+Math.floor(a()*4);Se(81.5+2.53*H,O,Y,!0)}le(-76,0,61,14),le(22,0,59,19),le(86,49,91,12),le(253,14,87,15),Te()}function ve(){pe("West quay"),Z(-254,-64,-68,148);for(let O of[-48,-17,36,74,112])ze(-85,O,O<0?26:30,12+a()*6,12236714),ze(-122,O,O<0?25:28,12+a()*6,9542813);for(let O of[-60,15,92,138])ne(-146,O,21,Ui);_e(-207,-34,59,54,15,4610662),_e(-207,67,59,72,15,4610662),Ke(-198,126,72),Ke(-220,126,57);for(let O=0;O<13;O++){let H=-48+O*14;if(H>-5&&H<15)continue;let Y=15+a()*18;I(Bt,-163,at+Y/2,H,5.1,Y);for(let W=5;W<Y;W+=5)I(bt,-163,at+W,H,7.7,.47),P(Ui,-159.3,at+W+.45,H,.58,.58,2.8,2.2);for(let W=0;W<3;W++){let se=-161+W*1.22,re=at+Y-2.3*W;I(W===1?Fs:bt,se,(at+re)/2,H+W-2,.65,re-at),E(Bt,se-2,re,H+W-2,4.5,.68,.68)}}for(let O of[-151,-103]){for(let H=0;H<4;H++)E(H===2?Fs:Bt,O+H-1.5,at+5.7,38,.76,.76,195);for(let H=-58;H<138;H+=9){E(bt,O,at+5.14,H,5.68,.42,.6);for(let Y of[-1,1])E(bt,O+Y*2,at+2.5,H,.57,5,.57)}}}function ue(){for(let ie of[-1,1]){let U=5+ie*8.6;E(Bt,-69,11.72,5+ie*6.48,70,1.94,4.58),E(Fs,-69,12.73,5+ie*4.88,70,.08,.47),E(bt,-69,12.78,U,70,1.56,.32),E(bt,-69,16.95,U,70,.66,.32);for(let L=0;L<15;L++){let V=-104+L*5;E($t,V,14.95,U,.45,6.35,.42),z(Bt,V,17.77,U,V,20.4,5,.41),L!==14&&(L%5<2&&(E(Pr,V+2.5,14.92,U,4.72,3.41,.21),E(Bt,V+2.5,14.92,U,.13,3.41,.27)),P(cu,V+2.5,17.32,U-ie*2,4.36,.2,.54,2.9),L%3===0&&(E(bt,V+2,13.1,U-ie*1.25,3.2,.78,.74),E(bt,V+2,13.79,U-ie,3.2,.96,.2)))}z(6714754,-69,17.88,5+ie*9.42,-69,20.69,5,71.8,.54),E(2648190,-69,17.72,5+ie*9.48,71.8,.92,.52);for(let L of[-94,-68,-42])E(Bt,L,1,5+ie*6.5,1.32,20,1.52),z(bt,L,5,5+ie*6.5,L,10.9,5+ie*1.2,.95),E(bt,L,10.39,5+ie*5.5,2.11,.89,7.04)}C($t,-34.5,14.79,5,1.8,7.88,17.48),E(bt,-34.5,18.62,5,.5,1.2,12),E(bt,-34.5,19.68,5,.5,1.2,5.8),E(2648190,-34.5+.9,12.4,5,.34,1,17.6);let Y=document.createElement("canvas");Y.width=768,Y.height=192;let W=Y.getContext("2d");W.fillStyle="#102835",W.fillRect(0,0,768,192),W.fillStyle="#f4fcfc",W.textAlign="center",W.font='bold 99px "Hiragino Sans", "Yu Gothic", sans-serif',W.fillText("\u6E7E \u5CB8 \u3075 \u982D \u99C5",384,104),W.font="bold 49px Arial, sans-serif",W.fillText("Wangan-futo",384,168);let se=new Xt(Y);se.colorSpace=pt;let re=new We(new Tt(12,3),new ut({map:se,color:new ye(1.5,1.5,1.5)}));re.name="Station sign",re.rotation.y=Math.PI/2,re.position.set(-34.5+.95,15.75,5),r.add(re)}B(),ve(),o.complete(),ue();for(let{name:O,geometry:H,material:Y,matrices:W,colors:se}of c){if(!W.length)continue;let re=new kt(H,Y,W.length);re.name=O;for(let ie=0;ie<W.length;ie++)re.setMatrixAt(ie,W[ie]),re.setColorAt(ie,se[ie]);re.computeBoundingSphere(),r.add(re)}return s.add(r),r}function u1(s,e,t,n){let i=[],r=[],o=[],a=[],c=ht(84374);function l(d,f,m,x,g,p=0,y=1){let b=o.length/3,M=f%2*.5+.006,w=(f<2?.5:0)+.006;for(let[A,S]of d.entries()){let T=A===1||A===2?1:0,_=A>=2?1:0;o.push(S.x,S.y,S.z),i.push(M+.488*(T*x+m),w+.488*(_?y:p));let v=_?.94:.54;r.push(v,g,f===3?1:0)}a.push(b,b+1,b+2,b,b+2,b+3)}function h({j:d,p:f,h:m,trim:x,tube:g,iron:p,grey:y,side:b,strut:M,metal:w}){let A=.57+c()*.55;for(let T=5;T<m-.1;T+=6){let _=Math.min(T+6,m);l([f(-4.52,T,.281),f(4.52,T,.281),f(4.52,_,.281),f(-4.52,_,.281)],(d+Math.floor(T/12))%2,0,1,A,0,(_-T)/6)}for(let T of[-1,1]){let _=T*4.667,v=(E,C)=>f(_,C,E);for(let E=.27,C=0;E<m-.12;E+=7.14,C++){let P=T===b&&(C===0&&d%4!==1||d%3===0&&C===1),I=Math.min(E+7.14,m),D=v(.199,E),N=v(-7.52,E),z=v(-7.52,I),j=v(.199,I),K=c()*.11,te=Math.min(1,(I-E)/7.14);if(l(T>0?[D,N,z,j]:[N,D,j,z],P?3:2,K,.88,A,0,te),P){let pe=f(T*5.42,E+(I-E)*.51,-3.32),ae=pe.clone().sub(f(T*4.42,E+(I-E)*.51,-3.32));ln(n,pe.toArray(),[1,.284,.11],33,2.1,ae.toArray())}}let R=(E,C,P)=>f(T*E,C,P);for(let[E,C,P]of[[4.786,-.42,.145],[4.74,-.68,.047],[4.87,-6.98,.091]])M(w,p,R(E,.25,C),R(E,m-.31,C),P),M(w,y,R(E,m-.31,C),R(4.27,m+.13,C),P+.025);for(let E=1.24;E<m-.26;E+=2.92)x(y,4.74*T,E,-.42,.298,.091,.26);if(d%3!==2)for(let E=2.1;E<m-1.35;E+=4.53){let C=E<3?-5.43:-2.05-c()*.73,P=(4.93+c()*.08)*T;x(2696481,P,E-.514,C,.61,.09,1.62),x(c()<.5?9209987:6511703,P,E,C,.54,.928,1.48),x(2631206,P+.28*T,E,C,.04,.77,1.21);for(let I=0;I<6;I++)x(7367780,P+.303*T,E-.33+I*.132,C,.051,.052,1.21);M(w,y,f(P,E+.12,C+.72),f(_,E+.33,C+1.39),.058)}}for(let T of[-7.56,.42])x(4539200,0,m+.513,T,9.45,.331,.182);for(let T=0;T<5;T++)x(p,1.66,m+.54+T*.172,-.922,2.02,.081,.084);let S=-2.93+c()*1.16;if(d%4!==3){let T=1.9+c()*4.68;M(w,p,f(S,m+.36,-3),f(S,m+T,-3),.093);for(let _=0;_<3;_++){let v=m+T-.14-_*.37;x(y,S,v,-3,1.74-.31*_,.042,.071)}T>5&&g([3.1,.098,.015],S,m+T+.023,-3,.093,.137,.093)}for(let T=0;T<3;T++)x(p,-3.044+T*3.06,.288,4.57,.068,.024,.64)}function u(){let d=new tt;d.setAttribute("position",new Re(o,3)),d.setAttribute("uv",new Re(i,2)),d.setAttribute("color",new Re(r,3)),d.setIndex(a),d.computeVertexNormals();let f=new Ue({name:"West quay flats",map:e.quay,roughness:.69,metalness:.15,vertexColors:!0});f.userData.bakeTint=new ye(.11,.09,.08),f.onBeforeCompile=x=>{x.uniforms.illumination=t.uniform,x.fragmentShader=`uniform vec4 illumination;
`+x.fragmentShader.replace("#include <color_fragment>",`
        vec3 details=diffuseColor.rgb;
        float warm=smoothstep(.04,.29,details.r-.59*details.b);
        float core=smoothstep(.13,.86,dot(details,vec3(.3,.57,.13)));
        float mask=clamp(core+.75*warm,.0,1.);
        float level=vColor.g*(.77+.36*vColor.b)*(.76+illumination.x*.94);
        totalEmissiveRadiance+=details*mask*level;
        diffuseColor.rgb*=vColor.r*mix(1.24,.32,mask);
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=roughness*(1.-.52*mask);
      `)};let m=new We(d,f);m.name="Glazed shop houses and tiled end walls",m.receiveShadow=!0,s.add(m)}return{dress:h,commit:u}}var ow=[.74,.39,.15],lu=[4.75,2.4,.71],f1=[.19,2.33,2.22],gc=7557177,Ir=2432540;function aw(s,e,t,n){let i=document.createElement("canvas");i.width=1536,i.height=512;let r=i.getContext("2d");r.fillStyle="#102728",r.fillRect(0,0,1536,512),r.textAlign="center",r.textBaseline="middle",r.font="900 234px sans-serif",r.fillStyle="#ffe2ad",r.shadowColor="#ffa031",r.shadowBlur=22,r.fillText("\u6C50 \u898B \u9280 \u5EA7",768,200,1260),r.font="bold 61px serif",r.fillText("S H I O M I       \u2022       G I N Z A",768,389,1024),r.shadowBlur=0;for(let[h,u]of[[21,7],[41,2]])r.lineWidth=u,r.strokeStyle="#de9c46",r.strokeRect(h,h,1536-2*h,512-2*h);for(let h of[87,1449])for(let u=0;u<5;u++)r.beginPath(),r.arc(h,117+u*69,9.6,0,Math.PI*2),r.fill();let o=ht(602);for(let h=0;h<8154;h++)r.fillStyle=o()<.5?"#bb835d28":"#0f0d174d",r.fillRect(o()*1536,o()*512,.5+2*o(),11*o());let a=new Xt(i);a.colorSpace=pt,a.anisotropy=8;let c=new ut({map:a,color:new ye(1.92,1.75,1.58),name:"Nameplate"});c.onBeforeCompile=h=>{h.uniforms.sky=e.uniform,h.fragmentShader=`uniform vec4 sky;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.48+sky.x*.71;`)};let l=new We(new Tt(7.16,2.36),c);l.userData.skipBake=!0,l.rotation.y=n,l.position.copy(t(0,10.76,.47)),s.add(l)}function d1(s,e,t,n,{block:i,strut:r},o,a){let c=t.at(874),l=c.heading,h=Math.cos(l),u=Math.sin(l),d=(w,A,S)=>oe(c.x+h*w+u*S,A,c.z+h*S-u*w),f=an(0,l,0);function m(w,A,S,T,_,v,R,E,C=!1){let P=d(S,T,_);i(w,A,P.x,T,P.z,v,R,E,f,C)}let x=(w,A,S)=>d(w,A+7.45+2.27*(1-w*w/128.82),S);for(let w of[-1,1]){let A=w*11.35;m(o,gc,A,4.45,0,.74,9.4,1.41,!0),m(o,Ir,A,.8,0,1.59,1.7,1.93);for(let S of[2.6,6.15,8.96])m(o,gc,A,S,0,1.27,.37,1.71);for(let S of[-.726,.726])for(let T of[-1,1])m(a,lu,A+T*.23,5.22,S,.075,6.11,.054);m(a,f1,A,9.7,0,.51,1.11,.51),m(o,Ir,A,10.34,0,.95,.21,.95);for(let S=0;S<4;S++){let T=S*1.78+3.9,_=x(T*w,.61,.56);ln(s,_.toArray(),[1,.46,.155],32,1.12)}}for(let w=0;w<36;w++){let A=22.7*w/36-11.35,S=A+22.7/36;for(let T of[-.41,.41]){for(let _ of[0,1.23])r(o,gc,x(A,_,T),x(S,_,T),.2,.22,!0),r(a,_?lu:f1,x(A,_,T+.134),x(S,_,T+.134),.067);r(o,Ir,x(A,w%2*1.23,T),x(S,(1-w%2)*1.23,T),.11,.07)}w%2===0&&r(o,gc,x(A,0,.41),x(A,1.2,-.41),.19,.135);for(let T=0;T<3;T++){let _=x(A+.21*T,.98,.63);i(a,lu,_.x,_.y,_.z,.117,.138,.116,f,!1)}}m(o,Ir,0,10.76,.12,7.33,2.46,.62,!0),aw(e,n,d,l);for(let w=-2;w<=2;w++)m(a,ow,w*1.5,9.49,.22,1.23,.06,.12);ln(s,d(0,10.14,.78).toArray(),[1,.56,.239],167,2.73,[u,-.7,h]);let g=new Qs(.25,12,8),p=[],y=ht(9783);for(let w of[1047,1060,1074,1087]){let A=t.at(w),S=new k(Math.cos(A.heading),0,-Math.sin(A.heading)),T=v=>oe(A.x,6.53+v*v*.016,A.z).addScaledVector(S,v);for(let v of[-1,1]){let R=T(v*12.1),E=R.clone();E.y=-2.72,r(o,gc,E,R,.151)}let _=T(-12.1);for(let v=-8;v<=9;v++){let R=T(v*12.1/9);if(r(o,Ir,_,R,.039),_=R,v===9)break;let E=R.clone();E.y-=.162+y()*.16,r(o,Ir,R,E,.048);let C=E.clone();C.y-=.31;let P=(v+8)%3===0;p.push([C,P?lu:[3.14,.204,.048]]);for(let I of[-.32,.32]){let D=C.clone();D.y+=I,i(o,Ir,D.x,D.y,D.z,.267,.055,.265,f,!1)}v%2===0&&ln(s,C.toArray(),P?[1,.53,.22]:[1,.132,.035],17,.72)}}let b=new kt(g,a,p.length),M=new Ae;p.forEach(([w,A],S)=>{b.setColorAt(S,new ye(...A)),b.setMatrixAt(S,M.makeScale(1,1.42,1).setPosition(w))}),b.name="Bon festival lanterns",b.userData.lightSource=!0,e.add(b)}var g1=[["\u6E2F\u30BF\u30A4\u30E4","BAY   \u2022   TIRE",6674684],["\u97F3\u76E4\u6A2A\u4E01","ANALOG   RECORDS",16147286],["\u6C50\u98A8\u3089\u30FC\u3081\u3093","SHIOKAZE",16743994],["\u307F\u306A\u3068\u5E02\u5834","MINATO   MARKET",6086352],["\u6DF1\u591C\u6574\u5099","MIDNIGHT    AUTO",9547775],["\u55AB\u8336\u307F\u305A\u304D","MIZUKI    JAZZ",15099286],["\u6771\u6E7E\u9152\u5834","EAST   BAY",16729638],["\u6F6E\u898B\u5546\u5E97","SHIOMI    24H",7655418]],xc=5725538,fs=2304043,op=1119776,cw=8663064,ap=13551791,p1=[7428934,6452599,12957851,4610148,12366494,7754832],Lr=4604486,hu=[.46,1.37,2.42],uu=[2.52,1.24,.38],lw=[3.28,.26,.064];function hw(){let s=document.createElement("canvas");s.width=s.height=2048;let e=s.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=ht(70832);for(let[i,[r,o,a]]of g1.entries()){let c="#"+a.toString(16).padStart(6,"0");for(let l of[!1,!0]){e.save();let h=l?1536+i%4*128:0,u=l?1024*Math.floor(i/4):i*256,d=l?128:1536,f=l?1024:256;e.translate(h,u);let m=!l&&(i===6||i===4||i===3);if(e.fillStyle=m?["#c3aa83","#cc955b","#d9c4a4"][i%3]:i===2||i===6?"#8c1e09":i===3?"#10515b":"#0e111a",e.fillRect(0,0,d,f),e.shadowColor=m?"#00000000":c,e.strokeStyle=m?"#59371b":c,e.shadowBlur=14,e.lineWidth=5,i%3!==1&&e.strokeRect(10,10,d-20,f-20),e.fillStyle=m?i===4?"#152140":"#661303":c,l){let x=Array.from(r);e.font="900 91px sans-serif";for(let[g,p]of x.entries())e.fillText(p,64,120+690*(g+.5)/x.length,105);e.fillStyle="#fff7de",e.font="900 50px Arial",e.fillText(i===3||i===7?"24H":"\u25C9",64,926,100),e.fillRect(28,80,72,9)}else if(i===1||i===5){e.font="italic 900 154px serif",e.fillText(o,752,123,1290),e.fillStyle="#f3ded3";for(let x of[64,1472])for(let g=40;g<230;g+=33)e.beginPath(),e.arc(x,g,7,0,2*Math.PI),e.fill()}else m?(e.font="900 198px serif",e.fillText(Array.from(r).join("  "),769,145,1334),e.lineWidth=10,e.strokeRect(36,24,d-72,f-48)):(e.font="900 152px sans-serif",e.fillText(r,524,133,948),e.fillStyle="#fff2d0",e.font="bold 49px Arial",e.fillText(o,1243,131,473),e.fillRect(1023,64,438,7),e.fillRect(1023,194,438,7));e.shadowBlur=0;for(let x=0;x<d*f/260;x++)e.fillStyle=t()<.61?"#09060645":"#ffebb226",e.fillRect(d*t(),f*t(),.5+2*t(),1+8*t());e.restore()}}let n=new Xt(s);return n.colorSpace=pt,n.anisotropy=8,n}function m1(s,e,t,n){let i=[],r=[],o=[];function a(l,h,u,d,f){let m=i.length/3;for(let g of l)i.push(...g.toArray());let x=.006;for(let[g,p]of[[0,0],[1,0],[1,1],[0,1]])r.push(h+x+g*(d-x*2),u+x+p*(f-x*2));o.push(m,m+1,m+2,m,m+2,m+3)}function c(){let l=new tt;l.setAttribute("position",new Re(i,3)),l.setAttribute("uv",new Re(r,2)),l.setIndex(o);let h=new ut({name:"Shop lights",map:e,side:gt,color:new ye().setScalar(t?3.3:1.83)});h.onBeforeCompile=d=>{d.uniforms.climate=n.uniform,d.fragmentShader=`uniform vec4 climate;
`+d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.47+.53*climate.x;`)};let u=new We(l,h);u.userData.skipBake=!0,s.add(u)}return{quad:a,commit:c}}function uw(){let s=new Ue({name:"Salt-stained cladding",metalness:.08,roughness:.73});return s.onBeforeCompile=function(e){e.uniforms.pitting={value:s.userData.surface},e.vertexShader=`varying vec3 facadePos;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
facadePos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`uniform sampler2D pitting; varying vec3 facadePos;
`+e.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 pos=vec2(facadePos.x+.71*facadePos.z,facadePos.y);
        float g=texture2D(pitting,pos*vec2(.22,.114)).g;
        float drip=texture2D(pitting,pos*vec2(.334,.019)).g;
        vec2 joints=abs(fract(pos*vec2(3.74,6.2))-.5);
        float line=smoothstep(.424,.49,max(joints.x,joints.y));
        diffuseColor.rgb*=clamp(.44+g*.84+drip*.28,.34,1.21)*(1.-.25*line);
      `)},s}function fw(s){let e=[];for(let[t,n]of[[830,958],[1034,1141]])for(let i of[1,-1]){let r;for(let o=t;o<=n;o+=.5){let a=s.at(o,i*16.3);if(r&&Math.hypot(a.x-r.x,a.z-r.z)<10.83)continue;let c=a.heading-i*Math.PI/2,l=Math.cos(c),h=Math.sin(c),u=(f,m,x)=>oe(a.x+f*l+x*h,m,a.z+x*l-f*h),d=!0;for(let f of[-4.8,4.8])for(let m of[-8,2.1]){let x=u(f,0,m);(Math.abs(x.z-5)<8.8||s.nearest(x.x,x.z).distance<12.9)&&(d=!1)}d&&(e.push({side:i,m:o,pos:a,local:u,heading:c}),r=a)}}return e}function x1(s,e,t,n){let i=new rt;i.name="West quay / commercial district";let{block:r,strut:o,run:a,commit:c}=Pn(i,"West quay"),l=uw();l.userData.surface=t.concrete;let h=new Ue({name:"Shutters and ducts",roughness:.53,metalness:.46}),u=new Ue({name:"Storefront glass",color:9881821,metalness:.7,roughness:.18,transparent:!0,depthWrite:!1,opacity:.145}),d=new ut({name:"Western district tubes"}),f=m1(i,t.shops,!1,n),m=m1(i,hw(),!0,n),x=ht(232314),g=u1(i,t,n,s),p=new Map,y=fw(e);for(let[b,{m:M,local:w,side:A,heading:S}]of y.entries()){let T=an(0,S,0),_=(ne,_e,Te,ze,Ke,B,ve,ue,O=!1,H=T)=>{let Y=w(Te,ze,Ke);r(ne,_e,Y.x,Y.y,Y.z,B,ve,ue,H,O)},v=(...ne)=>_(h,...ne),R=(...ne)=>_(d,...ne),E=(ne,_e,Te,ze,Ke)=>[w(ne-ze/2,_e-Ke/2,Te),w(ne+ze/2,_e-Ke/2,Te),w(ne+ze/2,_e+Ke/2,Te),w(ne-ze/2,_e+Ke/2,Te)],C=1+Math.floor(x()**1.7*5.49),P=5+3*C,I=p1[Math.floor(x()*p1.length)],D=(b*3+Math.floor(b/4))%8,N=g1[D][2],z=new ye(N).multiplyScalar(3).toArray(),j=[Math.sin(S),-.43,Math.cos(S)];_(l,6578524,0,-4.13,-2.22,11.77,8.54,14.42,!0),_(l,10657163,0,.14,4.93,11.7,.28,.2),_(l,I,0,P*.5,-4.38,9.26,P,6.4,!0),_(l,I,0,(P+3.4)/2,-.49,9.25,P-3.4,1.44,!0);for(let ne of[-1,1])_(l,I,ne*4.21,1.82,-.48,.84,3.29,1.45,!0),v(Lr,ne*3.56,1.8,.08,.128,3.16,.24);_(l,12170664,0,P+.175,-3.6,9.56,.35,8.2,!0),_(l,xc,1.74,P+.87,-2.6,2.4,1.47,3.3,!0);let K=D%4;if(f.quad(E(-1.16,1.898,-1.155,5.32,3.14),K%2*.5,Math.floor(K/2)*.5,.5,.5),v(fs,2.67,1.79,-.28,2.67,3.22,.45),x()>.45){for(let ne=0;ne<23;ne++)v(xc,2.57,.36+.135*ne,-.044,2.13,.105,.076);v(ap,2.56,2.5,.05,.72,.29,.038)}else{R(K===2?uu:hu,2.54,1.74,-.038,1.88,2.72,.04);for(let ne of[1.61,2.54,3.47])v(fs,ne,1.76,.01,.08,3,.08);for(let ne of[.42,1.07,2.69])v(fs,2.54,ne,.019,2,.08,.113);v(ap,2.67,1.43,.14,.038,.71,.036)}for(let ne=0;ne<4;ne++)v(fs,-3.74+1.74*ne,1.84,.05,.061,3.18,.092);for(let ne of[.39,2.82,3.31])v(fs,-1.1,ne,.042,5.25,.065,.092);_(u,8559521,-1.111,1.86,-.027,5.21,3,.036),v(fs,-1.1,3.23,-.38,5.25,.055,1.51),R(K>=2?uu:hu,-1.1,3.18,-.41,3.84,.048,.079);let pe=an(.211,S,0);v(N,0,3.503,.91,8.12,.143,1.86,!0,pe);for(let ne=-4;ne<=4;ne++)v(13813416,ne*.92,3.584,.91,.179,.019,1.837,!1,pe);v(N,0,3.15,1.806,8.164,.31,.055);let ae=[.12,0,-1.23,0,-.8,.42,0,-.22][D],me=[7.87,8.8,5.82,8.65,6.73,6.46,7.1,8][D],Se=[1.12,1.4,1.16,1.25,1.03,1.82,1.47,1.19][D],Z=3.75+.5*Se+(D===5?.38:0);if(v(fs,ae,Z,.511,me+.17,Se+.12,.372,!0),m.quad(E(ae,Z,.715,me,Se),0,1-(D+1)*.125,.75,.125),D%2===1&&R(z,ae,Z-Se*.5-.085,.652,me,.062,.069),D===5||D===1)for(let ne=0;ne<24;ne++)R(uu,ae+me*((ne+.5)/24-.5),Z+Se*.5+.06,.703,.066,.082,.071);if(ln(s,w(0,3.07,1.94).toArray(),new ye(N).toArray(),73,2.24,j),x()>.18){let ne=4.13+D%3*.96+b%2*.45,_e=A*4.174,Te=Math.min(5.33+ne*.5+x()*1.55,P+.8),ze=1.48;for(let Ke of[-.36*ne,.36*ne])v(xc,_e,Te+Ke,.7,.16,.16,1.73);v(fs,_e,Te,ze,.28,ne,1.033,!0);for(let Ke of[-1,1]){let B=_e+.151*Ke,ve=.483*ne,ue=[w(B,Te-ve,ze+.468*Ke),w(B,Te-ve,ze-.468*Ke),w(B,Te+ve,ze-.468*Ke),w(B,Te+ve,ze+.468*Ke)];m.quad(ue,.75+.0625*(D%4),.5-.5*Math.floor(D/4),.0625,.5)}R(z,_e,Te,ze+.523,.113,ne*.959,.053),ln(s,w(_e,Te,ze+.64).toArray(),new ye(N).toArray(),63,1.65,j)}g.dress({j:b,p:w,h:P,trim:v,tube:R,iron:Lr,grey:xc,side:A,strut:o,metal:h});for(let ne=0;ne<C;ne++){let _e=6.54+3*ne,Te=ne%2===0;for(let ze of[-4.337,4.193])v(fs,ze,_e,.293,.074,2.98,.074);if(v(Lr,0,_e-1.173,.323,8.73,.117,.179),Te){_(l,8290680,0,_e-1.09,.73,9.27,.184,1.37);for(let ze=-10;ze<=10;ze++)v(Lr,.44*ze,_e-.568,1.336,.042,1.03,.041);v(Lr,0,_e-.113,1.336,9.12,.082,.078),v(12368044,2.79,_e-.66,.89,1.18,.73,.61);for(let ze=0;ze<7;ze++)v(Lr,2.79,_e-.4-.083*ze,1.206,.89,.036,.03)}}o(h,xc,w(-4.3,.12,2.91),w(-4.3,10.54,2.91),.219,0,!0);for(let ne of[7.914,9.641])v(Lr,-4.3,ne,2.91,.1,.16,2.428);let le=p.get(A);if(le&&M-le.m<19)for(let ne=0;ne<4;ne++){let _e=2.023+ne%2*1.783,Te=ne<2?7.975:9.72,ze=[];for(let Ke=0;Ke<=6;Ke++){let B=le.p(-4.3,Te,_e).lerp(w(-4.3,Te,_e),Ke/6);B.y-=Math.sin(Ke*Math.PI/6)*(.45+ne*.091),ze.push(B)}a(h,op,ze,.031)}if(p.set(A,{p:w,m:M}),b%3===1){v(x()>.42?cw:ap,3.25,1.14,1.08,1.26,1.86,.86),R([.4,.48,.53],3.25,1.51,1.529,1.12,.952,.025),v(op,3.19,.49,1.519,.69,.186,.05);for(let ne=1.18;ne<1.96;ne+=.253){v(op,3.25,ne-.105,1.558,1.13,.048,.05);for(let _e=2.77;_e<3.77;_e+=.14)R(x()<.45?uu:x()<.53?lw:hu,_e,ne,1.555,.083,.146,.047),R(hu,_e,ne-.105,1.584,.064,.013,.012)}}}return d1(s,i,e,n,{block:r,strut:o},h,d),c(),f.commit(),m.commit(),g.commit(),i.userData.plots=y.length,s.add(i),i}var fu={start:1324,bays:18,pitch:8},dw=fu.start+fu.bays*fu.pitch,zi=6386808,Ni=2699575,pw=10332835,mw=14665379,Ln=4618107,ds=2707799,Dr=13131052,v1=15248190,vc=[-1,1],bc=[[12.35,10.96],[11.76,12.6],[10.09,14.55],[7.58,16.19],[4.15,17.26],[0,17.69]];function gw(){return Ii(1536,244,(s,e,t)=>{s.fillStyle="#1b3338",s.fillRect(0,0,e,t),s.strokeStyle="#a8b1a1",s.lineWidth=5,s.strokeRect(8,8,e-16,t-16),s.fillStyle="#e2e0c8",s.textAlign="center",s.font="bold 111px sans-serif",s.fillText("\u5357 \u6E2F \u9023 \u7D61 \u6A4B",773,133,896),s.font="600 42px sans-serif",s.fillStyle="#9cb7b2",s.fillText("S O U T H     H A R B O U R     B R I D G E",771,201,830);for(let n of[34,e-270])s.fillStyle="#bd4724",s.fillRect(n,32,236,181),s.font="bold 134px Arial",s.fillStyle="#fce6c0",s.fillText("03",n+118,177);for(let n=0;n<23;n++)for(let i of[15,t-15])s.fillStyle="#53554e",s.fillRect(24+67*n,i,7,6)},.18)}function b1(s,e,t){let n=new rt;n.name="South harbour / arched span";let{block:i,strut:r,commit:o}=Pn(n,"South span"),a=ti(new Ue({name:"Salvaged steel",metalness:.32,roughness:.59}),t.bridge,1),c=ti(new Ue({name:"Oxide primer",metalness:.22,roughness:.67}),t.bridge,2),l=ti(new Ue({name:"Piers",roughness:.84}),t.bridge,0),h=new Ue({name:"Rolled strapping",roughness:.51,metalness:.49});h.userData.structural=!0;let u=new ut({name:"Bridge work lights"}),d=gw(),{start:f,pitch:m,bays:x}=fu,g=(M,w,A)=>{let S=e.at(M,w);return oe(S.x,A,S.z)};function p(M,w,A,S,T,_,v,R,E=!1,C=0){let P=e.at(A,S);i(M,w,P.x,T,P.z,_,v,R,an(0,P.heading,C),E)}function y(M,w,A,S,T,_,v,R=!1,E=0){let C=g(A,S,T),P=g(A+m,S,T),I=Math.atan2(C.x-P.x,C.z-P.z);i(M,w,(C.x+P.x)*.5,T,(C.z+P.z)*.5,_,v,C.distanceTo(P)+.021,an(0,I,E),R)}function b(M,w){let A=e.at(M),S=(T,_,v,R,E,C,P=h,I=!1)=>p(P,C,M,T,_,v,R,E,I);for(let T of[-5.35,-3.9,0,3.9,5.35]){let _=Math.abs(T)>4?16.8:17.2;S(T,(_+12.37)*.5,.222,_-12.37,.32,zi,a,!0)}S(0,12.69,11.78,1.984,.6,ds,a,!0);for(let T of[11.69,13.69])S(0,T,12,.161,.83,zi);i(d,16777215,A.x+.332*w*Math.sin(A.heading),12.69,A.z+.332*w*Math.cos(A.heading),11.42,1.82,.067,an(0,A.heading+(w<0?Math.PI:0),0),!1);for(let T of vc){for(let v=0;v<4;v++){let R=g(M,T*(5.38+v*1.64),v%2?13.65:11.7),E=g(M,T*(7.02+v*1.64),v%2?11.7:13.65);r(a,Ln,R,E,.19,.207,!0)}S(T*9.1,11.72,6.39,.37,.681,ds,a,!0);for(let v of[6.68,8.92])S(v*T,11.38,1.78,.38,.97,Ni),S(v*T,11.153,1.51,.082,.759,[3.8,2.19,.82],u);let _=g(M,T*7.81,11.02);ln(s,_.toArray(),[1,.58,.238],78,1.57)}}for(let M=0;M<=x;M++){let w=f+M*m,A=M%6===0,S=A?1.11:.69,T=A?1.64:.69,_=A?ds:Ln;for(let v of vc){let R=12.35*v,E=(D,N,z,j,K,te,pe=h,ae=!1)=>p(pe,te,w,v*D,N,z,j,K,ae);E(12.35,-2.55,2.09,6.51,T+1.21,10262407,l,!0),E(12.35,.812,1.82,.34,T+.64,Ni,h,!0),E(12.35,1.11,1.61,.284,T+.499,Dr,c),E(12.35,6.181,S,9.983,T,_,a,!0);for(let D of vc)E(12.35+D*S*.5,6.181,.124,10.052,T+.244,_,a,!0);for(let D of[1.55,2.46,7.71,10.67])E(12.35,D,S+.293,.15,T+.343,Ni),E(12.35,D+.104,S+.334,.083,T+.327,zi);for(let D of vc){for(let N=0;N<6;N++)p(h,zi,w+D*T*.39,v*(12.35-S*.5-.1),1.382+.242*N,.109,.107,.123);A&&r(h,pw,g(w+.38*D,v*11.623,2.53),g(w+.38*D,v*11.623,9.82),.143)}A&&(E(11.625,4.01,.37,1.856,1.177,Ni),E(11.399,4.01,.13,1.65,1.089,10525052),E(11.312,4.117,.069,.418,.291,Dr),E(11.319,4.548,.066,.12,.501,Ni));for(let D=0;D<bc.length-1;D++){let[N,z]=bc[D],[j,K]=bc[D+1],te=v*Math.atan2(K-z,j-N),pe=v*(N+j)/2,ae=(z+K)/2,me=Math.hypot(j-N,K-z)+.108,Se=A?1.17:.728;p(a,_,w,pe,ae,me,Se,T*.61,!0,te);for(let Z of vc){let le=Se*.5*Z;p(a,Ln,w,pe-Math.sin(te)*le,ae+Math.cos(te)*le,me+.105,.109,T,!1,te)}(A||D===2)&&E(N,z,.88,1.071,T+.14,A?Dr:Ln,A?c:a)}if(M===x)continue;let C=(M%2===0?1:-1)*v,P=(D,N,z,j=zi,K=!1,te=!1)=>r(te?a:h,j,g(w+D[0],v*D[1],D[2]),g(w+N[0],v*N[1],N[2]),z,te?z*.79:0,K),I=(D,N,z,j,K,te=a,pe=!1)=>y(te,K,w,D*v,N,z,j,pe);I(12.39,10.492,.832,1.57,ds,a,!0),I(12.39,9.721,1.02,.154,Ln,a,!0),I(12.38,1.018,.798,.47,Ln,a,!0),I(12.38,-.293,2.48,.57,ds,a,!0);for(let D of[2.235,8.17])I(12.46,D,.214,.298,Ln,a,!0);if((M%3!==1||v===1)&&(P([0,12.31,C>0?1.15:9.873],[m,12.31,C>0?9.873:1.15],.386,Ln,!0,!0),M%3===0&&P([0,12.397,C<0?1.15:9.873],[m,12.397,C<0?9.873:1.15],.273,ds,!0,!0)),v===1||M%6===1||M%6===4){I(12.837,5.316,.173,6.299,v===1?ds:Ln,a,!0);for(let D=1;D<8;D++)p(a,D===4?Ln:ds,w+D,v*12.718,5.31,.129,6.09,.104,!1);I(12.833,8.468,.53,.185,Dr,c,!0)}if(v===1){for(let[D,N,z]of[[4.728,.335,Ni],[5.18,.39,Dr],[5.7,.152,mw],[7.414,.462,zi]])P([0,11.758,D],[m,11.758,D],N,z),P([3.37,11.758,D],[3.557,11.758,D],N+.145,Ni);p(h,Ni,w+3.46,v*11.889,6.152,.57,3.94,.254),I(11.728,3.598,1.227,.244,Ln,a,!0),I(11.183,4.498,.094,.094,v1,h);for(let D=1;D<8;D+=2)p(h,v1,w+D,v*11.183,4.05,.081,.926,.081)}else{for(let D=1;D<4;D++){let N=w+D*2;p(a,Ln,N,R,8.935,.17,1.66,.16),M%3===0&&p(a,Ln,N,R,5.266,.222,6.13,.167,!0)}I(11.974,8.289,.286,.18,Dr,c)}for(let D=0;D<3;D++){let[N,z]=bc[D],[j,K]=bc[D+1];y(a,ds,w,v*(N+j)/2,(z+K)/2+.556,Math.hypot(j-N,K-z)+.105,.141,!0,v*Math.atan2(K-z,j-N)),I(N,z+.39,.255,.286,zi,h,!0)}if(I(7.57,16.38,.667,.787,Ln,a,!0),I(4.15,17.254,.473,.54,Ln,a,!0),P([0,7.68,16.092],[m,4.11,17.317],.166,zi,!0,!0),M%3!==1&&P([0,4.147,17.35],[m,0,17.639],.194,Ln,!0,!0),M%2===0){let D=w+3.5,N=v*7.45;for(let z of[-1.26,1.26])r(h,Ni,g(D+z,N,14.92),g(D+z,N,16.221),.125);p(h,Ni,D,N,14.773,.881,.354,3.525),p(h,zi,D,N,14.611,.967,.154,3.664),p(u,[2.63,3.79,4.431],D,N,14.487,.347,.112,3.27),ln(s,g(D,N,14.28).toArray(),[.53,.833,1],80,1.56)}}A&&(p(c,Dr,w,0,17.67,1.92,1.38,T+.05,!0),p(h,zi,w,0,18.53,2.262,.372,T+.39))}return b(f,1),b(dw,-1),o(),s.add(n),n}var Oo=36,wc=36,cp=2*Math.PI/wc,_c=[1,-1],Vo=12138536,Bn=2567987,kr=12830148,Fr=3561315,Mc=14603450,du=13591092,xw=7831433,yc=[3.67,1.16,.28],vw=[.33,1.77,2.74],lp=560,hp={x:-346,z:-229,y:36,heading:1.08,radius:Oo,count:wc,cycle:lp};function bw(){let s=[];function e(n,i,r,o,a,c,l){let h=new sn(a,c,l).translate(i,r,o),u=new Float32Array(h.attributes.position.count*3),d=new ye(n);for(let f=0;f<u.length;f+=3)d.toArray(u,f);h.setAttribute("color",new It(u,3)),s.push(h)}e(Bn,0,-.348,0,.194,.65,1.27),e(du,0,-.727,0,2.49,.33,2.62),e(Bn,0,-.942,0,2.657,.133,2.79),e(1982542,0,-1.658,0,2.312,1.345,2.343),e(Vo,0,-2.511,0,2.423,.425,2.51),e(Bn,0,-2.801,0,2.109,.22,2.118);for(let n of _c){for(let i of[-1.177,0,1.177])e(kr,i,-1.61,n*1.18,.108,1.404,.129);e(Mc,n*1.19,-1.616,0,.124,1.365,.11),e(du,0,-2.267,n*1.242,2.539,.118,.181),e(du,n*1.21,-2.267,0,.169,.118,2.53)}let t=V0(s);for(let n of s)n.dispose();return t}function yw(){return Ii(1536,256,(s,e,t)=>{s.fillStyle="#18363b",s.fillRect(0,0,e,t),s.strokeStyle="#c3c4a7",s.lineWidth=6,s.strokeRect(13,13,e-26,t-26),s.textAlign="center",s.font="900 118px sans-serif",s.fillStyle="#f0d19f",s.fillText("\u6771 \u6E7E \u89B3 \u89A7 \u8ECA",768,140,980),s.font="bold 41px sans-serif",s.fillStyle="#c3d8c9",s.fillText("H  A  R  B  O  U  R     \u2022     W  H  E  E  L",768,209,1210);for(let n of[132,e-132]){s.beginPath(),s.arc(n,128,72,0,2*Math.PI),s.stroke();for(let i=0;i<12;i++)s.beginPath(),s.moveTo(n,128),s.lineTo(n+72*Math.cos(i*Math.PI/6),128+72*Math.sin(i*Math.PI/6)),s.stroke()}},.71)}function y1(s,e){let{x:t,y:n,z:i,heading:r}=hp,o=new rt;o.name="North quay / observation wheel",o.position.set(t,n,i),o.rotation.y=r;let a=new rt;a.name="Driven rim",o.add(a);let c=Pn(o,"Passenger pier"),l=Pn(a,"Ferris wheel"),h=new Ue({name:"Powder coat",roughness:.51,metalness:.36}),u=ti(new Ue({name:"Station",roughness:.65,metalness:.25}),e.bridge,1),d=new ut({name:"Rim lamps"}),f=(A,S,T=0)=>oe(Math.sin(S)*A,-Math.cos(S)*A,T),m=-39.49,x=(A,S,T,_,v,R,E,C=h,P=!1)=>c.block(C,A,S,T,_,v,R,E,void 0,P),g=(A,S,T,_,v=!1)=>c.strut(h,A,S,T,_,0,v);x(Fr,0,m-1.2,0,58.4,2.4,32.65,u,!0),x(Fr,51.44,m-.755,-3,44.48,1.11,6.51,u,!0);for(let A of[-6.12,.12]){x(Bn,51.45,m+.843,A,44.5,.139,.132),x(kr,51.45,m+.397,A,44.5,.095,.098);for(let S=0;S<13;S++){let T=29.2+S*3.69;x(Bn,T,m+.31,A,.127,1.24,.127),S%3===1&&(g(Bn,oe(T,m-5.31,A),oe(T,m-.766,A),1.1),x(Fr,T,m+1.99,A,.22,4.38,.22),x(yc,T,m+4.27,A,.75,.343,.434,d))}}for(let A=-4;A<=4;A++)for(let S of _c){let T=S*15.4;g(Bn,oe(A*6.9,m-5.32,T),oe(A*6.9,m+.88,T),1.98),x(kr,A*6.9,m+1.2,T,.079,2.27,.091),A<4&&x(yc,A*6.9+3.45,m+.64,T,5.57,.136,.171,d)}for(let A of _c){x(Bn,0,m+1.35,A*15.4,55.72,.081,.09),x(Fr,0,m+1.53,A*8.7,24.8,3.06,5.23,u,!0),x(Bn,0,m+3.79,A*8.7,25.4,.381,6.09),x(Vo,0,m+4.113,A*8.7,25.71,.373,6.2),x(yc,0,m+3.522,A*11.43,4,.194,.207,d);for(let S=-4;S<=4;S++)x([1.24,.681,.33],S*2.65,m+1.755,A*11.36,2.382,1.89,.111,d),x(kr,S*2.65+1.24,m+1.81,A*11.47,.174,3.72,.196);for(let S of _c){let T=oe(18*S,m+1.45,A*8.07),_=oe(0,0,A*3.82);x(Bn,18*S,m+.87,A*8.07,5.88,1.74,4.12,h,!0),x(du,18*S,m+1.92,A*8.07,4.122,.531,3.16),g(Mc,T,_,1.456,!0),g(Vo,oe(23.2*S,m,A*8.07),_,.604);for(let v=0;v<6;v++){let R=v/6,E=(v+1)/6,C=T.clone().lerp(_,R),P=T.clone().lerp(_,E);g(Bn,C,C.clone().lerp(P,.065),1.741),g(kr,C,oe(C.x+S*5.2*(1-E),P.y,P.z),.266)}}g(Fr,oe(-11.4,-24,A*6.45),oe(11.4,-24,A*6.45),.861);for(let[S,T,_]of[[8.4,3.57,Bn],[7.34,4.52,Mc],[6.44,4.86,Vo],[2.86,5.37,Bn]])g(_,oe(0,0,A*(T-.76)),oe(0,0,A*T),S)}c.block(yw(),16777215,0,m+5.86,10.76,18.7,3.12,.222,void 0,!1),g(Bn,oe(0,0,-4.53),oe(0,0,4.53),3.44),c.commit();for(let A=0;A<wc;A++){let S=A*cp;l.strut(h,Bn,f(Oo,S,-2.14),f(Oo,S,2.14),.355),l.strut(h,Fr,f(32.21,S,-1.87),f(32.21,S,1.87),.263);for(let T of _c){let _=(v,R,E=1.87)=>f(v,S+cp*R,E*T);for(let v=0;v<2;v++){let R=v*.5;l.strut(h,kr,_(36,R),_(36,R+.5),.451),l.strut(h,Vo,_(32.21,R),_(32.21,R+.5),.319),l.strut(h,Mc,_(32.21,R),_(36,R+.5),.187,.207),l.strut(d,A%6<3?yc:vw,_(36,R,2.178),_(36,R+.471,2.178),.175,.177)}l.strut(h,Fr,_(36,0),_(32.21,0),.293,.352),l.strut(h,Mc,_(3.1,0,2.54),_(32.21,0),.183,.187),l.strut(h,xw,_(4.11,-2,2.54),_(32.21,0),.124,.127),l.strut(h,Vo,_(7.36,0),_(7.36,1),.41),l.strut(d,yc,_(7.36,0,2.14),_(7.36,.95,2.14),.241,.177),A%3===0&&l.strut(h,kr,_(32.21,0),_(32.21,1,-1.87),.163)}}l.commit(),a.traverse(A=>{A.isInstancedMesh&&(A.userData.mobile=!0)});let p=new Ue({vertexColors:!0,roughness:.35,metalness:.3,name:"Cable cars"}),y=new kt(bw(),p,wc);y.name="Passenger gondolas",y.userData.mobile=!0,y.instanceMatrix.setUsage(_n),y.boundingSphere=new nn(new k,Oo+3.51),o.add(y),s.add(o);let b=new Ae,M=NaN;function w(A){if(A===M)return;M=A;let S=2*Math.PI*(A%lp)/lp;a.rotation.z=S;for(let T=0;T<wc;T++){let _=S+cp*T;y.setMatrixAt(T,b.makeTranslation(Oo*Math.sin(_),-Oo*Math.cos(_),0))}y.instanceMatrix.needsUpdate=!0}return w(0),{spin:w,base:o,wheel:a,cabins:y}}var _1=.357,_w=`
  float strength=fract(uv.y*2.);
  float beat=windTime*1.33+position.x*.65+position.z*.42;
  float gust=sin(beat)*.014+sin(beat*.51+position.y*1.83)*.009;
  transformed+=vec3(1.,.064,.51)*strength*strength*gust;
`;function Mw(s,e,t){let n=new Ue({name:"Zelkova, ivy and wild grasses",map:s,side:gt,shadowSide:gt,alphaTest:_1,alphaToCoverage:!0,roughness:.83,vertexColors:!0});n.userData.bakeTint=new ye(.119,.177,.042);let i=new bo({depthPacking:wh,side:gt,map:s,alphaTest:_1});for(let r of[n,i])r.onBeforeCompile=o=>{o.uniforms.windTime=e,o.vertexShader=`uniform float windTime;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+_w),r!==i&&(o.uniforms.skyState=t?.uniform||{value:new Fe(0,0,.81,1)},o.uniforms.rimDir={value:wn},o.fragmentShader=`uniform vec4 skyState; uniform vec3 rimDir;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 worldV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
          float scatter=pow(max(0.,dot(rimDir,-worldV)),4.2);
          // Thin sunlit leaves transmit warm light towards the eye.
          float backlight=skyState.w*(.083+.91*scatter)*(.28+.72*diffuseColor.g);
          outgoingLight+=diffuseColor.rgb*vec3(1.24,.86,.31)*backlight;
          #include <opaque_fragment>
        `))};return{canopy:n,depth:i}}function up(s,e,{canopy:t,depth:n},i){let r=[],o=[],a=[],c=[],l=new k,h=new St;function u(f,m,x,g,p,y,b,M){let w=r.length/3;h.setFromEuler(new vn(x,m,g,"YXZ"));let A=b%2,S=b<2?1:0,T=.87+.31*i(),_=.07+.115*i();for(let v=0;v<=2;v++)for(let R=0;R<=2;R++){let E=R*.5,C=v*.5;l.set((E-.5)*p,C*y,_*(C*C+.4*Math.abs(2*E-1))*p).applyQuaternion(h).add(f),r.push(l.x,l.y,l.z),o.push(.5*(A+.021+.958*E),.5*(S+.009+.973*C));let P=M*(.64+.36*C);if(c.push(P*T,P,P*.91),R&&v){let I=w+v*3+R;a.push(I-4,I-3,I,I-4,I,I-1)}}}function d(){if(!r.length)return;let f=new tt;f.setAttribute("position",new Re(r,3)),f.setAttribute("uv",new Re(o,2)),f.setAttribute("color",new Re(c,3)),f.setIndex(a),f.computeVertexNormals(),f.computeBoundingSphere(),f.boundingSphere.radius+=.061;let m=new We(f,t);m.name="Wind / "+e,m.castShadow=m.receiveShadow=!0,m.customDepthMaterial=n,m.userData.foliage=!0,s.add(m)}return{cluster:u,commit:d}}function M1(s,e,t,n){let i=new rt;i.name="Seawall planting and climbing ivy";let r=ht(87423),o={value:0},a=Mw(t.leaves,o,n),{strut:c,block:l,commit:h}=Pn(i,"Raised beds"),u=new Ue({name:"Planters and bark",roughness:.94}),d=8551274,f=3418654,m=up(i,"Depot",a,r);function x(b,M,w){let A=r()-.5,S=r()-.5,T=b.clone().add(oe(.38*A,M*.27,.38*S)),_=b.clone().add(oe(A,M*.46,S));c(u,4864304,b,T,M*.052,0,!0),c(u,5587511,T,_,M*.04,0,!0);let v=r()*Math.PI;for(let R=0;R<8;R++){let E=R*2.4+v,C=.53+r()*.47,P=oe(Math.cos(E),0,Math.sin(E)),I=_.clone().addScaledVector(P,w*C*.52);I.y+=M*(.08+r()*.17);let D=I.clone().addScaledVector(P,w*C*.344);D.y+=M*(.063+r()*.126),c(u,5324339,_,I,M*.018,0,!0),c(u,5850683,I,D,M*.009,0,!0);for(let N=0;N<3;N++){let z=E+1.981*N+r()*.41,j=D.clone().add(oe(Math.sin(z)*w*.185,(.02+.08*r())*M,Math.cos(z)*w*.192));c(u,5257255,D,j,M*.005);let K=.32+r()*.91;for(let te=0;te<2;te++){let pe=w*(.479+.293*r());m.cluster(te?j:D,z+te*1.63,K*(te?.58:1),r()-.5,pe,pe*(.71+.298*r()),r()<.26?1:0,.64+.43*r())}}}}for(let b of[-1,1]){let M=b*16.11;l(u,d,M,-.75,154,4.9,1.38,104,void 0,!0);for(let w=105;w<206;w+=16)c(u,4538941,oe(M,-9,w),oe(M,-1,w),1.48),l(u,d,M,-1.1,w,4.91,1.32,1.776);for(let w of b>0?[109.6,136.4,164.2,182.1,199.4]:[119,152.5,182.7]){l(u,d,M,.32,w,3.36,.811,5.034),l(u,f,M,.732,w,3.082,.097,4.74),x(oe(M+b*.42,.78,w),6.777+r()*3.73,1.81+r()*.52);for(let S=0;S<11;S++)m.cluster(oe(M+r()*2-1,.78,w+r()*4-2),r()*6.28,.073,r()*.18-.09,.63,.33+r()*.69,3,.68)}for(let w of[0,2,3,6,9,10,12]){let A=102+w*8+r()*3.4+1.1,S=1.82+r()*4.184;for(let T=0;T<4;T++){let _=oe(b*13.466,10.512,A+.281*T),v=3+Math.floor(S*(.47+r()*.89));for(let R=0;R<v;R++){let E=_.clone().add(oe(-b*(r()-.411)*.21,-.493,.091*(r()-.38)));c(u,3883297,_,E,.024),m.cluster(_,-b*1.57+r()-.5,r()*.39-.19,Math.PI+(r()-.5)*1.24,.49+.75*r(),.87+r()*.45,2,.41+.378*r()),_=E}}}for(let w=0;w<76;w++){let A=104+r()*100,S=e.nearest(11.19*b,A),T=Math.max(0,11.32-S.distance)/Math.cos(S.heading);m.cluster(oe(b*(11.19+T+r()*.46),.024,A),1.571+r()-.5,.032,0,.45+r()*.43,.27+r()*.86,3,.73)}}m.commit(),m=up(i,"Market",a,r);for(let[b,M]of[[845,-1],[886,1],[932,-1],[947,1],[1043,-1],[1071,1],[1101,-1],[1138,1]]){let w=e.at(b,M*13.39),A=an(0,w.heading,0);l(u,5658197,w.x,-3.81,w.z,2.921,8.964,5.47,A,!0),l(u,d,w.x,.724,w.z,3.01,.307,5.62,A),l(u,f,w.x,.896,w.z,2.71,.16,5.411,A),x(oe(w.x,1,w.z),3.89+r()*1.082,1.326);for(let S=0;S<22;S++){let T=e.at(b+(r()-.5)*4.879,M*(12.34+r()*1.87));m.cluster(oe(T.x,.963,T.z),r()*6,.071,r()*.46-.23,.86,.42+r()*.89,3,.58+r()*.58)}}m.commit(),m=up(i,"North pier",a,r);let{heading:g,x:p,z:y}=hp;for(let b=0;b<6;b++){let M=b<3?-26:26,w=-11.6+b%3*6.4,A=p+M*Math.cos(g)+w*Math.sin(g),S=y+w*Math.cos(g)-M*Math.sin(g);l(u,d,A,-3.21,S,3.379,.62,4.1,an(0,g,0)),x(oe(A,-2.909,S),6.144+r()*1.72,1.67)}return m.commit(),h(),s.add(i),{group:i,wind(b){o.value=b}}}var w1=ng.length*ig,S1=Rt.road+2*Rt.curb,ww=Rt.width-S1;function T1(s,e){let t=new Uint16Array(Rt.rows-w1),n=new Map,i=new Ae,r=new k,o=new k,a=new k,c=0,l=0,h=0,u=new Uint16Array(16);return s.updateMatrixWorld(!0),s.traverse(d=>{if(!d.isInstancedMesh||d.geometry.type!=="BoxGeometry"||!d.material.userData.structural)return;let f=new Float32Array(d.count*4);l+=d.count;for(let m=0;m<d.count;m++){d.getMatrixAt(m,i),i.premultiply(d.matrixWorld),r.setFromMatrixScale(i);let x=r.x>r.y?r.x>r.z?0:2:r.y>r.z?1:2,g=r.getComponent(x),p=Math.min(15,Math.max(1,Math.ceil(g/1.57))),y=p*4+2,b=u[p];for(;b<t.length&&t[b]+y>ww;)b++;if(b===t.length)throw new Error("Structural irradiance atlas is full");u[p]=b;let M=S1+t[b],w=w1+b;if(f.set([M,w,x,p],m*4),h=Math.max(h,b+1),t[b]+=y,c+=y,!!e)for(let A=0;A<3;A++)for(let S=0;S<2;S++){let T=x===A,_=T?p*4+S:(2*(A-+(A>x))+S)*p,v=S*2-1;a.set(0,0,0).setComponent(A,v).transformDirection(i);for(let R=0;R<(T?1:p);R++){let E=p===1?0:(R/(p-1)-.5)*.935;o.set(0,0,0).setComponent(x,E).setComponent(A,v*.5),o.applyMatrix4(i).addScaledVector(a,.017),e(w*Rt.width+M+_+R,o,a)}}}if(!e){d.geometry=d.geometry.clone(),d.geometry.setAttribute("steelChart",new bn(f,4));let m=d.material;if(!n.has(m)){let x=m.clone();x.customProgramCacheKey=m.customProgramCacheKey,x.onBeforeCompile=m.onBeforeCompile,x.userData.lightChart="steel",n.set(m,x)}d.material=n.get(m)}}),{used:c,boxes:l,rows:h}}var A1=`
  int axis=int(steelChart.z);
  int face=abs(normal.x)>.51?0:(abs(normal.y)>.51?1:2);
  float side=step(0.,normal[face]);
  float columns=steelChart.w;
  float laneIndex=2.*float(face-(face>axis?1:0))+side;
  float tx=axis==face?4.*columns+side:columns*laneIndex+(position[axis]+.5)*(columns-1.);
  vSteelLight=(steelChart.xy+vec2(tx,0.)+.5)/vec2(${Rt.width}.,${Rt.rows}.);
`;function E1(s,e){if(e.byteLength<12)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let t=new DataView(e),n=t.getUint32(4,!0);if(t.getUint32(0)!==1447646001||n>e.byteLength-12||!t.getUint32(8,!0))throw Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,12,n))),r=new Map,o=12+n,a=new Map;s.traverse(c=>{c.isMesh&&!c.material.transparent&&a.set(c.name,c.geometry)});for(let[c,l,h]of i){let u=a.get(c);if(!u||u.attributes.position.count!==l||u.index.count!==h||o+l*4>e.byteLength)throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.delete(c);let d=new Uint8Array(e,o,l*4);r.set(u,new It(d,4,!0)),o+=4*l}if(a.size||!r.size||o!==e.byteLength)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");for(let[c,l]of r)c.setAttribute("visibilityCone",l)}var R1=`
  varying vec4 vCone;
  attribute vec4 visibilityCone;
`,C1=`
  vec3 openAxis=normalMatrix*(visibilityCone.xyz*2.-1.);
  vCone=vec4(inverseTransformDirection(openAxis,viewMatrix),visibilityCone.w);
`,P1=`
  #define HAS_VISIBILITY_CONE
  varying vec4 vCone;
  vec3 openNormal(vec3 n){
    vec3 bent=vCone.xyz;
    float agreement=smoothstep(.05,.57,dot(n,bent));
    return normalize(mix(n,bent,.74*agreement));
  }
  float openSun(vec3 ray){
    float a=clamp(vCone.w,0.,1.);
    float edge=sqrt(1.-a);
    float through=smoothstep(edge-.32,edge+.08,dot(vCone.xyz,ray));
    // A centimetre-scale PCF texel cannot resolve a recessed screw or
    // folded door return. Bound the correction to concave surfaces only.
    return mix(1.,.12+.88*through,1.-smoothstep(.24,.98,a));
  }
  float openReflection(vec3 ray){
    // Approximate the visible solid angle by a cone. The contribution of a
    // mirror facing the wheel well falls faster than the diffuse fill.
    float a=clamp(vCone.w,0.,1.);
    float edge=sqrt(1.-a);
    float aligned=smoothstep(edge-.89,edge+.08,dot(vCone.xyz,ray));
    return mix(1.,.16+.34*a+.5*aligned,smoothstep(.01,.88,1.-a));
  }
`,I1=`
  float access=clamp(vCone.w,0.,1.);
  float ambientFill=.21+.79*sqrt(access);
  vec3 mirrorRay=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
  float specularFill=mix(openReflection(mirrorRay),ambientFill,material.roughness);
  #ifdef USE_CLEARCOAT
    // Broad stamped panels interpolate between narrow creases. Preserve the
    // large smooth painted areas while retaining recesses at panel edges.
    ambientFill=mix(1.,ambientFill,.62);
    clearcoatSpecularIndirect*=specularFill;
  #endif
  reflectedLight.indirectDiffuse*=ambientFill;
  reflectedLight.indirectSpecular*=specularFill;
`;var k1=5,Ho=2*k1,Sc=.557;function pp(s,e){return(1-Ye.smoothstep(e,.054-.042*s,.142-.042*s))*(.135+.865*Math.exp(-2.61*s*s-10.84*e*e))}function mp(s){return 242+151*s.night+46*s.shelter}function L1(s,e){let t=[],n=Math.tan(Sc);for(let i=0;i<s;i++)for(let r=0;r<e;r++){let o=2*(i+.5)/s-1,a=1.19*(r+.5)/e-1,c=o*o+a*a;if(c>=1)continue;let l=1/Math.sqrt(1+n*n*c),h=Ye.smoothstep(l,Math.cos(Sc),Math.cos(Sc*.6)),u=l**3*n*n*2*1.19/(s*e),d=pp(o,a)*h*u;d>1e-5&&t.push({u:o*n,v:a*n,flux:d})}return t}function fp(s,e,t,n,i,r,o){return{x:s.x,z:s.z,dx:e.x-s.x,dz:e.z-s.z,normalX:t,normalZ:n,low:i,high:r,kind:o}}function Sw(s,e){let t=s.x,n=s.z,i=Math.sin(s.heading),r=Math.cos(s.heading),o=(a,c)=>({x:t+r*a+i*c,z:n-i*a+r*c});for(let a of[-1,1])e.push(fp(o(.838*a,-2.03),o(.838*a,2.03),r*a,-i*a,.15,.963,4)),e.push(fp(o(-.838,2.03*a),o(.838,2.03*a),i*a,r*a,.15,.93,4))}var dp=class{constructor(){this.reset()}reset(){this.flux=this.x=this.y=this.z=this.nx=this.ny=this.nz=this.squared=0}add(e,t,n,i,r,o,a){this.flux+=e,this.x+=t*e,this.y+=n*e,this.z+=i*e,this.nx+=r*e,this.ny+=o*e,this.nz+=a*e,this.squared+=e*(t*t+n*n+i*i)}store(e,t,n){if(this.flux<1e-8)return;let i=this.flux,r=this.x/i,o=this.y/i,a=this.z/i,c=Math.max(.265,this.squared/i-r*r-o*o-a*a),l=Math.max(1e-8,Math.hypot(this.nx,this.ny,this.nz)),h=t*12,u=n,d=i/(Math.PI*Math.PI);e[h]=r,e[h+1]=o,e[h+2]=a,e[h+3]=c,e[h+4]=this.nx/l,e[h+5]=this.ny/l,e[h+6]=this.nz/l,e[h+7]=i,e[h+8]=u.r*d,e[h+9]=.855*u.g*d,e[h+10]=.642*u.b*d}},D1=new ye(.074,.079,.092),F1=new ye(.184,.192,.21),Tw=new ye(.35,.32,.31),pu=class{constructor(e,t=!1){this.track=e,this.rays=t?L1(8,7):L1(15,12),this.patches=Array.from({length:Ho},()=>new dp),this.lights=new Float32Array(Ho*12),this.edges=[],this.rails=[];for(let n=0;n<e.points.length;n++)for(let i of[-1,1]){let r=e.at(n*e.step,i*(Cn+.145)),o=e.at((n+1)*e.step,i*(Cn+.145)),a=Math.hypot(o.x-r.x,o.z-r.z);this.rails.push(fp(r,o,i*(o.z-r.z)/a,-i*(o.x-r.x)/a,0,.78,i<0?2:3))}}cast(e,t,n,i,r,o){let{track:a,edges:c,rails:l,rays:h,patches:u,lights:d}=this;c.length=0;let f=Math.floor(t.m/a.step),m=Math.ceil(36/a.step);i&&Math.hypot(e.x-i.x,e.z-i.z)<31&&Sw(i,c);for(let y=f-m;y<=f+m;y++){let b=(y*2+l.length)%l.length;for(let M=b;M<=b+1;M++){let w=l[M];(w.x-e.x)**2+(w.z-e.z)**2<32**2&&c.push(w)}}let x=Math.cos(e.heading),g=Math.sin(e.heading),p=mp({night:n.night,shelter:cs(e.x,e.z)});for(let y of[-1,1]){let b=e.x+.515*y*x-2.014*g,M=e.z-.515*y*g-2.014*x;for(let w of h){let A=w.u+y*.0318,S=-g+x*A,T=-x-g*A,_=w.v-.0598,v=_<-.001?-.697/_:30,R=null;v>30&&(v=30);for(let I=0;I<c.length;I++){let D=c[I],N=S*D.dz-T*D.dx;if(Math.abs(N)<1e-6)continue;let z=D.x-b,j=D.z-M,K=(z*D.dz-j*D.dx)/N;if(K<.015||K>=v)continue;let te=(z*T-j*S)/N;if(te<0||te>1)continue;let pe=.697+K*_;pe<D.low||pe>D.high||S*D.normalX+T*D.normalZ>=0||(v=K,R=D)}if(v>=30)continue;let E=v*Math.sqrt(1+A*A+_*_),C=w.flux*p*E**.23*(1-(E/54)**4)**2,P=.697+v*_;if(R)u[o+R.kind].add(C,b+v*S,P,M+v*T,R.normalX,0,R.normalZ);else{let I=Ye.smoothstep(E,5,9),D=C*(1-.32*n.wetness);u[o].add(D*(1-I),b+v*S,0,M+v*T,0,1,0),u[o+1].add(D*I,b+v*S,0,M+v*T,0,1,0)}}}u[o].store(d,o,D1),u[o+1].store(d,o+1,D1),u[o+2].store(d,o+2,F1),u[o+3].store(d,o+3,F1),u[o+4].store(d,o+4,r||Tw)}update(e,t,n,i,r,o){this.lights.fill(0);for(let a of this.patches)a.reset();return this.cast(e,t,n,i,o,0),i&&this.cast(i,this.track.nearest(i.x,i.z),n,e,r,k1),this.lights}},U1=`
  uniform vec4 bounceLights[${Ho*3}];
  vec3 lampBounce(vec3 point,vec3 N){
    vec3 sum=vec3(0.);
    for(int k=0;k<${Ho};k++){
      vec4 center=bounceLights[3*k];
      vec4 emit=bounceLights[3*k+1];
      if(emit.w<.00001)continue;
      vec3 d=center.xyz-point;
      float d2=dot(d,d);
      float geom=max(0.,dot(d,N))*max(0.,-dot(d,emit.xyz));
      float weight=(1.-smoothstep(121.,361.,d2))*geom/(max(.02,d2)*(d2+center.w));
      sum+=bounceLights[3*k+2].rgb*weight;
    }
    return sum;
  }
`;var{width:gp,rows:xp,probeCols:Go,probeRows:Wo,probeHeights:xu}=Rt,B1=xu.length,mu=gp*xp*4,gu=54,Aw=Go*B1*Wo,z1=Ye.clamp;var Ew=`
  uniform vec4 bodyFrame;
  uniform vec3 fieldSH[36];
  vec3 irradianceSH(vec3 n,int i){
    return fieldSH[i]+1.732051*(n.x*fieldSH[i+1]+n.y*fieldSH[i+2]+n.z*fieldSH[i+3])
      +3.872983*(n.x*n.y*fieldSH[i+4]+n.y*n.z*fieldSH[i+5]+n.z*n.x*fieldSH[i+7])
      +1.118034*(3.*n.y*n.y-1.)*fieldSH[i+6]+1.936492*(n.x*n.x-n.z*n.z)*fieldSH[i+8];
  }
`,Rw=`
  uniform sampler2D solarMap;
  uniform sampler2D practicalMap;
  uniform vec2 energy;
`,Cw={steel:"vec2 luxUV=vSteelLight;",road:"vec2 luxUV=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);",barrier:"vec2 luxUV=vec2(vBakeUV.x/128.,vBakeUV.y);",props:`
    vec3 location=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
    float wall=step(0.,location.x);
    float along=mix(206.-location.z,location.z-102.,wall)/104.;
    float across=(13.6-abs(location.x))*.25;
    vec2 luxUV=vec2(.5+clamp(across,.008,.992)*.5,(4.+wall+clamp(along,.001,.999))*.125);
  `,hall:`
    float wall=step(0.,hallPos.x);
    float along=mix(206.-hallPos.z,hallPos.z-102.,wall)/104.;
    float chartIndex=wall;
    float across=hallPos.y/14.;
    if(hallPos.y>11.7){
      chartIndex+=2.;
      across=1.-abs(hallPos.x)/13.6;
    }else if(hallPos.y<.1){
      chartIndex+=4.;
      across=(13.6-abs(hallPos.x))*.25;
    }
    vec2 luxUV=vec2(.5+clamp(across,.008,.992)*.5,(chartIndex+clamp(along,.001,.999))*.125);
  `},N1=`varying vec3 hallPos, hallN, localCoord;
`,Pw=`
  vec4 localHall=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localHall=instanceMatrix*localHall;
  #endif
  hallPos=(modelMatrix*localHall).xyz;
  hallN=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  localCoord=position;
`,Iw=`
  uniform sampler2D weathering,scaleMap,patina;
  vec3 panelSample(vec2 p,vec2 tile){
    vec2 fold=1.-abs(fract(.5*p)*2.-1.);
    return texture2D(patina,(tile+.021+.958*fold)*.5).rgb;
  }
  vec3 projected(vec3 p,vec3 n,vec2 tile){
    vec3 w=pow(abs(n),vec3(5.));
    w/=max(.001,w.x+w.y+w.z);
    return panelSample(p.zy,tile)*w.x+panelSample(p.xz,tile)*w.y+panelSample(p.xy,tile)*w.z;
  }
`,Lw=`
  #ifdef STEEL_SURFACE
    vec2 tile=vec2(0.,1.);
  #else
    vec2 tile=vec2(step(1.78,hallPos.y));
  #endif
  vec3 coat=projected(hallPos*.41+vec3(.213,.42,.153),hallN,tile);
  vec3 edge=abs(localCoord);
  float lip=smoothstep(.44,.501,max(min(edge.x,edge.y),max(min(edge.y,edge.z),min(edge.z,edge.x))));
  float streak=texture2D(scaleMap,vec2(hallPos.x+hallPos.z,hallPos.y*.083)*.43).g;
  float grime=texture2D(weathering,vec2(hallPos.x+hallPos.z,hallPos.y)*.105).g;
  float age=clamp(.55-1.15*coat.g+1.5*(.125-streak)+.16*lip,0.,1.);
  diffuseColor.rgb*=clamp(.69+.74*grime,.43,1.15);
  #ifdef STEEL_SURFACE
    float rust=smoothstep(.026,.12,coat.r-coat.b);
    diffuseColor.rgb*=.31+coat*2.95;
    diffuseColor.rgb=mix(diffuseColor.rgb,coat,rust*.87);
    diffuseColor.rgb+=vec3(.078,.067,.054)*lip*(1.-age);
  #else
    diffuseColor.rgb=mix(diffuseColor.rgb*(.32+coat*1.88),coat,.51);
    diffuseColor.rgb*=1.-.51*exp(-abs(hallPos.y-1.86)*6.);
    // Small irregular islands of old event flyers on selected concrete bays.
    vec2 notice=vec2((hallPos.z-6.)/8.,hallPos.y-.56);
    float rare=fract(floor(notice.x)*.381966+step(0.,hallPos.x)*.6);
    vec2 area=vec2((fract(notice.x)-.5)*4.6+.5,notice.y*.9);
    float edgePaper=min(.5-abs(.5-area.x),.5-abs(.5-area.y));
    float mask=smoothstep(.032,.085,edgePaper+streak*.24)*step(.57,rare)*step(13.1,abs(hallPos.x));
    vec3 collage=texture2D(patina,vec2(.516,.013)+.469*clamp(area,.0,1.)).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,collage,mask*.95);
  #endif
  diffuseColor.rgb*=1.-.32*smoothstep(.43,.71,age);
`,Dw=`
  // Perturb the shading normal by the measured screen-space albedo gradient.
  vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
  vec3 rx=cross(dpdy,normal),ry=cross(normal,dpdx);
  float det=dot(dpdx,rx);
  float heightMM=.0034*coat.g+.0015*grime;
  vec3 grad=sign(det)*(dFdx(heightMM)*rx+dFdy(heightMM)*ry);
  normal=normalize(max(abs(det),.000000001)*normal-grad);
`,Tc=class{constructor(e,t,n={},i=null){if(e.byteLength!==32+mu*2+gu*Aw*2)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");let r=new Uint32Array(e,0,8);if(![943081289,1,gp,xp,Go,Wo,B1].every((a,c)=>r[c]===a))throw Error("\u0423\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");this.samples=r[7],this.length=t,this.data=new Int16Array(e,32+mu*2),this.mix=new Float32Array(gu),this.harmonics=new Float32Array(27),this.patches=new Float32Array(108),this.bodyFrame=new Fe,this.energy=new de(1,.72);let o=a=>{let c=new jt(new Uint8Array(e,32+a,mu),gp,xp);return c.minFilter=c.magFilter=ot,c.wrapT=Kt,c.needsUpdate=!0,c};this.uniforms={solarMap:{value:o(0)},practicalMap:{value:o(mu)},fieldSH:{value:this.patches},bodyFrame:{value:this.bodyFrame},energy:{value:this.energy},inverseLength:{value:1/t},useBake:{value:1},bounceLights:{value:i||new Float32Array(Ho*12)},weathering:{value:n.concrete},scaleMap:{value:n.cracks},patina:{value:n.shed}},this.applied=new Set}sample(e,t,n=.95){let i=z1((.5+.5*t/Rt.probeSpan)*(Go-1),0,Go-1),r=(e/this.length%1+1)*Wo-.5,o=z1((n-xu[0])/(xu[1]-xu[0]),0,1),a=Math.min(Go-2,Math.floor(i)),c=Math.floor(r),l=i-a,h=r-c,u=this.mix;u.fill(0);for(let d=0;d<2;d++)for(let f=0;f<2;f++)for(let m=0;m<2;m++){let x=((d*Wo+(c+f+Wo)%Wo)*Go+(a+m))*gu,g=(d?o:1-o)*(f?h:1-h)*(m?l:1-l)*(8/32767**2);for(let p=0;p<gu;p++){let y=this.data[x+p];u[p]+=Math.abs(y)*y*g}}for(let d=0;d<9;d++)for(let f=0;f<3;f++)this.harmonics[d*3+f]=u[d*6+f]*this.energy.x+u[d*6+f+3]*this.energy.y;return this.harmonics}sampleBody(e,t){let n=e.heading-t.heading,i=Math.cos(n),r=Math.sin(n);this.bodyFrame.set(e.x,e.z,Math.cos(e.heading),-Math.sin(e.heading));for(let o=0;o<4;o++){let a=o%2?.72:-.72,c=o<2?-1.56:1.56,l=this.sample(t.m+i*c+r*a,t.lateral+i*a-r*c);this.patches.set(l,o*27)}return this.patches}apply(e,t){e.traverse(n=>{if(!n.isMesh||!n.material.isMeshStandardMaterial)return;let i=n.material,r=t||i.userData.lightChart;if(!r||this.applied.has(i))return;let o=r==="vehicle"&&n.geometry.hasAttribute("visibilityCone");this.applied.add(i);let a=i.onBeforeCompile,c=i.customProgramCacheKey();i.customProgramCacheKey=()=>c+"|diffuse-"+r+"|"+(i.userData.wear||"")+(o?"|cone":""),i.onBeforeCompile=(l,h)=>{a.call(i,l,h),this.shade(l,r,i,o)},i.needsUpdate=!0})}shade(e,t,n,i=!1){Object.assign(e.uniforms,this.uniforms);let r=e.vertexShader,o=e.fragmentShader,a=`uniform float useBake;
`+U1;i&&(r=R1+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+C1),a+=P1,o=o.replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+I1)),t==="steel"&&(a+=`varying vec2 vSteelLight;
`,r=`attribute vec4 steelChart; varying vec2 vSteelLight;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+A1)),t==="barrier"&&(a+=`varying vec2 vBakeUV;
`,r=`attribute vec2 bakeUV; varying vec2 vBakeUV;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
vBakeUV=bakeUV;`)),t==="hall"&&(a+=N1+Iw,n.userData.wear==="paint"&&(a+=`#define STEEL_SURFACE
`),r=N1+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Pw),o=o.replace("#include <map_fragment>",`#include <map_fragment>
`+Lw).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Dw).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.31*(age-.39),.14,1.);`)),t==="road"&&(a+=`uniform float inverseLength;
`);let c=t==="vehicle";a+=c?Ew:Rw;let l=c?`
      vec3 carWorldPosition=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      vec2 dBody=carWorldPosition.xz-bodyFrame.xy;
      vec2 patchUV=clamp(.5+vec2(dot(dBody,bodyFrame.zw),dot(dBody,vec2(bodyFrame.w,-bodyFrame.z)))/vec2(1.44,3.12),0.,1.);
      vec3 fieldN=inverseTransformDirection(normal,viewMatrix);
      #ifdef HAS_VISIBILITY_CONE
        fieldN=openNormal(fieldN);
      #endif
      vec3 rearIrr=mix(irradianceSH(fieldN,0),irradianceSH(fieldN,9),patchUV.x);
      vec3 frontIrr=mix(irradianceSH(fieldN,18),irradianceSH(fieldN,27),patchUV.x);
      vec3 fieldIrr=max(vec3(.001),mix(rearIrr,frontIrr,patchUV.y));
      float skyRear=mix(fieldSH[0].b,fieldSH[9].b,patchUV.x);
      float skyFront=mix(fieldSH[18].b,fieldSH[27].b,patchUV.x);
      float exposureSky=clamp(mix(skyRear,skyFront,patchUV.y)*4.,.12,1.);
    `:`
      ${Cw[t]}
      vec4 solar=texture2D(solarMap,luxUV);
      vec4 luminaire=texture2D(practicalMap,luxUV);
      float exposureSky=solar.a;
      vec3 fieldIrr=4.*(solar.rgb*solar.rgb*energy.x+luminaire.rgb*luminaire.rgb*energy.y);
      ${t==="steel"?"fieldIrr+=vec3(.006,.008,.012)*energy.x;":""}
    `,h="#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )",u=ft.lights_fragment_begin.replace(h,`reflectedLight.directDiffuse*=1.-useBake;
`+h);if(t==="road"){let d="getSpotLightInfo( spotLight, geometryPosition, directLight );";u=u.replace(d,d+`
if(directLight.visible)directLight.color*=beamVisibility(spotLight.position);`)}if((t==="road"||t==="barrier"||t==="steel")&&(u=u.replace("getDirectionalLightInfo( directionalLight, directLight );",`
        getDirectionalLightInfo( directionalLight, directLight );
        directLight.color *= mix(1.,luminaire.a,smoothstep(22.,43.,length(vViewPosition))*useBake);
        ${t==="road"?"directLight.color *= sunThroughSmoke();":""}
      `)),i){let d="getDirectionalLightInfo( directionalLight, directLight );";u=u.replace(d,d+`
directLight.color*=openSun(inverseTransformDirection(directLight.direction,viewMatrix));`)}o=o.replace("#include <lights_fragment_begin>",l+u).replace("#include <lights_fragment_maps>",`
        #include <lights_fragment_maps>
        // Replacing the sky terms prevents double-counting the HDR hemisphere.
        irradiance *= 1.-useBake;
        if(useBake>.5&&dot(vViewPosition,vViewPosition)<1600.){
          vec3 pointWorld=${c?"carWorldPosition":"cameraPosition-transpose(mat3(viewMatrix))*vViewPosition"};
          fieldIrr+=lampBounce(pointWorld,inverseTransformDirection(normal,viewMatrix));
        }
        iblIrradiance = mix(iblIrradiance,PI*fieldIrr,useBake);
        float specVis=mix(1.,mix(.12,1.,exposureSky),useBake);
        radiance *= specVis;
        clearcoatRadiance *= specVis;
      `),e.vertexShader=r,e.fragmentShader=a+o}};var bp=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function O1(s){let[e,t,n]=br.shape;if(s.byteLength!==e*t*n*4)throw new Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0431\u044A\u0451\u043C\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430");let i=new li(new Uint8Array(s),e,t,n);return i.magFilter=i.minFilter=ot,i.needsUpdate=!0,i}function Fw(){let s=ht(7351),e=Uint8Array.from({length:32**3},()=>Math.floor(s()*256)),t=new li(e,32,32,32);return t.format=Qn,t.magFilter=t.minFilter=ot,t.wrapS=t.wrapT=t.wrapR=Kt,t.needsUpdate=!0,t}var vp;function kw(){if(vp)return vp;let s=ht(2104),e=64,t=new Float32Array(e**3);for(let[r,o]of[[4,.49],[8,.36],[16,.265],[32,.161],[64,.099]]){let a=Float32Array.from({length:r**3},()=>s()-.5),c=l=>l*l*(3-2*l);for(let l=0,h=0;l<e;l++){let u=l*r/e,d=Math.floor(u),f=d*r*r,m=(d+1)%r*r*r,x=c(u-d);for(let g=0;g<e;g++){let p=g*r/e,y=Math.floor(p),b=y*r,M=(y+1)%r*r,w=c(p-y);for(let A=0;A<e;A++,h++){let S=A*r/e,T=Math.floor(S),_=(T+1)%r,v=c(S-T),R=(a[f+b+T]*(1-v)+a[f+b+_]*v)*(1-w)+(a[f+M+T]*(1-v)+a[f+M+_]*v)*w,E=(a[m+b+T]*(1-v)+a[m+b+_]*v)*(1-w)+(a[m+M+T]*(1-v)+a[m+M+_]*v)*w;t[h]+=o*(R*(1-x)+E*x)}}}}let n=new Uint8Array(4*t.length);for(let r=0,o=0;r<e;r++)for(let a=0;a<e;a++)for(let c=0;c<e;c++,o++){let l=h=>Math.min(255,Math.max(0,Math.round(127.5+377*h)));n[4*o]=l(t[o]),n[4*o+1]=l(t[(o+97311)%t.length]),n[4*o+2]=l(t[r+e*(c+e*a)]),n[4*o+3]=l(t[(a+e*(r+e*c)+67191)%t.length])}let i=new li(n,e,e,e);return i.wrapS=i.wrapT=i.wrapR=Kt,i.generateMipmaps=!0,i.minFilter=At,i.magFilter=ot,i.needsUpdate=!0,vp=i}var V1=`
  uniform sampler2D fogLight;
  uniform vec2 volumeSize;
  vec4 gatherAir(vec2 uv,float z){
    vec2 pixel=uv*volumeSize-.5;
    vec2 base=floor(pixel+.5);
    vec4 acc=vec4(0.);
    float sum=0.;
    for(int i=0;i<9;i++){
      vec2 d=vec2(float(i%3),float(i/3))-1.;
      vec2 diff=base+d-pixel;
      vec2 p=(base+d+.5)/volumeSize;
      float distanceError=abs(min(linearZ(p),62.)-min(z,62.));
      float w=exp(-1.08*dot(diff,diff))/(1.+distanceError*distanceError*6.);
      acc+=w*texture2D(fogLight,p);
      sum+=w;
    }
    return acc/max(sum,.00001);
  }
`,{lo:Uw,hi:zw,side:Nw}=Rt.hall,Bw=`
  #include <packing>
  precision highp sampler3D;
  uniform sampler3D scatterVolume,noiseTex;
  uniform sampler3D wheelMist,eddyTex;
  uniform bool mistActive;
  uniform vec3 mistOrigin;
  uniform vec4 secondMotor;
  uniform vec2 rearPower;
  uniform sampler2D depthTex,sunDepth;
  uniform mat4 rayBasis,sunMatrix;
  uniform vec3 eye,sun,extent,origin;
  uniform vec4 motor,conditions;
  uniform float electric,time,sampleShift;
  uniform int slices;
  varying vec2 st;
  float phase(float cosTheta,float g) {
    float d=1.+g*g-2.*g*cosTheta;
    return .07957747*(1.-g*g)/(d*sqrt(d));
  }
  float visibility(vec3 coord,float farVisibility){
    vec3 limit=.5-abs(coord-.5);
    float edge=min(min(limit.x,limit.y),limit.z);
    if(edge<=0.)return farVisibility;
    float z=unpackRGBAToDepth(textureLod(sunDepth,coord.xy,0.));
    return mix(farVisibility,smoothstep(coord.z-.000132,coord.z+.000039,z),smoothstep(0.,.036,edge));
  }
  vec3 headlights(vec3 p,vec4 pose){
    vec2 r=p.xz-pose.xy;
    float z=dot(r,vec2(-pose.w,-pose.z))-2.;
    if(z<.02 || z>37.)return vec3(0.);
    float x=abs(dot(r,vec2(pose.z,-pose.w)))-.52;
    float y=p.y-.708+z*.058;
    vec2 beam=vec2(x,y*2.72)/(.28+.47*z);
    float edge=1.-smoothstep(.13,1.,dot(beam,beam));
    float cut=1.-smoothstep(.11,.41,y/max(z,.3));
    return (vec3(18.,15.8,12.)/(.48+z*z))*edge*cut*(1.-smoothstep(18.,37.,z));
  }
  float taillights(vec3 p,vec4 pose){
    vec2 r=p.xz-pose.xy;
    float z=dot(r,pose.wz)-2.064;
    float x=abs(dot(r,vec2(pose.z,-pose.w)))-.53;
    vec3 d=vec3(x,p.y-.68,z);
    return smoothstep(-.23,.09,z)/(1.+6.7*dot(d,d));
  }
  void main(){
    float depth=texture2D(depthTex,st).r;
    vec4 endpoint=rayBasis*vec4(st*2.-1.,2.*depth-1.,1.);
    vec3 ray=endpoint.xyz/endpoint.w;
    float distanceToEye=length(ray);
    vec3 dir=ray/max(.001,distanceToEye);
    float lengthRay=min(62.,distanceToEye);
    float jitter=fract(sampleShift+52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 start=(sunMatrix*vec4(eye,1.)).xyz;
    vec3 sd=mat3(sunMatrix)*dir;
    vec3 key=vec3(8.6,4.48,1.85)*conditions.w*phase(dot(sun,dir),.59);
    vec3 smokeKey=vec3(8.6,4.48,1.85)*conditions.w*phase(dot(sun,dir),.28);
    vec3 sum=vec3(0.);
    float trans=1.;
    for(int i=0;i<64;i++){
      if(i>=slices||trans<.009)break;
      float base=float(i)/float(slices);
      float stepLen=lengthRay*(.21+.79*(2.*base+1./float(slices)))/float(slices);
      float travel=lengthRay*base*(.21+.79*base)+jitter*stepLen;
      vec3 p=eye+dir*travel;
      vec3 s=start+sd*travel;
      vec3 cell=(p-origin)/extent;
      vec4 grid=textureLod(scatterVolume,clamp(cell,vec3(.0),vec3(1.)),0.);
      float distant=mix(grid.a,1.,smoothstep(.85,1.2,cell.y));
      float inShed=step(abs(p.x),${Nw})*step(${Uw}.,p.z)*step(p.z,${zw}.)*step(p.y,15.);
      float solar=conditions.w>.001?visibility(s,distant):0.;
      float h=clamp(1.06-p.y*.039,.14,1.);
      float drifting=textureLod(noiseTex,p*.013+vec3(time*.0017,-time*.00055,0.),0.).r;
      // Moisture drifts up off the inlet, below the open steel roof.
      // Modulate extinction in world space so a camera pan cannot drag the
      // lit volume with it. Sun visibility still comes from the real trusses.
      vec2 port=abs((p.xz-vec2(-279.,285.))/vec2(86.,38.));
      float south=(1.-smoothstep(.67,1.05,max(port.x,port.y)))*(1.-smoothstep(4.,17.,p.y));
      float density=(.00086+.0011*conditions.y+inShed*.00382+south*.00204)*h*(.51+.98*drifting);
      vec3 ground=mix(vec3(.106,.133,.166),vec3(.014,.025,.044),conditions.x);
      vec3 incident=key*solar+ground*(1.-.74*inShed-.39*south);
      // A phase-averaged term for the many stationary lamps.
      incident+=grid.rgb*grid.rgb*electric*1.27324;
      if(p.y<4.4){
        vec3 beam=headlights(p,motor);
        if(rearPower.y>.0)beam+=headlights(p,secondMotor);
        incident+=beam*(.38+.62*conditions.x);
      }
      if(mistActive&&travel<30.){
        vec3 uvw=(p-mistOrigin)/vec3(32.,6.,32.);
        if(all(lessThan(abs(uvw-.5),vec3(.5)))){
          float sigma=textureLod(wheelMist,uvw,0.).r*4.;
          if(sigma>.001){
            // Coherent eddies ride the buoyant smoke. Broad clumps survive
            // the downsampled light pass even when the sun is behind them.
            vec3 flow=p-vec3(.76,.88,.213)*time;
            float plumeLod=clamp(log2(max(.5,stepLen*4.5)),.0,2.65);
            vec4 eddy=textureLod(eddyTex,flow*.176,plumeLod);
            vec3 curl=eddy.yzw-.5;
            float billow=textureLod(eddyTex,flow.zyx*.319+curl*.185,plumeLod+.34).r;
            float strength=smoothstep(.066,.68,p.y);
            vec3 fold=curl*vec3(.023,.109,.023)*strength;
            float wisps=textureLod(wheelMist,uvw+fold,.0).r*4.;
            // A denser core survives the wind. Stretch the perimeter into
            // thin breaks instead of modulating the entire plume equally.
            float cloud=.57*eddy.x+.43*billow;
            float edge=smoothstep(.238,.738,cloud);
            float continuity=smoothstep(.27,1.37,sigma);
            float erosion=mix(.058,1.91,edge);
            sigma=mix(sigma,wisps,.78)*smoothstep(.69,2.26,travel)*
              mix(erosion,.79+.47*cloud,continuity);
            vec3 ds=sun/vec3(32.,6.,32.);
            float optical=textureLod(wheelMist,uvw+.36*ds,0.).r*1.68+
              textureLod(wheelMist,uvw+.92*ds,0.).r*2.72+
              textureLod(wheelMist,uvw+1.91*ds,0.).r*5.36;
            float ceiling=textureLod(wheelMist,uvw+vec3(.0,.125,.0),0.).r;
            // Break up the shadow at the same scale as the illuminated rim.
            float shadow=exp(-min(6.,optical*(.47+1.17*edge)));
            float brake=taillights(p,motor)*rearPower.x;
            if(rearPower.y>.0)brake+=taillights(p,secondMotor)*rearPower.y;
            // Collimated sunlight is attenuated by the intervening smoke.
            // Keep a diffuse term in shadow, plus red scatter near the lamps.
            vec3 diffuse=(incident-key*solar+ground*vec3(.39,.51,.66))*exp(-1.94*ceiling);
            vec3 light=diffuse+smokeKey*solar*mix(.12,1.,shadow)+vec3(1.57,.047,.011)*brake;
            incident=mix(incident,light,sigma/(sigma+density));
            density+=sigma;
          }
        }
      }
      float atten=exp(-density*stepLen);
      sum+=incident*trans*(1.-atten)*.76;
      trans*=atten;
    }
    gl_FragColor=vec4(sum,trans);
  }
`;function H1(s,e,t,n,i,r){let o=new Wt(2,2,{type:s,depthBuffer:!1,minFilter:tn,magFilter:tn}),a=new $i,c={eddyTex:{value:kw()},depthTex:{value:n},scatterVolume:{value:i},noiseTex:{value:Fw()},sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},eye:{value:new k},sun:{value:wn},origin:{value:new k(...br.base)},extent:{value:new k(...br.span)},rayBasis:{value:new Ae},motor:{value:new Fe},electric:{value:1},conditions:e.uniform,time:{value:0},slices:{value:32},sampleShift:{value:0},...r.uniforms},l=new mt({name:"Sun shafts and local scattering",uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:bp,fragmentShader:Bw});a.add(new We(new Tt(2,2),l));let h=new de;return{uniforms:{fogLight:{value:o.texture},volumeSize:{value:h}},resize(u,d,f){let m=f?Math.min(.42,Math.sqrt(272e3/(u*d))):.247;h.set(Math.ceil(u*m),Math.ceil(d*m)),o.setSize(h.x,h.y),c.slices.value=f?60:24},compute(u,d,f,m,x,g){c.time.value=x,c.sampleShift.value=g*.6180339887,c.electric.value=e.electric,c.motor.value.set(m.x,m.z,Math.cos(m.heading),Math.sin(m.heading)),c.sunDepth.value=t.shadow.map?.texture||null,c.eye.value.setFromMatrixPosition(d.matrixWorld),c.rayBasis.value.copy(d.matrixWorld).setPosition(0,0,0).multiply(d.projectionMatrixInverse),u.setRenderTarget(o),u.render(a,f)}}}var{side:Ow,lo:vu,hi:yp}=Rt.hall,G1=`
  precision highp sampler3D;
  uniform sampler3D grid;
  uniform float time,night,electric,rain;
  uniform vec3 base,span,velocity;
  uniform vec4 driver;
  varying vec4 tint;
  vec3 localLight(vec3 p){
    vec3 lamps=textureLod(grid,(p-base)/span,0.).rgb;
    vec2 offset=p.xz-driver.xy;
    float z=dot(offset,vec2(-driver.w,-driver.z))-2.;
    vec3 beam=vec3(0.);
    if(z>0. && z<20.){
      float x=dot(offset,vec2(driver.z,-driver.w));
      float d=length(vec2(x,(p.y-.67)*3.7))/(1.+z*.48);
      beam=vec3(1.,.72,.45)*2.5*(1.-smoothstep(.3,1.,d))*(1.-smoothstep(8.,20.,z));
    }
    return 2.4*lamps*lamps*electric+beam;
  }
`;function Vw(s,e,t){let n=new Tt(1,1),i=new rr;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("sampleOffset",new bn(Float32Array.from({length:e*4},t),4)),i.instanceCount=e;let r=new mt({name:"World rain streaks",uniforms:s,depthWrite:!1,blending:zn,transparent:!0,side:gt,vertexShader:G1+`
      attribute vec4 sampleOffset;
      varying vec2 loc;
      void main(){
        loc=position.xy;
        vec3 size=vec3(50.,16.,50.);
        vec3 fall=vec3(-1.72,-13.7-6.2*sampleOffset.w,.93);
        vec3 center=vec3(cameraPosition.x,6.,cameraPosition.z);
        vec3 p=mod(sampleOffset.xyz*size+fall*time-center+.5*size,size)-.5*size+center;
        float d=length(p-cameraPosition);
        bool covered=abs(p.x)<${Ow} && p.z>${vu}. && p.z<${yp}. && p.y<14.;
        if(covered||d>25.||d<.38||p.y<.04){
          tint=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);return;
        }
        vec3 dir=mat3(viewMatrix)*(fall-velocity);
        vec4 mid=viewMatrix*vec4(p,1.);
        vec2 streak=dir.xy*mid.z-mid.xy*dir.z;
        vec2 right=normalize(vec2(streak.y,-streak.x)+vec2(1e-6));
        vec4 q=mid;
        q.xyz+=dir*(loc.y*(.0085+.006*sampleOffset.w));
        q.xy+=right*loc.x*max(.007,d*.00105);
        gl_Position=projectionMatrix*q;
        vec3 c=vec3(.27,.36,.446)+localLight(p);
        float fade=smoothstep(.42,2.,d)*(1.-smoothstep(10.,25.,d))*rain;
        tint=vec4(c,(.065+.23*sampleOffset.w)*fade);
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 loc;
      void main(){
        float falloff=(1.-4.*loc.x*loc.x)*(1.-4.*loc.y*loc.y);
        gl_FragColor=vec4(tint.rgb,tint.a*falloff);
      }`});return r.forceSinglePass=!0,new We(i,r)}function Hw(s,e,t){let n=new tt,i=[];for(let o=0;o<e;o++)i.push((t()-.5)*26,.12+t()**1.45*11,vu+t()*(yp-vu));n.setAttribute("position",new Re(i,3));let r=new mt({name:"Airborne dust in light shafts",uniforms:s,blending:zn,transparent:!0,depthWrite:!1,vertexShader:G1+`
      #include <packing>
      uniform sampler2D shadows;
      uniform mat4 worldToSun;
      uniform float sunlight;
      void main(){
        float t=.25*time+position.z*4.;
        vec3 p=position+.41*vec3(sin(1.4*t+position.y),.64*cos(1.3*t),cos(t+position.x));
        float d=distance(p,cameraPosition);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp((5.+4.*sin(position.z))/max(.2,d),1.,5.);
        vec3 coord=(worldToSun*vec4(p,1.)).xyz;
        float depth=unpackRGBAToDepth(textureLod(shadows,coord.xy,0.));
        float light=step(coord.z-.000048,depth)*sunlight;
        float fade=smoothstep(.3,1.3,d)*(1.-smoothstep(6.,18.,d));
        tint=vec4(light*vec3(2.6,1.76,.88)+localLight(p)*.79,.36*fade);
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        vec2 a=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(tint.rgb,tint.a*max(0.,1.-dot(a,a)));
      }`});return new Zs(n,r)}function W1(s,e,t,n,i){let r=ht(42995),o={time:{value:0},driver:{value:new Fe},velocity:{value:new k},grid:{value:n},base:{value:new k(...br.base)},span:{value:new k(...br.span)},shadows:{value:null},worldToSun:{value:i.shadow.matrix},sunlight:{value:1},rain:{value:0},night:{value:0},electric:{value:1}},a=Vw(o,t?5300:14400,r),c=Hw(o,t?3600:12900,r);e.layers.enable(1);for(let l of[c,a])l.frustumCulled=!1,l.layers.set(1),l.renderOrder=5,s.add(l);return c.onBeforeRender=()=>{o.shadows.value=i.shadow.map?.texture||null},(l,h,u)=>{o.time.value=h,o.driver.value.set(l.x,l.z,Math.cos(l.heading),Math.sin(l.heading)),o.velocity.value.set(l.vx,0,l.vz),o.rain.value=u.rain,o.night.value=u.night,o.sunlight.value=u.sun,o.electric.value=u.electric,a.visible=u.rain>.003,c.visible=Math.abs(l.x)<36&&l.z>vu-24&&l.z<yp+24}}function X1(s){let e=new rt,t=new sn,n=new Ue({color:12961740,roughness:.38,metalness:.57}),i=new Ue({color:1976883,roughness:.58}),r=new Ue({color:13386266}),o=new ut({color:new ye(1.54,1.28,.91)}),a=new Map;function c(l,h,u,d,f,m,x){a.has(l)||a.set(l,[]),a.get(l).push(new Ae().makeScale(f,m,x).setPosition(h,u,d))}for(let l=-1;l<=1;l++){let h=l*19.4;c(i,h,.46,0,19.46,.82,2.38),c(n,h,2,0,19,2.78,2.98),c(n,h,3.53,0,16.8,.23,2.54),c(i,h,2.32,0,19.02,1.18,3.03),c(r,h,1.48,0,19.03,.33,3.05);for(let u of[-1,1]){for(let d=0;d<12;d++){let f=(d-5.5)*1.47;c(o,h+f,2.34,u*1.524,1.27,.92,.032),c(i,h+f+.09,2.22,u*1.548,.046,.72,.025)}for(let d=-1;d<=1;d++)c(n,h+6.02*d,1.83,u*1.568,1.83,2.33,.04),c(i,h+6.02*d,2.31,u*1.6,1.38,.94,.04),c(o,h+6.02*d,2.31,u*1.63,1.14,.83,.04);c(o,h+9.52*u,1.3,0,.05,.22,1.8)}}for(let[l,h]of a){let u=new kt(t,l,h.length);h.forEach((d,f)=>u.setMatrixAt(f,d)),e.add(u)}return s.add(e),l=>e.position.set(-312+243*Math.sin(l*.107),12,5)}var Gw=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],Ww=[[-2,-6],[6,-2],[-6,2],[2,6]];function Ec(s,e,t,n,i=!0){let r=i?Gw:Ww,[o,a]=r[n%r.length],c=s.projectionMatrix;return c.elements[8]+=o/(8*e),c.elements[9]+=a/(8*t),s.projectionMatrixInverse.copy(c).invert(),n+1<r.length}function q1(s,e){return["\u0410\u0432\u0442\u043E",...s===on?["TAA"]:[],...e?["MSAA"]:[],"FXAA","\u0412\u044B\u043A\u043B"]}function j1(s,e,t,n){return t?e&&n.includes("MSAA")?"MSAA":"\u0412\u044B\u043A\u043B":n.includes(s)&&s!=="\u0410\u0432\u0442\u043E"?s:e&&n.includes("MSAA")?"MSAA":"FXAA"}var Ac=class{constructor(){this.frame=new Fe(0,0,0,0),this.project=new Ae,this.previous=new Ae,this.inverse=new Ae,this.valid=!1}update(e,t){if(!e){this.valid=!1,this.frame.set(0,0,0,0);return}let n=e.elements,i=1/Math.hypot(n[0],n[2]);this.frame.set(n[12],n[14],n[0]*i,n[2]*i),this.project.copy(t),this.valid&&this.project.multiply(this.previous).multiply(this.inverse.copy(e).invert()),this.previous.copy(e),this.valid=!0}},_p=`
  uniform mat4 viewToWorld,previousVP,bodyHistory,partnerHistory;
  uniform vec4 motor,companion;
  bool onChassis(vec3 p,vec4 box){
    vec2 v=p.xz-box.xy;
    vec2 at=vec2(dot(v,box.zw),dot(v,vec2(-box.w,box.z)));
    return abs(at.x)<.876 && abs(at.y)<2.137;
  }
  vec4 unprojectPoint(vec2 uv,float d){
    vec4 w=viewToWorld*vec4(uv*2.-1.,2.*d-1.,1.);
    return w/w.w;
  }
  vec4 projectHistory(vec4 w,out bool moving){
    moving=true;
    if(w.y>.032 && w.y<1.5){
      if(onChassis(w.xyz,motor))return bodyHistory*w;
      if(dot(companion.zw,companion.zw)>.5 && onChassis(w.xyz,companion))return partnerHistory*w;
    }
    moving=false;
    return previousVP*w;
  }
  vec4 projectLast(vec2 uv,float d,out bool moving){
    return projectHistory(unprojectPoint(uv,d),moving);
  }
`,Xw=`
  varying vec2 st;
  uniform sampler2D rawColor,lastColor,depthTex;
  uniform bool validHistory;
  uniform vec2 clip;
  ${_p}
  vec3 encodeLight(vec3 c){
    float y=dot(c,vec3(.25,.5,.25));
    return vec3(y,.5*(c.r-c.b),c.g-y)/(1.+y);
  }
  vec3 decodeLight(vec3 p){
    float a=p.x-p.z;
    return max(vec3(0.),vec3(a+p.y,p.x+p.z,a-p.y)/max(.0001,1.-p.x));
  }
  void main(){
    ivec2 cell=ivec2(gl_FragCoord.xy);
    ivec2 size=textureSize(rawColor,0);
    vec3 c=max(texelFetch(rawColor,cell,0).rgb,vec3(0.));
    float d=texelFetch(depthTex,cell,0).r;
    float z=clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
    gl_FragColor=vec4(c,z);
    if(!validHistory)return;
    bool moving;
    vec4 last=projectLast(st,d,moving);
    if(last.w<clip.x)return;
    vec2 uv=last.xy/last.w*.5+.5;
    vec2 halfTexel=.5/vec2(size);
    if(any(lessThan(uv,halfTexel))||any(greaterThan(uv,1.-halfTexel)))return;

    // Discard uncovered background and any stale foreground. Test each of
    // the four bilinear taps separately to avoid pulling red tail lights
    // into the roadway along the silhouette of a passing car.
    vec2 at=uv*vec2(size)-.5;
    ivec2 base=ivec2(floor(at));
    vec2 f=fract(at);
    float coverage=0.;
    vec3 previous=vec3(0.);
    float velocity=length((st-uv)*vec2(size));
    // A static subpixel wire alternates between the wire's and the sky's
    // depths. Keep a little coverage for these stationary silhouettes, but
    // only while both the current view and its projected position are still.
    float rest=moving?0.:.52*(1.-smoothstep(.07,.83,velocity));
    float tolerance=.012+last.w*(moving?.018:.027);
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){
      ivec2 tap=clamp(base+ivec2(i,j),ivec2(0),size-1);
      vec4 value=texelFetch(lastColor,tap,0);
      float delta=abs(value.a-last.w);
      float confidence=1.-(1.-rest)*smoothstep(tolerance,2.2*tolerance,delta);
      float weight=(i==0?1.-f.x:f.x)*(j==0?1.-f.y:f.y)*confidence;
      coverage+=weight;
      previous+=encodeLight(value.rgb)*weight;
    }
    if(coverage<.02)return;
    previous/=coverage;
    vec3 center=encodeLight(c);
    vec3 lo=center,hi=center,sum=vec3(0.),square=vec3(0.);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      ivec2 tap=clamp(cell+ivec2(i,j),ivec2(0),size-1);
      vec3 value=encodeLight(max(vec3(0.),texelFetch(rawColor,tap,0).rgb));
      lo=min(lo,value);hi=max(hi,value);
      sum+=value;square+=value*value;
    }
    vec3 mean=sum/9.;
    vec3 sigma=sqrt(max(vec3(0.),square/9.-mean*mean));
    vec3 radius=1.48*sigma+vec3(.0017,.0011,.0011);
    vec3 history=clamp(previous,max(lo,mean-radius),min(hi,mean+radius));
    float mismatch=(1.-rest)*abs(previous.x-center.x);
    float stable=1.-smoothstep(.032,.32,mismatch);
    float weight=mix(.49,.86,stable)*smoothstep(.04,.86,coverage);
    weight*=1.-.61*smoothstep(2.,56.,velocity);
    weight*=1.-.56*smoothstep(.53,.93,center.x);
    gl_FragColor=vec4(decodeLight(mix(center,history,weight)),z);
  }
`;function Y1(s,e,t){let n={rawColor:{value:t},lastColor:{value:null},validHistory:{value:!1}};for(let a of["viewToWorld","previousVP","bodyHistory","partnerHistory","motor","companion","depthTex","clip"])n[a]=e[a];let i=s("Temporal resolve",n,Xw),r=[],o=0;return{resize(a,c,l){if(l)if(r.length)for(let h of r)h.setSize(a,c);else for(let h=0;h<2;h++)r.push(new Wt(a,c,{type:on,depthBuffer:!1,generateMipmaps:!0,minFilter:At}));else{for(let h of r)h.dispose();r.length=0}n.lastColor.value=null,o=0},apply(a,c,l){if(!r.length)return t;let h=r[o];return n.validHistory.value=l,n.lastColor.value=l?r[1-o].texture:null,a.setRenderTarget(h),a.render(i,c),o=1-o,h.texture}}}var K1=`
  uniform int spatial;
  float luminanceAA(vec3 c){
    float y=max(0.,dot(c,vec3(.2126,.7152,.0722)));
    return sqrt(y/(1.+y));
  }
  vec3 smoothEdges(vec2 p,vec3 c){
    vec2 px=1./vec2(textureSize(frameTex,0));
    if(spatial==2){
      vec3 a=sampleFrame(p+vec2(px.x,0.),0.);
      vec3 b=sampleFrame(p-vec2(px.x,0.),0.);
      vec3 e=sampleFrame(p+vec2(0.,px.y),0.);
      vec3 d=sampleFrame(p-vec2(0.,px.y),0.);
      vec3 lo=min(min(a,b),min(e,d)),hi=max(max(a,b),max(e,d));
      vec3 detail=c-.25*(a+b+e+d);
      return clamp(c+detail*.19,min(c,lo),max(c,hi));
    }
    if(spatial==0)return c;
    float tl=luminanceAA(sampleFrame(p+px*vec2(-1.,1.),0.));
    float tr=luminanceAA(sampleFrame(p+px,0.));
    float bl=luminanceAA(sampleFrame(p-px,0.));
    float br=luminanceAA(sampleFrame(p+px*vec2(1.,-1.),0.));
    float mid=luminanceAA(c);
    float dark=min(mid,min(min(tl,tr),min(bl,br)));
    float bright=max(mid,max(max(tl,tr),max(bl,br)));
    if(bright-dark<max(.029,bright*.105))return c;
    vec2 dir=vec2(tl+tr-bl-br,tl+bl-tr-br);
    float floorSlope=.008+.028*(tl+tr+bl+br);
    vec2 span=px*clamp(dir/(min(abs(dir.x),abs(dir.y))+floorSlope),-6.,6.);
    vec3 inner=.5*(sampleFrame(p+span/6.,0.)+sampleFrame(p-span/6.,0.));
    vec3 wide=.5*inner+.25*(sampleFrame(p+.5*span,0.)+sampleFrame(p-.5*span,0.));
    float luma=luminanceAA(wide);
    return mix(c,luma<dark||luma>bright?inner:wide,.84);
  }
`;var Mp=[1.2,2,2.8,4,5.6,8,16],bu=class{constructor(e,t,n){this.track=t,this.active=!1,this.stop=2,this.lens=44,this.bokeh=new de,e.addEventListener("pointerdown",i=>{!this.active||i.button!==0||(e.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),e.addEventListener("pointermove",i=>{!this.active||this.drag?.id!==i.pointerId||(this.orbit+=(this.drag.x-i.clientX)*.0085,this.pitch=ct(this.pitch+(i.clientY-this.drag.y)*.005,-.075,1.27),this.drag.x=i.clientX,this.drag.y=i.clientY,n())}),e.addEventListener("lostpointercapture",()=>{this.drag=null}),e.addEventListener("wheel",i=>{this.active&&(i.preventDefault(),this.lens=ct(this.lens*Math.exp(-.0013*i.deltaY),23,105),n())},{passive:!1})}begin(e,t){this.drag=null,this.active=!0;let n=t.position.x-e.x,i=t.position.z-e.z,r=Math.hypot(n,i);this.orbit=r>2.5?Math.atan2(n,i):e.heading-.61,this.pitch=r>2.5?ct(Math.atan2(t.position.y-.68,r),-.075,1.27):.095}update(e,t){let n=35.9/Math.min(1,t.aspect),i=6.83/Math.min(1,Math.max(.69,t.aspect)),r=i*Math.cos(this.pitch),o=Math.sin(this.orbit),a=Math.cos(this.orbit),c=t.position;c.set(e.x+o*r,.68+Math.sin(this.pitch)*i,e.z+a*r),xr(this.track,c,e),t.lookAt(e.x,.68,e.z),t.near=.29,t.filmGauge=n,t.setFocalLength(this.lens);let l=Math.max(.28,Math.hypot(c.x-e.x,c.z-e.z,c.y-.68)-.73),h=this.lens*.001;this.bokeh.set(l,.5*h*h/(Mp[this.stop]*(l-h)*t.getFilmHeight()*.001)),Ve("focal").textContent=Math.round(this.lens)+" \u043C\u043C",Ve("aperture").textContent="\u0192/"+Mp[this.stop]}aperture(){this.stop=(this.stop+1)%Mp.length}zoom(){this.lens=this.lens>=77?25:this.lens+13}},Z1=`
  uniform vec2 bokeh;
  uniform float bladeRotation;
  vec3 opticalBlur(vec3 sharp,float depth,vec2 uv){
    float radius=min(.035,bokeh.y*abs(1.-bokeh.x/max(.08,depth)));
    if(radius<.00042)return sharp;
    float aperture=clamp(radius/.0011,0.,1.);
    vec2 scale=vec2(radius/screen.x,radius);
    vec3 sum=sharp;float total=1.;
    vec2 dir=vec2(cos(bladeRotation),sin(bladeRotation));
    for(int j=0;j<42;j++){
      float s=(float(j)+.5)/42.;
      float theta=2.399963*float(j)+bladeRotation;
      float shape=.900969/cos(mod(theta,.897598)-.448799);
      vec2 p=uv+dir*sqrt(s)*scale*shape;
      float d=linearZ(p);
      float coverage=1.-smoothstep(.09,.36,(depth-d)/max(.34,depth));
      vec3 tap=sampleFrame(p,clamp(log2(radius*315.),.0,2.21));
      float glint=min(1.25,dot(tap,vec3(.112,.346,.042)));
      float w=coverage*(1.+glint);
      sum+=tap*w;total+=w;
      dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    }
    return mix(sharp,sum/total,aperture);
  }
`;var yu=class{constructor(){this.clear()}clear(){this.frames=this.total=this.slow=0,this.elapsed=this.fast=0,this.detailed=!0,this.lastUpgrade=-1/0,this.recovery=9}adapt(e,t){if(t<=0||t>.8)return e;this.frames++,this.total+=t,t>1/25&&this.slow++;let n=this.frames>=14&&this.slow>=this.frames*.8;if(!n&&this.frames<72)return e;let i=this.total,r=this.frames/i;this.frames=this.total=this.slow=0,this.elapsed+=i;let o=n?Math.max(.65,e-.2):r<41?Math.max(.65,e-.12):r>58?Math.min(1,e+.04):e;return this.detailed&&o<=.71?(this.detailed=!1,this.fast=0,this.recovery=this.elapsed-this.lastUpgrade<11?Math.min(90,this.recovery*5):9):this.detailed||(r>58?this.fast+=i:r<50&&(this.fast=0),o>=.87&&r>58&&this.fast>=this.recovery&&(this.detailed=!0,this.lastUpgrade=this.elapsed)),o}};function J1(s,e){let t=s.getContext();if(!t.getInternalformatParameter)return 0;let n=c=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,c,t.SAMPLES)||[]),i=n(e===on?t.RGBA16F:t.RGBA8),r=n(t.DEPTH_COMPONENT24),o=c=>c.filter(l=>l>=2).sort((l,h)=>l-h)[0],a=o(i);return a&&a===o(r)?2:0}function $1(s,e,t,n,i,r){let o=i&&!n&&r==="MSAA"?2:0,a=o?Math.min(.66,Math.sqrt(136e4/(s*e))):t===2?.41:n?.49:.66;return{w:Math.max(1,Math.ceil(s*a)),h:Math.max(1,Math.ceil(e*a)),samples:o}}function Rc(s,e,t){let n=new $i,i=new mt({name:s,uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:bp,fragmentShader:t});return n.add(new We(new Tt(2,2),i)),n}function qw(s,{frameTex:e,depthTex:t,sunScreen:n}){let i=new Wt(1,1,{type:s,depthBuffer:!1}),r=i.clone(),o={frameTex:e,depthTex:t,sunScreen:n,disk:{value:new de},previous:{value:null},delta:{value:0},first:{value:!0}},a=Rc("Eye adaptation",o,`
    varying vec2 st;
    uniform sampler2D frameTex,previous,depthTex;
    uniform vec3 sunScreen;
    uniform vec2 disk;
    uniform float delta;
    uniform bool first;
    // Integrate the apparent solar disk just once per frame. A bridge
    // cable can occlude a narrow strip without disabling all lens scatter.
    float visibleSun(){
      if(sunScreen.z<=0.)return 0.;
      float visibility=0.;
      vec2 d=vec2(1.,0.);
      for(int i=0;i<48;i++){
        vec2 p=sunScreen.xy+disk*d*sqrt((float(i)+.5)/48.);
        visibility+=smoothstep(.999999,1.,textureLod(depthTex,p,0.).r);
        d=mat2(-.737369,.67549,-.67549,-.737369)*d;
      }
      return visibility/48.;
    }
    void main(){
      float sum=0.,total=0.;
      for(int y=0;y<6;y++)for(int x=0;x<9;x++){
        vec2 p=(vec2(float(x),float(y))+st)/vec2(9.,6.);
        float w=1.-1.24*dot(p-.5,p-.5);
        vec3 c=textureLod(frameTex,p,5.4).rgb;
        float lum=dot(c,vec3(.2126,.7152,.0722));
        sum+=w*log2(.007+min(1.65,lum));total+=w;
      }
      float target=clamp(pow(.141/exp2(sum/total),.62),.78,2.65);
      vec2 prior=texture2D(previous,vec2(.5)).rg;
      float last=prior.r*4.;
      float adapt=1.-exp(-delta*(target<last?4.1:1.5));
      float gain=first?target:mix(last,target,adapt);
      float visibility=visibleSun();
      float solar=(first||delta<=0.)?visibility:mix(prior.g,visibility,1.-exp(-delta*37.));
      gl_FragColor=vec4(gain*.25,solar,0.,1.);
    }
  `);return function(l,h,u,d,f){d&&(o.first.value=!0);let m=f.projectionMatrix.elements;o.disk.value.set(.00435*m[0],.00435*m[5]),o.previous.value=i.texture,o.delta.value=u,l.setRenderTarget(r),l.render(a,h),o.first.value=!1;let x=i;return i=r,r=x,i.texture}}function jw(s,e){if(s===yn)return{resize(){},apply(){return e.value}};let t=new Wt(1,1,{type:s,depthBuffer:!1,generateMipmaps:!0,minFilter:At}),n=Rc("Glare prefilter",{frameTex:e},`
    varying vec2 st;
    uniform sampler2D frameTex;
    vec4 tap(vec2 p) {
      vec3 c=textureLod(frameTex,p,0.).rgb;
      float peak=max(max(c.r,c.g),c.b);
      float excess=max(0.,peak-3.);
      float weight=1./(1.+.13*excess);
      c*=(3.+excess/(1.+.095*excess))/max(3.,peak);
      return vec4(c,1.)*weight;
    }
    void main(){
      vec2 off=.5/vec2(textureSize(frameTex,0));
      vec4 avg=tap(st+off)+tap(st-off)+tap(st+vec2(off.x,-off.y))+tap(st+vec2(-off.x,off.y));
      gl_FragColor=vec4(avg.rgb/max(.00001,avg.a),1.);
    }
  `);return{resize(i,r){t.setSize(Math.ceil(i/2),Math.ceil(r/2))},apply(i,r){return i.setRenderTarget(t),i.render(n,r),t.texture}}}var Yw=`
  ${_p}
  ${Y0}
  uniform float shutterAngle;
  vec3 integrate(vec3 rgb,vec2 uv,float z){
    bool onBody;
    vec4 w=unprojectPoint(uv,texture2D(depthTex,uv).r);
    vec4 past=projectHistory(w,onBody);
    vec2 movement=(.5+.5*past.xy/max(.01,past.w)-uv)*shutterAngle;
    float extent=length(movement);
    if(past.w<.05)return rgb;
    movement*=min(1.,.042/max(extent,.00001));
    if(w.y<.635&&w.y>.008&&z<28.){
      if(spinWheel(w.xyz,motor,rollMain,uv,movement,z,rgb))return rgb;
      if(dot(companion.zw,companion.zw)>.5&&spinWheel(w.xyz,companion,rollOther,uv,movement,z,rgb))return rgb;
    }
    if(extent<.00056)return rgb;
    vec3 total=rgb;
    float weight=1.;
    for(int i=0;i<6;i++){
      vec2 p=uv+(float(i)-2.5)*movement*.154;
      float d=linearZ(p);
      float coverage=1.-smoothstep(.08,.34,(z-d)/max(1.,z));
      if(onBody)coverage*=1.-smoothstep(.04,.26,(d-z)/max(1.,z));
      total+=sampleFrame(p,.58)*coverage;
      weight+=coverage;
    }
    return total/weight;
  }
`,Q1=`
  // Preserve separation in dark metal and rubber. A fixed contrast
  // subtraction after ACES used to clip the whole first stop to black.
  // This toe has finite gain at the origin and maps true black to zero.
  vec3 sceneRGB=max(c,vec3(0.));
  float sensorY=dot(sceneRGB,vec3(.2126,.7152,.0722));
  float toe=1./(1.+24.*sensorY);
  sceneRGB+=.125*toe*(sqrt(sceneRGB+.0009)-.03);
  // Roll bright, saturated light into the display transform without
  // hard clipping an individual colour channel at the shoulder.
  float top=max(sceneRGB.r,max(sceneRGB.g,sceneRGB.b));
  float brightPart=max(0.,top-2.12);
  sceneRGB*=(2.12+brightPart/(1.+brightPart*.165))/max(2.12,top);
  gl_FragColor=vec4(sceneRGB,1.);
  #include <tonemapping_fragment>
  vec3 exposed=gl_FragColor.rgb;
  gl_FragColor.rgb=exposed+.024*(exposed-.19)*smoothstep(vec3(.032),vec3(.19),exposed);
  #include <colorspace_fragment>
  // Screen-locked 1.25-LSB dither breaks bands in the fog without turning
  // an otherwise still reflection into a moving noise field.
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(grain-.5)*.0049;
`;function ex(s,e,t,n,i,r,o){let a=J1(s,t),c=q1(t,a),l=new Ac,h=new Ac,u="\u0412\u044B\u043A\u043B",d=0,f=new Js(1,1,Ei),m=new Wt(1,1,{type:t,generateMipmaps:!0,minFilter:At,samples:e?0:a,depthTexture:f}),x=new is(-1,1,1,-1,0,1),g=H1(t,n,i,f,r,o),p={frameTex:{value:m.texture},time:{value:0},speed:{value:0},boost:{value:0},previousPhoto:{value:null},portion:{value:0},bladeRotation:{value:0},depthTex:{value:f},sunScreen:{value:new k},clip:{value:new de},glareMap:{value:null},glareShift:{value:t===yn?0:1},screen:{value:new de},fine:{value:!e},meter:{value:null},bokeh:{value:new de},clipToCabin:{value:new Ae},driverEye:{value:new k},windshield:{value:new de},shutterAngle:{value:0},viewToWorld:{value:new Ae},previousVP:{value:new Ae},currentVP:{value:new Ae},opticOrigin:{value:new k},rollMain:{value:new Fe},rollOther:{value:new Fe},bodyHistory:{value:l.project},motor:{value:l.frame},partnerHistory:{value:h.project},companion:{value:h.frame},spatial:{value:0},...g.uniforms},y=Y1(Rc,p,m.texture),b=qw(t,p),M=jw(t,p.frameTex),w=Rc("Photo resolve",{previousPhoto:p.previousPhoto,time:p.time},`
    uniform sampler2D previousPhoto;
    uniform float time;
    varying vec2 st;
    void main(){
      vec3 c=texture2D(previousPhoto,st).rgb;
      ${Q1}
    }`),A=Rc("Optics",p,`
    varying vec2 st;
    uniform sampler2D frameTex,depthTex,meter,glareMap;
    uniform float glareShift;
    uniform vec2 clip,screen;
    uniform vec3 sunScreen;
    uniform bool fine;
    uniform sampler2D previousPhoto;
    uniform float portion;
    uniform float speed,time,boost;
    vec3 sampleFrame(vec2 p,float lod){return textureLod(frameTex,p,lod).rgb;}
    float linearZ(vec2 p) {
      float d=texture2D(depthTex,p).r;
      return clip.x*clip.y / (clip.y-d*(clip.y-clip.x));
    }
    ${K1}
    ${V1}
    ${Yw}
    ${xg}
    ${Z1}
    // Paired samples cancel out the slope of a flat surface. Only local
    // discontinuities within the radius of the sample darken a crevice.
    float occlusion(vec2 p,float z) {
      vec2 off=vec2(1.,0.);
      float blocked=0.;
      for(int i=0;i<5;i++){
        float rad=(.03+.037*float(i));
        vec2 stepUV=off*rad/(max(1.,z)*screen);
        float a=(z-linearZ(p+stepUV))/rad;
        float b=(z-linearZ(p-stepUV))/rad;
        vec2 ao=vec2(a,b)*exp(-.44*vec2(a*a,b*b));
        blocked+=clamp(ao.x+ao.y-.035,0.,1.);
        off=mat2(.3624,.932,-.932,.3624)*off;
      }
      return 1.-.095*blocked*(1.-smoothstep(14.,39.,z));
    }
    void main(){
      vec2 v=st-.5;
      float r=dot(v,v);
      float fringe=.00139*r;
      vec3 raw=sampleFrame(st,0.);
      vec3 c=smoothEdges(st,raw);
      c.r+=sampleFrame(st+v*fringe,0.).r-raw.r;
      c.b+=sampleFrame(st-v*fringe,0.).b-raw.b;
      c=max(c,vec3(0.));
      float z=linearZ(st);
      vec2 rotation=max(abs(rollMain.zw),abs(rollOther.zw));
      if(fine && (shutterAngle>.01||(z<28.&&max(rotation.x,rotation.y)>.026)))c=integrate(c,st,z);
      float rush=smoothstep(.085,.38,r)*(speed*(fine?.003:.018)+boost*.036);
      if(rush>.001){
        vec3 trail=vec3(0.);
        for(int i=1;i<=5;i++)trail+=sampleFrame(st-v*rush*(float(i)*.2),.8);
        c=mix(c,trail*.2,min(.74,rush*51.));
      }
      if(fine && z<39.) c*=occlusion(st,z);
      vec4 haze=gatherAir(st,z);
      c=c*haze.a+haze.rgb;
      if(windshield.x>.005)c=wetWindshield(c,st,z);
      if(bokeh.y>0.)c=opticalBlur(c,z,st);
      vec3 bloom=vec3(0.);
      for(int i=1;i<8;i++){
        vec3 glow=textureLod(glareMap,st,float(i)+.53-glareShift).rgb;
        float peak=max(max(glow.r,glow.g),glow.b);
        bloom+=min(glow,vec3(4.8))*smoothstep(.34,1.43,peak);
      }
      c+=.044*bloom+.017*textureLod(glareMap,st,4.-glareShift).rgb;
      // Lens scatter only when the solar disk itself is visible.
      vec2 sunDelta=sunScreen.xy-st;
      float dist=length(sunDelta*screen);
      vec2 eye=texture2D(meter,vec2(.5)).rg;
      c+=vec3(.159,.08,.023)*eye.g*exp(-dist*9.)*sunScreen.z;
      c*=eye.r*4.;
      c*=vec3(1.012,1.016,1.046);
      c+=vec3(.0007,.0013,.0026)*(1.-smoothstep(.03,.55,c.b));
      c*=1.-.54*r;
      if(portion>0.){
        if(portion<1.)c=mix(texture2D(previousPhoto,st).rgb,c,portion);
        gl_FragColor=vec4(c,1.);
        return;
      }
      ${Q1}
    }
  `),S=new Ae,T=p.currentVP.value,_=!1,v=!1,R=0,E=[];function C(P,I){if(!I){p.portion.value=0,P.setRenderTarget(null),P.render(A,x);return}if(!E.length)for(let N=0;N<2;N++)E.push(new Wt(m.width,m.height,{type:t,depthBuffer:!1}));let D=E[R%2];p.portion.value=1/(R+1),p.previousPhoto.value=R?E[1-R%2].texture:null,P.setRenderTarget(D),P.render(A,x),p.previousPhoto.value=D.texture,P.setRenderTarget(null),P.render(w,x),R++}return{options:c,cut(){_=!1,d=0},invalidate(){R=0},meterCut(){v=!0,_=!1},quality(P,I,D){p.fine.value=P,u=j1(I,P,D,c),p.spatial.value=u==="TAA"?2:u==="FXAA"?1:0;let N=u==="MSAA"?a:0,z=u!=="TAA";return(m.samples!==N||m.texture.generateMipmaps!==z)&&(m.dispose(),m.samples=N,m.texture.generateMipmaps=z,m.texture.minFilter=z?At:ot),u},resize(P,I){_=!1,R=0,d=0,p.frameTex.value=m.texture,y.resize(P,I,u==="TAA");for(let D of E)D.dispose();E.length=0,p.previousPhoto.value=null,s.setSize(P,I,!1),m.setSize(P,I),M.resize(P,I),g.resize(P,I,p.fine.value)},render(P,I,D,N,z,j,K,te,pe,ae=null){let me=te.cockpit?te.main:null,Se=pe&&Ec(I,m.width,m.height,R,p.fine.value);p.bladeRotation.value=R*2.399963,pe||ae?.bokeh?p.bokeh.value.copy((pe||ae).bokeh):p.bokeh.value.set(0,0),p.time.value=D,p.speed.value=N,p.boost.value=z,p.clip.value.set(I.near,I.far),p.screen.value.set(I.aspect,1),I.updateMatrixWorld();let Z=p.sunScreen.value.copy(wn).transformDirection(I.matrixWorldInverse);Z.z<0?(Z.applyMatrix4(I.projectionMatrix).multiplyScalar(.5).addScalar(.5),Z.z=n.sun*Ye.smoothstep(Math.min(Z.x,Z.y,1-Z.x,1-Z.y),0,.071)):Z.z=0,l.update(te.main,p.previousVP.value),h.update(te.partner,p.previousVP.value);let le=ae?.shutter??Math.min(.62,.0086/Math.max(1e-4,K))*Math.min(1,N*2.1+z);p.shutterAngle.value=_&&K>0?le:0;let ne=_&&!te.still&&!pe&&K>0?ae?.shutter!=null?K*ae.shutter:Math.min(.0086,K*.62):0;Ud(p.rollMain.value,j,ne),Ud(p.rollOther.value,te.otherCar,ne),p.opticOrigin.value.copy(I.position),T.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),p.viewToWorld.value.copy(T).invert(),p.windshield.value.set(me?n.glassWet:0,n.wipePhase),me&&(p.clipToCabin.value.copy(me).invert(),p.driverEye.value.copy(I.position).applyMatrix4(p.clipToCabin.value),p.clipToCabin.value.multiply(p.viewToWorld.value));let _e=u==="TAA"&&K>0;return _e&&(S.copy(I.projectionMatrix),Ec(I,m.width,m.height,d++)),s.setRenderTarget(m),s.render(P,I),g.compute(s,I,x,j,D,R),_e&&(I.projectionMatrix.copy(S),I.projectionMatrixInverse.copy(S).invert()),p.frameTex.value=y.apply(s,x,_e&&_),p.glareMap.value=M.apply(s,x),p.meter.value=b(s,x,K,v,I),v=!1,C(s,pe),p.previousVP.value.copy(T),_=K>0,Se}}}function Kw(s){let e=s.attributes.position,t=s.attributes.normal,n=s.index.array,i=Array.from({length:e.count},(u,d)=>new k().fromBufferAttribute(e,d)),r=i.map(()=>[]),o=i.map(()=>new Set),a=new k,c=new k;for(let u=0;u<n.length;u+=3){let d=n[u],f=n[u+1],m=n[u+2],x=new k().crossVectors(a.subVectors(i[f],i[d]),c.subVectors(i[m],i[d])),g=x.length();if(g){x.multiplyScalar(1/g);for(let p=0;p<3;p++){let y=n[u+p],b=n[u+(p+1)%3],M=n[u+(p+2)%3];a.subVectors(i[b],i[y]),c.subVectors(i[M],i[y]);let w=Math.atan2(g,a.dot(c));r[y].push({face:x,weight:Math.sqrt(g)*w}),o[y].add(b),o[y].add(M)}}}let l=r.map((u,d)=>{if(!u.length)return new k().fromBufferAttribute(t,d).normalize();let f=u.reduce((x,g)=>g.weight>x.weight?g:x),m=new k;for(let{face:x,weight:g}of u){let p=f.face.dot(x);p>.87&&m.addScaledVector(x,g*Ye.smoothstep(p,.87,.99))}return m.normalize()}),h=new Re(new Float32Array(l.length*3),3);for(let u=0;u<l.length;u++){let d=l[u],f=d.clone();for(let m of o[u]){let x=Ye.smoothstep(d.dot(l[m]),.977,.9999);f.addScaledVector(l[m],x*.51)}f.normalize(),h.setXYZ(u,f.x,f.y,f.z)}s.setAttribute("normal",h)}function Zw(s){let t=Array.from({length:6},()=>new Float64Array(7));for(let[c,l,h]of s){let u=[1,c,l,c*c,c*l,l*l,h];for(let d=0;d<6;d++)for(let f=0;f<=6;f++)t[d][f]+=u[d]*u[f]}for(let c=0;c<6;c++){t[c][c]+=1e-8;let l=t[c][c];for(let h=c;h<=6;h++)t[c][h]/=l;for(let h=0;h<6;h++)if(h!==c){let u=t[h][c];for(let d=c;d<=6;d++)t[h][d]-=u*t[c][d]}}let[,n,i,r,o,a]=t.map(c=>c[6]);return(c,l)=>[n+2*r*c+o*l,i+o*c+2*a*l]}function Jw(s,e){let t=s.attributes.position,n=s.index.array,i=new Uint32Array(t.count).map((g,p)=>p),r=g=>i[g]===g?g:i[g]=r(i[g]),o=Array.from(i,(g,p)=>new k().fromBufferAttribute(t,p).applyMatrix4(e));for(let g=0;g<n.length;g+=3){let p=r(n[g]);i[r(n[g+1])]=p,i[r(n[g+2])]=p}let a=new Map;for(let g=0;g<t.count;g++){let p=r(g);a.has(p)||a.set(p,[]),a.get(p).push(g)}let c=s.attributes.normal,l=new Re(new Float32Array(t.count*3),3),h=new Re(new Float32Array(t.count),1),u=new lt().getNormalMatrix(e),d=u.clone().invert(),f=new k,m=new k,x=0;for(let g of a.values()){let p=new kn().setFromPoints(g.map(_=>o[_])),y=p.getCenter(new k),b=p.getSize(new k);if(b.y<.16||b.z<.32){for(let _ of g)m.fromBufferAttribute(c,_),l.setXYZ(_,m.x,m.y,m.z);continue}let M=b.x<.5,w=Math.sign(y.x),A=_=>{let{x:v,y:R,z:E}=o[_];return M?[R-y.y,E-y.z,w*v]:[v,E-y.z,R]},S=Zw(g.map(A));f.setScalar(0);for(let _ of g)f.add(m.fromBufferAttribute(c,_).applyMatrix3(u));let T=M?f.x*w>0:f.y>0;T&&x++;for(let _ of g){let[v,R]=S(...A(_));M?m.set(w,-v,-R):m.set(-v,1,-R),m.applyMatrix3(d).normalize().multiplyScalar(T?1:-1),l.setXYZ(_,m.x,m.y,m.z),h.setX(_,T?1:0)}}s.setAttribute("normal",l),s.setAttribute("outerPane",h),s.userData.exteriorPanes=x}function tx(s){s.updateWorldMatrix(!0,!0),s.traverse(e=>{if(!e.isMesh||!["Primary","Secondary","Windows"].includes(e.material.name))return;let t=e.geometry;t.userData.normalsRestored||(e.material.name==="Windows"?Jw(t,e.matrixWorld):Kw(t),t.userData.normalsRestored=!0)})}function $w(){let e=ht(186927),t=new Uint8Array(512*512*4);for(let i=0;i<t.length;i+=4)t[i]=t[i+1]=128,t[i+2]=Math.floor(e()*256);for(let i=0;i<2150;i++){let r=512*e(),o=512*e(),a=1.3+5.3*e()**3;for(let c=Math.floor(r-a);c<r+a;c++)for(let l=Math.floor(o-a);l<o+a;l++){let h=(c-r)/a,u=(l-o)/a,d=h*h+u*u;if(d>=1)continue;let f=4*((l+512)%512*512+(c+512)%512);t[f]=128+Math.round(124*h),t[f+1]=128+Math.round(124*u),t[f+3]=Math.floor(255*(1-d*d))}}let n=new jt(t,512,512);return n.wrapS=n.wrapT=Kt,n.generateMipmaps=!0,n.minFilter=At,n.magFilter=ot,n.anisotropy=4,n.needsUpdate=!0,n}var{lo:Qw,hi:eS,side:nx}=Rt.hall,wp=`
  uniform samplerCube localSky,oldSky;
  uniform float skyMix;
  uniform sampler2D droplets;
  uniform vec3 probeCenter,oldCenter;
  uniform mat4 bodyToLocal;
  uniform float polish;
  uniform vec2 filmWater;
  uniform vec3 coatTravel;
  varying vec3 lacquerPoint;
  // Over the start line the nearest bright crossbar is only 5 m above
  // the road. Its depth must agree for both capture origins, or passing
  // beneath it produces a second, displaced image of the same lamp.
  float gantryFootprint(vec3 p,vec3 r) {
    float z=p.z+r.z*(5.-p.y)/max(.10,r.y);
    return (1.-smoothstep(1.5,5.,abs(z-186.35)))*smoothstep(.27,.69,r.y);
  }
  // Parallax correction for the nearby walls, rather than assuming an
  // infinitely distant cubemap. Outdoor reflections transition continuously.
  vec3 localRay(vec3 p,vec3 r,vec3 center){
    vec3 farBox=vec3(${nx},13.,${eS}.);
    vec3 nearBox=vec3(-${nx},0.,${Qw}.);
    vec3 wall=mix(nearBox,farBox,step(vec3(0.),r));
    vec3 t=(wall-p)/(r+vec3(.0000001));
    t.y=mix(t.y,(5.-p.y)/max(.10,r.y),gantryFootprint(p,r));
    float intersection=max(0.,min(min(t.x,t.y),t.z));
    vec3 hit=p+intersection*r;
    float fade=filmWater.y*(1.-smoothstep(25.,51.,intersection));
    vec3 roadHit=p+r*max(0.,-p.y/min(-.001,r.y));
    vec3 direct=mix(r,normalize(roadHit-center),smoothstep(.14,.57,-r.y));
    return normalize(mix(direct,normalize(hit-center),fade));
  }
  vec3 localReflection(vec3 point,vec3 dir,float gloss){
    vec3 current=localRay(point,dir,probeCenter);
    vec3 previous=localRay(point,dir,oldCenter);
    vec2 spread=max(vec2(length(dFdx(previous)),length(dFdx(current))),
      vec2(length(dFdy(previous)),length(dFdy(current))));
    // The reflected band of an overhead lamp crosses the glass even if the
    // camera follows the car exactly. Include angular travel over the shutter
    // in the reflection footprint. Distant skyline detail stays sharp.
    vec3 dx=coatTravel-dir*dot(coatTravel,dir);
    float gantry=gantryFootprint(point,dir);
    float height=mix(10.5,4.,gantry);
    // Outside the shed the pylons and lamps cross the reflection too.
    // Widen just the moving, upward-looking part of the specular lobe.
    float sweep=length(dx)*mix(.53,1.,filmWater.y)*max(0.,dir.y)*112./height;
    vec2 pixel=max(vec2(1.),spread*91.)*exp2(gloss);
    vec2 level=clamp(.5*log2(pixel*pixel+sweep*sweep),.87,5.);
    vec3 a=textureLod(oldSky,previous,level.x).rgb;
    vec3 b=textureLod(localSky,current,level.y).rgb;
    vec3 reflected=mix(a,b,skyMix);
    // Soft shoulder for the sun and small saturated fluorescent panels.
    return reflected/(1.+.138*max(max(reflected.r,reflected.g),reflected.b));
  }
`,tS=`
  vec3 pos=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
  vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
  vec3 nBody=mat3(bodyToLocal)*nWorld;
  vec3 w=pow(abs(nBody),vec3(8.));
  w/=max(.001,w.x+w.y+w.z);
  vec4 bead=texture2D(droplets,pos.zy*1.81)*w.x
      +texture2D(droplets,pos.xz*1.81)*w.y+texture2D(droplets,pos.xy*1.81)*w.z;
  vec2 perturb=bead.rg-vec2(.50196);
  vec3 micro=w.x*vec3(0.,perturb.y,perturb.x)
    +w.y*vec3(perturb.x,0.,perturb.y)+w.z*vec3(perturb,0.);
  float beadMask=bead.a*filmWater.x;
  float flake=bead.b-.5;
  // The two sides of a door hem are only a few millimetres apart. The
  // rolled-in faces are hidden from most of the sky. Retain the broad outer
  // panel normal at their shared edge, while shading the return as a recess.
  vec3 panelN=cross(dFdx(pos),dFdy(pos));
  panelN*=inversesqrt(max(1.e-23,dot(panelN,panelN)));
  float hem=smoothstep(.68,.83,abs(panelN.z))*smoothstep(.718,.773,abs(pos.x))
    *(1.-smoothstep(.835,.89,pos.y))*(1.-smoothstep(.76,.97,abs(pos.z)));
  // Fine road film is thrown back and upwards from the two contact patches.
  // Sample the fine flake channel in car coordinates to prevent
  // this material detail from swimming during camera motion.
  float back=step(.01,pos.z);
  float aft=pos.z-mix(-1.225,1.164,back);
  float sprayLevel=pos.y-.23-aft*.145;
  vec2 splash=vec2(pos.z+pos.x*.63,sprayLevel);
  float mist=texture2D(droplets,splash*vec2(.084,.147)).b;
  float fleck=texture2D(droplets,splash*vec2(.41,1.11)).b;
  float plume=smoothstep(.14,.39,aft)*(1.-smoothstep(.37,1.41,aft));
  float apron=smoothstep(.53,.77,abs(pos.x))*(1.-smoothstep(.19,.57,sprayLevel));
  float grime=apron*(.07+.28*plume)*clamp(.61*mist+.66*fleck+.25*flake,.0,1.);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.083,.062,.045),grime);
  vec3 warp=mat3(viewMatrix)*transpose(mat3(bodyToLocal))*micro;
  clearcoatNormal=normalize(clearcoatNormal+warp*beadMask*.81);
  roughnessFactor=clamp(roughnessFactor+.044*flake-.057*beadMask+grime+.25*hem,.06,.66);
  diffuseColor.rgb*=1.+.126*flake;
`,nS=`
  vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),clearcoatNormal),viewMatrix);

  float cosine=clamp(dot(normalize(vViewPosition),clearcoatNormal),0.,1.);
  float layer=polish*(.082+.64*pow(1.-cosine,4.1));
  vec3 shine=localReflection(lacquerPoint,R,.96+material.roughness*1.8);
  #ifdef HAS_VISIBILITY_CONE
    shine*=mix(1.,openReflection(R),.58);
  #endif
  outgoingLight=mix(outgoingLight,shine,min(.92,layer+beadMask*.24)*(1.-.82*hem)*(1.-grime));
  outgoingLight*=1.-.918*hem;
  // The directional sun is mathematically a point. Compress only extreme
  // clear-coat peaks before mip generation. A subpixel glint must not light
  // up the entire rear window via the low frequency bloom levels.
  float peakLacquer=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
  float excess=max(0.,peakLacquer-4.);
  outgoingLight*=(4.+excess/(1.+.085*excess))/max(4.,peakLacquer);
`;function ix(s,e){let t=new de,n=new Ae,i={...s.uniforms||{localSky:{value:s},oldSky:{value:s},skyMix:{value:1},probeCenter:{value:new k},oldCenter:{value:new k}},droplets:{value:$w()},bodyToLocal:{value:n},filmWater:{value:t},coatTravel:{value:new k}},r=new mt({name:"Laminated glass",transparent:!0,side:gt,depthWrite:!1,forceSinglePass:!1,uniforms:{...i},vertexShader:`
      attribute float outerPane;
      varying float exterior;
      varying vec3 lacquerPoint,glassNormal;
      void main(){
        exterior=outerPane;
        glassNormal=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        vec4 p=modelMatrix*vec4(position,1.);
        lacquerPoint=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:wp+`
      varying float exterior;
      varying vec3 glassNormal;
      void main(){
        if(exterior<.5)discard;
        vec3 V=normalize(cameraPosition-lacquerPoint);
        vec3 N=normalize(glassNormal);
        vec3 p=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
        vec3 localN=mat3(bodyToLocal)*N;
        float side=smoothstep(.26,.69,abs(localN.x));
        #ifdef FLIP_SIDED
          // A view through two windows also passes through the far pane.
          // Preserve its transmission without reflecting the same sky twice.
          float grazing=1.-min(1.,abs(dot(N,V)));
          float absorb=.30+.17*side+.31*pow(grazing,3.);
          gl_FragColor=vec4(.006,.011,.016,absorb);
          return;
        #endif
        vec2 uv=mix(p.xz,p.zy,side)*1.86;
        vec4 bead=texture2D(droplets,uv);
        float wet=filmWater.x*bead.a;
        vec2 bend=(bead.rg-.50196)*wet;
        vec3 warp=mix(vec3(bend.x,0.,bend.y),vec3(0.,bend.y,bend.x),side);
        N=normalize(N+.42*transpose(mat3(bodyToLocal))*warp);
        float cosine=clamp(dot(N,V),0.,1.);
        float fr=.052+.53*pow(1.-cosine,4.6);
        float rear=smoothstep(.52,1.17,p.z);
        float opacity=mix(.38,.59,max(side*.91,rear))+.29*fr;
        vec3 shine=localReflection(lacquerPoint,reflect(-V,N),1.66);
        shine/=1.+.083*max(max(shine.r,shine.g),shine.b);
        vec3 tint=vec3(.006,.012,.017)+vec3(.009,.014,.019)*(1.-cosine);
        gl_FragColor=vec4(tint+shine*(fr+.085*wet)/opacity,opacity);
      }`});function o(c,l,h,u){let d=new An({color:c,metalness:u,roughness:h,clearcoat:.94,clearcoatRoughness:.143,envMapIntensity:.21,side:gt});return d.onBeforeCompile=f=>{Object.assign(f.uniforms,i,{polish:{value:l}}),f.vertexShader=`varying vec3 lacquerPoint;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),f.fragmentShader=wp+f.fragmentShader.replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
`+tS).replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          vec3 coatX=dFdx(clearcoatNormal),coatY=dFdy(clearcoatNormal);
          float variance=dot(coatX,coatX)+dot(coatY,coatY);
          material.clearcoatRoughness=sqrt(sqrt(min(1.,pow4(material.clearcoatRoughness)+min(.009,.073*variance))));
          material.clearcoat*=1.-clamp(.96*hem+grime,0.,1.);
        `).replace("#include <opaque_fragment>",nS+`
#include <opaque_fragment>`)},d}function a(c,l){c.metalness=l?0:.76,c.roughness=l?.82:.91,l&&(c.color.setScalar(.72),c.metalnessMap=null),c.customProgramCacheKey=()=>l?"wheel-rubber":"wheel-gunmetal",c.onBeforeCompile=h=>{Object.assign(h.uniforms,i),h.fragmentShader=wp.replace("varying vec3 lacquerPoint;","")+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+(l?"diffuseColor.rgb+=vec3(.007);":"diffuseColor.rgb=diffuseColor.rgb*.82+vec3(.077,.071,.068);")).replace("#include <opaque_fragment>",`
          vec3 lacquerPoint=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          float facing=1.-max(0.,dot(normalize(vViewPosition),normal));
          vec3 environment=localReflection(lacquerPoint,ray,${l?"4.14":"2.95"});
          float contact=smoothstep(.004,.24,lacquerPoint.y);
          #ifdef HAS_VISIBILITY_CONE
            environment*=openReflection(ray);
          #endif
          // The arch stays on the sprung body while the wheel spins.
          vec3 hubLocal=(bodyToLocal*vec4(lacquerPoint,1.)).xyz;
          float liner=smoothstep(.38,.60,hubLocal.y)*(1.-smoothstep(.69,.857,abs(hubLocal.x)));
          environment*=1.-.83*liner;
          outgoingLight*=1.-.64*liner;
          outgoingLight+=environment*contact*${l?"(.013+.051*filmWater.x+.085*facing*facing)":"(vec3(.174,.163,.153)+.16*facing*facing)"};
          #include <opaque_fragment>
        `)}}return{paint:o(15461608,.91,.218,.25),skirt:o(1382172,.54,.354,.18),glass:r,wheel:a,bodyToLocal:i.bodyToLocal,update(c,l,h){n.copy(c).invert();let u=Math.min(.018,.64*l);i.coatTravel.value.set((h?.vx||0)*u,0,(h?.vz||0)*u),t.x=Ye.damp(t.x,.035*e.wetness+.965*e.glassWet,.76,l),t.y=e.shelter}}}function iS(s){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eaeadd",t.fillRect(0,0,1024,512),t.fillStyle=t.strokeStyle="#123b30",t.lineWidth=13,t.strokeRect(18,18,988,476),t.textAlign="center",t.font="bold 134px sans-serif",t.fillText("\u6A2A\u6D5C  330",512,155),t.font="bold 115px sans-serif",t.fillText("\u305B",112,390),t.font="bold 328px Arial",t.fillText(s?"86-21":"86-07",562,445,771);for(let i of[143,881])t.beginPath(),t.arc(i,86,17,0,2*Math.PI),t.fill();let n=new Xt(e);return n.colorSpace=pt,n}function sS(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,i]of[[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Xt(s)}function Sp(s,e,t,n=new Li,i=!1){let r=new rt,o=new rt;s.add(r),r.add(o),o.add(e),e.scale.setScalar(.01),e.rotation.y=Math.PI,e.position.y=-.006,tx(e);let a=ix(t,n),{paint:c,skirt:l,glass:h}=a;i&&c.color.setHex(12982027),c.shadowSide=l.shadowSide=rn;let u={value:0},d={value:0};e.traverse(T=>{if(!T.isMesh)return;T.receiveShadow=!0,T.castShadow=!/Interior|SteeringWheel|Caliper|Brake Disc|RimMaterial|LampCovers|Reflector|LicensePlate/.test(T.name);let _=T.material;if(_.map&&(_.map.anisotropy=4),_.name==="Primary"&&(T.material=c),_.name==="Secondary"&&(T.material=l),_.name==="Windows"&&(T.material=h,T.castShadow=!1),/^(Interior|Seatbelt|SteeringWheel)/.test(_.name)&&(_.metalness=Math.min(_.metalness,.19),_.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=max(.42,roughnessFactor);`).replace("#include <lights_fragment_end>",`
            #include <lights_fragment_end>
            reflectedLight.directDiffuse*=.77;
            reflectedLight.directSpecular*=.57;
          `)}),_.name==="LicensePlate"&&(_.map=iS(i),_.normalMap=null,_.emissiveMap=_.map,_.emissive.setScalar(.17)),T.castShadow&&T.material.side===gt&&(T.material.shadowSide=rn),(_.name==="TireMaterial"||_.name==="RimMaterial")&&a.wheel(_,_.name==="TireMaterial"),T.name==="Headlights_Reflector_0"&&(T.material=new mt({name:"Prismatic headlamps",side:gt,uniforms:{bodyToLocal:a.bodyToLocal},vertexShader:`
          uniform mat4 bodyToLocal;
          varying vec3 local,eye;
          void main(){
            vec4 p=modelMatrix*vec4(position,1.);
            local=(bodyToLocal*p).xyz;
            eye=mat3(bodyToLocal)*(cameraPosition-p.xyz);
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,fragmentShader:`
          varying vec3 local,eye;
          void main(){
            vec2 uv=(vec2(abs(local.x),local.y)-vec2(.515,.698))/vec2(.104,.08);
            vec3 direction=normalize(eye);
            float axis=pow(max(0.,-direction.z),7.);
            float aperture=1.-smoothstep(.82,1.04,max(abs(uv.x),abs(uv.y)));
            vec2 ridges=uv*vec2(27.,9.);
            vec2 width=fwidth(ridges);
            vec2 louvre=cos(ridges*3.1416)*(1.-smoothstep(vec2(.48),vec2(1.87),width));
            float glint=.79+.241*louvre.x+.17*louvre.y;
            float lamp=exp(-dot(uv,uv)*2.93)*(3.31+axis*7.59);
            float glass=.22+glint*aperture*(.73+axis*1.33+lamp);
            gl_FragColor=vec4(vec3(1.,.817,.528)*glass,1.);
          }`})),T.name==="CarBody_LampCovers_0"){let v=_.clone();T.material=v,v.metalness=.12,v.roughness=.24,v.opacity=.89,v.side=Jn,v.onBeforeCompile=R=>{Object.assign(R.uniforms,{braking:u,reverseGear:d,bodyToLocal:a.bodyToLocal}),R.vertexShader=`uniform mat4 bodyToLocal;varying vec3 lensPosition;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lensPosition=(bodyToLocal*modelMatrix*vec4(transformed,1.)).xyz;`),R.fragmentShader=`uniform float braking,reverseGear;varying vec3 lensPosition;
`+R.fragmentShader.replace("#include <emissivemap_fragment>",`
            float redLens = smoothstep(.02,.32,diffuseColor.r-diffuseColor.g*10.);
            float whiteLens = smoothstep(.19,.71,diffuseColor.b);
            vec2 p=vec2(abs(lensPosition.x),lensPosition.y);
            vec2 cell=vec2(min(abs(p.x-.36),abs(p.x-.574)),p.y-.681);
            float center=exp(-dot(cell*vec2(98.,233.),cell));
            vec2 scaled=p*vec2(57.,63.);
            vec2 prisms=cos(scaled*6.2832)*(1.-smoothstep(vec2(.27),vec2(.86),fwidth(scaled)));
            float ribs=1.+dot(vec2(.122,.214),prisms);
            float rim=smoothstep(.0,.016,min(.749-p.y,p.y-.613));
            float filament=(.2+center*2.01)*ribs*(.42+.58*rim);
            totalEmissiveRadiance += vec3(1.,.008,.002)*redLens*filament*(.89+braking*2.48)
              + vec3(2.3,2.2,1.95)*whiteLens*reverseGear;
          `)}}});let f=["FL","FR","RL","RR"].map(T=>{let _=e.getObjectByName(T+"_Wheel"),v=e.getObjectByName(T+"_Caliper"),R=new rt;R.position.copy(_.getWorldPosition(new k)),r.add(R),R.attach(_),R.attach(v);let E=new rt;return R.add(E),E.attach(_),{pivot:R,axle:E}}),m=sS();function x(T,_,v,R,E,C){let P=new ho({map:m,color:T,blending:zn,depthWrite:!1,transparent:!0,fog:!1}),I=new va(P);return I.position.set(_,v,R),I.scale.set(E,C,1),o.add(I),I}let g=[];for(let T of[-1,1])g.push(x(16714244,T*.37,.68,2.073,.72,.56),x(16715778,T*.573,.68,2.065,.67,.54)),x(16770224,T*.515,.698,-1.995,.88,.72).material.opacity=.71,x(16766637,T*.515,.698,-1.995,1.34,.077).material.opacity=.47;let p=rS(),y=[-1,1].map(T=>{let _=new nr(16773075,345,54,Sc,.4,1.77);return _.position.set(.515*T,.697,-2.014),_.target.position.set(.96*T,-.14,-16),_.map=p,o.add(_,_.target),_}),b=gg(o,e,h),M=x(2670591,-.469,.246,2.12,.43,.39),w=new We(new Sa(.046,.42,8),new ut({color:new ye(1,2.2,7),blending:zn,transparent:!0,depthWrite:!1}));w.rotation.x=Math.PI/2,w.position.set(-.469,.246,2.248),o.add(w);let A=0,S=1;return{rig:r,paint:c,suspension:o,cabinPose:o.matrixWorld,record(T){T.pitch=o.rotation.x,T.roll=o.rotation.z,T.frontRotation=f[0].axle.rotation.x,T.rearRotation=f[2].axle.rotation.x,T.flare=w.visible},update(T,_,v,R=!1){r.position.set(T.x,0,T.z),r.rotation.y=T.heading;let E=T.frontRotation!==void 0;o.rotation.z=T.roll??Ye.damp(o.rotation.z,ct(-T.lateralAccel*.0018,-.044,.044),10,v),o.rotation.x=T.pitch??Ye.damp(o.rotation.x,ct(T.accel*.00145,-.022,.014),12,v),o.updateWorldMatrix(!0,!1),b?.(T,v,R,n),a.update(o.matrixWorld,v,T);let C=mp({night:n.night,shelter:cs(T.x,T.z)});for(let P of y)P.intensity=C;for(let P=0;P<4;P++){let{axle:I,pivot:D}=f[P];P<2&&(D.rotation.y=T.steerAngle),E?I.rotation.x=P>1?T.rearRotation:T.frontRotation:I.rotation.x-=v*(P>1?T.wheelSpin:kd(T))}u.value=Pi(T,_),d.value=T.gear<0?1:0;for(let P of g)P.material.opacity=.34+u.value*.65;E||(S<T.gear&&S>0&&T.rpm>5e3&&(A=.09),S=T.gear,A=Math.max(A-v,0)),M.visible=w.visible=E?T.flare:T.boosting||A>0,M.visible&&v>0&&(M.material.color.set(T.boosting?3718143:16743203),w.material.color.copy(M.material.color).multiplyScalar(5),w.scale.y=.62+Math.random()*.47,M.scale.setScalar(.26+Math.random()*.58))}}}function rS(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=(i+.5)/128*2-1,o=(n+.5)/128*2-1,a=Math.round(255*pp(r,o));e.set([a,a,a,255],(n*128+i)*4)}let t=new jt(e,128,128);return t.minFilter=t.magFilter=ot,t.needsUpdate=!0,t}function Tp(s,e,t){let n=new Uint32Array(e,0,2);if(n[0]!==943082564)throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n[1]))),r=8+n[1]+n[1]%2,o=!1,a=new Set;for(let[c,l,h,u]of i){let d=s.getObjectByName(c),f=d?.geometry;if(!f||f.attributes.position.count!==l||f.index.count!==h||a.has(d))throw Error("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.add(d);let m=new Uint16Array(e,r,u);for(let p of m)if(p>=l)throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438");let x=f.index,g=new It(m,1);r+=2*u,d.onBeforeRender=(p,y,b)=>{f.index=b===t&&!o?x:g},d.onBeforeShadow=()=>{f.index=g},d.onAfterRender=d.onAfterShadow=()=>{f.index=x}}if(r!==e.byteLength)throw Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0434\u043B\u0438\u043D\u044B \u0444\u0430\u0439\u043B\u0430 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");return c=>{o=c}}function sx(s){let e=[],t=new k,n=new Ae;s.updateMatrixWorld(!0),s.traverse(a=>{if(!a.isInstancedMesh||a.count<24||a.material.isMeshBasicMaterial||a.userData.mobile)return;let c=a.instanceMatrix.array.slice(),l=a.instanceColor?.array.slice(),h=a.geometry.attributes.steelChart,u=h?.array.slice(),d=a.count,f=new Float32Array(d),m=1/0;for(let g=0;g<d;g++){let p=16*g,y=w=>Math.hypot(c[p+w],c[p+w+1],c[p+w+2]),b=[y(0),y(4),y(8)].sort((w,A)=>w-A),M=b[1]+Math.min(.16,.011*b[2]);f[g]=M,m=Math.min(m,M)}if(m>1.1)return;a.computeBoundingSphere(),a.instanceMatrix.setUsage(_n),a.instanceColor?.setUsage(_n),h?.setUsage(_n);let x=(a.geometry.index?.count||a.geometry.attributes.position.count)/3;e.push({o:a,max:d,spans:f,original:c,colors:l,chart:h,lighting:u,retained:new Uint8Array(d).fill(1),cost:x})});let i=new k(1/0,0,1/0),r=-1,o=0;return function(c,l){if(r===l&&Math.hypot(i.x-c.x,i.z-c.z)<7)return o;let h=[1730,2790,970][l]||1730;r=l,i.set(c.x,1.38,c.z),o=0;for(let{o:u,original:d,max:f,spans:m,retained:x,colors:g,chart:p,lighting:y,cost:b}of e){t.copy(i).applyMatrix4(n.copy(u.matrixWorld).invert());let M=0,w=!1;for(let A=0;A<f;A++){let S=16*A,T=(t.x-d[S+12])**2+(t.z-d[S+14])**2,_=Math.max(78,h*m[A])+(x[A]?10:0),v=+(T<_*_);if(x[A]!==v&&(w=!0,x[A]=v),!!v){if(w){for(let R=0;R<16;R++)u.instanceMatrix.array[16*M+R]=d[S+R];if(g)for(let R=0;R<3;R++)u.instanceColor.array[3*M+R]=g[3*A+R];if(y)for(let R=0;R<4;R++)p.array[4*M+R]=y[4*A+R]}M++}}w&&(u.count=M,u.visible=!!M,u.instanceMatrix.needsUpdate=!0,g&&(u.instanceColor.needsUpdate=!0),p&&(p.needsUpdate=!0)),o+=(f-M)*b}return o}}var _u=class{constructor(e,t){this.renderer=e,this.element=t,this.on=!1,this.samples=[],this.gpu=null,this.pending=[]}toggle(){if(this.on=!this.on,this.element.hidden=!this.on,!this.renderer.info)return;this.renderer.info.autoReset=!this.on;let e=this.renderer.getContext();if(!this.on){for(let t of this.pending)e.deleteQuery(t);this.pending=[];return}this.timer=e.getExtension?.("EXT_disjoint_timer_query_webgl2"),this.samples=[],this.gpu=null,this.element.textContent="\u0417\u0430\u043C\u0435\u0440 \u0447\u0430\u0441\u0442\u043E\u0442\u044B \u043A\u0430\u0434\u0440\u043E\u0432\u2026"}begin(){if(!this.on||!this.renderer.info||(this.renderer.info.reset(),!this.timer))return;let e=this.renderer.getContext(),t=this.timer,n=e.getParameter(t.GPU_DISJOINT_EXT);for(;this.pending.length;){let i=this.pending[0];if(!n&&!e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE))break;if(!n){let r=e.getQueryParameter(i,e.QUERY_RESULT)*1e-6;this.gpu=this.gpu===null?r:.84*this.gpu+.16*r}e.deleteQuery(i),this.pending.shift()}n&&(this.gpu=null),this.pending.length<5&&!e.getQuery(t.TIME_ELAPSED_EXT,e.CURRENT_QUERY)&&(this.current=e.createQuery(),this.current&&e.beginQuery(t.TIME_ELAPSED_EXT,this.current))}end(e,t){if(!this.on||!this.renderer.info)return;if(this.current&&(this.renderer.getContext().endQuery(this.timer.TIME_ELAPSED_EXT),this.pending.push(this.current),this.current=null),e<=0||e>.8){this.samples=[];return}this.samples.push(e);let n=this.samples.reduce((o,a)=>o+a,0);if(n<.66)return;let i=this.renderer.info.render,r=this.gpu===null?"":"  \xB7  GPU "+this.gpu.toFixed(1)+" \u043C\u0441";this.element.textContent=Math.round(this.samples.length/n)+" FPS"+r+"  \xB7  "+t.width+" \xD7 "+t.height+"  \xB7  "+i.calls+" \u0432\u044B\u0437\u043E\u0432\u043E\u0432  \xB7  "+Math.round(i.triangles/1e3)+" \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433.",this.samples=[]}};var rx=12,Cc=4096,hx=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost","frontRotation","rearRotation","pitch","roll"],ux=["gear","boosting","flare"],fx=["throttle","brake","steer","handbrake","boost"],ox=[.5,.25,1],ax=["\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u043D\u043E\u0432","\u0423 \u0442\u0440\u0430\u0441\u0441\u044B","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","\u041F\u0435\u0440\u0435\u0434 \u043C\u0430\u0448\u0438\u043D\u043E\u0439"],Ap=()=>({car:{},input:{},tandem:{active:!1,car:{},input:{}},time:0});function cx(s,e,t,n,i){for(let r of hx)n[r]=s[r]||0;for(let r of ux)n[r]=s[r];for(let r of fx)i[r]=e[r]||0;t?.record(n)}function lx(s,e,t,n,i){for(let r of hx)n[r]=s.car[r]+(e.car[r]-s.car[r])*t;for(let r of ux)n[r]=(t<.5?s:e).car[r];for(let r of fx)i[r]=s.input[r]+(e.input[r]-s.input[r])*t}var Mu=class{constructor(){this.buffer=new Array(Cc),this.current=Ap(),this.ahead=Ap(),this.speed=0,this.mode=0,this.reset()}reset(){this.active=this.hold=!1,this.count=this.index=this.clock=this.end=this.begin=0}get length(){return this.end-this.begin}get available(){return this.length>=1}get rate(){return ox[this.speed]}get viewLabel(){return ax[this.mode]}get shot(){let e=Math.floor((this.clock-this.begin)/3);return this.mode||[1,2,3,1][Math.min(e,3)]}get cut(){return this.shot+" / "+Math.floor((this.clock-this.begin)/3)}at(e){return this.buffer[(this.index+Cc-this.count+e)%Cc]}record(e,t,n,i,r,o){var c,l;if(this.active||e<=this.end&&this.count)return;this.count&&i.active!==this.at(this.count-1).tandem.active&&this.reset();let a=(c=this.buffer)[l=this.index]??(c[l]=Ap());for(a.time=e,cx(t,n,r,a.car,a.input),a.tandem.active=i.active,i.active&&cx(i.car,i.input,o,a.tandem.car,a.tandem.input),this.index=(this.index+1)%Cc,this.count=Math.min(Cc,this.count+1);this.count>2&&this.at(1).time<e-rx;)this.count--;this.end=e,this.begin=Math.max(this.at(0).time,this.end-rx)}sample(e,t=this.current){if(!this.count)return null;let n=ct(e,this.begin,this.end),i=0,r=this.count-1;for(;r-i>1;){let l=i+r>>1;this.at(l).time<=n?i=l:r=l}let o=this.at(i),a=this.at(r),c=r===i?0:(n-o.time)/(a.time-o.time);return t.time=n,lx(o,a,c,t.car,t.input),t.tandem.active=o.tandem.active,o.tandem.active&&lx(o.tandem,a.tandem,c,t.tandem.car,t.tandem.input),t}start(){return this.available?(this.active=!0,this.hold=!1,this.clock=this.begin,this.sample(this.clock),!0):!1}toggle(){this.clock>=this.end?(this.clock=this.begin,this.hold=!1):this.hold=!this.hold}seek(e){return this.clock=this.begin+ct(e,0,1)*this.length,this.hold=!0,this.sample(this.clock)}advance(e){return this.hold||(this.clock=Math.min(this.end,this.clock+e*this.rate),this.clock>=this.end&&(this.hold=!0)),this.sample(this.clock)}angle(){this.mode=(this.mode+1)%ax.length}changeSpeed(){this.speed=(this.speed+1)%ox.length}direct(e,t){let n=this.current.car,i=e.position,r=this.clock-this.begin,o=Math.min(3,Math.floor(r/3)),a=n.heading-n.slip,c;if(this.shot===1){let h=this.begin+3*o+1.64,u=this.sample(h,this.ahead).car,d=t.nearest(u.x,u.z),f=d.lateral>.16?-1:d.lateral<-.16||o%2?1:-1,m=t.at(d.m,f*9.19);i.set(m.x,o%2?1.68:.81,m.z);let x=Math.hypot(n.x-m.x,n.z-m.z);i.y+=3.93*(1-ct((x-1)/3,0,1)),c=ct(7.1+.112*x,7.1,14)}else{let h=this.shot===2,u=Math.sin(r*.73),d=h?a-.795+u*.24:a+Math.PI+.36*u,f=h?5.66:6.14;i.set(n.x+f*Math.sin(d),h?.764+.23*u:1.19,n.z+f*Math.cos(d)),c=h?6.74:6.24}xr(t,i,n);let l=Math.hypot(i.x-n.x,i.y-.695,i.z-n.z);e.near=.29,e.fov=ct(Math.atan(c/(Math.min(e.aspect,2.15)*2*l))*360/Math.PI,8,91),e.lookAt(n.x,.695,n.z),e.updateProjectionMatrix()}};var oS=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyB"];function aS(s=0){let e=Math.max(0,Math.min(1,(Math.abs(s)-.115)/.885));return-Math.sign(s)*e*(.56+.44*e)||0}function dx(s,e){let t=new Set,n=new Map,i,r=0,o=!1,a=f=>i?.buttons?.[f]?.value||0;function c(){if(o||!globalThis.navigator?.getGamepads)return;if(document.hidden||document.hasFocus?.()===!1){i=null;return}try{i=Array.from(navigator.getGamepads()).find(x=>x?.connected&&x.mapping==="standard")}catch{o=!0,i=null;return}let f=(a(9)>.5?1:0)|(a(3)>.5?2:0)|(a(12)>.5?4:0),m=f&~r;r=f,m&1&&s.pause(),m&2&&s.camera(),m&4&&s.climate()}function l(){t.clear();for(let f of n.values())f.classList.remove("down");n.clear()}let h={KeyM:s.mute,KeyC:s.camera,KeyH:s.hide,KeyI:s.telemetry,KeyK:s.harbour,KeyR:s.restart,KeyV:s.replay,Escape:s.pause,KeyP:s.pause,KeyN:s.climate,KeyG:s.lighting,KeyF:s.photo,KeyE:s.aperture,KeyQ:s.focal,KeyT:s.tandem};window.addEventListener("keydown",f=>{f.ctrlKey||f.metaKey||f.altKey||!h[f.code]&&!oS.includes(f.code)||f.code==="Space"&&f.target.tagName==="BUTTON"||(f.preventDefault(),!f.repeat&&(e.unlock(),!(f.code==="Space"&&s.playClip())&&(h[f.code]?h[f.code]():t.add(f.code))))}),window.addEventListener("keyup",f=>t.delete(f.code));for(let f of document.querySelectorAll("[data-key]"))f.addEventListener("pointerdown",m=>{m.preventDefault(),f.setPointerCapture(m.pointerId),n.set(m.pointerId,f),f.classList.add("down"),e.unlock()}),f.addEventListener("lostpointercapture",m=>{n.delete(m.pointerId),f.classList.remove("down")});for(let[f,m]of Object.entries({pause:s.pause,resume:s.pause,restart:s.restart,camera:s.camera,sound:s.mute,paint:s.paint,quality:s.quality,alias:s.alias,climate:s.climate,lighting:s.lighting,tandem:s.tandem,harbour:s.harbour,photo:s.photo,exitPhoto:s.photo,aperture:s.aperture,focal:s.focal,studioGI:s.lighting,studioWeather:s.climate,replay:s.replay,exitReplay:s.replay,clipRate:s.focal,clipAngle:s.camera,clipPhoto:s.photo,playClip:s.playClip}))Ve(f).addEventListener("click",x=>{x.currentTarget.blur(),e.unlock(),m()});Ve("timeline").addEventListener("input",f=>s.seek(Number(f.currentTarget.value)*.001));function u(){l(),s.suspend()}window.addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()});let d=(f,m)=>{if(t.has(f)||t.has(m))return 1;for(let x of n.values())if(x.dataset.key===f)return 1;return 0};return{clear:l,poll:c,read:()=>({throttle:d("KeyW","ArrowUp")||a(7),brake:d("KeyS","ArrowDown")||a(6),steer:d("KeyA","ArrowLeft")-d("KeyD","ArrowRight")||aS(i?.axes?.[0]),handbrake:d("Space")||a(0),boost:d("ShiftLeft","ShiftRight")||a(2),back:d("KeyB")||a(1)})}}var wu=[["\u0416\u0435\u043C\u0447\u0443\u0433",15461608],["\u041A\u0430\u0440\u043C\u0438\u043D",12062741],["\u0421\u0438\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",1465533],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D",16738332],["\u0413\u0440\u0430\u0444\u0438\u0442",2698808]],Ep=["\u0410\u0432\u0442\u043E","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F"],ps=1/120,px=()=>new Promise(s=>requestAnimationFrame(s));function cS(){try{let s=JSON.parse(localStorage.getItem("bayside-86-v1"))||{},e=(n,i)=>Number.isInteger(n)&&n>=0&&n<i?n:0,t=n=>Number.isFinite(n)&&n>0?n:0;return{quality:e(s.quality,Ep.length),paint:e(s.paint,wu.length),aa:typeof s.aa=="string"?s.aa:"\u0410\u0432\u0442\u043E",climate:e(s.climate,oc.length),muted:s.muted===!0,leviathan:s.leviathan!==!1,record:t(s.record),lap:t(s.lap),pairBest:t(s.pairBest)}}catch{return{}}}function lS(s){try{localStorage.setItem("bayside-86-v1",JSON.stringify(s))}catch{}}async function hS(s){let e=new er().setPath("/assets/"),t={asphalt:"asphalt_04_diff_2k",normal:"asphalt_04_nor_gl_2k",roughness:"asphalt_04_rough_2k",cracks:"asphalt_02_diff_1k",concrete:"cracked_concrete_wall_diff_1k",concreteNormal:"cracked_concrete_wall_nor_gl_1k",shutter:"painted_metal_shutter_diff_1k",shed:"shed-diff.png",shops:"shops-diff.png",office:"office-diff.png",homes:"homes-diff.png",quay:"quay-diff.png",hide:"saurian-diff.jpg",freight:"freight-diff.jpg",bridge:"salt-diff.png",leaves:"quay-leaves-diff.png"},n=0;function i(m){return Ve("progress").style.transform="scaleX("+ ++n/(Object.keys(t).length+8)+")",m}let r=m=>new ns().setResponseType("arraybuffer").loadAsync("/assets/"+m+".bin").then(i),[o,a,c,l,h,u,d,...f]=await Promise.all([new Lh().setMeshoptDecoder(j0).loadAsync("/assets/trueno.glb").then(i),new Fh().loadAsync("/assets/belfast.hdr").then(i),r("irradiance"),r("air"),r("trueno-lod"),r("trueno-light"),r("city-light"),...Object.entries(t).map(async([m,x])=>{let g=await e.loadAsync(x.includes(".")?x:x+".jpg");return x.includes("diff")&&(g.colorSpace=pt),g.wrapS=g.wrapT=Kt,g.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i([m,g])})]);return E1(o.scene,u),{model:o.scene,hdr:a,irradiance:c,volume:O1(l),lod:h,cityLight:d,maps:Object.fromEntries(f)}}async function mx(s,e=n=>new Ph(n),t=null){let n=cS(),i=matchMedia("(pointer: coarse)").matches,r=new $i,o=new Ot(45,1,.065,1220),a=Ve("world"),c=e({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1}),l=new _u(c,Ve("telemetry"));c.toneMapping=Ol,c.toneMappingExposure=.97,c.shadowMap.enabled=!0,c.shadowMap.type=Ll;let h=c.extensions.has("EXT_color_buffer_float")||c.extensions.has("EXT_color_buffer_half_float")?on:yn,{model:u,hdr:d,irradiance:f,volume:m,lod:x,cityLight:g,maps:p}=await hS(c);Ve("stage").textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F",await px();let y=new kh,b=new Lo,M=new Uh(y,n.pairBest||0),w=new $a(b),A=new $a(M.car),S=Object.create(M);S.car=A.visible;let T=new Oh;a.addEventListener("pointerdown",()=>T.unlock());let _=new Gh(y.length,n.record,n.lap),v=new Mu,R=Rp(y),E=new Nh(o,a,y),C=t?null:new URLSearchParams(globalThis.location?.search).get("demo"),P=C==="lap"||C==="cinema",I=n.climate||0,D=null,N=null,z=new Li(C==="lap"?2:C==="cinema"?0:I),j=new pu(y,i),K=new Tc(f,y.length,p,j.lights),te=Dg(r,d,i,z);h===yn&&(r.environment=null);let pe=new Hh(i),ae=vg(r,y,p,z,pe);ae.mirror.texture.type=h;let me=Fg(c,r,ae.road,i,h,K,z);Hg(r,y,p);let Se=o1(),Z=new ou(n.leviathan),le=jg(r,z,{...p,hdr:d,cityLight:g,energy:K.uniforms.energy,useBake:K.uniforms.useBake},Se);h1(r,y,p,z),ug(r,p),x1(r,y,p,z),b1(r,y,p);let ne=y1(r,p),_e=M1(r,y,p,z);T1(r),Ng(r);let Te=sx(r),ze=a1(r,z,p,Se,le.children[0].material,i),Ke=X1(r);te.tide.bind(o,h);let B=u.clone(!0);B.traverse(Xe=>{Xe.isMesh&&(Xe.material=Xe.material.clone())});let ve=Tp(u,x,o),ue=Sp(r,u,me,z),O=kg(ue,me,i,h);K.apply(r),K.apply(ae.road,"road"),K.apply(ue.rig,"vehicle");let H=new nc(r,i),Y=W1(r,o,i,m,te.sunLight),W=ex(c,i,h,z,te.sunLight,m,pe),se=y.at(0),re=!1,ie=!1,U=!1,L=!0,V=!0,Q=!1,ce="",$={},he=new bu(a,y,()=>{V=!0}),fe=y.nearest(se.x,se.z),ke=0,Ne=0,xe=0,Pe=-1,je=0,De=n.quality||0,Ce=n.paint||0,Je=1,X=!0,we=W.options.includes(n.aa)?n.aa:"\u0410\u0432\u0442\u043E",Ee={main:ue.cabinPose,partner:null,cockpit:!1},He=new yu,be=null,ge=null,Ge=null,it=!1;function Et(){N&&(N=null,Ve("hud").classList.remove("tour"),E.preview=0,W.cut())}function _t(){D&&(Et(),D=null,Ve("run").hidden=!1,_.join(fe.m),R.say("\u0422\u044B \u0437\u0430 \u0440\u0443\u043B\u0451\u043C"))}function ii(Xe){_t(),v.reset(),W.cut(),Xe&&!be&&(Tp(B,x,o)(!0),be=Sp(r,B,me,z,!0),ge=new Tc(f,y.length,p,j.lights),ge.uniforms.useBake=K.uniforms.useBake,ge.apply(be.rig,"vehicle"),Ge=new nc(r,i,8201)),M.active=Xe,M.reset(b,fe),A.reset(),be&&(be.rig.visible=Xe),Ge?.reset(),it=!0,R.pair(M),V=!0,Xo()}function Yt(){lS({quality:De,aa:we,paint:Ce,muted:T.muted,record:_.record,lap:_.bestLap,climate:I,pairBest:M.best,leviathan:Z.enabled})}function Bi(){let Xe=innerWidth||1,zt=innerHeight||1,Qt=t?.fullSize?Xe*zt:De===1?4e6:De===2?76e4:i?105e4:244e4,Mt=he.active?1:Je,F=Math.min(devicePixelRatio,2,Math.sqrt(Qt/(Xe*zt)))*Mt,G=Math.max(1,Math.floor(Xe*F)),J=Math.max(1,Math.floor(zt*F));o.aspect=Xe/zt,X=De===1||!i&&De===0&&(he.active||He.detailed),ve(!he.active&&!X);let ee=W.quality(X,we,he.active);Ve("aliasLabel").textContent=we==="\u0410\u0432\u0442\u043E"?"\u0410\u0432\u0442\u043E \xB7 "+ee:we,W.resize(G,J);let q=$1(G,J,De,i,X,ee);ae.mirror.samples!==q.samples&&(ae.mirror.dispose(),ae.mirror.samples=q.samples),ae.mirror.setSize(q.w,q.h),te.tide.resize(G,J,X),Ve("qualityLabel").textContent=Ep[De],V=!0}function On(){ue.paint.color.setHex(wu[Ce][1]),Ve("finish").textContent=wu[Ce][0],Ve("weather").textContent=z.name,Ve("harbourLabel").textContent=Z.enabled?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",Ve("giLabel").textContent=K.uniforms.useBake.value?"\u0412\u043A\u043B\u044E\u0447\u0451\u043D":"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D",Ve("sound").classList.toggle("muted",T.muted),Ve("sound").setAttribute("aria-pressed",String(!T.muted)),V=!0}function ms(){if(he.active){ks();return}if(v.active){gs();return}ie=!ie,xs.clear(),T.setPaused(ie),Ve("menu").hidden=!ie,Ve("hud").hidden=ie||U,R.records(_),R.pair(M),Xo(),ie&&M.active&&Yt(),ie||(xe=0)}function ks(){ie&&ms(),he.active?he.active=!1:he.begin(v.active?v.current.car:w.visible,o),E.drag=null,E.blocked=he.active||v.active,xs.clear(),T.setPaused(he.active||v.active&&v.hold),Ve("studio").hidden=!he.active,Ve("hud").hidden=he.active||U||v.active,Ve("playback").hidden=he.active||!v.active,L=!0,xe=0,Bi()}function Xo(){Ve("replay").disabled=!v.available,Ve("replayLength").textContent=v.available?v.length.toFixed(1)+" \u0441 \xB7 V":"\u041D\u0443\u0436\u043D\u0430 1 \u0441 \u0437\u0430\u0435\u0437\u0434\u0430"}function gs(){if(he.active&&ks(),v.active){let Xe=v.sample(v.end);ue.update(Xe.car,Xe.input,0),M.active&&be.update(Xe.tandem.car,Xe.tandem.input,0),H.resume(),Ge?.resume(),v.active=!1}else{if(!v.start()){ie||R.say("\u0414\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0435\u0434\u044C \u0435\u0449\u0451 \u0441\u0435\u043A\u0443\u043D\u0434\u0443");return}ie&&(ie=!1,Ve("menu").hidden=!0)}xs.clear(),E.drag=null,E.blocked=v.active,Ve("playback").hidden=!v.active,Ve("hud").hidden=v.active||U,T.setPaused(!1),L=V=!0,xe=0,W.cut()}function Pc(){Ve("clipTime").textContent=(v.clock-v.begin).toFixed(2)+" / "+v.length.toFixed(2)+" \u0441",Ve("timeline").value=String(Math.round((v.clock-v.begin)/v.length*1e3)),Ve("playClip").textContent=v.clock>=v.end?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":v.hold?"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",Ve("clipAngle").textContent=v.viewLabel,Ve("clipRate").textContent=String(v.rate).replace(".",",")+"\xD7",T.paused!==(v.hold||he.active)&&T.setPaused(v.hold||he.active)}function Us(Xe=!1){he.active&&ks(),v.active&&gs(),ie&&ms(),v.reset(),Et(),_.reset(),H.reset(),E.reset(),Z.reset(),D=Xe?new zh(y):null,Xe&&C==="cinema"&&!E.reduced&&(N=new Bh(y),Ve("hud").classList.add("tour")),Ve("run").hidden=Xe,b.reset(se.x,se.z,Xe?se.heading:0),w.reset(),fe=y.nearest(b.x,b.z),M.active&&ii(!0),re=Xe,L=!0,Ne=0,Pe=-1,W.cut(),Ve("notice").classList.remove("show"),E.mode!==0&&(E.preview=0)}let xs=dx({pause:ms,restart:Us,photo:ks,replay:gs,playClip(){return!v.active||he.active?!1:(v.clock>=v.end&&(L=!0,W.cut()),v.toggle(),V=!0,xe=0,!0)},seek(Xe){!v.active||he.active||(v.seek(Xe),L=V=!0,W.cut())},telemetry(){l.toggle()},tandem(){he.active||v.active||(ii(!M.active),Yt(),ie||R.say(M.active?"\u0422\u0430\u043D\u0434\u0435\u043C \xB7 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430\u043D\u043E\u0441 \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 24 \u043C":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u0435\u0437\u0434"))},aperture(){he.active&&(he.aperture(),V=!0)},focal(){he.active?he.zoom():v.active&&v.changeSpeed(),V=!0},suspend(){v.active?(v.hold=!0,V=!0,T.setPaused(!0)):re&&!ie&&!he.active&&ms()},mute(){T.setMuted(!T.muted),On(),Yt()},camera(){he.active||ie||(v.active?(v.angle(),W.cut(),V=!0):N?(Et(),R.say("\u041F\u043E\u0433\u043E\u043D\u044F")):R.say(E.change()))},hide(){he.active?Ve("studio").hidden=!Ve("studio").hidden:v.active?Ve("playback").hidden=!Ve("playback").hidden:ie||(U=!U,Ve("hud").hidden=U)},paint(){Ce=(Ce+1)%wu.length,On(),Yt()},harbour(){v.active||he.active||(Z.toggle(fe.m,ke),L=!0,W.cut(),On(),Yt(),ie||R.say(Z.enabled?"\u041B\u0435\u0432\u0438\u0430\u0444\u0430\u043D \u0432 \u043F\u043E\u0440\u0442\u0443":"\u041F\u043E\u0440\u0442 \u0441\u043F\u043E\u043A\u043E\u0435\u043D"))},climate(){z.next(),I=z.index,ie||he.active||v.active?(z.change=0,L=!0,W.meterCut()):R.say(z.name),On(),Yt()},lighting(){let Xe=K.uniforms.useBake;Xe.value=1-Xe.value,W.cut(),ie||R.say(Xe.value?"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"),L=!0,On()},alias(){we=W.options[(W.options.indexOf(we)+1)%W.options.length],Bi(),Yt()},quality(){De=(De+1)%Ep.length,Je=1,He.clear(),Bi(),Yt()}},T);T.setMuted(!!n.muted),On(),Bi(),Us(P),window.addEventListener("resize",Bi),a.addEventListener("webglcontextlost",Xe=>{Xe.preventDefault(),s(new Error("\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0432\u0438\u0434\u0435\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C")),ie=!0,T.setPaused(!0)});function Ic(Xe){D&&D.plan(b,fe,z.rain,ps),b.step(ps,Xe,z.rain*(1-.72*cs(b.x,b.z))),fe=y.nearest(b.x,b.z);let zt=M.link>0,Qt=M.car,Mt=M.step(b,fe,z.rain*(1-.72*cs(Qt.x,Qt.z)),ps);M.active&&(fe=y.nearest(b.x,b.z)),zt&&!M.link&&Yt();let F=Math.max(Mt,y.contain(b,fe));if(F>1&&ke-Pe>.17){let J=Mt>1?{x:(b.x+M.car.x)*.5,z:(b.z+M.car.z)*.5}:y.at(fe.m,(Cn-.18)*Math.sign(fe.lateral));H.impact(J.x,J.z,b.vx,b.vz,F),T.crash(F),E.shake=ct(F/14,0,1),Pe=ke}if(D)return;let G=_.update(b,fe.m,ps,F);F>3.3&&M.breakLink(),G.lapTime?R.say("\u041A\u0440\u0443\u0433 \u0437\u0430 "+Dc(G.lapTime)):G.points?R.say("+"+G.points.toLocaleString("ru-RU")+" \u043E\u0447\u043A\u043E\u0432"):G.lost&&R.say("\u0421\u0432\u044F\u0437\u043A\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430"),(G.points||G.lapTime)&&Yt()}function Lc(Xe){if(t){let{cut:q,time:Me,dt:Ie,input:Be,inside:Oe}=t.frame({track:y,car:b,weather:z,scene:r,toyota:ue,camera:o});q&&(H.reset(),W.cut(),W.meterCut(),L=V=!0),E.mode=Oe?3:0,re=!0,fe=y.nearest(b.x,b.z),qo(b,fe,Be,M,Me,Ie,Ie,!1);return}xs.poll();let zt=ie||he.active||v.active&&v.hold;if(zt&&!V&&!Q)return;V&&W.invalidate();let Qt=xe?(Xe-xe)*.001:1/60,Mt=zt?0:Math.min(.09,Qt);if(xe=Xe,v.active){let q=v.advance(Mt);Pc();let Me=y.nearest(q.car.x,q.car.z);qo(q.car,Me,q.input,q.tandem,q.time,Mt*v.rate,Qt,zt);return}let F=zt?$:xs.read();D&&!zt&&Z0(F)&&_t();let G=D?D.input:F;if(D&&!zt&&(G.back=F.back),$=G,!zt&&(G.throttle||G.brake)&&(re=!0),ke+=Mt,re)for(Ne+=Mt;Ne>=ps;)Ne<2*ps&&(w.beforeStep(),M.active&&A.beforeStep()),Ic(G),Ne-=ps;let J=w.at(Ne/ps);M.active&&A.at(Ne/ps);let ee=y.nearest(J.x,J.z);zt||Z.tick(ee.m,ke,re&&J.speed>.1),qo(J,ee,G,S,ke,Mt,Qt,zt),re&&!zt&&v.record(ke,J,G,S,ue,be)}function qo(Xe,zt,Qt,Mt,F,G,J,ee){let q=z.change>0;z.update(Xe,G);let Me=t?.eventTime??Z.at(F),Ie=ze(Me,F,Xe,T,G);if(K.energy.set(z.day,z.electric),K.sampleBody(Xe,zt),K.uniforms.useBake.value&&(!ee||V)&&j.update(Xe,zt,z,Mt.active?Mt.car:null,ue.paint.color,be?.paint.color),ue.update(Xe,Qt,G,!he.active&&!v.active&&E.mode===3&&!Qt.back),Mt.active){let st=Mt.car;ge.energy.copy(K.energy);let yt=y.nearest(st.x,st.z);ge.sampleBody(st,yt),be.update(st,Mt.input,G),v.active||(Ge.update(st,Mt.input,G,z,yt),R.pair(Mt))}v.active?(!ee||V)&&(H.rewind(v.end-F),Mt.active&&Ge.rewind(v.end-F)):H.update(Xe,Qt,G,z,zt),(!ee||V)&&pe.update(Xe,H,Mt.active?Ge:null,Mt.car,Qt,Mt.input),Y(Xe,F,z),ae.update(Xe,Qt,F,Mt);let Be=N&&!he.active&&!v.active&&!Qt.back?N:null,Oe=he.active?"still":v.active?v.cut:Qt.back?"rear":E.mode;he.active?(he.update(Xe,o),E.inside=!1,Ve("studioGI").textContent=K.uniforms.useBake.value?"GI \u0432\u043A\u043B":"GI \u0432\u044B\u043A\u043B",Ve("studioWeather").textContent=z.name):v.active?(v.direct(o,y),E.inside=!1):E.update(Xe,G,F,re,Qt.back,ue.cabinPose,Z.enabled?c1(zt.m):0),Be&&(Oe=Be.place(o,Xe,zt,G,X)),Oe!==ce&&W.cut(),ce=Oe,t&&t.scripted!==!1&&!E.inside&&t.place(o,Xe,y),Ve("meter").hidden=E.inside;let $e=Ke(F);ne.spin(F),_e.wind(F);let nt=v.active||Be?{position:o.position,heading:Math.atan2(o.position.x-Xe.x,o.position.z-Xe.z),fixed:Be?Be.fixed:v.shot===1,rate:Be?1:v.rate}:null;if(T.update(Xe,Qt,G,z,E.inside,$e,Mt,nt),te(Xe,F,it||Mt.active&&Mt.car.speed>.08),it=!1,Te(Xe,he.active?1:De||(X?0:2)),l.begin(),L||!ee){let st=L&&te.sunLight.shadow.needsUpdate;st&&(c.shadowMap.needsUpdate=!0),be&&(be.rig.visible=!1),me.refresh(ue.rig,L,q||Ie,Xe,G,De===2||i),be&&(be.rig.visible=Mt.active),st&&(te.sunLight.shadow.needsUpdate=!0)}O(Xe,E.inside&&o.aspect>1.03,je,i||De===2,L),L=V=!1;let qe=E.reduced||he.active||ee;if(Ee.cockpit=E.inside,Ee.still=qe,Ee.otherCar=Mt.active?Mt.car:null,Ee.partner=Mt.active?be.cabinPose:null,Q=W.render(r,o,F,qe?0:ct((Xe.speed-25)/46,0,1),qe||v.active?0:E.nitro,Xe,G,Ee,he.active?he:null,Be||t),l.end(ee?0:J,a),!U&&!he.active&&!v.active&&R.update(Xe,_,re,Mt),je++,!De&&je>16&&G){let st=He.detailed,yt=He.adapt(Je,J);(yt!==Je||!i&&st!==He.detailed)&&(Je=yt,Bi())}}Ve("progress").style.transform="scaleX(.95)",await px(),Lc(performance.now()),Ve("hud").hidden=!1,Ve("loading").hidden=!0,P&&R.say(i?"\u0414\u0435\u043C\u043E \xB7 \u043A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0435\u0434\u0430\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C":"\u0414\u0435\u043C\u043E \xB7 WASD, \u0447\u0442\u043E\u0431\u044B \u0441\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C"),xe=0,c.setAnimationLoop(Lc)}function gx(s){console.error(s),Ve("loading").hidden=!1,Ve("stage").textContent=/WebGL/.test(s.message)?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443. "+s.message,Ve("retry").hidden=!1,Ve("retry").onclick=()=>location.reload()}var uS=B0();mx(gx).catch(gx).finally(uS);})();
