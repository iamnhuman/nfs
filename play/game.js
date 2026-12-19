(()=>{var De=s=>document.getElementById(s),Ch=s=>Math.round(s).toLocaleString("ru-RU"),Ph=s=>String(s).padStart(2,"0"),Ha=s=>Math.floor(s/60)+":"+Ph(Math.floor(s%60))+"."+Ph(Math.floor(100*s)%100);function l0(){let s=(r,o)=>[120+Math.sin(r*Math.PI/180)*o,120-Math.cos(r*Math.PI/180)*o],e=(r,o,a)=>"M"+s(r,a)+" A"+a+" "+a+" 0 "+(o-r>180?1:0)+" 1 "+s(o,a),t=(r,o,a,c="")=>'<path d="'+r+'" fill="none" stroke="'+o+'" stroke-width="'+a+'" '+c+"/>",n=t(e(-129,129,109),"#ffffff60",2)+t(e(-129,129,100),"#22283399",10)+t(e(77,129,100),"#ff4e30a6",10)+t(e(-129,129,100),"#fff",8,'id="rpm" pathLength="1"');for(let r=0;r<=40;r++){let o=-129+r*258/40,a=r%5===0,c=r>=32?"#ff6541":"white";if(n+=t("M"+s(o,94)+" L"+s(o,a?82:89),c,a?2.2:1),a){let[l,h]=s(o,73);n+='<text x="'+l+'" y="'+(h+4)+'" fill="'+c+'" font-size="12" font-weight="bold" text-anchor="middle">'+r/5+"</text>"}}let i=e(138,222,99);n+=t(i,"#143849",7)+t(i,"#65efff",5,'id="fuel" pathLength="1"'),De("dial").innerHTML=n}function h0(s){let e=document.createElement("canvas"),t=De("map"),n=t.getContext("2d");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),r=c=>c*.744+363,o=c=>c*.744+207;i.lineJoin="round",i.lineCap="round",i.beginPath();for(let c of s.points)i.lineTo(r(c.x),o(c.z));i.closePath(),i.strokeStyle="#151e2cc9",i.lineWidth=19,i.stroke(),i.strokeStyle="#fcfcfccc",i.lineWidth=9,i.stroke(),i.fillStyle="#151e2c",i.fillRect(r(0)-15,o(186)-5,30,10),i.fillStyle="white";for(let c=0;c<6;c++)i.fillRect(r(0)-15+c*5,o(186)-5+c%2*5,5,5);function a(c,l,h){n.save(),n.translate(r(c.x),o(c.z)),n.rotate(-c.heading),n.scale(h,h),n.lineJoin="round",n.fillStyle=l,n.strokeStyle="#fff",n.lineWidth=3.4,n.beginPath(),n.moveTo(0,-25),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.fill(),n.stroke(),n.restore()}return(c,l)=>{n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0),l?.active&&(n.beginPath(),n.arc(r(l.car.x),o(l.car.z),l.near?23:16,0,2*Math.PI),n.fillStyle="#15355e",n.fill(),n.strokeStyle="#65efff",n.lineWidth=5,n.stroke(),a(l.car,"#65efff",.56)),a(c,"#ff562a",1)}}function fd(s){l0();let e=h0(s),t;function n(r){clearTimeout(t),De("notice").textContent=r,De("notice").classList.add("show"),t=setTimeout(()=>De("notice").classList.remove("show"),1580)}let i=(r,o)=>{let a=De(r);a.textContent!==String(o)&&(a.textContent=o)};return{say:n,pair(r){De("linkInfo").hidden=!r.active,De("pairGuide").hidden=!r.active,i("pairLabel",r.active?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),i("pairBest",r.best.toFixed(2)+" \u0441"),r.active&&(i("separation",Math.round(r.distance)+" \u043C"),i("linkTime",r.link.toFixed(2)+" \u0441"),De("linkInfo").classList.toggle("matched",r.near))},records(r){i("best",Ch(r.record)),i("lapbest",r.bestLap?Ha(r.bestLap):"\u2014")},update(r,o,a,c){e(r,c),i("score",Ch(o.total)),i("lap",o.outlap?"\u2014":Ph(o.lap)),i("time",o.outlap?"\u0434\u043E \u0441\u0442\u0430\u0440\u0442\u0430":Ha(o.lapTime)),i("speed",Math.round(r.speed*3.6)),i("gear",r.gear===-1?"R":r.gear),De("rpm").setAttribute("stroke-dasharray",r.rpm/8e3+" 1"),De("rpm").setAttribute("stroke",r.rpm>=6400?"#ff512a":"white"),De("fuel").setAttribute("stroke-dasharray",r.boost+" 1"),De("combo").hidden=o.chain<1,o.chain>=1&&(i("chain","+"+Ch(o.chain)),i("multi","\xD7"+o.multiplier),De("grace").style.transform="scaleX("+o.grace/1.55+")"),De("keys").style.opacity=a?"0":"1"}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tp=0,wu=1,np=2;var Su=1,Hc=2,_i=3,Gn=0,Qt=1,wt=2,ji=0,Ni=1,Cn=2,Tu=3,Au=4,ip=5,ls=100,sp=101,rp=102,op=103,ap=104,cp=200,lp=201,hp=202,up=203,vc=204,yc=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,bp=212,vp=213,yp=214,Vc=0,Gc=1,Wc=2,Is=3,Xc=4,qc=5,jc=6,Yc=7,Eu=0,_p=1,Mp=2,Yi=0,wp=1,Sp=2,Tp=3,Kc=4,Ap=5,Ep=6,Rp=7,cu="attached",Cp="detached",Ru=300,js=301,Ys=302,Yr=303,Zc=304,fa=306,un=1e3,$n=1001,Dr=1002,$t=1003,Jc=1004;var Ks=1005;var at=1006,Kr=1007;var Ft=1008;var pn=1009,Cu=1010,Pu=1011,Zr=1012,$c=1013,Mi=1014,_n=1015,en=1016,Qc=1017,el=1018,Jr=1020,Iu=35902,Lu=35899,Du=1021,Fu=1022,qn=1023,Fr=1026,$r=1027,ei=1028,tl=1029,Uu=1030,nl=1031;var il=1033,da=33776,pa=33777,ma=33778,ga=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,bl=37815,vl=37816,yl=37817,_l=37818,Ml=37819,wl=37820,Sl=37821,Tl=36492,Al=36494,El=36495,Rl=36283,Cl=36284,Pl=36285,Il=36286;var Ls=2300,Ds=2301,bc=2302,lu=2400,hu=2401,uu=2402,Pp=2500;var ku=0,xa=1,Qr=2,Ip=3200,Lp=3201;var Nu=0,Dp=1,Ki="",lt="srgb",nn="srgb-linear",Do="linear",Tt="srgb";var Cs=7680;var fu=519,Fp=512,Up=513,kp=514,Ou=515,Np=516,Op=517,zp=518,Bp=519,_c=35044,ti=35048;var zu="300 es",ai=2e3,Fo=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Co=Math.PI/180,Fs=180/Math.PI;function Qn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function Bu(s,e){return(s%e+e)%e}function u0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function f0(s,e,t){return s!==e?(t-s)/(e-s):0}function Po(s,e,t){return(1-t)*s+t*e}function d0(s,e,t,n){return Po(s,e,1-Math.exp(-t*n))}function p0(s,e=1){return e-Math.abs(Bu(s,e*2)-e)}function m0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function g0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function x0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function b0(s,e){return s+Math.random()*(e-s)}function v0(s){return s*(.5-Math.random())}function y0(s){s!==void 0&&(dd=s);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(s){return s*Co}function M0(s){return s*Fs}function w0(s){return(s&s-1)===0&&s!==0}function S0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function T0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function A0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ye={DEG2RAD:Co,RAD2DEG:Fs,generateUUID:Qn,clamp:rt,euclideanModulo:Bu,mapLinear:u0,inverseLerp:f0,lerp:Po,damp:d0,pingpong:p0,smoothstep:m0,smootherstep:g0,randInt:x0,randFloat:b0,randFloatSpread:v0,seededRandom:y0,degToRad:_0,radToDeg:M0,isPowerOfTwo:w0,ceilPowerOfTwo:S0,floorPowerOfTwo:T0,setQuaternionFromProperEuler:A0,normalize:St,denormalize:oi},ae=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*b,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),A=Math.atan2(S,p*y);g=Math.sin(g*A)/S,a=Math.sin(a*A)/S}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+b*_,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new U,pd=new Dt,nt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],b=i[0],g=i[3],p=i[6],y=i[1],M=i[4],_=i[7],S=i[2],A=i[5],T=i[8];return r[0]=o*b+a*y+c*S,r[3]=o*g+a*M+c*A,r[6]=o*p+a*_+c*T,r[1]=l*b+h*y+u*S,r[4]=l*g+h*M+u*A,r[7]=l*p+h*_+u*T,r[2]=f*b+d*y+m*S,r[5]=f*g+d*M+m*A,r[8]=f*p+d*_+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(a*n-i*o)*b,e[3]=f*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-a*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new nt;function Hu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hp(){let s=Ur("canvas");return s.style.display="block",s}var md={};function kr(s){s in md||(md[s]=!0,console.warn(s))}function Vp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(i.r=Lr(i.r),i.g=Lr(i.g),i.b=Lr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Do:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),s}var dt=E0();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ur("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Dh(i[o].image)):r.push(Dh(i[o]))}else r=Dh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C0=0,Fh=new U,sn=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=$n,i=$n,r=at,o=Ft,a=qn,c=pn,l=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Qn(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Ru;sn.DEFAULT_ANISOTROPY=1;var Ve=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,S=(p+1)/2,A=(h+f)/4,T=(u+b)/4,w=(m+g)/4;return M>_&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=T/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-b)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:at,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new sn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:at,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ci=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Ga.subVectors(this.max,xo),mr.subVectors(e.a,xo),gr.subVectors(e.b,xo),xr.subVectors(e.c,xo),is.subVectors(gr,mr),ss.subVectors(xr,gr),Ts.subVectors(mr,xr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ts.z,Ts.y,is.z,0,-is.x,ss.z,0,-ss.x,Ts.z,0,-Ts.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ts.y,Ts.x,0];return!Uh(t,mr,gr,xr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,mr,gr,xr,Ga))?!1:(Wa.crossVectors(is,ss),t=[Wa.x,Wa.y,Wa.z],Uh(t,mr,gr,xr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ii=new U,Va=new An,mr=new U,gr=new U,xr=new U,is=new U,ss=new U,Ts=new U,xo=new U,Ga=new U,Wa=new U,As=new U;function Uh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){As.fromArray(s,r);let a=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var P0=new An,bo=new U,kh=new U,fn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(kh)),this.expandByPoint(bo.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new U,Nh=new U,Xa=new U,rs=new U,Oh=new U,qa=new U,zh=new U,Us=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nh.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xa),a=rs.dot(this.direction),c=-rs.dot(Xa),l=rs.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let b=1/h;u*=b,f*=b,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nh).addScaledVector(Xa,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,r){Oh.subVectors(t,e),qa.subVectors(n,e),zh.crossVectors(Oh,qa);let o=this.direction.dot(zh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let c=a*this.direction.dot(qa.crossVectors(rs,qa));if(c<0)return null;let l=a*this.direction.dot(Oh.cross(rs));if(l<0||c+l>o)return null;let h=-a*rs.dot(zh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,b,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,b,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,b=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,b=l*u;t[0]=f+b*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,b=l*u;t[0]=f-b*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,b=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,b=a*l;t[0]=c*h,t[4]=b-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-b*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,b=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,L0)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),os.crossVectors(n,Hn),os.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),os.crossVectors(n,Hn)),os.normalize(),ja.crossVectors(Hn,os),i[0]=os.x,i[4]=ja.x,i[8]=Hn.x,i[1]=os.y,i[5]=ja.y,i[9]=Hn.y,i[2]=os.z,i[6]=ja.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],b=n[6],g=n[10],p=n[14],y=n[3],M=n[7],_=n[11],S=n[15],A=i[0],T=i[4],w=i[8],x=i[12],v=i[1],E=i[5],P=i[9],C=i[13],D=i[2],L=i[6],k=i[10],q=i[14],H=i[3],ie=i[7],se=i[11],he=i[15];return r[0]=o*A+a*v+c*D+l*H,r[4]=o*T+a*E+c*L+l*ie,r[8]=o*w+a*P+c*k+l*se,r[12]=o*x+a*C+c*q+l*he,r[1]=h*A+u*v+f*D+d*H,r[5]=h*T+u*E+f*L+d*ie,r[9]=h*w+u*P+f*k+d*se,r[13]=h*x+u*C+f*q+d*he,r[2]=m*A+b*v+g*D+p*H,r[6]=m*T+b*E+g*L+p*ie,r[10]=m*w+b*P+g*k+p*se,r[14]=m*x+b*C+g*q+p*he,r[3]=y*A+M*v+_*D+S*H,r[7]=y*T+M*E+_*L+S*ie,r[11]=y*w+M*P+_*k+S*se,r[15]=y*x+M*C+_*q+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+b*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],b=e[13],g=e[14],p=e[15],y=u*g*l-b*f*l+b*c*d-a*g*d-u*c*p+a*f*p,M=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*b*l-m*u*l+m*a*d-o*b*d-h*a*p+o*u*p,S=m*u*c-h*b*c-m*a*f+o*b*f+h*a*g-o*u*g,A=t*y+n*M+i*_+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(b*f*r-u*g*r-b*i*d+n*g*d+u*i*p-n*f*p)*T,e[2]=(a*g*r-b*c*r+b*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=M*T,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*T,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=_*T,e[9]=(m*u*r-h*b*r-m*n*d+t*b*d+h*n*p-t*u*p)*T,e[10]=(o*b*r-m*a*r+m*n*l-t*b*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=S*T,e[13]=(h*b*i-m*u*i+m*n*f-t*b*f-h*n*g+t*u*g)*T,e[14]=(m*a*i-o*b*i-m*n*c+t*b*c+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,b=o*h,g=o*u,p=a*u,y=c*l,M=c*h,_=c*u,S=n.x,A=n.y,T=n.z;return i[0]=(1-(b+p))*S,i[1]=(d+_)*S,i[2]=(m-M)*S,i[3]=0,i[4]=(d-_)*A,i[5]=(1-(f+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+M)*T,i[9]=(g-y)*T,i[10]=(1-(f+b))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=br.set(i[0],i[1],i[2]).length(),o=br.set(i[4],i[5],i[6]).length(),a=br.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],si.copy(this);let l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,b;if(c)m=r/(o-r),b=o*r/(o-r);else if(a===ai)m=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Fo)m=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,b;if(c)m=1/(o-r),b=o/(o-r);else if(a===ai)m=-2/(o-r),b=-(o+r)/(o-r);else if(a===Fo)m=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new U,si=new Ce,I0=new U(0,0,0),L0=new U(1,1,1),os=new U,ja=new U,Hn=new U,bd=new Ce,vd=new Dt,Wn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,yd=new U,vr=new Dt,Pi=new Ce,Ya=new U,vo=new U,F0=new U,U0=new Dt,_d=new U(1,0,0),Md=new U(0,1,0),wd=new U(0,0,1),Sd={type:"added"},k0={type:"removed"},yr={type:"childadded",child:null},Bh={type:"childremoved",child:null},Rt=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new Dt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new nt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(vo,Ya,this.up):Pi.lookAt(Ya,vo,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(Pi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k0),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new U(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new U,Ii=new U,Hh=new U,Li=new U,_r=new U,Mr=new U,Td=new U,Vh=new U,Gh=new U,Wh=new U,Xh=new Ve,qh=new Ve,jh=new Ve,Fi=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ri.subVectors(i,t),Ii.subVectors(n,t),Hh.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Ii),c=ri.dot(Hh),l=Ii.dot(Ii),h=Ii.dot(Hh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xh.setScalar(0),qh.setScalar(0),jh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector(qh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Ii.subVectors(e,t),ri.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ri.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;_r.subVectors(i,n),Mr.subVectors(r,n),Vh.subVectors(e,n);let c=_r.dot(Vh),l=Mr.dot(Vh);if(c<=0&&l<=0)return t.copy(n);Gh.subVectors(e,i);let h=_r.dot(Gh),u=Mr.dot(Gh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(_r,o);Wh.subVectors(e,r);let d=_r.dot(Wh),m=Mr.dot(Wh);if(m>=0&&d<=m)return t.copy(r);let b=d*l-c*m;if(b<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Mr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Td.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(Td,a);let p=1/(g+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Yh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Bu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return dt.workingToColorSpace(bn.copy(this),e),Math.round(rt(bn.r*255,0,255))*65536+Math.round(rt(bn.g*255,0,255))*256+Math.round(rt(bn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=lt){dt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ka);let n=Po(as.h,Ka.h,t),i=Po(as.s,Ka.s,t),r=Po(as.l,Ka.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new xe;xe.NAMES=Gp;var N0=0,En=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Ni,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gt=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ui=O0();function O0(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function z0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=rt(s,-65504,65504),Ui.floatView[0]=s;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function B0(s){let e=s>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(s&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var hs=class{static toHalfFloat(e){return z0(e)}static fromHalfFloat(e){return B0(e)}},Jt=new U,Za=new ae,H0=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}};var ks=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var No=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},V0=0,Zn=new Ce,Kh=new Rt,wr=new U,Vn=new An,yo=new An,hn=new U,ct=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hu(e)?No:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Vn.min,yo.min),Vn.expandByPoint(hn),hn.addVectors(Vn.max,yo.max),Vn.expandByPoint(hn)):(Vn.expandByPoint(yo.min),Vn.expandByPoint(yo.max))}Vn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),hn.add(wr)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new U,c[w]=new U;let l=new U,h=new U,u=new U,f=new ae,d=new ae,m=new ae,b=new U,g=new U;function p(w,x,v){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,x),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(E),a[w].add(b),a[x].add(b),a[v].add(b),c[w].add(g),c[x].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,x=y.length;w<x;++w){let v=y[w],E=v.start,P=v.count;for(let C=E,D=E+P;C<D;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new U,_=new U,S=new U,A=new U;function T(w){S.fromBufferAttribute(i,w),A.copy(S);let x=a[w];M.copy(x),M.sub(S.multiplyScalar(S.dot(x))).normalize(),_.crossVectors(A,x);let E=_.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,E)}for(let w=0,x=y.length;w<x;++w){let v=y[w],E=v.start,P=v.count;for(let C=E,D=E+P;C<D;C+=3)T(e.getX(C+0)),T(e.getX(C+1)),T(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?d=c[b]*a.data.stride+a.offset:d=c[b]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new Ce,Es=new Us,Ja=new fn,Ed=new U,$a=new U,Qa=new U,ec=new U,Zh=new U,tc=new U,Rd=new U,nc=new U,Ge=class extends Rt{constructor(e=new ct,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Zh.fromBufferAttribute(u,e),o?tc.addScaledVector(Zh,h):tc.addScaledVector(Zh.sub(t),h))}t.add(tc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Ja.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ja,Ed)===null||Es.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=M;_<S;_+=3){let A=a.getX(_),T=a.getX(_+1),w=a.getX(_+2);i=ic(this,p,e,n,l,h,u,A,T,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let y=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);i=ic(this,o,e,n,l,h,u,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,b=f.length;m<b;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=M;_<S;_+=3){let A=_,T=_+1,w=_+2;i=ic(this,p,e,n,l,h,u,A,T,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let y=g,M=g+1,_=g+2;i=ic(this,o,e,n,l,h,u,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function G0(s,e,t,n,i,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;nc.copy(a),nc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(nc);return l<t.near||l>t.far?null:{distance:l,point:nc.clone(),object:s}}function ic(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,$a),s.getVertexPosition(c,Qa),s.getVertexPosition(l,ec);let h=G0(s,e,t,n,$a,Qa,ec,Rd);if(h){let u=new U;Fi.getBarycoord(Rd,$a,Qa,ec,u),i&&(h.uv=Fi.getInterpolatedAttribute(i,a,c,l,u,new ae)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Fi.getNormal($a,Qa,ec,f.normal),h.face=f,h.barycoord=u}return h}var dn=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function m(b,g,p,y,M,_,S,A,T,w,x){let v=_/T,E=S/w,P=_/2,C=S/2,D=A/2,L=T+1,k=w+1,q=0,H=0,ie=new U;for(let se=0;se<k;se++){let he=se*E-C;for(let ue=0;ue<L;ue++){let le=ue*v-P;ie[b]=le*y,ie[g]=he*M,ie[p]=D,l.push(ie.x,ie.y,ie.z),ie[b]=0,ie[g]=0,ie[p]=A>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ue/T),u.push(1-se/w),q+=1}}for(let se=0;se<w;se++)for(let he=0;he<T;he++){let ue=f+he+L*se,le=f+he+L*(se+1),be=f+(he+1)+L*(se+1),Ee=f+(he+1)+L*se;c.push(ue,le,Ee),c.push(le,be,Ee),H+=6}a.addGroup(d,H,x),d+=H,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mn(s){let e={};for(let t=0;t<s.length;t++){let n=Zs(s[t]);for(let i in n)e[i]=n[i]}return e}function W0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Ll={clone:Zs,merge:Mn},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new U,Cd=new ae,Pd=new ae,Ot=class extends Oo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Tr=1,Or=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(Sr,Tr,e,t);i.layers=this.layers,this.add(i);let r=new Ot(Sr,Tr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Sr,Tr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Sr,Tr,e,t);a.layers=this.layers,this.add(a);let c=new Ot(Sr,Tr,e,t);c.layers=this.layers,this.add(c);let l=new Ot(Sr,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends sn{constructor(e=[],t=js,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ji});r.uniforms.tEquirect.value=t;let o=new Ge(i,r),a=t.minFilter;return t.minFilter===Ft&&(t.minFilter=at),new Or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},mt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zi=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new U,gi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hr=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,_o=new U,Er=new U,Rr=new U,Cr=new ae,Mo=new ae,Wp=new Ce,sc=new U,wo=new U,rc=new U,Id=new ae,Jh=new ae,Ld=new ae,Ho=class extends Rt{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new us(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new gi(n,3,0,!1)),Ar.setAttribute("uv",new gi(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Rr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;oc(sc.set(-.5,-.5,0),Rr,o,Er,i,r),oc(wo.set(.5,-.5,0),Rr,o,Er,i,r),oc(rc.set(.5,.5,0),Rr,o,Er,i,r),Id.set(0,0),Jh.set(1,0),Ld.set(1,1);let a=e.ray.intersectTriangle(sc,wo,rc,!1,_o);if(a===null&&(oc(wo.set(-.5,.5,0),Rr,o,Er,i,r),Jh.set(0,1),a=e.ray.intersectTriangle(sc,rc,wo,!1,_o),a===null))return;let c=e.ray.origin.distanceTo(_o);c<e.near||c>e.far||t.push({distance:c,point:_o.clone(),uv:Fi.getInterpolation(_o,sc,wo,rc,Id,Jh,Ld,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oc(s,e,t,n,i,r){Cr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Mo.x=r*Cr.x-i*Cr.y,Mo.y=i*Cr.x+r*Cr.y):Mo.copy(Cr),s.copy(e),s.x+=Mo.x,s.y+=Mo.y,s.applyMatrix4(Wp)}var Dd=new U,Fd=new Ve,Ud=new Ve,Y0=new U,kd=new Ce,ac=new U,$h=new fn,Nd=new Ce,Qh=new Us,Vo=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$h.copy(this.boundingSphere),$h.applyMatrix4(i),e.ray.intersectsSphere($h)!==!1&&(Nd.copy(i).invert(),Qh.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&Qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Fd.fromBufferAttribute(i.attributes.skinIndex,e),Ud.fromBufferAttribute(i.attributes.skinWeight,e),Dd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ud.getComponent(r);if(o!==0){let a=Fd.getComponent(r);kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Y0.copy(Dd).applyMatrix4(kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vn=class extends sn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new Ce,K0=new Ce,Go=class s{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:K0;Od.multiplyMatrices(a,t[r]),Od.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vn(t,e,e,qn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Rn=class extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Ce,zd=new Ce,cc=[],Bd=new An,Z0=new Ce,So=new Ge,To=new fn,Kt=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Bd.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),To.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),e.ray.intersectsSphere(To)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pr),zd.multiplyMatrices(n,Pr),So.matrixWorld=zd,So.raycast(e,cc);for(let o=0,a=cc.length;o<a;o++){let c=cc[o];c.instanceId=r,c.object=this,t.push(c)}cc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vn(new Float32Array(i*this.count),i,this.count,ei,_n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eu=new U,J0=new U,$0=new nt,Jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=eu.subVectors(n,t).cross(J0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$0.getNormalMatrix(e),i=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new fn,Q0=new ae(.5,.5),lc=new U,Gr=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],b=r[9],g=r[10],p=r[11],y=r[12],M=r[13],_=r[14],S=r[15];if(i[0].setComponents(l-o,d-h,p-m,S-y).normalize(),i[1].setComponents(l+o,d+h,p+m,S+y).normalize(),i[2].setComponents(l+a,d+u,p+b,S+M).normalize(),i[3].setComponents(l-a,d-u,p-b,S-M).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,S-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-_).normalize(),t===ai)i[5].setComponents(l+c,d+f,p+g,S+_).normalize();else if(t===Fo)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=Q0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(lc.x=i.normal.x>0?e.max.x:e.min.x,lc.y=i.normal.y>0?e.max.y:e.min.y,lc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sc=new U,Tc=new U,Hd=new Ce,Ao=new Us,hc=new fn,tu=new U,Vd=new U,Ns=class extends Rt{constructor(e=new ct,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Sc.fromBufferAttribute(t,i-1),Tc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sc.distanceTo(Tc);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Hd.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(Hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let b=d,g=m-1;b<g;b+=l){let p=h.getX(b),y=h.getX(b+1),M=uc(this,e,Ao,c,p,y,b);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(d),p=uc(this,e,Ao,c,b,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let b=d,g=m-1;b<g;b+=l){let p=uc(this,e,Ao,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=uc(this,e,Ao,c,m-1,d,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Sc.fromBufferAttribute(a,i),Tc.fromBufferAttribute(a,r),t.distanceSqToSegment(Sc,Tc,tu,Vd)>n)return;tu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(tu);if(!(l<e.near||l>e.far))return{distance:l,point:Vd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Gd=new U,Wd=new U,Wo=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gd.fromBufferAttribute(t,i),Wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gd.distanceTo(Wd);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fs=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new Ce,du=new Us,fc=new fn,dc=new U,Bi=class extends Rt{constructor(e=new ct,t=new fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(i),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;Xd.copy(i).invert(),du.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,b=d;m<b;m++){let g=l.getX(m);dc.fromBufferAttribute(u,g),qd(dc,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,b=d;m<b;m++)dc.fromBufferAttribute(u,m),qd(dc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qd(s,e,t,n,i,r,o){let a=du.distanceSqToPoint(s);if(a<t){let c=new U;du.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gt=class extends sn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends sn{constructor(e,t,n=Mi,i,r,o,a=$t,c=$t,l,h=Fr,u=1){if(h!==Fr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qo=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xi=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,b=[],g=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(d,2));function y(){let _=new U,S=new U,A=0,T=(t-e)/n;for(let w=0;w<=r;w++){let x=[],v=w/r,E=v*(t-e)+e;for(let P=0;P<=i;P++){let C=P/i,D=C*c+a,L=Math.sin(D),k=Math.cos(D);S.x=E*L,S.y=-v*n+g,S.z=E*k,u.push(S.x,S.y,S.z),_.set(L,T,k).normalize(),f.push(_.x,_.y,_.z),d.push(C,1-v),x.push(m++)}b.push(x)}for(let w=0;w<i;w++)for(let x=0;x<r;x++){let v=b[x][w],E=b[x+1][w],P=b[x+1][w+1],C=b[x][w+1];(e>0||x!==0)&&(h.push(v,E,C),A+=3),(t>0||x!==r-1)&&(h.push(E,P,C),A+=3)}l.addGroup(p,A,0),p+=A}function M(_){let S=m,A=new ae,T=new U,w=0,x=_===!0?e:t,v=_===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let E=m;for(let P=0;P<=i;P++){let D=P/i*c+a,L=Math.cos(D),k=Math.sin(D);T.x=x*k,T.y=g*v,T.z=x*L,u.push(T.x,T.y,T.z),f.push(0,v,0),A.x=L*.5+.5,A.y=k*.5*v+.5,d.push(A.x,A.y),m++}for(let P=0;P<i;P++){let C=S+P,D=E+P;_===!0?h.push(D,D+1,C):h.push(D+1,D,C),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class s extends xi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ac=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new U,_=new U,S=new U;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],_),d(t[A+2],S),c(M,_,S,y)}function c(y,M,_,S){let A=S+1,T=[];for(let w=0;w<=A;w++){T[w]=[];let x=y.clone().lerp(_,w/A),v=M.clone().lerp(_,w/A),E=A-w;for(let P=0;P<=E;P++)P===0&&w===A?T[w][P]=x:T[w][P]=x.clone().lerp(v,P/E)}for(let w=0;w<A;w++)for(let x=0;x<2*(A-w)-1;x++){let v=Math.floor(x/2);x%2===0?(f(T[w][v+1]),f(T[w+1][v]),f(T[w][v])):(f(T[w][v+1]),f(T[w+1][v+1]),f(T[w+1][v]))}}function l(y){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(_,1-S)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],S=o[y+4],A=Math.max(M,_,S),T=Math.min(M,_,S);A>.9&&T<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){let y=new U,M=new U,_=new U,S=new U,A=new ae,T=new ae,w=new ae;for(let x=0,v=0;x<r.length;x+=9,v+=6){y.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),A.set(o[v+0],o[v+1]),T.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),S.copy(y).add(M).add(_).divideScalar(3);let E=g(S);b(A,v+0,y,E),b(T,v+2,M,E),b(w,v+4,_,E)}}function b(y,M,_,S){S<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ae:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,c=new Ce;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends Xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ec=class extends Xr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var pc=new U,nu=new Gu,iu=new Gu,su=new Gu,ds=class extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(pc.subVectors(i[0],i[1]).add(i[0]),l=pc);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(pc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=pc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),nu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,b,g),iu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,b,g),su.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),iu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),su.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(nu.calc(c),iu.calc(c),su.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function e1(s,e){let t=1-s;return t*t*e}function t1(s,e){return 2*(1-s)*s*e}function n1(s,e){return s*s*e}function Io(s,e,t,n){return e1(s,e)+t1(s,t)+n1(s,n)}function i1(s,e){let t=1-s;return t*t*t*e}function s1(s,e){let t=1-s;return 3*t*t*s*e}function r1(s,e){return 3*(1-s)*s*s*e}function o1(s,e){return s*s*s*e}function Lo(s,e,t,n,i){return i1(s,e)+s1(s,t)+r1(s,n)+o1(s,i)}var Yo=class extends Xn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends Xn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,i.x,r.x,o.x,a.x),Lo(e,i.y,r.y,o.y,a.y),Lo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Xn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Xn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends Xn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y),Io(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jd(a,c.x,l.x,h.x,u.x),jd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:Ec,CatmullRomCurve3:ds,CubicBezierCurve:Yo,CubicBezierCurve3:Rc,EllipseCurve:Xr,LineCurve:Ko,LineCurve3:Cc,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Pc,SplineCurve:Jo}),Ic=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new pu[i.type]().fromJSON(i))}return this}},$o=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Zo(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Yo(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Xr(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qr=class extends $o{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new $o().fromJSON(i))}return this}};function a1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Xp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=f1(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Qo(r,o,t,a,c,l,0),o}function Xp(s,e,t,n,i){let r;if(i===w1(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Yd(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Yd(o/n|0,s[o],s[o+1],r);return r&&jr(r,r.next)&&(ta(r),r=r.next),r}function zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(jr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&x1(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?l1(s,n,i,r):c1(s)){e.push(c.i,s.i,l.i),ta(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=h1(zs(s),e),Qo(s,e,t,n,i,r,2)):o===2&&u1(s,e,t,n,i,r):Qo(zs(s),e,t,n,i,r,1);break}}}function c1(s){let e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ro(i,a,r,c,o,l,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function l1(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ht(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),b=Math.max(a,c,l),g=Math.max(h,u,f),p=mu(d,m,e,t,n),y=mu(b,g,e,t,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Ro(a,h,c,u,l,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ro(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Ro(a,h,c,u,l,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=b&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ro(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function h1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!jr(n,i)&&jp(n,t,t.next,i)&&ea(n,i)&&ea(i,n)&&(e.push(n.i,t.i,i.i),ta(t),ta(t.next),t=s=i),t=t.next}while(t!==s);return zs(t)}function u1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let c=Yp(o,a);o=zs(o,o.next),c=zs(c,c.next),Qo(o,e,t,n,i,r,0),Qo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function f1(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Xp(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(v1(l))}i.sort(d1);for(let r=0;r<i.length;r++)t=p1(i[r],t);return t}function d1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function p1(s,e){let t=m1(s,e);if(!t)return e;let n=Yp(t,s);return zs(n,n.next),zs(t,t.next)}function m1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(jr(s,t))return t;do{if(jr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&qp(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ea(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&g1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function g1(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function x1(s,e,t,n){let i=s;do i.z===0&&(i.z=mu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,b1(i)}function b1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function mu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function v1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function qp(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ro(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&qp(s,e,t,n,i,r,o,a)}function y1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_1(s,e)&&(ea(s,e)&&ea(e,s)&&M1(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||jr(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jr(s,e){return s.x===e.x&&s.y===e.y}function jp(s,e,t,n){let i=gc(Ht(s,e,t)),r=gc(Ht(s,e,n)),o=gc(Ht(t,n,s)),a=gc(Ht(t,n,e));return!!(i!==r&&o!==a||i===0&&mc(s,t,e)||r===0&&mc(s,n,e)||o===0&&mc(t,s,n)||a===0&&mc(t,e,n))}function mc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function gc(s){return s>0?1:s<0?-1:0}function _1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ea(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function M1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Yp(s,e){let t=gu(s.i,s.x,s.y),n=gu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yd(s,e,t,n){let i=gu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var xu=class{static triangulate(e,t,n=2){return a1(e,t,n)}},Ps=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Kd(e),Zd(n,e);let o=e.length;t.forEach(Kd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Zd(n,t[c]);let a=xu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Kd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var na=class s extends ct{constructor(e=new qr([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Oe(i,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:S1,M,_=!1,S,A,T,w;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),A=new U,T=new U,w=new U),f||(g=0,d=0,m=0,b=0);let x=a.extractPoints(l),v=x.shape,E=x.holes;if(!Ps.isClockWise(v)){v=v.reverse();for(let O=0,B=E.length;O<B;O++){let z=E[O];Ps.isClockWise(z)&&(E[O]=z.reverse())}}function C(O){let z=10000000000000001e-36,W=O[0];for(let K=1;K<=O.length;K++){let X=K%O.length,$=O[X],fe=$.x-W.x,ve=$.y-W.y,N=fe*fe+ve*ve,R=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(W.x),Math.abs(W.y)),V=z*R*R;if(N<=V){O.splice(X,1),K--;continue}W=$}}C(v),E.forEach(C);let D=E.length,L=v;for(let O=0;O<D;O++){let B=E[O];v=v.concat(B)}function k(O,B,z){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(B,z)}let q=v.length;function H(O,B,z){let W,K,X,$=O.x-B.x,fe=O.y-B.y,ve=z.x-O.x,N=z.y-O.y,R=$*$+fe*fe,V=$*N-fe*ve;if(Math.abs(V)>Number.EPSILON){let Z=Math.sqrt(R),re=Math.sqrt(ve*ve+N*N),ne=B.x-fe/Z,Ue=B.y+$/Z,ge=z.x-N/re,Ae=z.y+ve/re,Le=((ge-ne)*N-(Ae-Ue)*ve)/($*N-fe*ve);W=ne+$*Le-O.x,K=Ue+fe*Le-O.y;let de=W*W+K*K;if(de<=2)return new ae(W,K);X=Math.sqrt(de/2)}else{let Z=!1;$>Number.EPSILON?ve>Number.EPSILON&&(Z=!0):$<-Number.EPSILON?ve<-Number.EPSILON&&(Z=!0):Math.sign(fe)===Math.sign(N)&&(Z=!0),Z?(W=-fe,K=$,X=Math.sqrt(R)):(W=$,K=fe,X=Math.sqrt(R/2))}return new ae(W/X,K/X)}let ie=[];for(let O=0,B=L.length,z=B-1,W=O+1;O<B;O++,z++,W++)z===B&&(z=0),W===B&&(W=0),ie[O]=H(L[O],L[z],L[W]);let se=[],he,ue=ie.concat();for(let O=0,B=D;O<B;O++){let z=E[O];he=[];for(let W=0,K=z.length,X=K-1,$=W+1;W<K;W++,X++,$++)X===K&&(X=0),$===K&&($=0),he[W]=H(z[W],z[X],z[$]);se.push(he),ue=ue.concat(he)}let le;if(g===0)le=Ps.triangulateShape(L,E);else{let O=[],B=[];for(let z=0;z<g;z++){let W=z/g,K=d*Math.cos(W*Math.PI/2),X=m*Math.sin(W*Math.PI/2)+b;for(let $=0,fe=L.length;$<fe;$++){let ve=k(L[$],ie[$],X);me(ve.x,ve.y,-K),W===0&&O.push(ve)}for(let $=0,fe=D;$<fe;$++){let ve=E[$];he=se[$];let N=[];for(let R=0,V=ve.length;R<V;R++){let Z=k(ve[R],he[R],X);me(Z.x,Z.y,-K),W===0&&N.push(Z)}W===0&&B.push(N)}}le=Ps.triangulateShape(O,B)}let be=le.length,Ee=m+b;for(let O=0;O<q;O++){let B=f?k(v[O],ue[O],Ee):v[O];_?(T.copy(S.normals[0]).multiplyScalar(B.x),A.copy(S.binormals[0]).multiplyScalar(B.y),w.copy(M[0]).add(T).add(A),me(w.x,w.y,w.z)):me(B.x,B.y,0)}for(let O=1;O<=h;O++)for(let B=0;B<q;B++){let z=f?k(v[B],ue[B],Ee):v[B];_?(T.copy(S.normals[O]).multiplyScalar(z.x),A.copy(S.binormals[O]).multiplyScalar(z.y),w.copy(M[O]).add(T).add(A),me(w.x,w.y,w.z)):me(z.x,z.y,u/h*O)}for(let O=g-1;O>=0;O--){let B=O/g,z=d*Math.cos(B*Math.PI/2),W=m*Math.sin(B*Math.PI/2)+b;for(let K=0,X=L.length;K<X;K++){let $=k(L[K],ie[K],W);me($.x,$.y,u+z)}for(let K=0,X=E.length;K<X;K++){let $=E[K];he=se[K];for(let fe=0,ve=$.length;fe<ve;fe++){let N=k($[fe],he[fe],W);_?me(N.x,N.y+M[h-1].y,M[h-1].x+z):me(N.x,N.y,u+z)}}}J(),oe();function J(){let O=i.length/3;if(f){let B=0,z=q*B;for(let W=0;W<be;W++){let K=le[W];we(K[2]+z,K[1]+z,K[0]+z)}B=h+g*2,z=q*B;for(let W=0;W<be;W++){let K=le[W];we(K[0]+z,K[1]+z,K[2]+z)}}else{for(let B=0;B<be;B++){let z=le[B];we(z[2],z[1],z[0])}for(let B=0;B<be;B++){let z=le[B];we(z[0]+q*h,z[1]+q*h,z[2]+q*h)}}n.addGroup(O,i.length/3-O,0)}function oe(){let O=i.length/3,B=0;Q(L,B),B+=L.length;for(let z=0,W=E.length;z<W;z++){let K=E[z];Q(K,B),B+=K.length}n.addGroup(O,i.length/3-O,1)}function Q(O,B){let z=O.length;for(;--z>=0;){let W=z,K=z-1;K<0&&(K=O.length-1);for(let X=0,$=h+g*2;X<$;X++){let fe=q*X,ve=q*(X+1),N=B+W+fe,R=B+K+fe,V=B+K+ve,Z=B+W+ve;Re(N,R,V,Z)}}}function me(O,B,z){c.push(O),c.push(B),c.push(z)}function we(O,B,z){Xe(O),Xe(B),Xe(z);let W=i.length/3,K=y.generateTopUV(n,i,W-3,W-2,W-1);I(K[0]),I(K[1]),I(K[2])}function Re(O,B,z,W){Xe(O),Xe(B),Xe(W),Xe(B),Xe(z),Xe(W);let K=i.length/3,X=y.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);I(X[0]),I(X[1]),I(X[3]),I(X[1]),I(X[2]),I(X[3])}function Xe(O){i.push(c[O*3+0]),i.push(c[O*3+1]),i.push(c[O*3+2])}function I(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return T1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new pu[i.type]().fromJSON(i)),new s(n,e.options)}},S1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ae(r,o),new ae(a,c),new ae(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-u),new ae(f,1-m),new ae(b,1-p)]:[new ae(a,1-c),new ae(h,1-u),new ae(d,1-m),new ae(g,1-p)]}};function T1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ia=class s extends ct{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new ae,d=new U,m=new U,b=new U,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(m)}for(let y=0;y<=t;y++){let M=n+y*h*i,_=Math.sin(M),S=Math.cos(M);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=A/(e.length-1),a.push(f.x,f.y);let T=c[3*A+0]*_,w=c[3*A+1],x=c[3*A+0]*S;l.push(T,w,x)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,S=_,A=_+e.length,T=_+e.length+1,w=_+1;r.push(S,A,w),r.push(T,w,A)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class s extends Ac{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ct=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let M=0;M<l;M++){let _=M*u-r;m.push(_,-y,0),b.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,_=y+l*(p+1),S=y+1+l*(p+1),A=y+1+l*p;d.push(M,_,A),d.push(_,S,A)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(b,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bs=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let y=[],M=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let A=S/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(A+_,1-M),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],_=h[p][y],S=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&d.push(M,_,A),(p!==n-1||c<Math.PI)&&d.push(_,S,A)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(b,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var it=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lc=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function A1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function E1(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Kp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends Hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=e,a=2*t-n;break;case uu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hu:o=e,c=2*n-t;break;case uu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-f*g+2*f*b-f*m,y=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*b+.5*m,_=d*g-d*b;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[l+S]+M*o[c+S]+_*o[u+S];return r}},Uc=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},kc=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(t,this.TimeBufferType),this.values=xc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&A1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[f+m]||b!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ds;var Vi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ls;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};ra.prototype.ValueTypeName="color";var bi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="number";var Nc=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Dt.slerpFlat(r,0,o,l-a,o,l,c);return r}},vi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ls;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="vector";var oa=class{constructor(e="",t=-1,n=[],i=Pp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(C1(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=E1(c);c=Jd(c,1,h),l=Jd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,b){if(d.length!==0){let g=[],p=[];Kp(d,g,p,m),g.length!==0&&b.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let b=0;b<f[m].morphTargets.length;b++)d[f[m].morphTargets[b]]=-1;for(let b in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let M=f[m];g.push(M.time),p.push(M.morphTarget===b?1:0)}i.push(new bi(".morphTargetInfluence["+b+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(yi,d+".position",f,"pos",i),n(vi,d+".quaternion",f,"rot",i),n(yi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function R1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return ra;case"quaternion":return vi;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function C1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R1(s.type);if(s.times===void 0){let t=[],n=[];Kp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Oc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dl=new Oc,li=class{constructor(e){this.manager=e!==void 0?e:Dl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},Wi=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:i});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Di[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,b=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:_})=>{if(M)p.close();else{b+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:d});for(let A=0,T=h.length;A<T;A++){let w=h[A];w.onProgress&&w.onProgress(S)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new bu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{mi.add(`file:${e}`,l);let h=Di[e];delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Di[e];if(h===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,zc=class extends li{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ur("img");function c(){h(),t&&t(this);let u=Ir.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),mi.remove(`image:${e}`);let f=Ir.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var aa=class extends li{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new vn,a=new Wi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:$n,o.wrapT=l.wrapT!==void 0?l.wrapT:$n,o.magFilter=l.magFilter!==void 0?l.magFilter:at,o.minFilter=l.minFilter!==void 0?l.minFilter:at,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ft),l.mipmapCount===1&&(o.minFilter=at),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},Hs=class extends li{constructor(e){super(e)}load(e,t,n,i){let r=new sn,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Vs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ca=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ru=new Ce,$d=new U,Qd=new U,la=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vu=class extends la{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gs=class extends Vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ep=new Ce,Eo=new U,ou=new U,yu=class extends la{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eo),ou.copy(n.position),ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ou),n.updateMatrixWorld(),i.makeTranslation(-Eo.x,-Eo.y,-Eo.z),ep.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ep,n.coordinateSystem,n.reversedDepth)}},Ws=class extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xi=class extends Oo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends la{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qs=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var au=new WeakMap,ha=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(au.has(o)===!0)i&&i(au.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),au.set(c,l),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wu="\\[\\]\\.:\\/",P1=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",I1="[^"+Wu.replace("\\.","")+"]",L1=/((?:WC+[\/:])*)/.source.replace("WC",Xu),D1=/(WCOD+)?/.source.replace("WCOD",I1),F1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),U1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),k1=new RegExp("^"+L1+D1+F1+U1+"$"),N1=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P1,"")}static parseTrackName(e){let t=k1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);N1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Mu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var ua=class extends us{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function qu(s,e,t,n){let i=O1(n);switch(t){case Du:return s*e;case ei:return s*e/i.components*i.byteLength;case tl:return s*e/i.components*i.byteLength;case Uu:return s*e*2/i.components*i.byteLength;case nl:return s*e*2/i.components*i.byteLength;case Fu:return s*e*3/i.components*i.byteLength;case qn:return s*e*4/i.components*i.byteLength;case il:return s*e*4/i.components*i.byteLength;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(s,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(s,8)*Math.max(e,8)/2;case cl:case ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case El:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pl:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O1(s){switch(s){case pn:case Cu:return{byteLength:1,components:1};case Zr:case Pu:case en:return{byteLength:2,components:1};case Qc:case el:return{byteLength:2,components:4};case Mi:case $c:case _n:return{byteLength:4,components:1};case Iu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function B1(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],b=u[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let b=u[d];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var H1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,G1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j1=`#ifdef USE_AOMAP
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
#endif`,Y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,zx=`struct PhysicalMaterial {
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
}`,Bx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`#ifdef USE_MORPHTARGETS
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
#endif`,ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tb=`float getShadowMask() {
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
}`,Ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,Pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Db=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fb=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#ifdef USE_TRANSMISSION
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`#include <common>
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
}`,jb=`#if DEPTH_PACKING == 3200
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
}`,Yb=`#define DISTANCE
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
}`,Kb=`#define DISTANCE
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,dv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:H1,alphahash_pars_fragment:V1,alphamap_fragment:G1,alphamap_pars_fragment:W1,alphatest_fragment:X1,alphatest_pars_fragment:q1,aomap_fragment:j1,aomap_pars_fragment:Y1,batching_pars_vertex:K1,batching_vertex:Z1,begin_vertex:J1,beginnormal_vertex:$1,bsdfs:Q1,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:hx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:fx,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:bx,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:_x,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Dx,envmap_vertex:wx,fog_vertex:Sx,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Ex,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ux,lights_phong_fragment:kx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Ox,lights_physical_pars_fragment:zx,lights_fragment_begin:Bx,lights_fragment_maps:Hx,lights_fragment_end:Vx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:jx,map_pars_fragment:Yx,map_particle_fragment:Kx,map_particle_pars_fragment:Zx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Qx,morphcolor_vertex:eb,morphnormal_vertex:tb,morphtarget_pars_vertex:nb,morphtarget_vertex:ib,normal_fragment_begin:sb,normal_fragment_maps:rb,normal_pars_fragment:ob,normal_pars_vertex:ab,normal_vertex:cb,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:hb,clearcoat_normal_fragment_maps:ub,clearcoat_pars_fragment:fb,iridescence_pars_fragment:db,opaque_fragment:pb,packing:mb,premultiplied_alpha_fragment:gb,project_vertex:xb,dithering_fragment:bb,dithering_pars_fragment:vb,roughnessmap_fragment:yb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:Mb,shadowmap_pars_vertex:wb,shadowmap_vertex:Sb,shadowmask_pars_fragment:Tb,skinbase_vertex:Ab,skinning_pars_vertex:Eb,skinning_vertex:Rb,skinnormal_vertex:Cb,specularmap_fragment:Pb,specularmap_pars_fragment:Ib,tonemapping_fragment:Lb,tonemapping_pars_fragment:Db,transmission_fragment:Fb,transmission_pars_fragment:Ub,uv_pars_fragment:kb,uv_pars_vertex:Nb,uv_vertex:Ob,worldpos_vertex:zb,background_vert:Bb,background_frag:Hb,backgroundCube_vert:Vb,backgroundCube_frag:Gb,cube_vert:Wb,cube_frag:Xb,depth_vert:qb,depth_frag:jb,distanceRGBA_vert:Yb,distanceRGBA_frag:Kb,equirect_vert:Zb,equirect_frag:Jb,linedashed_vert:$b,linedashed_frag:Qb,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:fv,meshtoon_frag:dv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:bv,sprite_frag:vv},Pe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},wi={basic:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Mn([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Mn([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Mn([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Mn([Pe.lights,Pe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};wi.physical={uniforms:Mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Fl={r:0,b:0,g:0},Js=new Wn,yv=new Ce;function _v(s,e,t,n,i,r,o){let a=new xe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function b(M){let _=!1,S=m(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===fa)?(h===void 0&&(h=new Ge(new dn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Zs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Js.copy(_.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Js)),h.material.toneMapped=dt.getTransfer(S.colorSpace)!==Tt,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ge(new Ct(2,2),new pt({name:"BackgroundMaterial",uniforms:Zs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Fl,Vu(s)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:b,addToRenderList:g,dispose:y}}function Mv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(v,E,P,C,D){let L=!1,k=u(C,P,E);r!==k&&(r=k,l(r.object)),L=d(v,C,P,D),L&&m(v,C,P,D),D!==null&&e.update(D,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,_(v,E,P,C),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,E,P){let C=P.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let L=D[E.id];L===void 0&&(L={},D[E.id]=L);let k=L[C];return k===void 0&&(k=f(c()),L[C]=k),k}function f(v){let E=[],P=[],C=[];for(let D=0;D<t;D++)E[D]=0,P[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:C,object:v,attributes:{},index:null}}function d(v,E,P,C){let D=r.attributes,L=E.attributes,k=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let se=D[H],he=L[H];if(he===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function m(v,E,P,C){let D={},L=E.attributes,k=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let se=L[H];se===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),D[H]=he,k++}r.attributes=D,r.attributesNum=k,r.index=C}function b(){let v=r.newAttributes;for(let E=0,P=v.length;E<P;E++)v[E]=0}function g(v){p(v,0)}function p(v,E){let P=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;P[v]=1,C[v]===0&&(s.enableVertexAttribArray(v),C[v]=1),D[v]!==E&&(s.vertexAttribDivisor(v,E),D[v]=E)}function y(){let v=r.newAttributes,E=r.enabledAttributes;for(let P=0,C=E.length;P<C;P++)E[P]!==v[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function M(v,E,P,C,D,L,k){k===!0?s.vertexAttribIPointer(v,E,P,D,L):s.vertexAttribPointer(v,E,P,C,D,L)}function _(v,E,P,C){b();let D=C.attributes,L=P.getAttributes(),k=E.defaultAttributeValues;for(let q in L){let H=L[q];if(H.location>=0){let ie=D[q];if(ie===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let se=ie.normalized,he=ie.itemSize,ue=e.get(ie);if(ue===void 0)continue;let le=ue.buffer,be=ue.type,Ee=ue.bytesPerElement,J=be===s.INT||be===s.UNSIGNED_INT||ie.gpuType===$c;if(ie.isInterleavedBufferAttribute){let oe=ie.data,Q=oe.stride,me=ie.offset;if(oe.isInstancedInterleavedBuffer){for(let we=0;we<H.locationSize;we++)p(H.location+we,oe.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<H.locationSize;we++)g(H.location+we);s.bindBuffer(s.ARRAY_BUFFER,le);for(let we=0;we<H.locationSize;we++)M(H.location+we,he/H.locationSize,be,se,Q*Ee,(me+he/H.locationSize*we)*Ee,J)}else{if(ie.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)p(H.location+oe,ie.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let oe=0;oe<H.locationSize;oe++)g(H.location+oe);s.bindBuffer(s.ARRAY_BUFFER,le);for(let oe=0;oe<H.locationSize;oe++)M(H.location+oe,he/H.locationSize,be,se,he*Ee,he/H.locationSize*oe*Ee,J)}}else if(k!==void 0){let se=k[q];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}y()}function S(){w();for(let v in n){let E=n[v];for(let P in E){let C=E[P];for(let D in C)h(C[D].object),delete C[D];delete E[P]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let P in E){let C=E[P];for(let D in C)h(C[D].object),delete C[D];delete E[P]}delete n[v.id]}function T(v){for(let E in n){let P=n[E];if(P[v.id]===void 0)continue;let C=P[v.id];for(let D in C)h(C[D].object),delete C[D];delete P[v.id]}}function w(){x(),o=!0,r!==i&&(r=i,l(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:x,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function wv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*f[b];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==qn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let w=T===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_n&&!w)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:A}}function Tv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Jn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,M=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,M,d);for(let S=0;S!==M;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=d+b*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==b;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Av(s){let e=new WeakMap;function t(o,a){return a===Yr?o.mapping=js:a===Zc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yr||a===Zc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zr(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var to=4,Zp=[.125,.215,.35,.446,.526,.582],er=20,ju=new Xi,Jp=new xe,Yu=null,Ku=0,Zu=0,Ju=!1,Qs=(1+Math.sqrt(5))/2,eo=1/Qs,$p=[new U(-Qs,eo,0),new U(Qs,eo,0),new U(-eo,0,Qs),new U(eo,0,Qs),new U(0,Qs,-eo),new U(0,Qs,eo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ev=new U,Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ev}=r;Yu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yu,Ku,Zu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:at,minFilter:at,generateMipmaps:!1,type:en,format:qn,colorSpace:nn,depthBuffer:!1},i=Qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Cv(r,e,t)}return i}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,ju)}_sceneToCubeUV(e,t,n,i,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jp),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let b=new gt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Ge(new dn,b),p=!1,y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,p=!0):(b.color.copy(Jp),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let S=this._cubeSize;Ul(i,_*S,M>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===js||e.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ul(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$p[(i-r-1)%$p.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let p=[],y=0;for(let T=0;T<er;++T){let w=T/b,x=Math.exp(-w*w/2);p.push(x),T===0?y+=x:T<g&&(y+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let _=this._sizeLods[i],S=3*_*(i>M-to?i-M+to:0),A=4*(this._cubeSize-_);Ul(t,S,A,3*_,2*_),c.setRenderTarget(t),c.render(u,ju)}};function Rv(s){let e=[],t=[],n=[],i=s,r=s-to+1+Zp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-to?c=Zp[o-s+to-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,b=3,g=2,p=1,y=new Float32Array(b*m*d),M=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,w=A>2?0:-1,x=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];y.set(x,b*m*A),M.set(f,g*m*A);let v=[A,A,A,A,A,A];_.set(v,p*m*A)}let S=new ct;S.setAttribute("position",new qt(y,b)),S.setAttribute("uv",new qt(M,g)),S.setAttribute("faceIndex",new qt(_,p)),e.push(S),i>to&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qp(s,e,t){let n=new Vt(s,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Cv(s,e,t){let n=new Float32Array(er),i=new U(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function em(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function tm(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function cf(){return`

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
	`}function Pv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Yr||c===Zc,h=c===js||c===Ys;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Nl(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Nl(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Iv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lv(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,b=0;if(d!==null){let y=d.array;b=d.version;for(let M=0,_=y.length;M<_;M+=3){let S=y[M+0],A=y[M+1],T=y[M+2];f.push(S,A,A,T,T,S)}}else if(m!==void 0){let y=m.array;b=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let S=M+0,A=M+1,T=M+2;f.push(S,A,A,T,T,S)}}else return;let g=new(Hu(f)?No:ks)(f,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dv(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*b[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Uv(s,e,t){let n=new WeakMap,i=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*u),T=new Uo(A,_,S,u);T.type=_n,T.needsUpdate=!0;let w=M*4;for(let v=0;v<u;v++){let E=g[v],P=p[v],C=y[v],D=_*S*4*v;for(let L=0;L<E.count;L++){let k=L*w;d===!0&&(i.fromBufferAttribute(E,L),A[D+k+0]=i.x,A[D+k+1]=i.y,A[D+k+2]=i.z,A[D+k+3]=0),m===!0&&(i.fromBufferAttribute(P,L),A[D+k+4]=i.x,A[D+k+5]=i.y,A[D+k+6]=i.z,A[D+k+7]=0),b===!0&&(i.fromBufferAttribute(C,L),A[D+k+8]=i.x,A[D+k+9]=i.y,A[D+k+10]=i.z,A[D+k+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ae(_,S)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function kv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ym=new sn,nm=new Os(1,1),_m=new Uo,Mm=new ci,wm=new zo,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function io(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=im[i];if(r===void 0&&(r=new Float32Array(i),im[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function on(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zl(s,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),on(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),on(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),on(t,e)}}function Hv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;am.set(n),s.uniformMatrix2fv(this.addr,!1,am),on(t,n)}}function Vv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;om.set(n),s.uniformMatrix3fv(this.addr,!1,om),on(t,n)}}function Gv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;rm.set(n),s.uniformMatrix4fv(this.addr,!1,rm),on(t,n)}}function Wv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),on(t,e)}}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),on(t,e)}}function jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),on(t,e)}}function Yv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),on(t,e)}}function Zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),on(t,e)}}function Jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),on(t,e)}}function $v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nm.compareFunction=Ou,r=nm):r=ym,t.setTexture2D(e||r,i)}function Qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Mm,i)}function ey(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wm,i)}function ty(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_m,i)}function ny(s){switch(s){case 5126:return Nv;case 35664:return Ov;case 35665:return zv;case 35666:return Bv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return jv;case 5125:return Yv;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function iy(s,e){s.uniform1fv(this.addr,e)}function sy(s,e){let t=io(e,this.size,2);s.uniform2fv(this.addr,t)}function ry(s,e){let t=io(e,this.size,3);s.uniform3fv(this.addr,t)}function oy(s,e){let t=io(e,this.size,4);s.uniform4fv(this.addr,t)}function ay(s,e){let t=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cy(s,e){let t=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ly(s,e){let t=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function hy(s,e){s.uniform1iv(this.addr,e)}function uy(s,e){s.uniform2iv(this.addr,e)}function fy(s,e){s.uniform3iv(this.addr,e)}function dy(s,e){s.uniform4iv(this.addr,e)}function py(s,e){s.uniform1uiv(this.addr,e)}function my(s,e){s.uniform2uiv(this.addr,e)}function gy(s,e){s.uniform3uiv(this.addr,e)}function xy(s,e){s.uniform4uiv(this.addr,e)}function by(s,e,t){let n=this.cache,i=e.length,r=zl(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ym,r[o])}function vy(s,e,t){let n=this.cache,i=e.length,r=zl(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Mm,r[o])}function yy(s,e,t){let n=this.cache,i=e.length,r=zl(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||wm,r[o])}function _y(s,e,t){let n=this.cache,i=e.length,r=zl(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||_m,r[o])}function My(s){switch(s){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}},ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=My(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function cm(s,e){s.seq.push(e),s.map[e.id]=e}function wy(s,e,t){let n=s.name,i=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),o=$u.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){cm(t,l===void 0?new Qu(a,s,e):new ef(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new tf(a),cm(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);wy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function lm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Sy=37297,Ty=0;function Ay(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hm=new nt;function Ey(s){dt._getMatrix(hm,dt.workingColorSpace,s);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Do:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function um(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ay(s.getShaderSource(e),a)}else return r}function Ry(s,e){let t=Ey(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cy(s,e){let t;switch(e){case wp:t="Linear";break;case Sp:t="Reinhard";break;case Tp:t="Cineon";break;case Kc:t="ACESFilmic";break;case Ep:t="AgX";break;case Rp:t="Neutral";break;case Ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new U;function Py(){dt.getLuminanceCoefficients(kl);let s=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Ly(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ba(s){return s!==""}function fm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(s){return s.replace(Fy,ky)}var Uy=new Map;function ky(s,e){let t=st[e];if(t===void 0){let n=Uy.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nf(t)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(s){return s.replace(Ny,Oy)}function Oy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function zy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function By(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Ys:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hy(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ys&&(e="ENVMAP_MODE_REFRACTION"),e}function Vy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Eu:e="ENVMAP_BLENDING_MULTIPLY";break;case _p:e="ENVMAP_BLENDING_MIX";break;case Mp:e="ENVMAP_BLENDING_ADD";break}return e}function Gy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=zy(t),l=By(t),h=Hy(t),u=Vy(t),f=Gy(t),d=Iy(t),m=Ly(r),b=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ba).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(g=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?st.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),o=nf(o),o=fm(o,t),o=dm(o,t),a=nf(a),a=fm(a,t),a=dm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+g+o,_=y+p+a,S=lm(i,i.VERTEX_SHADER,M),A=lm(i,i.FRAGMENT_SHADER,_);i.attachShader(b,S),i.attachShader(b,A),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function T(E){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(b)||"",C=i.getShaderInfoLog(S)||"",D=i.getShaderInfoLog(A)||"",L=P.trim(),k=C.trim(),q=D.trim(),H=!0,ie=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,S,A);else{let se=um(i,S,"vertex"),he=um(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+se+`
`+he)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||q==="")&&(ie=!1);ie&&(E.diagnostics={runnable:H,programLog:L,vertexShader:{log:k,prefix:g},fragmentShader:{log:q,prefix:p}})}i.deleteShader(S),i.deleteShader(A),w=new no(i,b),x=Dy(i,b)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(b,Sy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ty++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=A,this}var Xy=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=Xy++,this.code=e,this.usedTimes=0}};function qy(s,e,t,n,i,r,o){let a=new ko,c=new sf,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,E,P,C){let D=P.fog,L=C.geometry,k=x.isMeshStandardMaterial?P.environment:null,q=(x.isMeshStandardMaterial?t:e).get(x.envMap||k),H=q&&q.mapping===fa?q.image.height:null,ie=m[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let se=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=se!==void 0?se.length:0,ue=0;L.morphAttributes.position!==void 0&&(ue=1),L.morphAttributes.normal!==void 0&&(ue=2),L.morphAttributes.color!==void 0&&(ue=3);let le,be,Ee,J;if(ie){let bt=wi[ie];le=bt.vertexShader,be=bt.fragmentShader}else le=x.vertexShader,be=x.fragmentShader,c.update(x),Ee=c.getVertexShaderID(x),J=c.getFragmentShaderID(x);let oe=s.getRenderTarget(),Q=s.state.buffers.depth.getReversed(),me=C.isInstancedMesh===!0,we=C.isBatchedMesh===!0,Re=!!x.map,Xe=!!x.matcap,I=!!q,O=!!x.aoMap,B=!!x.lightMap,z=!!x.bumpMap,W=!!x.normalMap,K=!!x.displacementMap,X=!!x.emissiveMap,$=!!x.metalnessMap,fe=!!x.roughnessMap,ve=x.anisotropy>0,N=x.clearcoat>0,R=x.dispersion>0,V=x.iridescence>0,Z=x.sheen>0,re=x.transmission>0,ne=ve&&!!x.anisotropyMap,Ue=N&&!!x.clearcoatMap,ge=N&&!!x.clearcoatNormalMap,Ae=N&&!!x.clearcoatRoughnessMap,Le=V&&!!x.iridescenceMap,de=V&&!!x.iridescenceThicknessMap,Te=Z&&!!x.sheenColorMap,We=Z&&!!x.sheenRoughnessMap,ze=!!x.specularMap,Me=!!x.specularColorMap,$e=!!x.specularIntensityMap,G=re&&!!x.transmissionMap,ye=re&&!!x.thicknessMap,Se=!!x.gradientMap,ke=!!x.alphaMap,pe=x.alphaTest>0,ce=!!x.alphaHash,Fe=!!x.extensions,Je=Yi;x.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Je=s.toneMapping);let Mt={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:be,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:we,batchingColor:we&&C._colorsTexture!==null,instancing:me,instancingColor:me&&C.instanceColor!==null,instancingMorph:me&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nn,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Xe,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:B,bumpMap:z,normalMap:W,displacementMap:f&&K,emissiveMap:X,normalMapObjectSpace:W&&x.normalMapType===Dp,normalMapTangentSpace:W&&x.normalMapType===Nu,metalnessMap:$,roughnessMap:fe,anisotropy:ve,anisotropyMap:ne,clearcoat:N,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ae,dispersion:R,iridescence:V,iridescenceMap:Le,iridescenceThicknessMap:de,sheen:Z,sheenColorMap:Te,sheenRoughnessMap:We,specularMap:ze,specularColorMap:Me,specularIntensityMap:$e,transmission:re,transmissionMap:G,thicknessMap:ye,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Ni&&x.alphaToCoverage===!1,alphaMap:ke,alphaTest:pe,alphaHash:ce,combine:x.combine,mapUv:Re&&b(x.map.channel),aoMapUv:O&&b(x.aoMap.channel),lightMapUv:B&&b(x.lightMap.channel),bumpMapUv:z&&b(x.bumpMap.channel),normalMapUv:W&&b(x.normalMap.channel),displacementMapUv:K&&b(x.displacementMap.channel),emissiveMapUv:X&&b(x.emissiveMap.channel),metalnessMapUv:$&&b(x.metalnessMap.channel),roughnessMapUv:fe&&b(x.roughnessMap.channel),anisotropyMapUv:ne&&b(x.anisotropyMap.channel),clearcoatMapUv:Ue&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&b(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:We&&b(x.sheenRoughnessMap.channel),specularMapUv:ze&&b(x.specularMap.channel),specularColorMapUv:Me&&b(x.specularColorMap.channel),specularIntensityMapUv:$e&&b(x.specularIntensityMap.channel),transmissionMapUv:G&&b(x.transmissionMap.channel),thicknessMapUv:ye&&b(x.thicknessMap.channel),alphaMapUv:ke&&b(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(W||ve),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Re||ke),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:X&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)v.push(E),v.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(y(v,x),M(v,x),v.push(s.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function y(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){let v=m[x.type],E;if(v){let P=wi[v];E=Ll.clone(P.uniforms)}else E=x.uniforms;return E}function S(x,v){let E;for(let P=0,C=h.length;P<C;P++){let D=h[P];if(D.cacheKey===v){E=D,++E.usedTimes;break}}return E===void 0&&(E=new Wy(s,v,x,r),h.push(E)),E}function A(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function T(x){c.remove(x)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:w}}function jy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function gm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,b,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function a(u,f,d,m,b,g){let p=o(u,f,d,m,b,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,b,g){let p=o(u,f,d,m,b,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Yy),n.length>1&&n.sort(f||gm),i.length>1&&i.sort(f||gm)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Ky(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new xm,s.set(n,[o])):i>=r.length?(o=new xm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new xe};break;case"SpotLight":t={position:new U,direction:new U,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function Jy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $y=0;function Qy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function e_(s){let e=new Zy,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Ce,o=new Ce;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,m=0,b=0,g=0,p=0,y=0,M=0,_=0,S=0,A=0,T=0;l.sort(Qy);for(let x=0,v=l.length;x<v;x++){let E=l[x],P=E.color,C=E.intensity,D=E.distance,L=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*C,u+=P.g*C,f+=P.b*C;else if(E.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(E.sh.coefficients[k],C);T++}else if(E.isDirectionalLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,H=t.get(E);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=E.shadow.matrix,y++}n.directional[d]=k,d++}else if(E.isSpotLight){let k=e.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(P).multiplyScalar(C),k.distance=D,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[b]=k;let q=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,q.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[b]=q.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=L,_++}b++}else if(E.isRectAreaLight){let k=e.get(E);k.color.copy(P).multiplyScalar(C),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=k,g++}else if(E.isPointLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let q=E.shadow,H=t.get(E);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=k,m++}else if(E.isHemisphereLight){let k=e.get(E);k.skyColor.copy(E.color).multiplyScalar(C),k.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=k,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==b||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==M||w.numSpotShadows!==_||w.numSpotMaps!==S||w.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,w.directionalLength=d,w.pointLength=m,w.spotLength=b,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=M,w.numSpotShadows=_,w.numSpotMaps=S,w.numLightProbes=T,n.version=$y++)}function c(l,h){let u=0,f=0,d=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function bm(s){let e=new e_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new bm(s),e.set(i,[a])):r>=o.length?(a=new bm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(s,e,t){let n=new Gr,i=new ae,r=new ae,o=new Ve,a=new Lc({depthPacking:Lp}),c=new Dc,l={},h=t.maxTextureSize,u={[Gn]:Qt,[Qt]:Gn,[wt]:wt},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(A,T,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let x=s.getRenderTarget(),v=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=p!==_i&&this.type===_i,D=p===_i&&this.type!==_i;for(let L=0,k=A.length;L<k;L++){let q=A[L],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ie=H.getFrameExtents();if(i.multiply(ie),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,H.mapSize.y=r.y)),H.map===null||C===!0||D===!0){let he=this.type!==_i?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new Vt(i.x,i.y,he),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let se=H.getViewportCount();for(let he=0;he<se;he++){let ue=H.getViewport(he);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),P.viewport(o),H.updateMatrices(q,he),n=H.getFrustum(),_(T,w,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===_i&&y(H,w),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(x,v,E)};function y(A,T){let w=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Vt(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,w,f,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,w,d,b,null)}function M(A,T,w,x){let v=null,E=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)v=E;else if(v=w.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=v.uuid,C=T.uuid,D=l[P];D===void 0&&(D={},l[P]=D);let L=D[C];L===void 0&&(L=v.clone(),D[C]=L,T.addEventListener("dispose",S)),v=L}if(v.visible=T.visible,v.wireframe=T.wireframe,x===_i?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=s.properties.get(v);P.light=w}return v}function _(A,T,w,x,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===_i)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let C=e.update(A),D=A.material;if(Array.isArray(D)){let L=C.groups;for(let k=0,q=L.length;k<q;k++){let H=L[k],ie=D[H.materialIndex];if(ie&&ie.visible){let se=M(A,ie,x,v);A.onBeforeShadow(s,A,T,w,C,se,H),s.renderBufferDirect(w,null,C,se,A,H),A.onAfterShadow(s,A,T,w,C,se,H)}}}else if(D.visible){let L=M(A,D,x,v);A.onBeforeShadow(s,A,T,w,C,L,null),s.renderBufferDirect(w,null,C,L,A,null),A.onAfterShadow(s,A,T,w,C,L,null)}}let P=A.children;for(let C=0,D=P.length;C<D;C++)_(P[C],T,w,x,v)}function S(A){A.target.removeEventListener("dispose",S);for(let w in l){let x=l[w],v=A.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var r_={[Vc]:Gc,[Wc]:jc,[Xc]:Yc,[Is]:qc,[Gc]:Vc,[jc]:Wc,[Yc]:Xc,[qc]:Is};function o_(s,e){function t(){let G=!1,ye=new Ve,Se=null,ke=new Ve(0,0,0,0);return{setMask:function(pe){Se!==pe&&!G&&(s.colorMask(pe,pe,pe,pe),Se=pe)},setLocked:function(pe){G=pe},setClear:function(pe,ce,Fe,Je,Mt){Mt===!0&&(pe*=Je,ce*=Je,Fe*=Je),ye.set(pe,ce,Fe,Je),ke.equals(ye)===!1&&(s.clearColor(pe,ce,Fe,Je),ke.copy(ye))},reset:function(){G=!1,Se=null,ke.set(-1,0,0,0)}}}function n(){let G=!1,ye=!1,Se=null,ke=null,pe=null;return{setReversed:function(ce){if(ye!==ce){let Fe=e.get("EXT_clip_control");ce?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ye=ce;let Je=pe;pe=null,this.setClear(Je)}},getReversed:function(){return ye},setTest:function(ce){ce?oe(s.DEPTH_TEST):Q(s.DEPTH_TEST)},setMask:function(ce){Se!==ce&&!G&&(s.depthMask(ce),Se=ce)},setFunc:function(ce){if(ye&&(ce=r_[ce]),ke!==ce){switch(ce){case Vc:s.depthFunc(s.NEVER);break;case Gc:s.depthFunc(s.ALWAYS);break;case Wc:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case Xc:s.depthFunc(s.EQUAL);break;case qc:s.depthFunc(s.GEQUAL);break;case jc:s.depthFunc(s.GREATER);break;case Yc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ke=ce}},setLocked:function(ce){G=ce},setClear:function(ce){pe!==ce&&(ye&&(ce=1-ce),s.clearDepth(ce),pe=ce)},reset:function(){G=!1,Se=null,ke=null,pe=null,ye=!1}}}function i(){let G=!1,ye=null,Se=null,ke=null,pe=null,ce=null,Fe=null,Je=null,Mt=null;return{setTest:function(bt){G||(bt?oe(s.STENCIL_TEST):Q(s.STENCIL_TEST))},setMask:function(bt){ye!==bt&&!G&&(s.stencilMask(bt),ye=bt)},setFunc:function(bt,kn,jn){(Se!==bt||ke!==kn||pe!==jn)&&(s.stencilFunc(bt,kn,jn),Se=bt,ke=kn,pe=jn)},setOp:function(bt,kn,jn){(ce!==bt||Fe!==kn||Je!==jn)&&(s.stencilOp(bt,kn,jn),ce=bt,Fe=kn,Je=jn)},setLocked:function(bt){G=bt},setClear:function(bt){Mt!==bt&&(s.clearStencil(bt),Mt=bt)},reset:function(){G=!1,ye=null,Se=null,ke=null,pe=null,ce=null,Fe=null,Je=null,Mt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,b=!1,g=null,p=null,y=null,M=null,_=null,S=null,A=null,T=new xe(0,0,0),w=0,x=!1,v=null,E=null,P=null,C=null,D=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=q>=2);let ie=null,se={},he=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),le=new Ve().fromArray(he),be=new Ve().fromArray(ue);function Ee(G,ye,Se,ke){let pe=new Uint8Array(4),ce=s.createTexture();s.bindTexture(G,ce),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Se;Fe++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(ye+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ce}let J={};J[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(Is),z(!1),W(wu),oe(s.CULL_FACE),O(ji);function oe(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function Q(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function me(G,ye){return u[G]!==ye?(s.bindFramebuffer(G,ye),u[G]=ye,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ye),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function we(G,ye){let Se=d,ke=!1;if(G){Se=f.get(ye),Se===void 0&&(Se=[],f.set(ye,Se));let pe=G.textures;if(Se.length!==pe.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Fe=pe.length;ce<Fe;ce++)Se[ce]=s.COLOR_ATTACHMENT0+ce;Se.length=pe.length,ke=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,ke=!0);ke&&s.drawBuffers(Se)}function Re(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let Xe={[ls]:s.FUNC_ADD,[sp]:s.FUNC_SUBTRACT,[rp]:s.FUNC_REVERSE_SUBTRACT};Xe[op]=s.MIN,Xe[ap]=s.MAX;let I={[cp]:s.ZERO,[lp]:s.ONE,[hp]:s.SRC_COLOR,[vc]:s.SRC_ALPHA,[gp]:s.SRC_ALPHA_SATURATE,[pp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[up]:s.ONE_MINUS_SRC_COLOR,[yc]:s.ONE_MINUS_SRC_ALPHA,[mp]:s.ONE_MINUS_DST_COLOR,[dp]:s.ONE_MINUS_DST_ALPHA,[xp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[vp]:s.CONSTANT_ALPHA,[yp]:s.ONE_MINUS_CONSTANT_ALPHA};function O(G,ye,Se,ke,pe,ce,Fe,Je,Mt,bt){if(G===ji){b===!0&&(Q(s.BLEND),b=!1);return}if(b===!1&&(oe(s.BLEND),b=!0),G!==ip){if(G!==g||bt!==x){if((p!==ls||_!==ls)&&(s.blendEquation(s.FUNC_ADD),p=ls,_=ls),bt)switch(G){case Ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,M=null,S=null,A=null,T.set(0,0,0),w=0,g=G,x=bt}return}pe=pe||ye,ce=ce||Se,Fe=Fe||ke,(ye!==p||pe!==_)&&(s.blendEquationSeparate(Xe[ye],Xe[pe]),p=ye,_=pe),(Se!==y||ke!==M||ce!==S||Fe!==A)&&(s.blendFuncSeparate(I[Se],I[ke],I[ce],I[Fe]),y=Se,M=ke,S=ce,A=Fe),(Je.equals(T)===!1||Mt!==w)&&(s.blendColor(Je.r,Je.g,Je.b,Mt),T.copy(Je),w=Mt),g=G,x=!1}function B(G,ye){G.side===wt?Q(s.CULL_FACE):oe(s.CULL_FACE);let Se=G.side===Qt;ye&&(Se=!Se),z(Se),G.blending===Ni&&G.transparent===!1?O(ji):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ke=G.stencilWrite;a.setTest(ke),ke&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),X(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Q(s.SAMPLE_ALPHA_TO_COVERAGE)}function z(G){v!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),v=G)}function W(G){G!==tp?(oe(s.CULL_FACE),G!==E&&(G===wu?s.cullFace(s.BACK):G===np?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Q(s.CULL_FACE),E=G}function K(G){G!==P&&(k&&s.lineWidth(G),P=G)}function X(G,ye,Se){G?(oe(s.POLYGON_OFFSET_FILL),(C!==ye||D!==Se)&&(s.polygonOffset(ye,Se),C=ye,D=Se)):Q(s.POLYGON_OFFSET_FILL)}function $(G){G?oe(s.SCISSOR_TEST):Q(s.SCISSOR_TEST)}function fe(G){G===void 0&&(G=s.TEXTURE0+L-1),ie!==G&&(s.activeTexture(G),ie=G)}function ve(G,ye,Se){Se===void 0&&(ie===null?Se=s.TEXTURE0+L-1:Se=ie);let ke=se[Se];ke===void 0&&(ke={type:void 0,texture:void 0},se[Se]=ke),(ke.type!==G||ke.texture!==ye)&&(ie!==Se&&(s.activeTexture(Se),ie=Se),s.bindTexture(G,ye||J[G]),ke.type=G,ke.texture=ye)}function N(){let G=se[ie];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(G){le.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),le.copy(G))}function We(G){be.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),be.copy(G))}function ze(G,ye){let Se=l.get(ye);Se===void 0&&(Se=new WeakMap,l.set(ye,Se));let ke=Se.get(G);ke===void 0&&(ke=s.getUniformBlockIndex(ye,G.name),Se.set(G,ke))}function Me(G,ye){let ke=l.get(ye).get(G);c.get(ye)!==ke&&(s.uniformBlockBinding(ye,ke,G.__bindingPointIndex),c.set(ye,ke))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,se={},u={},f=new WeakMap,d=[],m=null,b=!1,g=null,p=null,y=null,M=null,_=null,S=null,A=null,T=new xe(0,0,0),w=0,x=!1,v=null,E=null,P=null,C=null,D=null,le.set(0,0,s.canvas.width,s.canvas.height),be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Q,bindFramebuffer:me,drawBuffers:we,useProgram:Re,setBlending:O,setMaterial:B,setFlipSided:z,setCullFace:W,setLineWidth:K,setPolygonOffset:X,setScissorTest:$,activeTexture:fe,bindTexture:ve,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:V,texImage2D:Le,texImage3D:de,updateUBOMapping:ze,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Te,viewport:We,reset:$e}}function a_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return d?new OffscreenCanvas(N,R):Ur("canvas")}function b(N,R,V){let Z=1,re=ve(N);if((re.width>V||re.height>V)&&(Z=V/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(Z*re.width),Ue=Math.floor(Z*re.height);u===void 0&&(u=m(ne,Ue));let ge=R?m(ne,Ue):u;return ge.width=ne,ge.height=Ue,ge.getContext("2d").drawImage(N,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+Ue+")."),ge}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(N,R,V,Z,re=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=R;if(R===s.RED&&(V===s.FLOAT&&(ne=s.R32F),V===s.HALF_FLOAT&&(ne=s.R16F),V===s.UNSIGNED_BYTE&&(ne=s.R8)),R===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.R8UI),V===s.UNSIGNED_SHORT&&(ne=s.R16UI),V===s.UNSIGNED_INT&&(ne=s.R32UI),V===s.BYTE&&(ne=s.R8I),V===s.SHORT&&(ne=s.R16I),V===s.INT&&(ne=s.R32I)),R===s.RG&&(V===s.FLOAT&&(ne=s.RG32F),V===s.HALF_FLOAT&&(ne=s.RG16F),V===s.UNSIGNED_BYTE&&(ne=s.RG8)),R===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RG8UI),V===s.UNSIGNED_SHORT&&(ne=s.RG16UI),V===s.UNSIGNED_INT&&(ne=s.RG32UI),V===s.BYTE&&(ne=s.RG8I),V===s.SHORT&&(ne=s.RG16I),V===s.INT&&(ne=s.RG32I)),R===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),V===s.UNSIGNED_INT&&(ne=s.RGB32UI),V===s.BYTE&&(ne=s.RGB8I),V===s.SHORT&&(ne=s.RGB16I),V===s.INT&&(ne=s.RGB32I)),R===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),V===s.UNSIGNED_INT&&(ne=s.RGBA32UI),V===s.BYTE&&(ne=s.RGBA8I),V===s.SHORT&&(ne=s.RGBA16I),V===s.INT&&(ne=s.RGBA32I)),R===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),R===s.RGBA){let Ue=re?Do:dt.getTransfer(Z);V===s.FLOAT&&(ne=s.RGBA32F),V===s.HALF_FLOAT&&(ne=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ne=Ue===Tt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(N,R){let V;return N?R===null||R===Mi||R===Jr?V=s.DEPTH24_STENCIL8:R===_n?V=s.DEPTH32F_STENCIL8:R===Zr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mi||R===Jr?V=s.DEPTH_COMPONENT24:R===_n?V=s.DEPTH_COMPONENT32F:R===Zr&&(V=s.DEPTH_COMPONENT16),V}function S(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==$t&&N.minFilter!==at?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function A(N){let R=N.target;R.removeEventListener("dispose",A),w(R),R.isVideoTexture&&h.delete(R)}function T(N){let R=N.target;R.removeEventListener("dispose",T),v(R)}function w(N){let R=n.get(N);if(R.__webglInit===void 0)return;let V=N.source,Z=f.get(V);if(Z){let re=Z[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&x(N),Object.keys(Z).length===0&&f.delete(V)}n.remove(N)}function x(N){let R=n.get(N);s.deleteTexture(R.__webglTexture);let V=N.source,Z=f.get(V);delete Z[R.__cacheKey],o.memory.textures--}function v(N){let R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let re=0;re<R.__webglFramebuffer[Z].length;re++)s.deleteFramebuffer(R.__webglFramebuffer[Z][re]);else s.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)s.deleteFramebuffer(R.__webglFramebuffer[Z]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=N.textures;for(let Z=0,re=V.length;Z<re;Z++){let ne=n.get(V[Z]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(N)}let E=0;function P(){E=0}function C(){let N=E;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),E+=1,N}function D(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function L(N,R){let V=n.get(N);if(N.isVideoTexture&&$(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let Z=N.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,N,R);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+R)}function k(N,R){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){J(V,N,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+R)}function q(N,R){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){J(V,N,R);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+R)}function H(N,R){let V=n.get(N);if(N.version>0&&V.__version!==N.version){oe(V,N,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+R)}let ie={[un]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Dr]:s.MIRRORED_REPEAT},se={[$t]:s.NEAREST,[Jc]:s.NEAREST_MIPMAP_NEAREST,[Ks]:s.NEAREST_MIPMAP_LINEAR,[at]:s.LINEAR,[Kr]:s.LINEAR_MIPMAP_NEAREST,[Ft]:s.LINEAR_MIPMAP_LINEAR},he={[Fp]:s.NEVER,[Bp]:s.ALWAYS,[Up]:s.LESS,[Ou]:s.LEQUAL,[kp]:s.EQUAL,[zp]:s.GEQUAL,[Np]:s.GREATER,[Op]:s.NOTEQUAL};function ue(N,R){if(R.type===_n&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===at||R.magFilter===Kr||R.magFilter===Ks||R.magFilter===Ft||R.minFilter===at||R.minFilter===Kr||R.minFilter===Ks||R.minFilter===Ft)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ie[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ie[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ie[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,se[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,se[R.minFilter]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,he[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===$t||R.minFilter!==Ks&&R.minFilter!==Ft||R.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function le(N,R){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A));let Z=R.source,re=f.get(Z);re===void 0&&(re={},f.set(Z,re));let ne=D(R);if(ne!==N.__cacheKey){re[ne]===void 0&&(re[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[ne].usedTimes++;let Ue=re[N.__cacheKey];Ue!==void 0&&(re[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&x(R)),N.__cacheKey=ne,N.__webglTexture=re[ne].texture}return V}function be(N,R,V){return Math.floor(Math.floor(N/V)/R)}function Ee(N,R,V,Z){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,V,Z,R.data);else{ne.sort((de,Te)=>de.start-Te.start);let Ue=0;for(let de=1;de<ne.length;de++){let Te=ne[Ue],We=ne[de],ze=Te.start+Te.count,Me=be(We.start,R.width,4),$e=be(Te.start,R.width,4);We.start<=ze+1&&Me===$e&&be(We.start+We.count-1,R.width,4)===Me?Te.count=Math.max(Te.count,We.start+We.count-Te.start):(++Ue,ne[Ue]=We)}ne.length=Ue+1;let ge=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),Le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let de=0,Te=ne.length;de<Te;de++){let We=ne[de],ze=Math.floor(We.start/4),Me=Math.ceil(We.count/4),$e=ze%R.width,G=Math.floor(ze/R.width),ye=Me,Se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,$e,G,ye,Se,V,Z,R.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ge),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function J(N,R,V){let Z=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=s.TEXTURE_3D);let re=le(N,R),ne=R.source;t.bindTexture(Z,N.__webglTexture,s.TEXTURE0+V);let Ue=n.get(ne);if(ne.version!==Ue.__version||re===!0){t.activeTexture(s.TEXTURE0+V);let ge=dt.getPrimaries(dt.workingColorSpace),Ae=R.colorSpace===Ki?null:dt.getPrimaries(R.colorSpace),Le=R.colorSpace===Ki||ge===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let de=b(R.image,!1,i.maxTextureSize);de=fe(R,de);let Te=r.convert(R.format,R.colorSpace),We=r.convert(R.type),ze=M(R.internalFormat,Te,We,R.colorSpace,R.isVideoTexture);ue(Z,R);let Me,$e=R.mipmaps,G=R.isVideoTexture!==!0,ye=Ue.__version===void 0||re===!0,Se=ne.dataReady,ke=S(R,de);if(R.isDepthTexture)ze=_(R.format===$r,R.type),ye&&(G?t.texStorage2D(s.TEXTURE_2D,1,ze,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,ze,de.width,de.height,0,Te,We,null));else if(R.isDataTexture)if($e.length>0){G&&ye&&t.texStorage2D(s.TEXTURE_2D,ke,ze,$e[0].width,$e[0].height);for(let pe=0,ce=$e.length;pe<ce;pe++)Me=$e[pe],G?Se&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Me.width,Me.height,Te,We,Me.data):t.texImage2D(s.TEXTURE_2D,pe,ze,Me.width,Me.height,0,Te,We,Me.data);R.generateMipmaps=!1}else G?(ye&&t.texStorage2D(s.TEXTURE_2D,ke,ze,de.width,de.height),Se&&Ee(R,de,Te,We)):t.texImage2D(s.TEXTURE_2D,0,ze,de.width,de.height,0,Te,We,de.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){G&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,ze,$e[0].width,$e[0].height,de.depth);for(let pe=0,ce=$e.length;pe<ce;pe++)if(Me=$e[pe],R.format!==qn)if(Te!==null)if(G){if(Se)if(R.layerUpdates.size>0){let Fe=qu(Me.width,Me.height,R.format,R.type);for(let Je of R.layerUpdates){let Mt=Me.data.subarray(Je*Fe/Me.data.BYTES_PER_ELEMENT,(Je+1)*Fe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Je,Me.width,Me.height,1,Te,Mt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,de.depth,Te,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,ze,Me.width,Me.height,de.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,Me.width,Me.height,de.depth,Te,We,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,ze,Me.width,Me.height,de.depth,0,Te,We,Me.data)}else{G&&ye&&t.texStorage2D(s.TEXTURE_2D,ke,ze,$e[0].width,$e[0].height);for(let pe=0,ce=$e.length;pe<ce;pe++)Me=$e[pe],R.format!==qn?Te!==null?G?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,Me.width,Me.height,Te,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,ze,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Me.width,Me.height,Te,We,Me.data):t.texImage2D(s.TEXTURE_2D,pe,ze,Me.width,Me.height,0,Te,We,Me.data)}else if(R.isDataArrayTexture)if(G){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,ze,de.width,de.height,de.depth),Se)if(R.layerUpdates.size>0){let pe=qu(de.width,de.height,R.format,R.type);for(let ce of R.layerUpdates){let Fe=de.data.subarray(ce*pe/de.data.BYTES_PER_ELEMENT,(ce+1)*pe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,Te,We,Fe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,We,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,de.width,de.height,de.depth,0,Te,We,de.data);else if(R.isData3DTexture)G?(ye&&t.texStorage3D(s.TEXTURE_3D,ke,ze,de.width,de.height,de.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,We,de.data)):t.texImage3D(s.TEXTURE_3D,0,ze,de.width,de.height,de.depth,0,Te,We,de.data);else if(R.isFramebufferTexture){if(ye)if(G)t.texStorage2D(s.TEXTURE_2D,ke,ze,de.width,de.height);else{let pe=de.width,ce=de.height;for(let Fe=0;Fe<ke;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,ze,pe,ce,0,Te,We,null),pe>>=1,ce>>=1}}else if($e.length>0){if(G&&ye){let pe=ve($e[0]);t.texStorage2D(s.TEXTURE_2D,ke,ze,pe.width,pe.height)}for(let pe=0,ce=$e.length;pe<ce;pe++)Me=$e[pe],G?Se&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Te,We,Me):t.texImage2D(s.TEXTURE_2D,pe,ze,Te,We,Me);R.generateMipmaps=!1}else if(G){if(ye){let pe=ve(de);t.texStorage2D(s.TEXTURE_2D,ke,ze,pe.width,pe.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,We,de)}else t.texImage2D(s.TEXTURE_2D,0,ze,Te,We,de);g(R)&&p(Z),Ue.__version=ne.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function oe(N,R,V){if(R.image.length!==6)return;let Z=le(N,R),re=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+V);let ne=n.get(re);if(re.version!==ne.__version||Z===!0){t.activeTexture(s.TEXTURE0+V);let Ue=dt.getPrimaries(dt.workingColorSpace),ge=R.colorSpace===Ki?null:dt.getPrimaries(R.colorSpace),Ae=R.colorSpace===Ki||Ue===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,de=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let ce=0;ce<6;ce++)!Le&&!de?Te[ce]=b(R.image[ce],!0,i.maxCubemapSize):Te[ce]=de?R.image[ce].image:R.image[ce],Te[ce]=fe(R,Te[ce]);let We=Te[0],ze=r.convert(R.format,R.colorSpace),Me=r.convert(R.type),$e=M(R.internalFormat,ze,Me,R.colorSpace),G=R.isVideoTexture!==!0,ye=ne.__version===void 0||Z===!0,Se=re.dataReady,ke=S(R,We);ue(s.TEXTURE_CUBE_MAP,R);let pe;if(Le){G&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,$e,We.width,We.height);for(let ce=0;ce<6;ce++){pe=Te[ce].mipmaps;for(let Fe=0;Fe<pe.length;Fe++){let Je=pe[Fe];R.format!==qn?ze!==null?G?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,0,0,Je.width,Je.height,ze,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,$e,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,0,0,Je.width,Je.height,ze,Me,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe,$e,Je.width,Je.height,0,ze,Me,Je.data)}}}else{if(pe=R.mipmaps,G&&ye){pe.length>0&&ke++;let ce=ve(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,$e,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te[ce].width,Te[ce].height,ze,Me,Te[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Te[ce].width,Te[ce].height,0,ze,Me,Te[ce].data);for(let Fe=0;Fe<pe.length;Fe++){let Mt=pe[Fe].image[ce].image;G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,0,0,Mt.width,Mt.height,ze,Me,Mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,$e,Mt.width,Mt.height,0,ze,Me,Mt.data)}}else{G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze,Me,Te[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,ze,Me,Te[ce]);for(let Fe=0;Fe<pe.length;Fe++){let Je=pe[Fe];G?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,0,0,ze,Me,Je.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe+1,$e,ze,Me,Je.image[ce])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),ne.__version=re.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Q(N,R,V,Z,re,ne){let Ue=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Ae=M(V.internalFormat,Ue,ge,V.colorSpace),Le=n.get(R),de=n.get(V);if(de.__renderTarget=R,!Le.__hasExternalTextures){let Te=Math.max(1,R.width>>ne),We=Math.max(1,R.height>>ne);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Ae,Te,We,R.depth,0,Ue,ge,null):t.texImage2D(re,ne,Ae,Te,We,0,Ue,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),X(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,re,de.__webglTexture,0,K(R)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,re,de.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(N,R,V){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){let Z=R.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,ne=_(R.stencilBuffer,re),Ue=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=K(R);X(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,ne,R.width,R.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,ne,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ne,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,N)}else{let Z=R.textures;for(let re=0;re<Z.length;re++){let ne=Z[re],Ue=r.convert(ne.format,ne.colorSpace),ge=r.convert(ne.type),Ae=M(ne.internalFormat,Ue,ge,ne.colorSpace),Le=K(R);V&&X(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Ae,R.width,R.height):X(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,Ae,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),L(R.depthTexture,0);let re=Z.__webglTexture,ne=K(R);if(R.depthTexture.format===Fr)X(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(R.depthTexture.format===$r)X(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Re(N){let R=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let Z=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=Z}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=N.texture.mipmaps;Z&&Z.length>0?we(R.__webglFramebuffer[0],N):we(R.__webglFramebuffer,N)}else if(V){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=s.createRenderbuffer(),me(R.__webglDepthbuffer[Z],N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ne)}}else{let Z=N.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),me(R.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ne)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(N,R,V){let Z=n.get(N);R!==void 0&&Q(Z.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Re(N)}function I(N){let R=N.texture,V=n.get(N),Z=n.get(R);N.addEventListener("dispose",T);let re=N.textures,ne=N.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=R.version,o.memory.textures++),ne){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)V.__webglFramebuffer[ge][Ae]=s.createFramebuffer()}else V.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)V.__webglFramebuffer[ge]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let ge=0,Ae=re.length;ge<Ae;ge++){let Le=n.get(re[ge]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&X(N)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<re.length;ge++){let Ae=re[ge];V.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let Le=r.convert(Ae.format,Ae.colorSpace),de=r.convert(Ae.type),Te=M(Ae.internalFormat,Le,de,Ae.colorSpace,N.isXRRenderTarget===!0),We=K(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Te,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),me(V.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),ue(s.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)Q(V.__webglFramebuffer[ge][Ae],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ae);else Q(V.__webglFramebuffer[ge],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Ae=re.length;ge<Ae;ge++){let Le=re[ge],de=n.get(Le),Te=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,de.__webglTexture),ue(Te,Le),Q(V.__webglFramebuffer,N,Le,s.COLOR_ATTACHMENT0+ge,Te,0),g(Le)&&p(Te)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,Z.__webglTexture),ue(ge,R),R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)Q(V.__webglFramebuffer[Ae],N,R,s.COLOR_ATTACHMENT0,ge,Ae);else Q(V.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,ge,0);g(R)&&p(ge),t.unbindTexture()}N.depthBuffer&&Re(N)}function O(N){let R=N.textures;for(let V=0,Z=R.length;V<Z;V++){let re=R[V];if(g(re)){let ne=y(N),Ue=n.get(re).__webglTexture;t.bindTexture(ne,Ue),p(ne),t.unbindTexture()}}}let B=[],z=[];function W(N){if(N.samples>0){if(X(N)===!1){let R=N.textures,V=N.width,Z=N.height,re=s.COLOR_BUFFER_BIT,ne=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(N),ge=R.length>1;if(ge)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ae=N.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let de=n.get(R[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,re,s.NEAREST),c===!0&&(B.length=0,z.length=0,B.push(s.COLOR_ATTACHMENT0+Le),N.depthBuffer&&N.resolveDepthBuffer===!1&&(B.push(ne),z.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let de=n.get(R[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function K(N){return Math.min(i.maxSamples,N.samples)}function X(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function fe(N,R){let V=N.colorSpace,Z=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==nn&&V!==Ki&&(dt.getTransfer(V)===Tt?(Z!==qn||re!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Xe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=X}function c_(s,e){function t(n,i=Ki){let r,o=dt.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===Qc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return s.BYTE;if(n===Pu)return s.SHORT;if(n===Zr)return s.UNSIGNED_SHORT;if(n===$c)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===en)return s.HALF_FLOAT;if(n===Du)return s.ALPHA;if(n===Fu)return s.RGB;if(n===qn)return s.RGBA;if(n===Fr)return s.DEPTH_COMPONENT;if(n===$r)return s.DEPTH_STENCIL;if(n===ei)return s.RED;if(n===tl)return s.RED_INTEGER;if(n===Uu)return s.RG;if(n===nl)return s.RG_INTEGER;if(n===il)return s.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===bl||n===vl||n===yl||n===_l||n===Ml||n===wl||n===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:l_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new of,p={},y=t.getContextAttributes(),M=null,_=null,S=[],A=[],T=new ae,w=null,x=new Ot;x.viewport=new Ve;let v=new Ot;v.viewport=new Ve;let E=[x,v],P=new Bc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=S[J];return oe===void 0&&(oe=new Br,S[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=S[J];return oe===void 0&&(oe=new Br,S[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=S[J];return oe===void 0&&(oe=new Br,S[J]=oe),oe.getHandSpace()};function L(J){let oe=A.indexOf(J.inputSource);if(oe===-1)return;let Q=S[oe];Q!==void 0&&(Q.update(J.inputSource,J.frame,l||o),Q.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",q);for(let J=0;J<S.length;J++){let oe=A[J];oe!==null&&(A[J]=null,S[J].disconnect(oe))}C=null,D=null,g.reset();for(let J in p)delete p[J];e.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",k),i.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,me=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=y.stencil?$r:Fr,me=y.stencil?Jr:Mi);let Re={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Vt(f.textureWidth,f.textureHeight,{format:qn,type:pn,depthTexture:new Os(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Vt(d.framebufferWidth,d.framebufferHeight,{format:qn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let oe=0;oe<J.removed.length;oe++){let Q=J.removed[oe],me=A.indexOf(Q);me>=0&&(A[me]=null,S[me].disconnect(Q))}for(let oe=0;oe<J.added.length;oe++){let Q=J.added[oe],me=A.indexOf(Q);if(me===-1){for(let Re=0;Re<S.length;Re++)if(Re>=A.length){A.push(Q),me=Re;break}else if(A[Re]===null){A[Re]=Q,me=Re;break}if(me===-1)break}let we=S[me];we&&we.connect(Q)}}let H=new U,ie=new U;function se(J,oe,Q){H.setFromMatrixPosition(oe.matrixWorld),ie.setFromMatrixPosition(Q.matrixWorld);let me=H.distanceTo(ie),we=oe.projectionMatrix.elements,Re=Q.projectionMatrix.elements,Xe=we[14]/(we[10]-1),I=we[14]/(we[10]+1),O=(we[9]+1)/we[5],B=(we[9]-1)/we[5],z=(we[8]-1)/we[0],W=(Re[8]+1)/Re[0],K=Xe*z,X=Xe*W,$=me/(-z+W),fe=$*-z;if(oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(fe),J.translateZ($),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ve=Xe+$,N=I+$,R=K-fe,V=X+(me-fe),Z=O*I/N*ve,re=B*I/N*ve;J.projectionMatrix.makePerspective(R,V,Z,re,ve,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function he(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let oe=J.near,Q=J.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),P.near=v.near=x.near=oe,P.far=v.far=x.far=Q,(C!==P.near||D!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,D=P.far),P.layers.mask=J.layers.mask|6,x.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let me=J.parent,we=P.cameras;he(P,me);for(let Re=0;Re<we.length;Re++)he(we[Re],me);we.length===2?se(P,x,v):P.projectionMatrix.copy(x.projectionMatrix),ue(J,P,me)};function ue(J,oe,Q){Q===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(Q.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let le=null;function be(J,oe){if(h=oe.getViewerPose(l||o),m=oe,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let me=!1;Q.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let I=0;I<Q.length;I++){let O=Q[I],B=null;if(d!==null)B=d.getViewport(O);else{let W=u.getViewSubImage(f,O);B=W.viewport,I===0&&(e.setRenderTargetTextures(_,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(_))}let z=E[I];z===void 0&&(z=new Ot,z.layers.enable(I),z.viewport=new Ve,E[I]=z),z.matrix.fromArray(O.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(O.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(B.x,B.y,B.width,B.height),I===0&&(P.matrix.copy(z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(z)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let I=u.getDepthInformation(Q[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(we&&we.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Q.length;I++){let O=Q[I].camera;if(O){let B=p[O];B||(B=new qo,p[O]=B);let z=u.getCameraImage(O);B.sourceTexture=z}}}}for(let Q=0;Q<S.length;Q++){let me=A[Q],we=S[Q];me!==null&&we!==void 0&&we.update(me,oe,l||o)}le&&le(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Ee=new vm;Ee.setAnimationLoop(be),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},$s=new Wn,u_=new Ce;function f_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,$s.copy(_),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler($s)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(y,S);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let M=u();y.__bindingPointIndex=M;let _=s.createBuffer(),S=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,T=_.length;A<T;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let x=0,v=w.length;x<v;x++){let E=w[x];if(d(E,A,x,S)===!0){let P=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],D=0;for(let L=0;L<C.length;L++){let k=C[L],q=b(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,P+D,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,D),D+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,M,_,S){let A=y.value,T=M+"_"+_;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let w=S[T];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return S[T]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function m(y){let M=y.uniforms,_=0,S=16;for(let T=0,w=M.length;T<w;T++){let x=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,E=x.length;v<E;v++){let P=x[v],C=Array.isArray(P.value)?P.value:[P.value];for(let D=0,L=C.length;D<L;D++){let k=C[D],q=b(k),H=_%S,ie=H%q.boundary,se=H+ie;_+=ie,se!==0&&S-se<q.storage&&(_+=S-se),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=q.storage}}}let A=_%S;return A>0&&(_+=S-A),y.__size=_,y.__cache={},this}function b(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){let M=y.target;M.removeEventListener("dispose",g);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ol=class{constructor(e={}){let{canvas:t=Hp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=lt;let A=0,T=0,w=null,x=-1,v=null,E=new Ve,P=new Ve,C=null,D=new xe(0),L=0,k=t.width,q=t.height,H=1,ie=null,se=null,he=new Ve(0,0,k,q),ue=new Ve(0,0,k,q),le=!1,be=new Gr,Ee=!1,J=!1,oe=new Ce,Q=new U,me=new Ve,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Xe(){return w===null?H:1}let I=n;function O(F,Y){return t.getContext(F,Y)}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){let Y="webgl2";if(I=O(Y,F),I===null)throw O(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let B,z,W,K,X,$,fe,ve,N,R,V,Z,re,ne,Ue,ge,Ae,Le,de,Te,We,ze,Me,$e;function G(){B=new Iv(I),B.init(),ze=new c_(I,B),z=new Sv(I,B,e,ze),W=new o_(I,B),z.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),K=new Fv(I),X=new jy,$=new a_(I,B,W,X,z,ze,K),fe=new Av(_),ve=new Pv(_),N=new B1(I),Me=new Mv(I,N),R=new Lv(I,N,K,Me),V=new kv(I,R,N,K),de=new Uv(I,z,$),ge=new Tv(X),Z=new qy(_,fe,ve,B,z,Me,ge),re=new f_(_,X),ne=new Ky,Ue=new t_(B),Le=new _v(_,fe,ve,W,V,d,c),Ae=new s_(_,V,z),$e=new d_(I,K,z,W),Te=new wv(I,B,K),We=new Dv(I,B,K),K.programs=Z.programs,_.capabilities=z,_.extensions=B,_.properties=X,_.renderLists=ne,_.shadowMap=Ae,_.state=W,_.info=K}G();let ye=new af(_,I);this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let F=B.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=B.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(F){F!==void 0&&(H=F,this.setSize(k,q,!1))},this.getSize=function(F){return F.set(k,q)},this.setSize=function(F,Y,ee=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=F,q=Y,t.width=Math.floor(F*H),t.height=Math.floor(Y*H),ee===!0&&(t.style.width=F+"px",t.style.height=Y+"px"),this.setViewport(0,0,F,Y)},this.getDrawingBufferSize=function(F){return F.set(k*H,q*H).floor()},this.setDrawingBufferSize=function(F,Y,ee){k=F,q=Y,H=ee,t.width=Math.floor(F*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,F,Y)},this.getCurrentViewport=function(F){return F.copy(E)},this.getViewport=function(F){return F.copy(he)},this.setViewport=function(F,Y,ee,te){F.isVector4?he.set(F.x,F.y,F.z,F.w):he.set(F,Y,ee,te),W.viewport(E.copy(he).multiplyScalar(H).round())},this.getScissor=function(F){return F.copy(ue)},this.setScissor=function(F,Y,ee,te){F.isVector4?ue.set(F.x,F.y,F.z,F.w):ue.set(F,Y,ee,te),W.scissor(P.copy(ue).multiplyScalar(H).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(F){W.setScissorTest(le=F)},this.setOpaqueSort=function(F){ie=F},this.setTransparentSort=function(F){se=F},this.getClearColor=function(F){return F.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(F=!0,Y=!0,ee=!0){let te=0;if(F){let j=!1;if(w!==null){let _e=w.texture.format;j=_e===il||_e===nl||_e===tl}if(j){let _e=w.texture.type,Ie=_e===pn||_e===Mi||_e===Zr||_e===Jr||_e===Qc||_e===el,He=Le.getClearColor(),Ne=Le.getClearAlpha(),Ze=He.r,Qe=He.g,qe=He.b;Ie?(m[0]=Ze,m[1]=Qe,m[2]=qe,m[3]=Ne,I.clearBufferuiv(I.COLOR,0,m)):(b[0]=Ze,b[1]=Qe,b[2]=qe,b[3]=Ne,I.clearBufferiv(I.COLOR,0,b))}else te|=I.COLOR_BUFFER_BIT}Y&&(te|=I.DEPTH_BUFFER_BIT),ee&&(te|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Le.dispose(),ne.dispose(),Ue.dispose(),X.dispose(),fe.dispose(),ve.dispose(),V.dispose(),Me.dispose(),$e.dispose(),Z.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",jn),ye.removeEventListener("sessionend",fo),Nn.stop()};function Se(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=K.autoReset,Y=Ae.enabled,ee=Ae.autoUpdate,te=Ae.needsUpdate,j=Ae.type;G(),K.autoReset=F,Ae.enabled=Y,Ae.autoUpdate=ee,Ae.needsUpdate=te,Ae.type=j}function pe(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ce(F){let Y=F.target;Y.removeEventListener("dispose",ce),Fe(Y)}function Fe(F){Je(F),X.remove(F)}function Je(F){let Y=X.get(F).programs;Y!==void 0&&(Y.forEach(function(ee){Z.releaseProgram(ee)}),F.isShaderMaterial&&Z.releaseShaderCache(F))}this.renderBufferDirect=function(F,Y,ee,te,j,_e){Y===null&&(Y=we);let Ie=j.isMesh&&j.matrixWorld.determinant()<0,He=yt(F,Y,ee,te,j);W.setMaterial(te,Ie);let Ne=ee.index,Ze=1;if(te.wireframe===!0){if(Ne=R.getWireframeAttribute(ee),Ne===void 0)return;Ze=2}let Qe=ee.drawRange,qe=ee.attributes.position,ft=Qe.start*Ze,Et=(Qe.start+Qe.count)*Ze;_e!==null&&(ft=Math.max(ft,_e.start*Ze),Et=Math.min(Et,(_e.start+_e.count)*Ze)),Ne!==null?(ft=Math.max(ft,0),Et=Math.min(Et,Ne.count)):qe!=null&&(ft=Math.max(ft,0),Et=Math.min(Et,qe.count));let Xt=Et-ft;if(Xt<0||Xt===1/0)return;Me.setup(j,te,He,ee,Ne);let kt,It=Te;if(Ne!==null&&(kt=N.get(Ne),It=We,It.setIndex(kt)),j.isMesh)te.wireframe===!0?(W.setLineWidth(te.wireframeLinewidth*Xe()),It.setMode(I.LINES)):It.setMode(I.TRIANGLES);else if(j.isLine){let Ke=te.linewidth;Ke===void 0&&(Ke=1),W.setLineWidth(Ke*Xe()),j.isLineSegments?It.setMode(I.LINES):j.isLineLoop?It.setMode(I.LINE_LOOP):It.setMode(I.LINE_STRIP)}else j.isPoints?It.setMode(I.POINTS):j.isSprite&&It.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))It.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ke=j._multiDrawStarts,zt=j._multiDrawCounts,_t=j._multiDrawCount,zn=Ne?N.get(Ne).bytesPerElement:1,dr=X.get(te).currentProgram.getUniforms();for(let Bn=0;Bn<_t;Bn++)dr.setValue(I,"_gl_DrawID",Bn),It.render(Ke[Bn]/zn,zt[Bn])}else if(j.isInstancedMesh)It.renderInstances(ft,Xt,j.count);else if(ee.isInstancedBufferGeometry){let Ke=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,zt=Math.min(ee.instanceCount,Ke);It.renderInstances(ft,Xt,zt)}else It.render(ft,Xt)};function Mt(F,Y,ee){F.transparent===!0&&F.side===wt&&F.forceSinglePass===!1?(F.side=Qt,F.needsUpdate=!0,Yt(F,Y,ee),F.side=Gn,F.needsUpdate=!0,Yt(F,Y,ee),F.side=wt):Yt(F,Y,ee)}this.compile=function(F,Y,ee=null){ee===null&&(ee=F),p=Ue.get(ee),p.init(Y),M.push(p),ee.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),F!==ee&&F.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let te=new Set;return F.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let He=_e[Ie];Mt(He,ee,j),te.add(He)}else Mt(_e,ee,j),te.add(_e)}),p=M.pop(),te},this.compileAsync=function(F,Y,ee=null){let te=this.compile(F,Y,ee);return new Promise(j=>{function _e(){if(te.forEach(function(Ie){X.get(Ie).currentProgram.isReady()&&te.delete(Ie)}),te.size===0){j(F);return}setTimeout(_e,10)}B.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let bt=null;function kn(F){bt&&bt(F)}function jn(){Nn.stop()}function fo(){Nn.start()}let Nn=new vm;Nn.setAnimationLoop(kn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(F){bt=F,ye.setAnimationLoop(F),F===null?Nn.stop():Nn.start()},ye.addEventListener("sessionstart",jn),ye.addEventListener("sessionend",fo),this.render=function(F,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,Y,w),p=Ue.get(F,M.length),p.init(Y),M.push(p),oe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),be.setFromProjectionMatrix(oe,ai,Y.reversedDepth),J=this.localClippingEnabled,Ee=ge.init(this.clippingPlanes,J),g=ne.get(F,y.length),g.init(),y.push(g),ye.enabled===!0&&ye.isPresenting===!0){let _e=_.xr.getDepthSensingMesh();_e!==null&&po(_e,Y,-1/0,_.sortObjects)}po(F,Y,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ie,se),Re=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Re&&Le.addToRenderList(g,F),this.info.render.frame++,Ee===!0&&ge.beginShadows();let ee=p.state.shadowsArray;Ae.render(ee,F,Y),Ee===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,j=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let _e=Y.cameras;if(j.length>0)for(let Ie=0,He=_e.length;Ie<He;Ie++){let Ne=_e[Ie];ur(te,j,F,Ne)}Re&&Le.render(F);for(let Ie=0,He=_e.length;Ie<He;Ie++){let Ne=_e[Ie];mo(g,F,Ne,Ne.viewport)}}else j.length>0&&ur(te,j,F,Y),Re&&Le.render(F),mo(g,F,Y);w!==null&&T===0&&($.updateMultisampleRenderTarget(w),$.updateRenderTargetMipmap(w)),F.isScene===!0&&F.onAfterRender(_,F,Y),Me.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],Ee===!0&&ge.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function po(F,Y,ee,te){if(F.visible===!1)return;if(F.layers.test(Y.layers)){if(F.isGroup)ee=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Y);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||be.intersectsSprite(F)){te&&me.setFromMatrixPosition(F.matrixWorld).applyMatrix4(oe);let Ie=V.update(F),He=F.material;He.visible&&g.push(F,Ie,He,ee,me.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||be.intersectsObject(F))){let Ie=V.update(F),He=F.material;if(te&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),me.copy(F.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),me.copy(Ie.boundingSphere.center)),me.applyMatrix4(F.matrixWorld).applyMatrix4(oe)),Array.isArray(He)){let Ne=Ie.groups;for(let Ze=0,Qe=Ne.length;Ze<Qe;Ze++){let qe=Ne[Ze],ft=He[qe.materialIndex];ft&&ft.visible&&g.push(F,Ie,ft,ee,me.z,qe)}}else He.visible&&g.push(F,Ie,He,ee,me.z,null)}}let _e=F.children;for(let Ie=0,He=_e.length;Ie<He;Ie++)po(_e[Ie],Y,ee,te)}function mo(F,Y,ee,te){let j=F.opaque,_e=F.transmissive,Ie=F.transparent;p.setupLightsView(ee),Ee===!0&&ge.setGlobalState(_.clippingPlanes,ee),te&&W.viewport(E.copy(te)),j.length>0&&Be(j,Y,ee),_e.length>0&&Be(_e,Y,ee),Ie.length>0&&Be(Ie,Y,ee),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function ur(F,Y,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Vt(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?en:pn,minFilter:Ft,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[te.id],Ie=te.viewport||E;_e.setSize(Ie.z*_.transmissionResolutionScale,Ie.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),Ne=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(_e),_.getClearColor(D),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Re&&Le.render(ee);let Qe=_.toneMapping;_.toneMapping=Yi;let qe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Ee===!0&&ge.setGlobalState(_.clippingPlanes,te),Be(F,ee,te),$.updateMultisampleRenderTarget(_e),$.updateRenderTargetMipmap(_e),B.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Et=0,Xt=Y.length;Et<Xt;Et++){let kt=Y[Et],It=kt.object,Ke=kt.geometry,zt=kt.material,_t=kt.group;if(zt.side===wt&&It.layers.test(te.layers)){let zn=zt.side;zt.side=Qt,zt.needsUpdate=!0,Nt(It,ee,te,Ke,zt,_t),zt.side=zn,zt.needsUpdate=!0,ft=!0}}ft===!0&&($.updateMultisampleRenderTarget(_e),$.updateRenderTargetMipmap(_e))}_.setRenderTarget(He,Ne,Ze),_.setClearColor(D,L),qe!==void 0&&(te.viewport=qe),_.toneMapping=Qe}function Be(F,Y,ee){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,_e=F.length;j<_e;j++){let Ie=F[j],He=Ie.object,Ne=Ie.geometry,Ze=Ie.group,Qe=Ie.material;Qe.allowOverride===!0&&te!==null&&(Qe=te),He.layers.test(ee.layers)&&Nt(He,Y,ee,Ne,Qe,Ze)}}function Nt(F,Y,ee,te,j,_e){F.onBeforeRender(_,Y,ee,te,j,_e),F.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),j.onBeforeRender(_,Y,ee,te,F,_e),j.transparent===!0&&j.side===wt&&j.forceSinglePass===!1?(j.side=Qt,j.needsUpdate=!0,_.renderBufferDirect(ee,Y,te,j,F,_e),j.side=Gn,j.needsUpdate=!0,_.renderBufferDirect(ee,Y,te,j,F,_e),j.side=wt):_.renderBufferDirect(ee,Y,te,j,F,_e),F.onAfterRender(_,Y,ee,te,j,_e)}function Yt(F,Y,ee){Y.isScene!==!0&&(Y=we);let te=X.get(F),j=p.state.lights,_e=p.state.shadowsArray,Ie=j.state.version,He=Z.getParameters(F,j.state,_e,Y,ee),Ne=Z.getProgramCacheKey(He),Ze=te.programs;te.environment=F.isMeshStandardMaterial?Y.environment:null,te.fog=Y.fog,te.envMap=(F.isMeshStandardMaterial?ve:fe).get(F.envMap||te.environment),te.envMapRotation=te.environment!==null&&F.envMap===null?Y.environmentRotation:F.envMapRotation,Ze===void 0&&(F.addEventListener("dispose",ce),Ze=new Map,te.programs=Ze);let Qe=Ze.get(Ne);if(Qe!==void 0){if(te.currentProgram===Qe&&te.lightsStateVersion===Ie)return Pt(F,He),Qe}else He.uniforms=Z.getUniforms(F),F.onBeforeCompile(He,_),Qe=Z.acquireProgram(He,Ne),Ze.set(Ne,Qe),te.uniforms=He.uniforms;let qe=te.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(qe.clippingPlanes=ge.uniform),Pt(F,He),te.needsLights=On(F),te.lightsStateVersion=Ie,te.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=Qe,te.uniformsList=null,Qe}function vt(F){if(F.uniformsList===null){let Y=F.currentProgram.getUniforms();F.uniformsList=no.seqWithValue(Y.seq,F.uniforms)}return F.uniformsList}function Pt(F,Y){let ee=X.get(F);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function yt(F,Y,ee,te,j){Y.isScene!==!0&&(Y=we),$.resetTextureUnits();let _e=Y.fog,Ie=te.isMeshStandardMaterial?Y.environment:null,He=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:nn,Ne=(te.isMeshStandardMaterial?ve:fe).get(te.envMap||Ie),Ze=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Qe=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!ee.morphAttributes.position,ft=!!ee.morphAttributes.normal,Et=!!ee.morphAttributes.color,Xt=Yi;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Xt=_.toneMapping);let kt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,It=kt!==void 0?kt.length:0,Ke=X.get(te),zt=p.state.lights;if(Ee===!0&&(J===!0||F!==v)){let Sn=F===v&&te.id===x;ge.setState(te,F,Sn)}let _t=!1;te.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==zt.state.version||Ke.outputColorSpace!==He||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==Ne||te.fog===!0&&Ke.fog!==_e||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ge.numPlanes||Ke.numIntersection!==ge.numIntersection)||Ke.vertexAlphas!==Ze||Ke.vertexTangents!==Qe||Ke.morphTargets!==qe||Ke.morphNormals!==ft||Ke.morphColors!==Et||Ke.toneMapping!==Xt||Ke.morphTargetsCount!==It)&&(_t=!0):(_t=!0,Ke.__version=te.version);let zn=Ke.currentProgram;_t===!0&&(zn=Yt(te,Y,j));let dr=!1,Bn=!1,go=!1,Bt=zn.getUniforms(),Yn=Ke.uniforms;if(W.useProgram(zn.program)&&(dr=!0,Bn=!0,go=!0),te.id!==x&&(x=te.id,Bn=!0),dr||v!==F){W.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Bt.setValue(I,"projectionMatrix",F.projectionMatrix),Bt.setValue(I,"viewMatrix",F.matrixWorldInverse);let Dn=Bt.map.cameraPosition;Dn!==void 0&&Dn.setValue(I,Q.setFromMatrixPosition(F.matrixWorld)),z.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",F.isOrthographicCamera===!0),v!==F&&(v=F,Bn=!0,go=!0)}if(j.isSkinnedMesh){Bt.setOptional(I,j,"bindMatrix"),Bt.setOptional(I,j,"bindMatrixInverse");let Sn=j.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Bt.setValue(I,"boneTexture",Sn.boneTexture,$))}j.isBatchedMesh&&(Bt.setOptional(I,j,"batchingTexture"),Bt.setValue(I,"batchingTexture",j._matricesTexture,$),Bt.setOptional(I,j,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",j._indirectTexture,$),Bt.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",j._colorsTexture,$));let Kn=ee.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&de.update(j,ee,zn),(Bn||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,Bt.setValue(I,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Yn.envMap.value=Ne,Yn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Y.environment!==null&&(Yn.envMapIntensity.value=Y.environmentIntensity),Bn&&(Bt.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&gn(Yn,go),_e&&te.fog===!0&&re.refreshFogUniforms(Yn,_e),re.refreshMaterialUniforms(Yn,te,H,q,p.state.transmissionRenderTarget[F.id]),no.upload(I,vt(Ke),Yn,$)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(no.upload(I,vt(Ke),Yn,$),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Bt.setValue(I,"center",j.center),Bt.setValue(I,"modelViewMatrix",j.modelViewMatrix),Bt.setValue(I,"normalMatrix",j.normalMatrix),Bt.setValue(I,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Sn=te.uniformsGroups;for(let Dn=0,Rh=Sn.length;Dn<Rh;Dn++){let Ss=Sn[Dn];$e.update(Ss,zn),$e.bind(Ss,zn)}}return zn}function gn(F,Y){F.ambientLightColor.needsUpdate=Y,F.lightProbe.needsUpdate=Y,F.directionalLights.needsUpdate=Y,F.directionalLightShadows.needsUpdate=Y,F.pointLights.needsUpdate=Y,F.pointLightShadows.needsUpdate=Y,F.spotLights.needsUpdate=Y,F.spotLightShadows.needsUpdate=Y,F.rectAreaLights.needsUpdate=Y,F.hemisphereLights.needsUpdate=Y}function On(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(F,Y,ee){let te=X.get(F);te.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),X.get(F.texture).__webglTexture=Y,X.get(F.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Y){let ee=X.get(F);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};let Ln=I.createFramebuffer();this.setRenderTarget=function(F,Y=0,ee=0){w=F,A=Y,T=ee;let te=!0,j=null,_e=!1,Ie=!1;if(F){let Ne=X.get(F);if(Ne.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(I.FRAMEBUFFER,null),te=!1;else if(Ne.__webglFramebuffer===void 0)$.setupRenderTarget(F);else if(Ne.__hasExternalTextures)$.rebindTextures(F,X.get(F.texture).__webglTexture,X.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let qe=F.depthTexture;if(Ne.__boundDepthTexture!==qe){if(qe!==null&&X.has(qe)&&(F.width!==qe.image.width||F.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(F)}}let Ze=F.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ie=!0);let Qe=X.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Qe[Y])?j=Qe[Y][ee]:j=Qe[Y],_e=!0):F.samples>0&&$.useMultisampledRTT(F)===!1?j=X.get(F).__webglMultisampledFramebuffer:Array.isArray(Qe)?j=Qe[ee]:j=Qe,E.copy(F.viewport),P.copy(F.scissor),C=F.scissorTest}else E.copy(he).multiplyScalar(H).floor(),P.copy(ue).multiplyScalar(H).floor(),C=le;if(ee!==0&&(j=Ln),W.bindFramebuffer(I.FRAMEBUFFER,j)&&te&&W.drawBuffers(F,j),W.viewport(E),W.scissor(P),W.setScissorTest(C),_e){let Ne=X.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,ee)}else if(Ie){let Ne=Y;for(let Ze=0;Ze<F.textures.length;Ze++){let Qe=X.get(F.textures[Ze]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ze,Qe.__webglTexture,ee,Ne)}}else if(F!==null&&ee!==0){let Ne=X.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,ee)}x=-1},this.readRenderTargetPixels=function(F,Y,ee,te,j,_e,Ie,He=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=X.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){W.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let Ze=F.textures[He],Qe=Ze.format,qe=Ze.type;if(!z.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=F.width-te&&ee>=0&&ee<=F.height-j&&(F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He),I.readPixels(Y,ee,te,j,ze.convert(Qe),ze.convert(qe),_e))}finally{let Ze=w!==null?X.get(w).__webglFramebuffer:null;W.bindFramebuffer(I.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(F,Y,ee,te,j,_e,Ie,He=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=X.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne)if(Y>=0&&Y<=F.width-te&&ee>=0&&ee<=F.height-j){W.bindFramebuffer(I.FRAMEBUFFER,Ne);let Ze=F.textures[He],Qe=Ze.format,qe=Ze.type;if(!z.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+He),I.readPixels(Y,ee,te,j,ze.convert(Qe),ze.convert(qe),0);let Et=w!==null?X.get(w).__webglFramebuffer:null;W.bindFramebuffer(I.FRAMEBUFFER,Et);let Xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vp(I,Xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(ft),I.deleteSync(Xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Y=null,ee=0){let te=Math.pow(2,-ee),j=Math.floor(F.image.width*te),_e=Math.floor(F.image.height*te),Ie=Y!==null?Y.x:0,He=Y!==null?Y.y:0;$.setTexture2D(F,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ie,He,j,_e),W.unbindTexture()};let pi=I.createFramebuffer(),fr=I.createFramebuffer();this.copyTextureToTexture=function(F,Y,ee=null,te=null,j=0,_e=null){_e===null&&(j!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=j,j=0):_e=0);let Ie,He,Ne,Ze,Qe,qe,ft,Et,Xt,kt=F.isCompressedTexture?F.mipmaps[_e]:F.image;if(ee!==null)Ie=ee.max.x-ee.min.x,He=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Ze=ee.min.x,Qe=ee.min.y,qe=ee.isBox3?ee.min.z:0;else{let Kn=Math.pow(2,-j);Ie=Math.floor(kt.width*Kn),He=Math.floor(kt.height*Kn),F.isDataArrayTexture?Ne=kt.depth:F.isData3DTexture?Ne=Math.floor(kt.depth*Kn):Ne=1,Ze=0,Qe=0,qe=0}te!==null?(ft=te.x,Et=te.y,Xt=te.z):(ft=0,Et=0,Xt=0);let It=ze.convert(Y.format),Ke=ze.convert(Y.type),zt;Y.isData3DTexture?($.setTexture3D(Y,0),zt=I.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($.setTexture2DArray(Y,0),zt=I.TEXTURE_2D_ARRAY):($.setTexture2D(Y,0),zt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment);let _t=I.getParameter(I.UNPACK_ROW_LENGTH),zn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dr=I.getParameter(I.UNPACK_SKIP_PIXELS),Bn=I.getParameter(I.UNPACK_SKIP_ROWS),go=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,kt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,kt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Bt=F.isDataArrayTexture||F.isData3DTexture,Yn=Y.isDataArrayTexture||Y.isData3DTexture;if(F.isDepthTexture){let Kn=X.get(F),Sn=X.get(Y),Dn=X.get(Kn.__renderTarget),Rh=X.get(Sn.__renderTarget);W.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),W.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rh.__webglFramebuffer);for(let Ss=0;Ss<Ne;Ss++)Bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,X.get(F).__webglTexture,j,qe+Ss),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,X.get(Y).__webglTexture,_e,Xt+Ss)),I.blitFramebuffer(Ze,Qe,Ie,He,ft,Et,Ie,He,I.DEPTH_BUFFER_BIT,I.NEAREST);W.bindFramebuffer(I.READ_FRAMEBUFFER,null),W.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||F.isRenderTargetTexture||X.has(F)){let Kn=X.get(F),Sn=X.get(Y);W.bindFramebuffer(I.READ_FRAMEBUFFER,pi),W.bindFramebuffer(I.DRAW_FRAMEBUFFER,fr);for(let Dn=0;Dn<Ne;Dn++)Bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kn.__webglTexture,j,qe+Dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Kn.__webglTexture,j),Yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Sn.__webglTexture,_e,Xt+Dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Sn.__webglTexture,_e),j!==0?I.blitFramebuffer(Ze,Qe,Ie,He,ft,Et,Ie,He,I.COLOR_BUFFER_BIT,I.NEAREST):Yn?I.copyTexSubImage3D(zt,_e,ft,Et,Xt+Dn,Ze,Qe,Ie,He):I.copyTexSubImage2D(zt,_e,ft,Et,Ze,Qe,Ie,He);W.bindFramebuffer(I.READ_FRAMEBUFFER,null),W.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Yn?F.isDataTexture||F.isData3DTexture?I.texSubImage3D(zt,_e,ft,Et,Xt,Ie,He,Ne,It,Ke,kt.data):Y.isCompressedArrayTexture?I.compressedTexSubImage3D(zt,_e,ft,Et,Xt,Ie,He,Ne,It,kt.data):I.texSubImage3D(zt,_e,ft,Et,Xt,Ie,He,Ne,It,Ke,kt):F.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,ft,Et,Ie,He,It,Ke,kt.data):F.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,ft,Et,kt.width,kt.height,It,kt.data):I.texSubImage2D(I.TEXTURE_2D,_e,ft,Et,Ie,He,It,Ke,kt);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,go),_e===0&&Y.generateMipmaps&&I.generateMipmap(zt),W.unbindTexture()},this.initRenderTarget=function(F){X.get(F).__webglFramebuffer===void 0&&$.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?$.setTextureCube(F,0):F.isData3DTexture?$.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?$.setTexture2DArray(F,0):$.setTexture2D(F,0),W.unbindTexture()},this.resetState=function(){A=0,T=0,w=null,W.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Sm(s=document,e=Dl){let t=s.querySelectorAll("script[data-bayside-asset]"),n=s.documentElement?.dataset?.publicRoot;if(n&&!t.length){let o=new URL(n,s.baseURI);return e.setURLModifier(a=>a.startsWith("/assets/")?new URL(a.slice(1),o).href:a),()=>e.setURLModifier(void 0)}if(!t.length)return;let i=new Map,r=new Map;for(let o of t)i.set("/assets/"+o.dataset.baysideAsset,o);return e.setURLModifier(o=>{if(r.has(o))return r.get(o);let a=i.get(o);if(!a)return o;let c=a.textContent,l=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(c):p_(c),h=URL.createObjectURL(new Blob([l],{type:a.type}));return r.set(o,h),i.delete(o),a.remove(),h}),()=>{for(let o of r.values())URL.revokeObjectURL(o);e.setURLModifier(void 0),r.clear()}}function p_(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function lf(s,e){if(e===ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qr||e===xa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Qr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Bl=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qi.extractUrlBase(e);o=qi.resolveURL(l,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Wi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cm){try{o[ut.KHR_BINARY_GLTF]=new If(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Of(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new pf;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new Lf(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new Df;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new Ff;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function m_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},df=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ws(h),l.distance=u;break;case"spot":l=new Gs(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},pf=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,n){let i=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ef=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Rf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Cf=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Pf=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let b=new Ce,g=new U,p=new Dt,y=new U(1,1,1),M=new Kt(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,b.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let S=c[_];M.instanceColor=new Rn(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Rt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Cm="glTF",va=12,Tm={JSON:1313821514,BIN:5130562},If=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-va,r=new DataView(e,va),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Tm.JSON){let l=new Uint8Array(e,va+o,a);this.content=n.decode(l)}else if(c===Tm.BIN){let l=va+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=so[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let b=d.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(d)},a,l,nn,f)})})}},Df=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ff=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Hl=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,b=m-l,g=-2*d+3*f,p=d-f,y=1-g,M=p-f+u;for(let _=0;_!==a;_++){let S=o[b+_+a],A=o[b+_+c]*h,T=o[m+_+a],w=o[m+_]*h;r[_]=y*S+M*A+g*T+p*w}return r}},g_=new Dt,Uf=class extends Hl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return g_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:$t,9729:at,9984:Jc,9985:Kr,9986:Ks,9987:Ft},Em={33071:$n,33648:Dr,10497:un},hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},x_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},uf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function b_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function y_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function __(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ff(t.attributes):e=s.indices+":"+ff(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ff(s.targets[n]);return e}function ff(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w_=new Ce,Of=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Hs(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return tr(r,a,i),Si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(qi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=hf[i.type],a=so[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new qt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=hf[i.type],l=so[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,b,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(y);M||(b=new l(a,p*d,i.count*d/h),M=new us(b,d/h),t.cache.add(y,M)),g=new gi(M,c,f%d/h,m)}else a===null?b=new l(i.count*c):b=new l(a,f,i.count*c),g=new qt(b,c,m);if(i.sparse!==void 0){let p=hf.SCALAR,y=so[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,S=new y(o[1],M,i.sparse.count*p),A=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,w=S.length;T<w;T++){let x=S[T];if(g.setX(x,A[T*c]),c>=2&&g.setY(x,A[T*c+1]),c>=3&&g.setZ(x,A[T*c+2]),c>=4&&g.setW(x,A[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Am[f.magFilter]||at,h.minFilter=Am[f.minFilter]||Ft,h.wrapS=Em[f.wrapS]||un,h.wrapT=Em[f.wrapT]||un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==at,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(b){let g=new sn(b);g.needsUpdate=!0,f(g)}),t.load(qi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Si(u,o),u.userData.mimeType=o.mimeType||M_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fs,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wr,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let h=r.alphaMode||uf.OPAQUE;if(h===uf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==gt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gt){let u=r.emissiveFactor;a.emissive=new xe().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&o!==gt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(i,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=__(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Rm(new ct,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?b_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let b=h[d],g=o[d],p,y=l[d];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Vo(b,y):new Ge(b,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ni.TRIANGLE_STRIP?p.geometry=lf(p.geometry,xa):g.mode===ni.TRIANGLE_FAN&&(p.geometry=lf(p.geometry,Qr));else if(g.mode===ni.LINES)p=new Wo(b,y);else if(g.mode===ni.LINE_STRIP)p=new Ns(b,y);else if(g.mode===ni.LINE_LOOP)p=new Xo(b,y);else if(g.mode===ni.POINTS)p=new Bi(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&y_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),g.extensions&&tr(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&tr(i,u[0],r),u[0];let f=new mt;r.extensions&&tr(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Ye.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Xi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ce;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Go(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],b=d.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let M=0,_=f.length;M<_;M++){let S=f[M],A=d[M],T=m[M],w=b[M],x=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,A,T,w,x);if(v)for(let E=0;E<v.length;E++)p.push(v[E])}let y=new oa(r,void 0,p);return Si(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,w_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Vr:l.length>1?h=new mt:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new Ce;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new mt;n.name&&(r.name=i.createUniqueName(n.name)),Si(r,n),n.extensions&&tr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof En||f instanceof sn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ps[r.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ps[r.path]){case ps.weights:l=bi;break;case ps.rotation:l=vi;break;case ps.translation:case ps.scale:l=yi;break;default:n.itemSize===1?l=bi:l=yi;break}let h=i.interpolation!==void 0?x_[i.interpolation]:Ds,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ps[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof vi?Uf:Hl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function S_(s,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=Nf(so[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let b=Nf(so[f.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rm(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=kf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Si(s,e),S_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?v_(s,e.targets,t):s})}var Pm=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),M=0;M<p.length;++M){var _=p.charCodeAt(M);y[M]=_>96?_-97:_>64?_-39:_+4}for(var S=0,M=0;M<p.length;++M)y[S++]=y[M]<60?n[y[M]]:(y[M]-60)*64+y[++M];return y.buffer.slice(0,S)}function c(p,y,M,_,S,A,T){var w=p.exports.sbrk,x=_+3&-4,v=w(x*S),E=w(A.length),P=new Uint8Array(p.exports.memory.buffer);P.set(A,E);var C=y(v,_,S,E,A.length);if(C==0&&T&&T(v,x,S),M.set(P.subarray(v,v+_*S)),w(v-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(M){var _=M.data;y.pending-=_.count,y.requests[_.id][_.action](_.value),delete y.requests[_.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),M=new Blob([y],{type:"text/javascript"}),_=URL.createObjectURL(M),S=u.length;S<p;++S)u[S]=d(_);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,y,M,_,S){for(var A=u[0],T=1;T<u.length;++T)u[T].pending<A.pending&&(A=u[T]);return new Promise(function(w,x){var v=new Uint8Array(M),E=++f;A.pending+=p,A.requests[E]={resolve:w,reject:x},A.object.postMessage({id:E,count:p,size:y,source:v,mode:_,filter:S},[v.buffer])})}function g(p){var y=p.data;if(!y.id)return self.close();self.ready.then(function(M){try{var _=new Uint8Array(y.count*y.size);c(M,M.exports[y.mode],_,y.count,y.size,y.source,M.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,M,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,M,_,r.exports[l[S]])},decodeIndexBuffer:function(p,y,M,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,M,_)},decodeIndexSequence:function(p,y,M,_){c(r,r.exports.meshopt_decodeIndexSequence,p,y,M,_)},decodeGltfBuffer:function(p,y,M,_,S,A){c(r,r.exports[h[S]],p,y,M,_,r.exports[l[A]])},decodeGltfBufferAsync:function(p,y,M,_,S){return u.length>0?b(p,y,M,h[_],l[S]):o.then(function(){var A=new Uint8Array(p*y);return c(r,r.exports[h[_]],A,p,y,M,r.exports[l[S]]),A})}}})();var Vl=class extends aa{constructor(e){super(e),this.type=en}parse(e){let o=function(w,x){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(x||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(x||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(x||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(x||""))}},u=function(w,x,v){x=x||1024;let P=w.pos,C=-1,D=0,L="",k=String.fromCharCode.apply(null,new Uint16Array(w.subarray(P,P+128)));for(;0>(C=k.indexOf(`
`))&&D<x&&P<w.byteLength;)L+=k,D+=k.length,P+=128,k+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(P,P+128)));return-1<C?(v!==!1&&(w.pos+=D+C+1),L+k.slice(0,C)):!1},f=function(w){let x=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},L,k;for((w.pos>=w.byteLength||!(L=u(w)))&&o(1,"no header found"),(k=L.match(x))||o(3,"bad initial token"),D.valid|=1,D.programtype=k[1],D.string+=L+`
`;L=u(w),L!==!1;){if(D.string+=L+`
`,L.charAt(0)==="#"){D.comments+=L+`
`;continue}if((k=L.match(v))&&(D.gamma=parseFloat(k[1])),(k=L.match(E))&&(D.exposure=parseFloat(k[1])),(k=L.match(P))&&(D.valid|=2,D.format=k[1]),(k=L.match(C))&&(D.valid|=4,D.height=parseInt(k[1],10),D.width=parseInt(k[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},d=function(w,x,v){let E=x;if(E<8||E>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);E!==(w[2]<<8|w[3])&&o(3,"wrong scanline width");let P=new Uint8Array(4*x*v);P.length||o(4,"unable to allocate buffer space");let C=0,D=0,L=4*E,k=new Uint8Array(4),q=new Uint8Array(L),H=v;for(;H>0&&D<w.byteLength;){D+4>w.byteLength&&o(1),k[0]=w[D++],k[1]=w[D++],k[2]=w[D++],k[3]=w[D++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=E)&&o(3,"bad rgbe scanline format");let ie=0,se;for(;ie<L&&D<w.byteLength;){se=w[D++];let ue=se>128;if(ue&&(se-=128),(se===0||ie+se>L)&&o(3,"bad scanline data"),ue){let le=w[D++];for(let be=0;be<se;be++)q[ie++]=le}else q.set(w.subarray(D,D+se),ie),ie+=se,D+=se}let he=E;for(let ue=0;ue<he;ue++){let le=0;P[C]=q[ue+le],le+=E,P[C+1]=q[ue+le],le+=E,P[C+2]=q[ue+le],le+=E,P[C+3]=q[ue+le],C+=4}H--}return P},m=function(w,x,v,E){let P=w[x+3],C=Math.pow(2,P-128)/255;v[E+0]=w[x+0]*C,v[E+1]=w[x+1]*C,v[E+2]=w[x+2]*C,v[E+3]=1},b=function(w,x,v,E){let P=w[x+3],C=Math.pow(2,P-128)/255;v[E+0]=hs.toHalfFloat(Math.min(w[x+0]*C,65504)),v[E+1]=hs.toHalfFloat(Math.min(w[x+1]*C,65504)),v[E+2]=hs.toHalfFloat(Math.min(w[x+2]*C,65504)),v[E+3]=hs.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=f(g),y=p.width,M=p.height,_=d(g.subarray(g.pos),y,M),S,A,T;switch(this.type){case _n:T=_.length/4;let w=new Float32Array(T*4);for(let v=0;v<T;v++)m(_,v*4,w,v*4);S=w,A=_n;break;case en:T=_.length/4;let x=new Uint16Array(T*4);for(let v=0;v<T;v++)b(_,v*4,x,v*4);S=x,A=en;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:M,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case _n:case en:o.colorSpace=nn,o.minFilter=at,o.magFilter=at,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var ro=(s,e,t)=>Math.max(e,Math.min(s,t)),zf=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function nr(s,e,t){let n=ro((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Bf=[0,15,24,34,45,56,70],Im=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost"],ya=class{constructor(e){this.car=e,this.previous={},this.visible={},this.reset()}reset(){this.beforeStep(),this.at(1)}beforeStep(){for(let e of Im)this.previous[e]=this.car[e]}at(e){let{car:t,visible:n,previous:i}=this;for(let r of Im)n[r]=i[r]+(t[r]-i[r])*e;return n.gear=t.gear,n.boosting=t.boosting,n}},oo=class{constructor(){this.reset()}reset(e=0,t=0,n=0){this.x=e,this.z=t,this.heading=n,this.vx=this.vz=this.speed=0,this.steerAngle=this.yawRate=this.slip=this.drift=0,this.accel=this.lateralAccel=this.wheelSpin=0,this.gear=1,this.rpm=900,this.boost=1,this.boosting=this._empty=!1,this._steering=this._kick=this._swing=this._reverseDelay=0}step(e,{throttle:t=0,brake:n=0,steer:i=0,handbrake:r=0,boost:o=0},a=0){let c=ro(a,0,1),l=Math.sin(this.heading),h=Math.cos(this.heading),u=-l*this.vx-h*this.vz,f=-h*this.vx+l*this.vz,d=Math.hypot(this.vx,this.vz),m=u<0||d===0&&n>0&&!t&&!this._reverseDelay,b=m?-1:1,g=Math.atan2(-f*b,Math.max(.001,Math.abs(u)));this._reverseDelay=u>0?.23:Math.max(0,this._reverseDelay-e),this._steering=zf(this._steering,i,i?9:14,e);let p=Math.abs(this._steering),y=m?0:nr(5,13,d),M=t*nr(.48-.13*c,.96,p)*nr(9,17,d);this._kick=y?Math.max(r,this._kick-e*(.64-.1*c)):0;let _=Math.max((.48+.079*c)*M,.86*this._kick),S=this._steering*y*(.055+_),T=g*S>=0&&Math.abs(S)<Math.abs(g)?3.6-2*r:6.4,w=ro((S-g)*T,-2.1,2.1);this._swing=zf(this._swing,w,18,e);let x=y*nr(.11,.56,Math.abs(g)),v=.24*x,E=this._steering*(1-v)+ro(g/.5,-1,1)*v,P=(16+3.5*x+2*r)*(1-.125*c),C=b*E*Math.min(d/5.6,1.42,P/Math.max(1,d));this.lateralAccel=b*d*C,this.yawRate=C+this._swing*y,this.heading+=this.yawRate*e,o||(this._empty=!1),this.boosting=!!(o&&t&&!m&&!r&&!n&&!this._empty&&this.boost>0),this.boosting?(this.boost=Math.max(0,this.boost-e*.3),this.boost||(this._empty=!0)):this.boost=Math.min(1,this.boost+e*(.035*y+.24*x));let D=m?n:t,L=m?t:n,k=m?6.5*Math.max(0,1-d/13):10/(1+d*.026),q=.34+.0012*d*d+(1-D)*1.15,H=E*E*(1.1+.002*d*d)+Math.abs(g)*(.5+.012*d*d),ie=r*(12-8*x*t),se=D*k+(this.boosting?8*o:0),he=ro(d+e*(se-q-H-(15-2.6*c)*L-ie),0,73);this.accel=b*(he-d)/e,this.speed=he,this.slip=(g+this._swing*e)*nr(0,2,he),this.drift=m?0:nr(6,13,he)*nr(.13,.55,Math.abs(this.slip));let ue=this.heading-this.slip;this.vx=-b*he*Math.sin(ue),this.vz=-b*he*Math.cos(ue),this.x+=this.vx*e,this.z+=this.vz*e;let le=Math.atan(2.6*E/Math.max(5.6,d*d/P));if(this.steerAngle=ro(le-this.slip*.78,-.64,.64),this.wheelSpin=b*he/.335*(1+.23*this.drift*t)*(1-r),m)this.gear=-1;else{for(this.gear=Math.max(1,this.gear);this.gear<6&&he>Bf[this.gear];)this.gear++;for(;this.gear>1&&he<Bf[this.gear-1]*.84;)this.gear--}let be=7350*he/(m?15:Bf[this.gear]),Ee=Math.max(900+1800*D,be+1250*this.drift*t);this.rpm=zf(this.rpm,Math.min(7800,Ee),13,e)}};var hi=10.4,wn=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),ot=(s,e,t)=>Math.max(e,Math.min(t,s)),Gl=class{constructor(){let e=[[0,186],[0,75],[0,-72],[0,-105],[-24,-191],[-121,-234],[-191,-216],[-218,-158],[-271,-119],[-360,-149],[-424,-104],[-413,-34],[-348,26],[-342,82],[-396,161],[-370,250],[-267,299],[-209,277],[-186,209],[-126,191],[-90,257],[-39,273],[0,233]],t=new ds(e.map(([n,i])=>new U(n,0,i)),!0);t.arcLengthDivisions=8192,this.length=t.getLength(),this.points=t.getSpacedPoints(Math.ceil(this.length/1.4)),this.points.pop(),this.step=this.length/this.points.length,this.points.forEach((n,i)=>{let r=this.points[(i+1)%this.points.length],o=this.points[(i+this.points.length-1)%this.points.length];n.heading=Math.atan2(o.x-r.x,o.z-r.z),n.dx=r.x-n.x,n.dz=r.z-n.z,n.invD2=1/(n.dx*n.dx+n.dz*n.dz)})}at(e,t=0){let n=(e%this.length+this.length)%this.length/this.step,i=Math.floor(n),r=n-i,o=this.points[i%this.points.length],a=this.points[(i+1)%this.points.length],c=o.heading+wn(a.heading,o.heading)*r;return{x:o.x+r*o.dx+Math.cos(c)*t,z:o.z+r*o.dz-Math.sin(c)*t,heading:c}}nearest(e,t){let n=1/0,i=0,r=0;for(let l=0;l<this.points.length;l++){let h=this.points[l],u=e-h.x,f=t-h.z;if(u*u+f*f>n+4)continue;let d=ot((h.dx*u+h.dz*f)*h.invD2,0,1),m=(u-h.dx*d)**2+(f-h.dz*d)**2;m<n&&(n=m,i=l,r=d)}let o=(i+r)*this.step,a=this.at(o),c=(e-a.x)*Math.cos(a.heading)-(t-a.z)*Math.sin(a.heading);return{...a,m:o,distance:Math.sqrt(n),lateral:c}}contain(e,t){let n=e.heading-t.heading,i=hi-(Math.abs(Math.cos(n))*.83+Math.abs(Math.sin(n))*2.07+.09);if(t.distance<=i)return 0;let r=Math.sign(t.lateral),o=r*Math.cos(t.heading),a=-r*Math.sin(t.heading);e.x=t.x+o*i,e.z=t.z+a*i;let c=Math.max(0,e.vx*o+e.vz*a),l=1-Math.min(.67,c*.031+.007);e.vx=(e.vx-1.18*c*o)*l,e.vz=(e.vz-1.18*c*a)*l;let h=t.heading+(Math.cos(n)<0?Math.PI:0);return e.heading+=wn(h,e.heading)*Math.min(.84,.05+c*.042),c}};function T_(s,e,t){let n=s-e;return n-t*Math.round(n/t)}function A_(s,e){let t=e.x-s.x,n=e.z-s.z;if(t*t+n*n>21)return 0;let i=Math.cos(s.heading),r=Math.sin(s.heading),o=Math.cos(e.heading),a=Math.sin(e.heading),c=Math.abs(i*o+r*a),l=Math.abs(r*o-i*a),h=.84*(1+c)+2.09*l,u=2.09*(1+c)+.84*l,f=1/0,d=0,m=0;function b(M,_,S){let A=M*t+_*n,T=S-Math.abs(A);if(T<=0)return!0;if(T<f){let w=A<0?-1:1;f=T,d=w*M,m=w*_}return!1}if(b(i,-r,h)||b(o,-a,h)||b(r,i,u)||b(a,o,u))return 0;let g=f*.5+.001;s.x-=g*d,s.z-=g*m,e.x+=g*d,e.z+=g*m;let p=Math.max(0,(s.vx-e.vx)*d+(s.vz-e.vz)*m);if(!p)return 0;let y=.585*p;return s.vx-=y*d,s.vz-=y*m,e.vx+=y*d,e.vz+=y*m,p}var Wl=class{constructor(e,t=0){this.track=e,this.car=new oo,this.best=t,this.active=!1,this.input={},this.link=this.longest=this.grace=0,this.near=!1,this.distance=0}reset(e,t){this.link=this.longest=this.grace=0,this.near=!1,this.hold=this.cooldown=this.time=0;let n=this.track.at(t.m+13,-2.25);this.car.reset(n.x,n.z,n.heading);let i=this.car.speed=e.speed;this.car.vx=-Math.sin(n.heading)*i,this.car.vz=-Math.cos(n.heading)*i,this.distance=Math.hypot(e.x-n.x,e.z-n.z),this.input={throttle:0,brake:0,handbrake:0,steer:0,boost:0}}step(e,t,n,i){if(!this.active)return 0;let{car:r,track:o,input:a}=this,c=o.nearest(r.x,r.z),l=T_(c.m,t.m,o.length),h=Math.max(9,.615*r.speed),u=wn(o.at(c.m+32).heading,c.heading),f=-1.52+.66*Math.sin(c.m*.018)-ot(u*1.44,-1.52,1.52),d=Math.abs(l)<11?ot(f-.46*(t.lateral-f),-5,5):f,m=o.at(c.m+h,d),b=Math.atan2(r.x-m.x,r.z-m.z),g=wn(b,r.heading-r.slip),p=Math.max(Math.abs(u),Math.abs(wn(o.at(c.m+51).heading,o.at(c.m+22).heading))),y=ot(Math.sqrt(434/Math.max(p,.09)),19.8,46)*(1-.064*n),M=Math.max(0,e.speed+(12+.22*e.speed-l)*.62),_=Math.min(y,M);a.steer=ot(2.64*g,-1,1),a.throttle=ot(.26+(_-r.speed)*.75,0,1),a.brake=r.speed>.5?ot((r.speed-_-1.35)*.45,0,.84):0,a.boost=+(l<-22&&p<.17&&_>r.speed+2),this.hold=Math.max(0,this.hold-i),this.cooldown=Math.max(0,this.cooldown-i),!this.cooldown&&Math.abs(a.steer)>.57&&r.speed>14&&Math.abs(c.lateral)<5.8&&(this.hold=.115,this.cooldown=1.58),a.handbrake=+(this.hold>0),Math.abs(a.steer)>.64&&r.speed<_+1.3&&!a.brake&&(a.throttle=1),r.step(i,a,n);let S=A_(e,r);o.contain(r,o.nearest(r.x,r.z)),this.distance=Math.hypot(e.x-r.x,e.z-r.z);let A=e.slip*r.slip>0&&Math.abs(wn(e.heading,r.heading))<.99;return this.near=this.distance<24&&Math.min(e.drift,r.drift)>.12&&A,this.time+=i,S>2.6?this.breakLink():this.near?(this.grace=1.55,this.link+=i,this.longest=Math.max(this.link,this.longest),this.best=Math.max(this.longest,this.best)):this.grace>0&&(this.grace-=i,this.grace<=0&&this.breakLink()),S}breakLink(){this.grace=this.link=0,this.near=!1}};var Xl=class{constructor(e){this.track=e,this.hold=this.cooldown=0,this.input={brake:0,throttle:0,boost:0,back:0,handbrake:0,steer:0}}plan(e,t,n,i){let{track:r,input:o}=this,a=e.speed,c=Math.max(9,.57*a),l=M=>r.at(M).heading,h=44;for(let M=0;M<=77;M+=7){let _=t.m+M+12,S=Math.abs(wn(l(_+12),l(_-12)))/24,A=Math.sqrt((14.94-n*1.8)/Math.max(1e-4,S)+Math.max(0,M-9)*24);h=Math.min(h,Math.max(18,A))}let u=wn(l(t.m+32),t.heading),f=ot(-u*3,-2.72,2.72)+.72*Math.sin(t.m*.031)*Math.min(1,t.m/280),d=r.at(t.m+c,f),m=Math.atan2(e.x-d.x,e.z-d.z),b=wn(m,e.heading-e.slip),g=2*a/Math.max(c,1)*b,p=Math.min(1.42,(16+3.3*e.drift)/Math.max(1,a))*(1-.115*n),y=ot(g/Math.max(.4,p),-1,1);return this.cooldown=Math.max(0,this.cooldown-i),this.hold=Math.max(0,this.hold-i),!this.cooldown&&Math.abs(y)>.68&&a>17.4&&Math.abs(t.lateral)<4.8&&(this.hold=.116,this.cooldown=1.49),o.handbrake=+(this.hold>0),o.steer=y,o.throttle=ot(.42+(h-a)*.84,0,1),o.brake=ot((a-h-.73)*.65,0,.97),Math.abs(y)>.69&&a<h+1.05&&o.brake<.16&&(o.throttle=1),o.boost=+(t.m>695&&t.m<737&&a<h-3.4&&Math.abs(y)<.21),o}};function Lm(s){return!!(s.steer||s.handbrake||s.boost||s.throttle>.024||s.brake>.024)}var ms=s=>Math.max(0,Math.min(1,s)),ir=()=>2*Math.random()-1,E_=2*Math.PI;function R_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(e*1.38),e);for(let n=0;n<2;n++){let i=t.getChannelData(n);for(let[o,a]of[[6.12,.33],[12,.23],[18.4,.19],[22.1,-.28],[27.2,.38],[41.1,-.15],[55.7,.13]]){let c=Math.round((o+n*(.07+o*.011))/343*e);i[c]+=a,i[c+1]+=a*.27}let r=0;for(let o=Math.floor(e*.033);o<i.length;o++){let a=o/e;r+=(ir()-r)*(.42-.19*a),i[o]+=r*.025*Math.exp(-4.73*a)*Math.sqrt(48e3/e)}}return t}function C_(s,e){let t=Math.round(s.sampleRate*32/30),n=s.createBuffer(1,t,s.sampleRate),i=s.createBuffer(1,t,s.sampleRate),r=n.getChannelData(0),o=i.getChannelData(0),a=t/(32*e),c=Array.from({length:e},()=>1+.07*ir());for(let l=0;l<32*e;l++){let h=Math.round((l+.02*ir())*a)+t,u=c[l%e]*(1+.08*ir()),f=l%2?.6:1;for(let d=0;d<3*a;d++){let m=d/a,b=(h+d)%t,g=E_*m,p=u*(1-Math.exp(-50*m));r[b]+=p*Math.exp(-2.7*m)*(Math.sin(g)+.6*Math.sin(2.15*g)+.42*Math.sin(4.1*g)+.35*ir()),o[b]+=f*p*Math.exp(-1.6*m)*(Math.sin(.51*g)+.47*Math.sin(1.52*g)+.26*Math.sin(3.2*g))}}for(let l of[r,o]){let h=l.reduce((u,f)=>u+f,0)/t;for(let u=0;u<t;u++)l[u]=Math.tanh((l[u]-h)*1.85)}return[n,i]}var ql=class{constructor(e=4){this.cylinders=e,this.muted=this.paused=!1,this.spool=this.throttle=this.cut=this.nextHit=0}unlock(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!e||this.disabled))try{this.ctx||this.setup(new e),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch(t){this.ctx?.close?.()?.catch(()=>{}),this.ctx=null,this.disabled=!0,console.warn("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",t)}}setMuted(e){this.muted=e,this.volume()}setPaused(e){this.paused=e,this.volume()}volume(){this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.paused?0:.61,this.ctx.currentTime,.015)}setup(e){this.ctx=e,this.bus=e.createGain(),this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=Math.min(17400,e.sampleRate*.45),this.cabin.Q.value=-.65,this.bus.connect(t).connect(this.cabin).connect(this.master).connect(e.destination);let n=e.createConvolver();n.normalize=!1,n.buffer=R_(e),this.room=e.createGain(),this.room.gain.value=0,this.bus.connect(n).connect(this.room).connect(t);let i=e.createChannelMerger(2),r=e.createGain();r.gain.value=.15,this.bus.connect(r);for(let l=0;l<2;l++){let h=e.createDelay(.1);h.delayTime.value=l?.049:.031,r.connect(h).connect(i,0,l)}i.connect(t),this.noise=e.createBuffer(1,3*e.sampleRate,e.sampleRate);let o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=ir();let[a,c]=C_(e,this.cylinders);this.ownPan=e.createStereoPanner(),this.ownGain=e.createGain(),this.ownPan.connect(this.ownGain).connect(this.bus),this.engine=this.layer("lowpass",.72,a,this.ownPan),this.partnerPan=e.createStereoPanner(),this.partnerPan.connect(this.bus),this.secondEngine=this.layer("lowpass",.67,a,this.partnerPan),this.intake=this.layer("lowpass",1.2,c,this.ownPan),this.combustion=this.layer("bandpass",.85,this.noise,this.ownPan),this.turbo=this.layer("bandpass",4,this.noise,this.ownPan),this.road=this.layer("lowpass",.55),this.rain=this.layer("bandpass",.52),this.spray=this.layer("highpass",.51),this.trainPan=e.createStereoPanner(),this.trainPan.connect(this.bus),this.flange=this.layer("bandpass",7.2,this.noise,this.trainPan),this.rail=this.layer("lowpass",.71,this.noise,this.trainPan),this.rubber=this.layer("bandpass",10,this.noise,this.ownPan),this.squeal=this.layer("bandpass",19,this.noise,this.ownPan),this.whistle=e.createOscillator(),this.whistleGain=e.createGain(),this.whistleGain.gain.value=0,this.whistle.connect(this.whistleGain).connect(this.ownPan),this.whistle.start(),this.volume()}layer(e,t,n=this.noise,i=this.bus){let r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;let o=this.ctx.createBiquadFilter();o.type=e,o.Q.value=t;let a=this.ctx.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(i),r.start(0,n===this.noise?Math.random()*n.duration:0),(c,l,h,u)=>{u&&r.playbackRate.setTargetAtTime(u,c,.023),o.frequency.setTargetAtTime(l,c,.035),a.gain.setTargetAtTime(h,c,.02)}}burst(e,t,n,i,r,o=!1){let a=this.ctx,c=o?a.createOscillator():a.createBufferSource(),l=a.createGain(),h=c;o||(c.buffer=this.noise,h=a.createBiquadFilter(),h.type="bandpass",h.Q.value=.9,c.connect(h)),h.frequency.setValueAtTime(t,e),h.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(l).connect(this.bus),c.start(e),c.stop(e+i)}crash(e){if(!this.ctx||this.paused||this.muted||e<1)return;let t=this.ctx.currentTime;if(t<this.nextHit)return;this.nextHit=t+.15;let n=ms(e/14);this.burst(t,170,38,.27,.52*n,!0),this.burst(t,1900,140,.64,1.8*n),this.burst(t+.04,3800,850,.4,.57*n)}bellow(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;for(let[n,i,r]of[[0,89,.16],[.062,102,.105],[.18,156,.059]])this.burst(t+n,i,i*.48,2.61,.76*r*e,!0),this.burst(t+n,i*4.1,i*1.27,2.39,1.82*e)}collapse(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;this.burst(t,101,29,1.97,.49*e,!0),this.burst(t,1230,72,2.41,3.18*e),this.burst(t+.18,161,54,2.84,4.61*e);for(let n=0;n<8;n++){let i=n/8;this.burst(t+.04+i*i*1.78,2160-980*i,213+70*i,.81,.5*(1-i*.46)*e)}}update(e,{throttle:t=0,brake:n=0,handbrake:i=0},r,o,a,c,l,h){if(!this.ctx||this.paused||this.muted||this.ctx.state!=="running")return;let u=this.ctx.currentTime,f=o?.shelter||0,d=o?.rain||0;this.room.gain.setTargetAtTime(.42*f,u,.108),this.cabin.frequency.setTargetAtTime(a?3550:Math.min(17400,this.ctx.sampleRate*.45),u,.055);let m=Math.max(650,e.rpm),b=ms(m/8e3),g=ms(e.speed/65),p=e.boosting?1:0,y=e.gear>this.gear&&this.gear>0,M=this.throttle>.65&&t<.35;if(y&&(this.cut=u+.095),(y||M)&&this.spool>.32){this.burst(u,5200,1200,.5,.74*this.spool);for(let D=0;D<(y?1:3);D++){let L=u+.045+D*(.085+.022*ir()),k=this.spool/(D+1);this.burst(L,175,44,.12,.3*k,!0),this.burst(L,2900,280,.15,1.15*k)}this.spool*=.52}this.gear=e.gear,this.throttle=t;let _=u<this.cut?0:e.gear===-1?n:t;this.spool+=(_*ms((b-.18)*1.7)-this.spool)*(1-Math.exp(-r*5));let S=h?.position||e,A=h?.heading??e.heading,T=Math.sqrt(h?.rate??1),w=(D,L,k)=>Math.max(-1,Math.min(1,(D*Math.cos(A)-L*Math.sin(A))/k)),x=1,v=1,E=0;if(h){let D=e.x-S.x,L=e.z-S.z,k=Math.max(1,Math.hypot(D,L));if(v=ms(7/k)**.83,E=w(D,L,k),h.fixed){let q=(e.vx*D+e.vz*L)/k;x=343/(343+Math.min(85,Math.max(-85,q)))}}this.ownPan.pan.setTargetAtTime(E,u,.055),this.ownGain.gain.setTargetAtTime(v,u,.055);let P=m/3600*(1+(.015-.012*b)*Math.sin(17*u))*x*T;if(this.engine(u,340+1680*b+550*_,.2+.19*_+.07*b,P),this.intake(u,230+640*b,.08+.23*_,P),this.combustion(u,440+1170*b,.05+.34*b*_+.25*p),this.turbo(u,1500+2300*this.spool,.14*this.spool+.46*p),this.whistle.frequency.setTargetAtTime(920+2070*this.spool,u,.09),this.whistleGain.gain.setTargetAtTime(.012*this.spool,u,.08),this.road(u,370+g*1100,.43*g+.22*p),this.rain(u,a?1870:3520,(.096-.065*f)*d),this.spray(u,2800+910*g,(.066+.122*d)*g*(1-.56*f)),l?.active){let D=l.car,L=D.x-S.x,k=D.z-S.z,q=Math.max(1,Math.hypot(L,k)),H=ms(7/q)*(.17+.095*l.input.throttle),ie=(((h?.fixed?0:e.vx)-D.vx)*L+((h?.fixed?0:e.vz)-D.vz)*k)/q,se=343/(343-Math.min(86,Math.max(-86,ie)));this.partnerPan.pan.setTargetAtTime(w(L,k,q),u,.046),this.secondEngine(u,342+D.rpm*.219,H,D.rpm/3600*se*T)}else this.secondEngine(u,380,0);if(c){let D=c.x-S.x,L=c.z-S.z,k=Math.hypot(D,L,c.y),q=(this.lastTrain-k)/Math.max(.01,r),H=this.lastTrain?343/(343-Math.max(-65,Math.min(65,q))):1;this.lastTrain=k;let ie=ms((103-k)/91)**2;this.trainPan.pan.setTargetAtTime(w(D,L,k),u,.057),this.flange(u,1623*H,.125*ie,H),this.rail(u,367*H,.76*ie*(.77+.23*Math.cos(49*u)),H)}let C=Math.max(e.drift,i*.68*ms(e.speed/10));this.rubber(u,850+260*C+83*Math.sin(u*13),1.35*C),this.squeal(u,1880-270*C+110*Math.sin(u*21),.87*C)}};var jt=Math.random,_a=s=>Math.max(0,Math.min(1,s));function P_(){let e=new Uint8Array(16384),t=Float32Array.from({length:4096},jt),n=(o,a)=>t[(a&63)*64+(o&63)];function i(o,a){let c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,f=h*h*(3-2*h),d=u*u*(3-2*u),m=(1-f)*n(c,l)+f*n(c+1,l),b=(1-f)*n(c,l+1)+f*n(c+1,l+1);return m+(b-m)*d}for(let o=0;o<e.length;o++){let a=(o%128+.5)*2/128-1,c=(Math.floor(o/128)+.5)*2/128-1,l=2.7*a+i(4*a,4*c),h=2.7*c+i(4*a+9,4*c),u=0;for(let d=1;d<=16;d*=2)u+=(i(d*l,d*h)-.5)/d;let f=_a(1-a*a-c*c);e[o]=255*_a(f*(f+u*1.2))}let r=new vn(e,128,128,ei);return r.generateMipmaps=!0,r.minFilter=Ft,r.magFilter=at,r.needsUpdate=!0,r}var Ma=class{constructor(e,t,n,i,r,o,a){this.capacity=n,this.clock=t,this.track=o===1,this.limit=this.track?24:2.5,this.logSize=this.track?12288:o===2?3072:4608,this.log=new Float32Array(this.logSize*12),this.selected=new Uint16Array(n);let c=new qs,l=new Ct;c.index=l.index,c.setAttribute("position",l.attributes.position),this.buffer=new ua(new Float32Array(n*12),12),this.buffer.setUsage(ti);for(let[u,f]of["a","b","c"].entries())c.setAttribute(f,new gi(this.buffer,4,u*4));let h=new pt({uniforms:{clock:t,cloud:{value:a},ambientMist:{value:new U(1,1,1)}},transparent:!0,depthWrite:!1,side:wt,blending:o===3?Cn:Ni,vertexShader:`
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
        }`});h.forceSinglePass=!0,this.mesh=new Ge(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=o,e.add(this.mesh),this.reset()}reset(){this.logIndex=this.count=0,this.snapshot=null,this.head=this.mesh.geometry.instanceCount=0,this.until=0,this.mesh.visible=!1,this.buffer.clearUpdateRanges()}emit(e,t,n,i,r,o,a,c,l,h,u,f){let d=this.buffer.array,m=this.head*12;d[m]=t,d[m+1]=n,d[m+2]=i,d[m+3]=r,d[m+4]=o,d[m+5]=a,d[m+6]=c,d[m+7]=l,d[m+8]=h,d[m+9]=u,d[m+10]=f,d[m+11]=this.clock.value;for(let g=0;g<12;g++)this.log[this.logIndex*12+g]=d[m+g];this.logIndex=(this.logIndex+1)%this.logSize,this.count=Math.min(this.logSize,this.count+1),this.buffer.addUpdateRange(m,12),this.buffer.needsUpdate=!0,this.head=(this.head+1)%this.capacity;let b=this.mesh.geometry;b.instanceCount=Math.min(b.instanceCount+1,this.capacity),this.until=Math.max(this.until,this.clock.value+e),this.mesh.visible=!0}seek(){let{buffer:e,mesh:t,selected:n,log:i,logSize:r,clock:o}=this;this.snapshot??(this.snapshot={data:e.array.slice(),count:t.geometry.instanceCount,visible:t.visible});let a=0;for(let c=0;c<this.count&&a<this.capacity;c++){let l=(this.logIndex+r-1-c)%r,h=l*12,u=o.value-i[h+11];if(u>this.limit)break;u>=-1e-4&&(this.track||u<i[h+7])&&(n[a++]=l)}for(let c=0;c<a;c++){let l=n[a-1-c]*12;for(let h=0;h<12;h++)e.array[c*12+h]=i[l+h]}t.geometry.instanceCount=a,t.visible=a>0,e.clearUpdateRanges(),a&&e.addUpdateRange(0,12*a),e.needsUpdate=!0}resume(){this.snapshot&&(this.buffer.array.set(this.snapshot.data),this.buffer.clearUpdateRanges(),this.buffer.needsUpdate=!0,this.mesh.geometry.instanceCount=this.snapshot.count,this.mesh.visible=this.snapshot.visible,this.snapshot=null)}},I_=`
  float t = age / b.w;
  if (t >= 1.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  bool mist = a.w < 0.0;
  float spin = c.y + age * sin(5.7 * c.y);
  vec3 pos = a.xyz + b.xyz * (1.0 - exp(-1.9 * age)) / 1.9;
  pos.y += mist ? 0.04 : 0.32 * age;
  pos.xz += vec2(sin(spin), cos(spin)) * age * 0.3;
  float size = abs(a.w) * (1.0 + (mist ? 1.35 : 3.5) * sqrt(max(t,0.0)));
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
`,L_=`
  float density = texture2D(cloud, coord).r;
  gl_FragColor = vec4(tint.rgb * (0.83 + density * 0.27), tint.a * density);
`,D_=`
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
`,F_=`
  float falloff = 1.0 - abs(2.0 * coord.y - 1.0);
  gl_FragColor = vec4(tint.rgb, tint.a * falloff * smoothstep(0.,0.9,coord.x));
`,U_=`
  if (age >= 24.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 edge = mix(a, b, coord.y);
  vec2 p = edge.xy + edge.zw * position.x * 2.0;
  vec4 eye = modelViewMatrix * vec4(p.x, 0.012, p.y, 1.);
  gl_Position = projectionMatrix * eye;
  coord.y = mix(c.x, c.y, coord.y);
  float fade = (1.0 - smoothstep(15.0, 24.0, age)) * (1.0 - smoothstep(25., 72., -eye.z));
  tint = vec4(0.005,0.008,0.012,c.z * fade);
`,k_=`
  float x = coord.x;
  float outer = smoothstep(0.,0.09,min(x, 1.0-x));
  float grooves = smoothstep(0.06,0.17,abs(fract(x*4.0 + 0.5) - 0.5));
  float rubber = 0.8 + 0.1*sin(93.0*x) + 0.1*sin(68.0*coord.y + abs(x-0.5)*12.0);
  gl_FragColor = vec4(tint.rgb, tint.a * outer * rubber * (0.52 + 0.48*grooves));
`,wa=class{constructor(e){this.clock={value:0},this.tracks=new Ma(e,this.clock,3072,U_,k_,1),this.clouds=new Ma(e,this.clock,320,I_,L_,2,P_()),this.streaks=new Ma(e,this.clock,256,D_,F_,3),this.wheels=[{side:-1},{side:1}],this.reset()}reset(){this.liveTime=null,this.clock.value=0,this.tracks.reset(),this.clouds.reset(),this.streaks.reset();for(let e of this.wheels)e.mark=!1,e.smoke=e.drops=e.mist=e.length=0}rewind(e){this.liveTime??(this.liveTime=this.clock.value),this.clock.value=this.liveTime-e;for(let t of[this.tracks,this.clouds,this.streaks])t.seek()}resume(){if(this.liveTime!=null){this.clock.value=this.liveTime,this.liveTime=null;for(let e of[this.tracks,this.clouds,this.streaks])e.resume()}}impact(e,t,n,i,r){let o=_a(r/18);for(let a=0;a<70*o;a++){let c=jt()*Math.PI*2,l=1+jt()*(3+8*o),h=.12+jt()*.44,u=.15+jt()*.53;this.streaks.emit(u,e,.13+jt()*.26,t,.018+jt()*.032,n*h+Math.cos(c)*l,jt()*4.8,i*h+Math.sin(c)*l,u,1,.009+jt()*.026,jt())}}update(e,t,n,i){if(this.clock.value+=n,i){let g=i.day*(1-.71*i.shelter);this.clouds.mesh.material.uniforms.ambientMist.value.set(.058+g*1.05,.09+g*.96,.134+g*.85)}for(let g of[this.clouds,this.streaks,this.tracks])this.clock.value>=g.until&&(g.mesh.visible=!1);let r=Math.sin(e.heading),o=Math.cos(e.heading),a=e.heading-e.slip,c=_a((e.speed-3)/24),l=c*(i?(i.wetness+.47*i.rain)*(1-.58*i.shelter):1),h=Math.max(e.drift,(t.handbrake||0)*c*.74),u=.098+.046*h,f=u*Math.cos(a),d=-u*Math.sin(a),m=t.brake||t.handbrake?1:.28,b=Math.min(n,.08);for(let g of this.wheels){let p=g.side,y=e.x+r*1.164+o*p*.71,M=e.z+o*1.164-r*p*.71,_=g.mark?Math.hypot(y-g.x,M-g.z):0;h<.09?g.mark=!1:(!g.mark||_>.32)&&(g.mark&&_<5&&(this.tracks.emit(24,g.x,g.z,g.nx,g.nz,y,M,f,d,g.length,g.length+_,.72*h),g.length=(g.length+_)%1e3),Object.assign(g,{mark:!0,x:y,z:M,nx:f,nz:d}));let S=Math.abs(e.wheelSpin*.335-e.speed),A=h*(.72+.28*_a(S/5))*(1-.39*l);for(g.smoke+=b*A*Math.min(57,20+e.speed),g.mist+=b*22*l,g.drops+=b*105*l;g.smoke>=1||g.mist>=1||g.drops>=1;){let T=jt()*b,w=y-e.vx*T,x=M-e.vz*T,v=g.drops>=1,E=!v&&g.mist>=1,P=p*(jt()+.2)*(v?2.4:1.35),C=v?.28+jt()*.53:.12+jt()*.22,D=e.vx*C+o*P,L=e.vz*C-r*P;if(v){g.drops--;let k=.12+jt()*.25;this.streaks.emit(k,w,.09,x,-.014,D,jt()*2.1,L,k,l*.44,.006+jt()*.009,0)}else{E?g.mist--:g.smoke--;let k=E?.25+jt()*.24:1.6+jt()*.85,q=(E?-.82:.64)*(.84+jt()*.62),H=E?.18*l:.38*A;this.clouds.emit(k,w,E?.12:.24,x,q,D,jt(),L,k,H,jt()*6.28,m)}}}}};var jl=class{constructor(e=!1){let t=this.n=e?64:96,n=this.h=e?12:18;this.scale=t/32,this.bytes=new Uint8Array(t*n*t),this.texture=new ci(this.bytes,t,n,t),this.texture.format=ei,this.texture.magFilter=this.texture.minFilter=at,this.texture.needsUpdate=!0,this.anchor=new U,this.active=!1,this.uniforms={wheelMist:{value:this.texture},mistOrigin:{value:this.anchor},mistActive:{value:!1},secondMotor:{value:new Ve},rearPower:{value:new ae}}}update(e,t,n,i){let{scale:r,anchor:o,uniforms:a}=this,c=t.clouds.mesh.visible||!!n?.clouds.mesh.visible;this.active=a.mistActive.value=c;let l=u=>.32+.68*Math.min(1,Math.max(0,-u.accel)*.135);if(a.rearPower.value.set(l(e),n?l(i):0),n&&a.secondMotor.value.set(i.x,i.z,Math.cos(i.heading),Math.sin(i.heading)),!c)return;let h=u=>Math.floor(u*r)/r-16;o.set(h(e.x),0,h(e.z)),this.bytes.fill(0),t.clouds.mesh.visible&&this.add(t),n?.clouds.mesh.visible&&this.add(n),this.texture.needsUpdate=!0}add(e){let t=e.clouds.buffer.array,n=e.clock.value,i=e.clouds.mesh.geometry.instanceCount,{scale:r,anchor:o}=this;for(let a=0;a<12*i;a+=12){let c=n-t[a+11],l=t[a+7];if(c>=l||c<-1e-4)continue;let h=(1-Math.exp(-1.9*c))/1.9,u=t[a+9]+c*Math.sin(5.7*t[a+9]),f=t[a+3]<0,d=t[a]+t[a+4]*h+Math.sin(u)*c*.3-o.x,m=t[a+2]+t[a+6]*h+Math.cos(u)*c*.3-o.z;if(d<0||d>32||m<0||m>32)continue;let b=t[a+1]+t[a+5]*h+(f?.04:.32)*c,g=Math.min(1,Math.max(0,c/l)),p=.54*Math.abs(t[a+3])*(1+(f?1.35:3.5)*Math.sqrt(g)),y=p*(f?.43:.88),M=Math.min(1,d*.46,m*.46,(32-d)*.46,(32-m)*.46),_=.76*t[a+8]*(1-g)*M/p;this.deposit(d*r-.5,b*r-.5,m*r-.5,Math.max(.92,p*r),Math.max(.87,y*r),_)}}deposit(e,t,n,i,r,o){let{n:a,h:c,bytes:l}=this,h=Math.max(0,Math.ceil(e-i)),u=Math.min(a-1,Math.floor(e+i)),f=Math.max(0,Math.ceil(t-r)),d=Math.min(c-1,Math.floor(t+r)),m=Math.max(0,Math.ceil(n-i)),b=Math.min(a-1,Math.floor(n+i)),g=1/(i*i),p=1/(r*r);for(let y=m;y<=b;y++)for(let M=f;M<=d;M++){let _=a*(c*y+M),S=1-(y-n)**2*g-(M-t)**2*p;if(!(S<=0))for(let A=h;A<=u;A++){let T=S-(A-e)**2*g;T>0&&(l[_+A]=Math.min(255,l[_+A]+Math.round(63.75*o*T*T)))}}}};var Yl=class{constructor(e,t=0,n=0){this.length=e,this.record=t,this.bestLap=n,this.reset()}reset(){this.outlap=!1,this.total=this.lapTime=this.progress=this.last=0,this.lap=1,this.cancel()}join(e){this.reset(),this.progress=this.last=e,this.outlap=e>0}cancel(){this.streak=this.grace=this.chain=0,this.multiplier=1}bank(){let e=Math.round(this.chain);return this.total+=e,this.record=Math.max(this.record,this.total),this.cancel(),e}update(e,t,n,i){let r=t-this.last;r>this.length/2&&(r-=this.length),r<-this.length/2&&(r+=this.length),this.last=t,this.progress+=r,this.lapTime+=n;let o={};return i>3.3?(this.chain>3&&(o.lost=!0),this.cancel()):e.drift>.1&&e.speed>7?(this.streak+=n*e.drift,this.multiplier=ot(1+Math.floor(this.streak/1.04),1,5),this.grace=1.55,this.chain+=n*e.speed*e.drift*this.multiplier*12):this.grace>0&&(this.grace-=n,this.grace<=0&&(o.points=this.bank())),this.progress>=this.length-.005&&(this.progress-=this.length,this.outlap?this.outlap=!1:(this.lap++,o.lapTime=this.lapTime,this.bestLap=this.bestLap?Math.min(this.lapTime,this.bestLap):this.lapTime),this.lapTime=0,o.points=this.bank()),o}};var Sa=class s extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,i=t.color!==void 0?new xe(t.color):new xe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Jn,u=new U,f=new U,d=new U,m=new Ce,b=new U(0,0,-1),g=new Ve,p=new U,y=new U,M=new Ve,_=new Ce,S=this.camera,A=new Vt(r,o,{samples:l,type:en}),T=new pt({name:c.name!==void 0?c.name:"unspecified",uniforms:Ll.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=A.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(w,x,v){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),m.extractRotation(v.matrixWorld),b.set(0,0,-1),b.applyMatrix4(m),b.add(d),y.subVectors(f,b),y.reflect(u).negate(),y.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(y),S.far=v.far,S.updateMatrixWorld(),S.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let P=S.projectionMatrix;M.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],M.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],M.z=-1,M.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(M)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-a,P.elements[14]=g.w,n.visible=!1;let C=w.getRenderTarget(),D=w.xr.enabled,L=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(A),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(x,S),w.xr.enabled=D,w.shadowMap.autoUpdate=L,w.setRenderTarget(C);let k=v.viewport;k!==void 0&&w.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}};Sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var tn=Object.freeze({rows:4096,road:56,width:128,curb:4,probeCols:12,probeRows:1024,probeHeights:[.58,2.55],lateral:10.4,probeSpan:9.75,sun:[.53,.18,-1],hall:{lo:102,hi:206,side:13.6,bay:8}});var sr=Object.freeze({shape:[256,12,256],base:[-464,0,-296],span:[512,18,640]});function mn(s,e,t,n,i,r=[0,-1,0]){var a;((a=s.userData).sources??(a.sources=[])).push([...e,...t.map(c=>c*n),i,...r])}var Dm=new dn(1,1,1),N_=new xi(.5,.5,1,10),O_=new U(0,1,0),z_=new Dt,je=(s,e,t)=>new U(s,e,t),ui=(s,e,t)=>new Dt().setFromEuler(new Wn(s,e,t,"YXZ"));function At(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Kl(s,e){let t=new Map,n=new xe,i=new Ce,r=new U,o=new U,a=new Dt,c=new U;function l(m,b,g,p,y,M,_){let S=[m.id,b.id,_].join("/");t.has(S)||t.set(S,{geometry:m,material:b,casts:_,matrices:[],colors:[]});let A=t.get(S),T=Array.isArray(g)?n.fromArray(g):n.set(g);A.colors.push(T.r,T.g,T.b),i.compose(p,M,y).toArray(A.matrices,A.matrices.length)}function h(m,b,g,p,y,M,_,S,A=z_,T=!0){l(Dm,m,b,o.set(g,p,y),c.set(M,_,S),A,T)}function u(m,b,g,p,y,M=0,_=!1){r.subVectors(p,g);let S=r.length();S<.001||l(M?Dm:N_,m,b,o.lerpVectors(g,p,.5),c.set(y,S,M||y),a.setFromUnitVectors(O_,r.normalize()),_)}function f(m,b,g,p,y=!1){for(let M=1;M<g.length;M++)u(m,b,g[M-1],g[M],p,0,y)}function d(){for(let m of t.values()){let b=new Kt(m.geometry,m.material,m.colors.length/3);b.instanceMatrix.array.set(m.matrices),b.instanceColor=new Rn(new Float32Array(m.colors),3),b.castShadow=m.casts&&!m.material.transparent&&!m.material.isMeshBasicMaterial,b.receiveShadow=!!m.material.isMeshStandardMaterial,b.name=e+" / "+m.material.name,m.material.isMeshBasicMaterial&&(b.userData.lightSource=!0),s.add(b)}}return{block:h,strut:u,run:f,commit:d}}function Zl(s,e,t,n=.4){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Gt(i);return r.colorSpace=lt,r.anisotropy=8,new it({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.44})}function Fm(s,e,{block:t,strut:n,run:i},r,o){let a=At(8960),c=new it({name:"Tyre stock",roughness:.91,metalness:.02}),l=new it({name:"Tool steel",roughness:.52,metalness:.39}),h=new it({name:"Wooden pallets",roughness:.82});for(let C of[c,l,h])C.userData.lightChart="props";let u=1646628,f=11019804,d=10591630,m=12369068,b=13089175,g=[f,1790283,3426665,8536618],p=[[.201,-.078],[.203,-.097],[.213,-.103],[.228,-.098],[.267,-.109],[.289,-.104],[.309,-.084],[.315,-.058],[.306,-.053],[.315,-.048],[.315,-.006],[.306,-.001],[.315,.004],[.315,.049],[.306,.054],[.315,.059],[.309,.084],[.289,.104],[.267,.109],[.228,.098],[.213,.103],[.203,.097],[.201,.078],[.291,.065],[.291,-.065],[.201,-.078]],y=new ia(p.map(([C,D])=>new ae(C,D)),24),M=[],_=new xe;function S(C,D,L,k,q=!1){let H=ui(q?Math.PI/2:0,k,0),ie=new Ce().compose(je(C,D,L),H,je(1,1,1));M.push([ie,.012+a()*.013])}let A=[[-1,106,1],[-1,122,2],[-1,146,3],[-1,162,0],[-1,178,2],[-1,194,1],[1,114,2],[1,130,0],[1,138,3],[1,154,1],[1,170,2],[1,186,0]];for(let[C,D,L]of A){let k=g[L],q=(le,be,Ee)=>je(C*(12.22-le),be,D+C*Ee),H=(le,be,Ee,J,oe,Q,me,we,Re=!1,Xe=0)=>{let I=q(Ee,J,oe);t(le,be,I.x,I.y,I.z,Q,me,we,Xe?ui(0,Xe,0):void 0,Re)},ie=(...le)=>H(l,...le),se=(le,be,Ee,J=u)=>n(l,J,q(...le),q(...be),Ee);if(L===0||L===2){ie(k,0,.676,-.81,.75,1.1,1.67,!0),ie(u,.38,.693,-.81,.02,1.02,1.53),ie(d,0,1.245,-.81,.86,.074,1.736);for(let be=0;be<7;be++){let Ee=a()<.17?.05+.23*a():0,J=1.093-be*.138;ie(k,.334+Ee,J,-.81,.15,.124,1.483),ie(m,.422+Ee,J+.048,-.81,.026,.022,1.42)}for(let be of[-1,1])for(let Ee of[-1,1])H(c,u,.29*be,.06,-.81+.63*Ee,.11,.142,.099);for(let be=0;be<4;be++){let Ee=-1.406+be*.156;se([.19,1.28,Ee],[.19,1.53,Ee],.096,[b,f,3363681,d][be]),se([.19,1.52,Ee],[.19,1.57,Ee],.049,be%2?u:f)}ie(8859686,.18,1.371,-.32,.33,.207,.243),se([.32,1.367,-.32],[.522,1.367,-.32],.053,d),se([.52,1.214,-.14],[.52,1.491,-.451],.023,m);let le=L===0?[1,.47,.224]:[.461,.89,1];se([-.286,1.28,-1.44],[-.44,1.97,-1.44],.036),se([-.44,1.97,-1.44],[.22,2.11,-1.05],.036),ie(u,.212,2.087,-1.046,.24,.153,.566,!0),H(o,le.map(be=>be*5.72),.212,2.004,-1.046,.211,.029,.519),mn(s,q(.212,1.95,-1.046).toArray(),le,11.2,.37,[-C*.54,-1,.03])}else{for(let le of[.248,.947,1.642,2.332])ie(5267555,-.15,le,-.77,.89,.066,1.91,!0);for(let le of[.264,-.559])for(let be of[-1.68,.145])ie(5923419,le,1.212,be,.055,2.39,.056,!0);se([-.565,.22,-1.61],[-.565,2.315,.136],.031),se([-.565,.22,.136],[-.565,2.315,-1.61],.031);for(let le=0;le<3;le++)for(let be=0;be<3;be++){if(a()<.19)continue;let Ee=.219+a()*.313,J=.291+.693*le+Ee*.5,oe=-1.354+.592*be,Q=a()*.114;H(h,a()<.52?9201479:11766104,-.174+Q,J,oe,.598,Ee,.537,!0),H(h,b,.129+Q,J,oe,.013,Ee,.053),ie(b,.133+Q,J+.037,oe+.116,.012,.081,.129)}}for(let le=0;le<3;le++)H(h,6900015,-.083,.034,.73+le*.824,1.03,.122,.132);for(let le=0;le<6;le++)H(h,le%2?9136967:7623990,-.084,.126,.673+le*.331,1.03,.073,.282);if(L===1)for(let le=0;le<6;le++){let be=q(-.097,.485,.936+.216*le);S(be.x,be.y,be.z,0,!0)}else for(let le of[1.043,1.806]){let be=3+Math.floor(a()*5);for(let Ee=0;Ee<be;Ee++){let J=q(-.06+.069*a(),.271+Ee*.216,le+.056*a());S(J.x,J.y,J.z,a()*.25)}}let he=q(-.04,2.32,-2.174),ue=[];for(let le=0;le<=72;le++){let be=le*Math.PI/12;ue.push(je(he.x+C*.0022*le,he.y-.47+.475*Math.cos(be),he.z+.288*Math.sin(be)))}ue.push(q(.189,1.16,-1.89),q(.31,.67,-1.78),q(.34,.21,-1.62)),i(r,L%2?9516571:2238249,ue,.029),se([-.91,2.336,-2.174],[.26,2.336,-2.174],.067,d)}let T=new Kt(y,c,M.length);T.name="Service / spare tyres",M.forEach(([C,D],L)=>{T.setMatrixAt(L,C),T.setColorAt(L,_.setScalar(D))}),T.castShadow=T.receiveShadow=!0;let w=[],x=[0,2,4,7,15,18,20,22,24,25],v=p.length;for(let C=0;C<24;C+=2)for(let D=1;D<x.length;D++){let L=C*v+x[D-1],k=L+2*v,q=(C+2)*v+x[D],H=q-2*v;w.push(L,k,H,q,H,k)}let E=y.index,P=new ks(w,1);T.onBeforeRender=(C,D,L)=>{let k=L.position;y.index=Math.abs(k.x)>48||k.z<59||k.z>249||k.y<0||L.parent?.isCubeCamera?P:E},T.onBeforeShadow=()=>{y.index=P},T.onAfterRender=T.onAfterShadow=()=>{y.index=E},e.add(T)}var{lo:Ta,hi:Ql,side:eh,bay:Jl}=tn.hall,rr=2172201,gs=3753803,$l=8665129,Um=3762018,km=12091456;var Nm=9737094,Hf=15242793,Om=[4.75,5.8,6],B_=[8.7,2.75,.47],zm=[7.8,.075,.012];function Zi(s,e){let t=Ye.smoothstep;return t(e,Ta-8,Ta+7)*(1-t(e,Ql-7,Ql+8))*(1-t(Math.abs(s),eh-1,eh+4))}function H_(){return Zl(1536,208,(s,e,t)=>{s.fillStyle="#152e33",s.fillRect(0,0,e,t),s.strokeStyle="#bcc3ae",s.lineWidth=4,s.strokeRect(9,9,e-18,t-18),s.fillStyle="#f8ab47",s.fillRect(16,16,202,176),s.fillStyle="#132630",s.font="900 161px Arial",s.fillText("07",26,161),s.fillStyle="#ecebdd",s.font="700 93px sans-serif",s.fillText("\u6771\u6E7E\u57E0\u982D  \u8377\u5F79\u4E0A\u5C4B",290,106),s.font="bold 47px Arial",s.fillText("E A S T   P I E R     /     T R A N S I T   S H E D",298,170),s.fillStyle="#f8ab47",s.fillRect(1216,29,4,151),s.textAlign="center",s.font="900 93px Arial",s.fillText("\u2191  \u2191",1375,145)},.32)}function V_(){return Zl(512,768,(s,e,t)=>{s.fillStyle="#e1dfbf",s.fillRect(0,0,e,t),s.fillStyle="#c1331c",s.fillRect(12,12,e-24,144),s.fillStyle="#fff",s.font="900 90px sans-serif",s.textAlign="center",s.fillText("\u706B\u6C17\u53B3\u7981",256,114),s.strokeStyle="#ac301c",s.lineWidth=30,s.beginPath(),s.arc(256,383,169,0,Math.PI*2),s.stroke(),s.fillStyle="#25282e",s.beginPath(),s.moveTo(252,234),s.bezierCurveTo(385,347,211,340,349,346),s.bezierCurveTo(375,583,100,539,171,364),s.bezierCurveTo(175,433,247,339,252,234),s.fill(),s.beginPath(),s.moveTo(130,261),s.lineTo(381,498),s.stroke(),s.font="bold 37px Arial",s.fillText("NO OPEN FLAMES",256,644),s.font="bold 39px sans-serif",s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916\u7ACB\u5165\u7981\u6B62",256,712);let n=At(127);for(let i=0;i<6500;i++)s.fillStyle=i%5?"#3e30211f":"#ddd7c24b",s.fillRect(e*n(),t*n(),n()*6,n()*5)},.08)}function Bm(s,e){let t=new mt;t.name="East Pier \u2022 Transit Shed 07";let n=Kl(t,"Transit shed"),{block:i,strut:r,run:o,commit:a}=n,c=At(1248),l=(p,y,M)=>new it({name:p,roughness:y,metalness:M}),h=l("Oxidized metal",.59,.48),u=l("Painted concrete",.85,.01),f=l("Glazing",.21,.38);Object.assign(f,{transparent:!0,opacity:.24,depthWrite:!1});let d=new gt({name:"Luminous tubes"}),m=H_(),b=V_(),g=Zl(512,192,(p,y,M)=>{p.fillStyle="#1c191a",p.fillRect(0,0,y,M),p.strokeStyle="#eda23d",p.lineWidth=6,p.strokeRect(12,12,y-24,M-24),p.fillStyle="#efa538",p.font="bold 117px Arial",p.textAlign="center",p.fillText("12.5 t",256,134)},.13);h.userData.wear="paint",u.userData.wear="masonry",h.userData.lightChart=u.userData.lightChart="hall";for(let p of[-1,1]){let y=eh*p,M=ui(0,-p*Math.PI/2,0),_=(T,w,x,v=0,E=!1,P=gs)=>r(h,P,T,w,x,v,E),S=(T,w,x,v,E,P,C,D,L=!1)=>i(h,T,w,x,v,E,P,C,D,L);i(u,6843494,p*12.13,-.55,154,3.38,1.04,104),i(u,7432536,y+p*.21,1.04,154,.42,2.08,104),i(u,11906454,y+p*.21,11.33,154,.42,1.66,104),i(u,3165777,y-p*.03,.93,154,.045,1.51,104),S(Hf,y-p*.062,1.78,154,.024,.073,104),S(rr,y-p*.045,2.12,154,.33,.115,104);let A=ui(0,0,-p*Math.atan2(4.7,13.6));for(let T=0;T<10;T++){let w=(T+.5)/10;i(h,T%3?5329743:5656131,p*(1-w)*13.6,11.967+4.7*w,154,1.466,.15,104,A),S(gs,p*(1-w)*13.6,11.74+4.7*w,154,.19,.19,104,A,!0)}i(h,rr,y-p*.08,10.49,154,.42,.26,104),i(h,Um,y-p*.41,8.58,154,.74,.32,104),S(km,y-p*.91,8.53,154,.34,.055,104);for(let T=Ta;T<=Ql;T+=Jl){let w=y-p*.53;i(h,gs,w,5.94,T,1.04,11.88,.16);for(let C of[-.52,.52])i(h,Um,w+C,5.83,T,.097,11.66,.58),S(5662043,w+C-p*.055,5.67,T,.05,11.24,.05);i(u,9012596,w,.448,T,1.58,.895,1.34),S($l,w,.927,T,1.38,.134,.98);for(let C of[1.3,5.36,8.49,11.17]){S(4608589,w-p*.615,C,T,.11,.62,.59);for(let D of[-.196,.196])for(let L of[-.176,.176])S(Nm,w-p*.691,C+L,T+D,.07,.058,.058)}let x=je(y-p*.83,8.9,T);_(x,je(p*8.98,11.68,T),.31,.31,!0),_(je(y,11.68,T),je(0,16.38,T),.35,.38,!0),_(je(y,11.56,T),je(0,11.56,T),.23,.22,!0);for(let C=0;C<9;C++){let D=L=>je(p*(eh-L*1.51),L%2?11.5+.517*L:11.58,T);_(D(C),D(C+1),.13,.14,!0),C%2&&_(D(C),je(D(C).x,11.64,T),.068,.074,!0)}if(T===Ql)break;let v=T+4,E=p<0&&[118,134,166,182].includes(T),P=E?6.62:2.18;for(let C=1;C<7;C++)i(h,gs,y,(10.48+P)/2,T+C*Jl/7,.14,10.48-P,.069);for(let C=1;C<=5;C++)2.18+1.385*C>=P&&i(h,gs,y,2.18+1.385*C,v,.14,.064,8);if(E){i(h,8549730,y+p*.09,4.35,v,.22,4.51,7.86);for(let C=0;C<25;C++)S(4275768,y-p*.043,2.24+.175*C,v,.058,.043,7.72);S($l,y-p*.07,6.6,v,.42,.43,7.84)}for(let C=0;C<7;C++)for(let D=0;D<6;D++){let L=2.873+1.385*D;if(L<P||c()<.26)continue;let k=c();i(f,k<.25?9678246:k<.7?7901842:12963243,y+p*.075,L,T+(C+.5)*Jl/7,.022,1.318,1.08,void 0,!1)}T%24===6&&(_(je(y-p*.1,2.18,T),je(y-p*.1,10.43,T+8),.096,.09,!0),_(je(y-p*.1,2.18,T+8),je(y-p*.1,10.43,T),.096,.09,!0)),(T-Ta)%16===0&&(i(b,16777215,w-p*.73,3.6,T,.644,.967,.027,M,!1),S(gs,w-p*.94,5.66,T,.57,.16,1.38),i(d,B_,w-p*1.176,5.54,T,.195,.124,1.174,void 0,!1),mn(s,[w-p*1.198,5.39,T],[1,.414,.108],31,.61,[-p*.65,-1,0]));for(let C=0;C<3;C++){let D=2.53+.313*C;_(je(y-p*1.23,D,T),je(y-p*1.23,D,T+Jl),.153-.03*C,0,!0,[$l,rr,Nm][C]);for(let L of[.42,4,7.38])_(je(y-p*1.23,D,T+L),je(y-p*1.23,D,T+L+.083),.218-.03*C,0,!1,km)}if(c()<.42){let C=y-p*1.34;o(h,$l,[je(C,2.52,T+.6),je(C,2.79,T+.3),je(C,6.36,T+.3),je(C,6.65,T+1),je(C,6.65,T+6.76),je(C,6.27,T+7.15),je(C,2.55,T+7.15)],.118),S(rr,C,4.65,T+.3,.45,.77,.62),i(d,zm,C-p*.233,4.82,T+.3,.018,.032,.273,void 0,!1)}for(let C=0;C<2;C++){let D=[],L=.33+c()*.8;for(let k=0;k<=8;k++)D.push(je(y-p*(1.46+C*.11),7.74-L*Math.sin(k/8*Math.PI),T+k));o(h,rr,D,.048)}for(let C of[-2,2]){let D=p*6.88,L=v+C,k=c()<.13;_(je(D,11.59,L),je(D,9.39,L),.049),S(gs,D,9.39,L,.44,.17,2.77,void 0,!0),i(d,k?5725276:Om,D,9.276,L,.33,.077,2.56,void 0,!1),k||mn(s,[D,9.125,L],[.56,.787,1],26,1.24)}S(gs,p*11.97,7.145,v,2.11,.119,8,void 0,!0),S(10374692,p*10.93,7.23,v,.074,.173,8);for(let C of[7.77,8.3])_(je(10.91*p,C,T),je(10.91*p,C,T+8),.058,0,!1,Hf);for(let C=0;C<4;C++)S(12415797,p*10.91,7.78,T+C*2,.063,1.12,.067)}for(let T=0;T<8;T++){let w=Ta+4+T*13;i(u,6708826,p*12,-4.4,w,2.12,8.65,2.22)}}for(let p of[126,178]){for(let M of[-1.27,1.27]){i(h,11751201,0,9.34,p+M,25.73,1.174,.47);for(let _ of[8.74,9.93])i(h,14383401,0,_,p+M,25.97,.131,.74);for(let _=-12;_<=12;_++)i(h,8861460,_,9.34,p+M,.072,1.06,.69,void 0,!1)}let y=p===126?-7.64:9.06;i(h,5257257,y,10.19,p,3.76,.92,3.56),i(h,14980402,y,8.426,p,2.45,.56,2.66);for(let M of[-1,1])r(h,rr,je(y+M*.33,8.3,p),je(y+M*.21,6.81,p),.056),i(d,zm,y+M*.98,8.11,p+1.22,.143,.113,.143,void 0,!1);i(h,Hf,y,6.71,p,.79,.6,.55),i(g,16777215,y,9.38,p+1.67,2.41,.92,.043,void 0,!1)}i(m,16777215,-.32,8.1,180,11.78,1.589,.115);for(let p of[-5,0,5])i(h,rr,p,8.41,179.68,.113,1.94,.077),i(d,Om,p,8.964,180.106,1.2,.055,.095,void 0,!1);return Fm(s,t,n,h,d),a(),s.add(t),t}function Vf(){let s=[],e=[],t=[],n=new xe;function i(o,a,c,l=20,h=12){let u=new ds(a.map(([b,g,p])=>je(b,g,p))),f=s.length/3,d=je(...c),m=new U;for(let b=0;b<=l;b++){let g=b/l,p=u.getPoint(g),y=u.getTangent(g);d.addScaledVector(y,-y.dot(d)).normalize(),m.crossVectors(y,d).normalize();let M=g*(a.length-1),_=Math.min(a.length-2,Math.floor(M)),S=A=>Ye.lerp(a[_][A],a[_+1][A],M-_);n.set(o);for(let A=0;A<h;A++){let T=2*Math.PI*A/h,w=p.clone().addScaledVector(d,S(3)*Math.cos(T)).addScaledVector(m,S(4)*Math.sin(T));s.push(...w.toArray());let x=1-.062*Math.cos(8*T)-.12*Math.sin(g*Math.PI)**8;if(e.push(n.r*x,n.g*x,n.b*x),b>0){let v=f+b*h+A,E=f+b*h+(A+1)%h;t.push(v-h,E-h,v,E-h,E,v)}}}}function r(){let o=new ct;return o.setAttribute("position",new Oe(s,3)),o.setAttribute("color",new Oe(e,3)),o.setIndex(t),o.computeVertexNormals(),o}return{piece:i,build:r}}var Aa=2106152,Ea=1118742,Hm=4145992,G_=12894388,Vm=12924954;function W_(){let{piece:s,build:e}=Vf(),t=[0,1,0];s(Aa,[[.199,-.053,.103,.026,.023],[.18,-.028,.067,.037,.027],[.164,-.006,.035,.047,.023],[.165,.002,.021,.045,.016],[.183,.003,.013,.039,.012],[.186,.004,.009,.03,.004]],t),s(Hm,[[.2,-.05,.103,.019,.015],[.191,-.027,.073,.032,.022],[.181,-.003,.043,.038,.013],[.187,.005,.027,.031,.006],[.19,.005,.021,.014,.001]],t);for(let n=0;n<4;n++){let i=.033-.021*n,r=.158-i*i*2.7,o=[.0108,.0111,.0101,.0091][n];s(n===0?Hm:Aa,[[r+.005,i-.009,.036,o,o],[r+.022,i,.022,o,o*1.1],[r+.025,i,0,o,o],[r+.014,i+.001,-.019,o,o],[r-.004,i+.002,-.023,o,o*.92],[r-.016,i+.003,-.014,o*.78,o*.81],[r-.016,i+.003,-.01,.003,.002]],t,21),s(Ea,[[r+.02,i,.025,o*.68,o*.57],[r+.028,i,.019,o*.92,o*.77],[r+.031,i,.01,o*.78,o*.48],[r+.031,i,.005,o*.32,.001]],t,8)}s(Aa,[[.169,-.016,.055,.023,.02],[.146,-.004,.03,.019,.016],[.142,.014,.016,.014,.015],[.141,.037,.006,.013,.012],[.141,.053,-.003,.011,.011],[.141,.057,-.003,.004,.002]],[1,0,0]);for(let n=0;n<2;n++){let i=n?1:-1;s(n?Vm:G_,[[.207,-.043+i*.021,.094,.002,.002],[.207,-.022+i*.028,.065,.0028,.0028],[.19,.002+i*.034,.043,.0022,.0022],[.19,.009+i*.033,.025,.001,.001]],t,14,6)}for(let[n,i]of[Aa,Ea,Vm,Ea].entries()){let r=.091+n*.0095;s(i,[[.2,-.05,r,.036,.032],[.201,-.054,r+.004,.038,.035],[.203,-.056,r+.011,.037,.033]],[1,0,0],4)}return e()}function X_(){let{piece:s,build:e}=Vf(),t=[];for(let n=0;n<=22;n++){let i=n/22,r=.036+.031*i+.005*Math.sin(i*54)+.002*Math.cos(i*103);t.push([0,i,0,r,r*.9])}return s(1579553,t,[1,0,0],55,18),e()}function Gm(s,e){let t=W_(),n=X_(),i=new it({name:"Stitched driving gloves",vertexColors:!0,roughness:.83,metalness:.022,emissive:526344,side:wt}),r=je(0,1,0),o=[];for(let c of[-1,1]){let l=new Ge(t,i);l.scale.x=c;let h=c*.195;l.rotation.z=h,s.add(l);let u=je(.204,-.056,.12),f=new Ge(n,i);e.add(f),o.push({glove:l,forearm:f,wrist:u,elbow:je(.367+c*.232,.523,.136)})}let a=new U;return c=>{s.updateMatrix();for(let{glove:l,forearm:h,wrist:u,elbow:f}of o)l.visible=h.visible=c,c&&(l.updateMatrix(),h.position.copy(u).applyMatrix4(l.matrix).applyMatrix4(s.matrix),a.subVectors(f,h.position),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(r,a.normalize()))}}function q_(){let{piece:s,build:e}=Vf(),t=[1,0,0];s(Aa,[[0,.357,.15,.071,.055],[0,.418,.147,.143,.099],[0,.582,.168,.149,.119],[0,.767,.231,.179,.129],[0,.816,.259,.193,.112],[0,.86,.26,.125,.089],[0,.882,.26,.031,.044]],t,26,18);for(let n of[-1,1]){let i=n*.161,r=n*.092;s(Ea,[[i*.71,.84,.247,.054,.053],[i,.802,.231,.082,.082],[n*.195,.714,.192,.069,.064],[n*.216,.602,.147,.062,.068],[n*.232,.523,.136,.064,.056],[n*.235,.493,.132,.022,.025]],t,18,13),s(8726551,[[r,.463,.088,.022,.011],[r*.81,.619,.051,.025,.012],[r,.764,.105,.026,.011],[r,.854,.169,.026,.013],[r,.87,.26,.025,.012],[r,.842,.362,.022,.014]],t,18,9),s(11248263,[[i,.831,.18,.011,.008],[n*.217,.819,.213,.012,.01],[n*.24,.724,.146,.011,.009],[n*.26,.61,.117,.008,.008]],[0,0,1],12,8)}return s(Ea,[[0,.817,.258,.074,.067],[0,.849,.252,.084,.079],[0,.945,.237,.073,.071]],t),e()}function j_(){let s=[],e=[],t=[],n=[],i=[[-.143,.064,.114,.04],[-.137,.089,.152,.08],[-.128,.106,.165,.102],[-.119,.113,.17,.116],[-.092,.126,.174,.125],[-.061,.131,.166,.137],[-.044,.132,.159,.145],[-.033,.132,.157,.148],[.006,.133,.153,.152],[.048,.13,.141,.143],[.059,.126,.136,.14],[.065,.123,.127,.139],[.088,.112,.111,.13],[.115,.093,.086,.101],[.138,.068,.061,.072],[.149,.046,.036,.045],[.155,.012,.01,.017],[.156,2e-4,2e-4,2e-4]],r=72,o=new xe;for(let f=0;f<i.length-1;f++)for(let d=0;d<r;d++){let m=(d+.5-r/2)*2*Math.PI/r,b=Math.abs(m)<1.44,g=f>=6&&f<=9&&b,p=b&&(f===6||f===9||Math.abs(m)>1.306&&g),y=f===2||f===10,M=f===4&&Math.abs(m)<.4||f===11&&Math.abs(Math.abs(m)-.61)<.095,_=Math.abs(m)>.61&&Math.abs(m)<.887&&f>10,S=p||M||f===0?1053463:g?1515818:y?12990489:_?3159610:15392714,A=s.length/3;for(let[T,w]of[[d,f],[d+1,f],[d+1,f+1],[d,f+1]]){let[x,v,E,P]=i[w],C=(T-r/2)*2*Math.PI/r,D=Math.cos(C),L=g?1.022:1;s.push(v*Math.sin(C)*L,x,-D*(D>0?E:P)*L),o.set(S),e.push(o.r,o.g,o.b),n.push(g?1:0)}t.push(A,A+2,A+1,A,A+3,A+2)}let a=new ct;a.setAttribute("position",new Oe(s,3)),a.setAttribute("color",new Oe(e,3)),a.setAttribute("visor",new Oe(n,1)),a.setIndex(t),a.computeVertexNormals();let c=a.attributes.position,l=a.attributes.normal,h=new Map,u=[];for(let f=0;f<c.count;f++){let d=[c.getX(f),c.getY(f),c.getZ(f)].map(m=>Math.round(m*1e4)).join();u.push(d),h.has(d)||h.set(d,new U),h.get(d).add(new U().fromBufferAttribute(l,f))}for(let f of h.values())f.normalize();for(let f=0;f<u.length;f++){let d=h.get(u[f]);l.setXYZ(f,d.x,d.y,d.z)}return a}function Wm(s){let e=new mt;e.name="Pilot",e.position.x=.3668;let t=new it({name:"Harness and suit",vertexColors:!0,side:wt,roughness:.87}),n=new it({name:"Enamel and visor",vertexColors:!0,roughness:.24,metalness:.14,envMapIntensity:.41});n.onBeforeCompile=o=>{o.vertexShader=`attribute float visor;varying float reflective;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
reflective=visor;`),o.fragmentShader=`varying float reflective;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.29,.123,reflective);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.117,.79,reflective);")};let i=new Ge(j_(),n);i.name="Full-face helmet";let r=new Ge(q_(),t);return r.receiveShadow=i.receiveShadow=!0,e.add(r,i),s.add(e),(o,a)=>{e.visible=!a;let c=Ye.clamp(o.lateralAccel/18,-1,1),l=Ye.clamp(o.accel/15,-1,1);i.position.set(c*.014,1.043,.247+.008*l),i.rotation.set(.046+l*.035,.16*c-.68*o.slip,-.088*c,"YXZ")}}function Y_(s){let e=document.createElement("canvas");e.width=896,e.height=224;let t=e.getContext("2d"),n=new Gt(e);n.colorSpace=lt,n.anisotropy=4;let i=new Ge(new Ct(.278,.0695),new gt({name:"Fluorescent digital cluster",map:n,color:new xe(1.34,1.43,1.46)}));i.position.set(.3668,.795,-.534),i.rotation.x=-.19,s.add(i);let r="#60ffdf",o="#0f2725",a="#ff612c",c=[63,6,91,79,102,109,125,7,127,111];function l(u,f,d){let m=c[d]||0;t.save(),t.translate(u,f),t.transform(1,0,-.079,1,0,0);for(let[b,[g,p,y]]of[[4,0,0],[63,4,1],[63,72,1],[4,135,0],[0,72,1],[0,4,1],[4,67,0]].entries())t.save(),t.translate(g,p),y&&t.rotate(Math.PI/2),t.fillStyle=m&1<<b?r:o,t.beginPath(),t.moveTo(0,0),t.lineTo(7,-7),t.lineTo(50,-7),t.lineTo(57,0),t.lineTo(50,7),t.lineTo(7,7),t.closePath(),t.fill(),t.restore();t.restore()}let h="";return(u,f)=>{if(i.visible=f,!f)return;let d=Math.round(u.speed*3.6),m=Math.round(u.rpm/200),b=[d,m,u.gear,Math.round(u.boost*12)].join("/");if(h!==b){h=b,t.fillStyle="#060c0c",t.fillRect(0,0,896,224),t.textAlign="left",t.fillStyle=r,t.font="bold 22px Arial",t.fillText("\xD71000 r/min",24,38);for(let g=0;g<=40;g++){let p=28+g*6.6,y=14+75*Math.pow(g/40,1.7);t.fillStyle=g<=m?g<33?r:a:o,t.fillRect(p,157-y,5,y),g%5===0&&(t.fillStyle=g<33?r:a,t.fillText(g/5,p-4,188),t.fillRect(p,145-y,6,7))}l(337,39,d>=100?Math.floor(d/100):-1),l(420,39,d>=10?Math.floor(d/10)%10:-1),l(503,39,d%10),t.fillStyle=r,t.font="bold 22px Arial",t.fillText("km/h",494,205),t.fillStyle=m>34?a:"#e0eee3",t.font="bold 87px monospace",t.fillText(u.gear<0?"R":u.gear,632,128),t.font="bold 19px Arial",t.fillText("N\u2082O",638,196);for(let g=0;g<12;g++)t.fillStyle=g/12<u.boost?r:o,t.fillRect(638+g*17,146,14,20);n.needsUpdate=!0}}}var Ji={low:.069,range:1.505,rate:5.62,axes:[-.059,.538]};function K_(s){let e=new mt;e.name="Windshield linkage";let t=new it({name:"Wiper blade",color:1382688,roughness:.56,metalness:.27}),n=new dn(1,1,1),i=[];for(let h of Ji.axes)for(let[u,f,d,m]of[[0,.363,.011,.017],[.12,.37,.008,.007],[.37,.632,.008,.007]]){let b=new Ge(n,t);e.add(b),i.push({pivot:h,from:u,to:f,width:d,offset:m,blade:b})}s.add(e);let r=je(0,0,0),o=je(0,0,0),a=je(0,0,0),c=je(1,0,0);function l(h,u,f,d,m){let b=u-Math.cos(d)*f,g=f*Math.sin(d);return h.set(b,.865+g*.5+m,-.778+g*.866+.193*b*b-m*.45)}return(h,u)=>{if(e.visible=u,!u)return;let f=Ji.low+.5*Ji.range*(1-Math.cos(h));for(let{pivot:d,from:m,to:b,width:g,offset:p,blade:y}of i)l(r,d,m,f,p),l(o,d,b,f,p),a.subVectors(o,r),y.position.lerpVectors(r,o,.5),y.scale.set(a.length()+.005,g,g),y.quaternion.setFromUnitVectors(c,a.normalize())}}function Xm(s,e,t){let n=e.getObjectByName("SteeringWheel"),i=new mt;i.name="Steering hub",n.getWorldPosition(i.position),n.getWorldQuaternion(i.quaternion),s.add(i),i.attach(n);let r=i.quaternion.clone(),o=Gm(i,s),a=Wm(s),c=Y_(s),l=K_(s),h=new Ge(new dn(.016,.029,.027),new it({name:"Centre marker",color:16296244,roughness:.69,emissive:4334596}));h.position.set(0,.158,-.003),i.add(h);let u=je(0,0,1),f=new Dt,d=0;return(m,b,g,p)=>{d=Ye.damp(d,1.16*Math.tanh(m.steerAngle*3.8),19,b),i.quaternion.copy(r).multiply(f.setFromAxisAngle(u,d)),t.visible=!g,o(!0),a(m,g),c(m,g),l(p.wipePhase,p.rain>.025)}}var qm=`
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
    float fraction=(angle-${Ji.low})/${Ji.range};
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
    float density=windshield.x*min(residual(p,${Ji.axes[0]}),residual(p,${Ji.axes[1]}));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`;var Ra=["\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0430\u0441","\u041D\u043E\u0447\u043D\u043E\u0439 \u043B\u0438\u0432\u0435\u043D\u044C","\u0421\u0438\u043D\u0438\u0435 \u0441\u0443\u043C\u0435\u0440\u043A\u0438"],Ti=class{constructor(e=0){this.index=e%Ra.length,this.rain=+(this.index===1),this.night=this.index===1?1:this.index===2?.8:0,this.day=this.index===1?.046:this.index===2?.22:1,this.sun=this.index===0?1:0,this.electric=this.index===1?1.23:this.index===2?1:.32,this.shelter=0,this.wetness=.81,this.uniform={value:new Ve},this.change=0,this.wipePhase=0,this.glassWet=0,this.update({x:0,z:186},0)}get name(){return Ra[this.index]}next(){this.index=(this.index+1)%Ra.length,this.change=2.5}update(e,t){let n=this.index,i=this.change?1-Math.exp(-t*3.35):1,r=(o,a)=>o+(a-o)*i;this.night=r(this.night,n===1?1:n===2?.8:0),this.rain=r(this.rain,n===1?1:0),this.sun=r(this.sun,n===0?1:0),this.electric=r(this.electric,n===1?1.23:n===2?1:.32),this.day=r(this.day,n===1?.046:n===2?.22:1),this.wetness=r(this.wetness,n===1?1:n===2?.64:.81),this.shelter=Zi(e.x,e.z),this.glassWet=Ye.damp(this.glassWet,this.rain*(1-this.shelter),1.3,t),this.rain>.025?this.wipePhase=(this.wipePhase+t*Ji.rate)%(2*Math.PI):this.wipePhase=0,this.change=Math.max(0,this.change-t),this.uniform.value.set(this.night,this.rain,this.wetness,this.sun)}};function Z_(s){let e=[],t=[],n=[];for(let r=0;r<=s.points.length;r++){let o=r*s.step;for(let c of[-1,1]){let l=c*(hi+.08),h=s.at(o,l);e.push(h.x,-h.z,0),t.push(l,o)}let a=2*r;r&&n.push(a-2,a-1,a,a,a-1,a+1)}let i=new ct;return i.setAttribute("position",new Oe(e,3)),i.setAttribute("uv",new Oe(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function jm(s,e,t,n=new Ti){let i=new Sa(Z_(e),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.001});i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i.renderOrder=-1;let r=i.onBeforeRender;i.onBeforeRender=function(m,b,g){let p=g.projectionMatrix.elements,y=p[8],M=p[9];p[8]=p[9]=0;try{r.call(this,m,b,g)}finally{p[8]=y,p[9]=M}};let o=i.getRenderTarget();o.texture.generateMipmaps=!0,o.texture.minFilter=Ft;let{textureMatrix:a,tDiffuse:c}=i.material.uniforms,l=new Ve,h=new Ve,u=new ae,f={value:0},d={value:0};i.material=new it({map:t.asphalt,normalMap:t.normal,normalScale:new ae(.37,.37),roughnessMap:t.roughness,roughness:.62,envMapIntensity:.12});for(let m of[t.asphalt,t.roughness,t.normal])m.repeat.setScalar(1/5.1);return i.material.onBeforeCompile=m=>{Object.assign(m.uniforms,{textureMatrix:a,mirrorTex:c,oldTar:{value:t.cracks},pose:{value:l},brake:f,clock:d,climate:n.uniform,partnerPose:{value:h},partnerState:{value:u}}),m.vertexShader=`
      uniform mat4 textureMatrix;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
    `+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projMirror = textureMatrix * vec4(position,1.);
      lane = uv;
      roadXZ = vec2(position.x,-position.y);
    `),m.fragmentShader=`
      uniform sampler2D mirrorTex;
      uniform sampler2D oldTar;
      uniform vec4 pose;
      uniform vec4 partnerPose;
      uniform vec2 partnerState;
      uniform float brake,clock;
      uniform vec4 climate;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
      float stripe(float d, float width, float pixel) {
        return 1.-smoothstep(width-pixel,width+pixel,abs(d));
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
    `+m.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float v=lane.y;
      float x=abs(lane.x);
      float pixel=clamp(fwidth(lane.x)*.6,.002,.15);
      vec3 cracked = texture2D(oldTar,roadXZ*.112).rgb;
      float wear = texture2D(map,roadXZ*vec2(.07,.13)).g;
      float big = texture2D(oldTar, roadXZ*.031).g;
      float grit = texture2D(roughnessMap,vRoughnessMapUv).g;
      float shed=(1.-smoothstep(${tn.hall.side-1},${tn.hall.side},abs(roadXZ.x)))*
        smoothstep(${tn.hall.lo}.,${tn.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${tn.hall.hi-3}.,${tn.hall.hi}.,roadXZ.y));
      float rain=climate.y*(1.-shed);
      float damp=climate.z-.113*shed;
      float rut=abs(mod(lane.x+2.95,5.9)-2.95);
      float wornTracks=1.-smoothstep(.086,.36,abs(rut-.78));
      float tide=texture2D(oldTar,roadXZ*vec2(.046,.037)+.219).b;
      float basin=wear*.32+big*1.15+tide*.62-cracked.r*.48+.024*wornTracks;
      float flood=basin+(damp-.81)*.38;
      float lip=.037+min(.068,fwidth(flood)*.63);
      float water=smoothstep(.227-lip,.227+lip,flood);
      vec2 splash=vec2(0.);
      if(rain>.005){
        vec2 impacts=ring(roadXZ*1.78,clock*1.43)+ring(roadXZ.yx*2.21+.27,clock*1.89).yx;
        splash=rain*impacts*(1.-smoothstep(6.,26.,length(vViewPosition)));
      }
      // Three lanes, ribbed shoulder, broken enamel, expansion strips.
      float paint = max(stripe(x-8.82,.095,pixel),
        stripe(x-2.95,.084,pixel)*(1.-smoothstep(4.,4.12,mod(v+2.,11.))));
      // Old timing paint has been ground into the aggregate by launches.
      float gauge=clamp(fwidth(v)*.55,.004,.24);
      float front=stripe(v-2.68,.168,gauge);
      float boxEdge=stripe(rut-1.25,.061,pixel)*(1.-smoothstep(1.35,1.44,abs(v-.85)));
      float boxTop=stripe(v-2.22,.061,gauge)*(1.-smoothstep(1.23,1.28,rut));
      paint=max(paint,max(max(boxEdge,boxTop),front)*(1.-smoothstep(8.55,8.64,x)));
      float border = stripe(x-9.22,.065,pixel);
      float rumble = stripe(x-9.84,.51,pixel)*smoothstep(-.09,.09,-sin(v*2.094395));
      float join = stripe(mod(v+7.,49.)-24.5,.048,max(pixel,.006));
      float groove = .96*wornTracks;
      float arc = .9*sin(v*.091)+2.65*sin(v*.035);
      float rubber = stripe(abs(lane.x-arc)-.715,.095,.055);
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
      float bolt=1.-smoothstep(.013,.021+pixel,length(channel-vec2(.224,.557)));
      diffuseColor.rgb *= (.225 + min(1.,cracked.r*4.)*.38 + big*.3)
        *(1.16-.31*damp-.29*water)
        *(1.-.3*groove-.46*rubber*smoothstep(.1,.65,sin(v*.063)))*(1.-.39*scuff);
      float chips = smoothstep(.015,.18,cracked.g+diffuseColor.g*.54);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.65,.62),paint*(.26+.74*chips));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.31,.04),border*chips);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.057,.016),rumble*.8*chips);
      diffuseColor.rgb*=1.-.64*join;
      vec3 grate=mix(vec3(.142,.101,.073),vec3(.048,.054,.067),grit)+vec3(.18)*bolt;
      diffuseColor.rgb=mix(diffuseColor.rgb,grate,rim)*(1.-.94*inset*slots);
      // Water runs into the expansion seal and into low ground by the curb.
      water=max(water,join*.82)*(1.-rim);
      float curbAO = 1.-.84*smoothstep(9.48,10.54,x);
      diffuseColor.rgb *= curbAO;
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor = clamp(.585+1.2*(grit-.925)-.121*damp-.291*water+paint*.19,.169,.87);
      roughnessFactor=mix(roughnessFactor,.316+.54*inset*slots,rim);
    `).replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      metalnessFactor+=.66*rim*(1.-slots*inset);
    `).replace("#include <normal_fragment_maps>",`
      vec3 roadPlanar=normal;
      #include <normal_fragment_maps>
      vec3 disturbance=mat3(viewMatrix)*vec3(splash.x,0.,splash.y);
      normal=normalize(mix(normal,roadPlanar,water*.89)+disturbance*.068);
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
      float blur=clamp(max(roughnessFactor*5.45+.22,footprintMip),1.,3.9);
      vec2 elongate=vec2(0.,texel.y*exp2(blur)*.86);
      vec3 reflected=.48*textureLod(mirrorTex,lookup,blur).rgb+
        .26*(textureLod(mirrorTex,lookup-elongate,blur).rgb+textureLod(mirrorTex,lookup+elongate,blur).rgb);
      reflected/=1.+.115*max(max(reflected.r,reflected.g),reflected.b);
      float fresnel = .049+.87*pow(grazing,3.64);
      float gloss = clamp((.16+.255*damp+water*.51)*(1.-paint*.37),.1,.98)*(1.-.935*slots*inset);
      outgoingLight = mix(outgoingLight,reflected*curbAO,fresnel*gloss);
      // The sprung body casts a diffuse footprint and four tight contacts.
      outgoingLight=footprint(outgoingLight,pose,brake);
      if(partnerState.x>.5)outgoingLight=footprint(outgoingLight,partnerPose,partnerState.y);
      #include <opaque_fragment>
    `)},s.add(i),{road:i,mirror:o,update(m,b,g=0,p){if(d.value=g,l.set(m.x,m.z,Math.cos(m.heading),-Math.sin(m.heading)),f.value=Math.max(b.handbrake,b.brake),u.x=p?.active?1:0,p?.active){let y=p.car;h.set(y.x,y.z,Math.cos(y.heading),-Math.sin(y.heading)),u.y=Math.max(p.input.handbrake,p.input.brake)}}}}var Pn=new U(...tn.sun).normalize(),Ym=.687-Math.atan2(Pn.z,Pn.x),Km=`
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
`;function Zm(s,e,t,n,i=new Ti){e.mapping=Yr,s.environment=e,s.environmentIntensity=.22,s.environmentRotation.y=Ym,s.fog=new Bo(11049378,.0028);let r={panorama:{value:e},sun:{value:Pn},rotation:{value:Ym},ripples:{value:t},time:{value:0},conditions:i.uniform},o=new Ge(new Bs(1,36,18),new pt({side:Qt,uniforms:r,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:Km+`
      varying vec3 ray;
      void main(){ gl_FragColor=vec4(sky(normalize(ray)),1.); }`}));o.frustumCulled=!1,o.renderOrder=-10,s.add(o);let a=new Ge(new Ct(2600,2600),new pt({uniforms:r,vertexShader:`
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:Km+`
      varying vec3 point;
      uniform sampler2D ripples;
      uniform float time;
      void main(){
        vec2 noise=texture2D(ripples,point.xz*vec2(.015,.046)+time*.004).rg
          + texture2D(ripples,point.zx*.01-time*.007).rg-1.;
        vec3 R=reflect(normalize(point-cameraPosition),normalize(vec3(noise.x*.19,1.,noise.y*.24)));
        vec3 c=mix(vec3(.009,.036,.059)*(1.-.8*conditions.x),sky(R),.37);
        vec3 haze=mix(vec3(.38,.32,.36),vec3(.02,.036,.053),conditions.x);
        gl_FragColor=vec4(mix(c,haze,smoothstep(120.,740.,distance(point,cameraPosition))),1.);
      }`}));a.rotation.x=-Math.PI/2,a.position.y=-7.5,s.add(a);let c=new Xs(new xe(1,4.48/8.6,1.85/8.6),8.6);c.castShadow=!0,c.shadow.autoUpdate=!1;let l=n?27:39;Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.5,far:250}),c.shadow.camera.updateProjectionMatrix(),c.shadow.mapSize.setScalar(n?1024:2048),c.shadow.bias=-58e-6,c.shadow.normalBias=.019,c.shadow.radius=2;let h=new ca(11323647,8217704,.51),u=new xe(12560801),f=new xe(2372939),d=Array.from({length:n?2:4},()=>new Ws(16777215,0,24,2));s.add(c,c.target,h,...d);let m=[],b=new U(1/0,1/0,1/0),g=new U(-Pn.z,0,Pn.x).normalize(),p=new U().crossVectors(Pn,g),y=2*l/c.shadow.mapSize.x,M=(_,S,A=!1)=>{r.time.value=S,s.environmentIntensity=.16*i.day,s.fog.color.copy(u).lerp(f,i.night),s.fog.density=.00237+92e-5*i.rain,h.intensity=.43*i.day+.037,c.intensity=8.6*i.sun;let T=Math.hypot(_.x-b.x,_.z-b.z)>.011||Math.abs(_.heading-b.y)>.006;c.shadow.needsUpdate=!c.shadow.map||(T||A)&&i.sun>1e-4,c.shadow.needsUpdate&&b.set(_.x,_.heading,_.z),c.target.position.set(_.x,0,_.z);for(let v of[g,p]){let E=c.target.position.dot(v);c.target.position.addScaledVector(v,Math.round(E/y)*y-E)}c.position.copy(c.target.position).addScaledVector(Pn,140);let w=s.userData.sources||[];if(m.length!==w.length){m.length=0;for(let v of w)m.push({point:v,brightness:Math.max(v[3],v[4],v[5])})}for(let v of m){let E=v.point,P=(E[0]-_.x)**2+(E[2]-_.z)**2+(E[1]-1.2)**2;v.score=v.brightness*Math.max(0,1-P/729)/(P+1)}m.sort((v,E)=>E.score-v.score);let x=m[d.length]?.score||0;for(let v=0;v<d.length;v++){let E=d[v],P=m[v];if(!P||P.score<.001){E.intensity=0;continue}let C=P.point;E.position.fromArray(C),E.color.fromArray(C,3),E.intensity=i.electric*Ye.smoothstep(P.score,x,x*1.76+.037)}};return M.sunLight=c,M}function Jm(s,e,t,n,i,r,o){let a=Array.from({length:3},()=>({target:new zr(n?128:256,{generateMipmaps:!0,minFilter:Ft,type:i}),center:new U})),c=new Gf(a),l=new Or(.37,1100,a[0].target),h={localSky:{value:a[0].target.texture},probeCenter:{value:a[0].center},oldSky:{value:a[0].target.texture},oldCenter:{value:a[0].center},skyMix:{value:1}};function u(){let{previous:g,current:p}=c;h.localSky.value=p.target.texture,h.probeCenter.value=p.center,h.oldSky.value=g.target.texture,h.oldCenter.value=g.center,h.skyMix.value=c.mix}let f=new Ge(t.geometry,new pt({name:"Road in secondary cameras",uniforms:{...r.uniforms,paving:{value:t.material.map},weather:o.uniform,fogColor:{value:e.fog.color}},vertexShader:`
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
        float line=min(abs(x-8.82),abs(x-2.95)+step(4.,mod(lane.y+2.,11.)));
        vec3 ground=texture2D(paving,lane*.196).rgb*.36;
        ground=mix(ground,vec3(.59),1.-smoothstep(.083-width,.083+width,line));
        gl_FragColor=vec4(mix(ground*e+.008,fogColor,smoothstep(54.,405.,depth)),1.);
      }`}));f.rotation.copy(t.rotation),f.visible=!1,e.add(f);let d=new U;function m(g,p){let y=s.getRenderTarget(),M=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,g.visible=t.visible=!1,f.visible=!0;try{p()}finally{g.visible=t.visible=!0,f.visible=!1,s.setRenderTarget(y),s.shadowMap.autoUpdate=M}}function b(g,p,y){m(g,()=>{s.setRenderTarget(y),s.render(e,p)})}return{uniforms:h,behind:b,refresh(g,p,y,M,_,S){if(d.set(g.position.x,1.07,g.position.z),p||!c.current){c.reset(d),l.position.copy(d),l.renderTarget=c.current.target,l.renderTarget.texture.generateMipmaps=!0,m(g,()=>l.update(s,e)),u();return}if(_===0)return;let A=S?1:M.speed>18?2:1,T=Math.min(.18,4.3*_/A);d.x+=T*M.vx,d.z+=T*M.vz,c.advance(d,A,y,(x,v)=>{l.position.copy(x.center),l.updateMatrixWorld(),x.target.texture.generateMipmaps=v===5,m(g,()=>{s.setRenderTarget(x.target,v),s.render(e,l.children[v])})})&&u()}}}var Gf=class{constructor(e){this.maps=e}reset(e){this.current=this.previous=this.maps[0],this.staging=this.maps[1],this.current.center.copy(e),this.face=0,this.mix=1,this.unsettled=!1}advance(e,t,n,i){let r=this.mix;if(this.mix=Math.min(1,r+t/6),n&&(this.unsettled=!0),!this.face){if(!this.unsettled&&this.current.center.distanceToSquared(e)<.35*.35)return this.mix!==r;this.unsettled=n,this.staging.center.copy(e)}for(let o=0;o<t;o++)if(i(this.staging,this.face),++this.face===6){this.previous=this.current,this.current=this.staging,this.staging=this.maps.find(a=>a!==this.current&&a!==this.previous),this.mix=0,this.face=0;break}return!0}};function $m(s,e,t,n){let i=t?68:128,r=new Vt(Math.round(i*3.53),i,{type:n}),o=new Ge(new Ct(.182,.0505),new pt({name:"Rear view",uniforms:{rearImage:{value:r.texture}},vertexShader:`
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
      }`}));o.position.set(0,1.127,-.154),o.rotation.set(.168,.192,0,"YXZ"),o.layers.set(1),s.suspension.add(o);let a=new Ot(21.5,3.53,.12,830),c=!1;return(l,h,u,f,d)=>{o.visible=h,h&&(!c||d||u%(f?4:2)===0)&&(a.position.set(l.x+1.89*Math.sin(l.heading),1.071,l.z+1.89*Math.cos(l.heading)),a.rotation.set(-.037,l.heading+Math.PI,0,"YXZ"),e.behind(s.rig,a,r)),c=h}}var J_=`
  uniform vec4 lampViewport;
  varying vec4 lampFootprint;
  float det2(vec2 a,vec2 b){ return abs(a.x*b.y-a.y*b.x); }
  void diffuser(inout vec4 viewPos,inout vec4 clipPos){
    mat4 frame=modelViewMatrix*instanceMatrix;
    vec3 p=frame[3].xyz;
    // Avoid exploding perspective derivatives when a lamp passes the eye
    // outside the frustum. Long strips can still enter it through either end.
    float extent=.5*(length(frame[0].xyz)+length(frame[1].xyz)+length(frame[2].xyz));
    if(p.z>-.05 || max(abs(p.x*projectionMatrix[0][0]),abs(p.y*projectionMatrix[1][1]))
                  > -p.z*1.08+extent*5.){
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
    vec2 axis=length(v)>3.*max(length(u),length(w))?y:x;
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
`,$_=`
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
`;function Qm(s){let e={value:new Ve(0,0,1,1)};return s.name="Road light \u2022 area filter",s.transparent=!0,s.depthWrite=!1,s.customProgramCacheKey=()=>"road-led-area-v1",s.onBeforeRender=t=>t.getCurrentViewport(e.value),s.onBeforeCompile=t=>{t.uniforms.lampViewport=e,t.vertexShader=J_+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
diffuser(mvPosition,gl_Position);`),t.fragmentShader=$_+t.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=lampCoverage();
#include <opaque_fragment>`)},s}var an=(s,e,t)=>new U(s,e,t),Un=(s,e,t=0,n=0)=>an(s.x+Math.cos(s.heading)*t-Math.sin(s.heading)*n,e,s.z-Math.sin(s.heading)*t-Math.cos(s.heading)*n),Q_=an(0,1,0),e2=an(0,1,0),t2=s=>new Dt().setFromAxisAngle(e2,s),Ca=(s,e=.44,t=.52)=>new it({color:s,roughness:e,metalness:t}),Pa=(s,e)=>new gt({color:new xe(s).multiplyScalar(e)});function n2(s,e){let t=new dn,n=new xi(.5,.5,1,8),i=new Ct(1,1),r=new Map;function o(a,c,l,h,u,f){let d=a.id+"-"+c.id+"-"+f;r.has(d)||r.set(d,{shape:a,mat:c,shadow:f,matrices:[]}),r.get(d).matrices.push(new Ce().compose(l,u,h))}return{box:(a,c,l,h,u,f=0,d=!1)=>o(t,a,c,an(l,h,u),t2(f),d),beam:(a,c,l,h,u=!1,f=0)=>{let d=l.clone().sub(c),m=an(h,d.length(),f||h),b=new Dt().setFromUnitVectors(Q_,d.normalize());o(f?t:n,a,c.clone().lerp(l,.5),m,b,u)},commit(){for(let{mat:a,shape:c,matrices:l,shadow:h}of r.values()){let u=!e&&c===t&&a.isMeshBasicMaterial,f=new Kt(u?i:c,u?Qm(a.clone()):a,l.length);u&&(f.renderOrder=-4),l.forEach((d,m)=>f.setMatrixAt(m,d)),f.castShadow=h,f.receiveShadow=!a.isMeshBasicMaterial,s.add(f)}}}}function nh(s,e,t,n=.18){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Gt(i);return r.colorSpace=lt,r.anisotropy=8,new it({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.53})}function th(s,e,t){return nh(1024,352,(n,i,r)=>{n.fillStyle="#006050",n.fillRect(0,0,i,r),n.lineWidth=6,n.strokeStyle="#fff",n.strokeRect(11,11,i-22,r-22),n.fillStyle="white",n.font="bold 125px sans-serif",n.fillText(s,220,169),n.font="600 65px Arial",n.fillText(e,229,272),n.lineWidth=8,n.beginPath(),n.arc(893,110,69,0,Math.PI*2),n.stroke(),n.font="bold 74px Arial",n.textAlign="center",n.fillText(t,893,137),n.beginPath(),n.moveTo(114,287),n.lineTo(114,70),n.moveTo(46,151),n.lineTo(114,60),n.lineTo(182,151),n.lineWidth=27,n.stroke(),n.fillStyle="#d9e3bb",n.font="700 39px Arial",n.fillText("C1",896,277)},.46)}function eg(s){return nh(256,192,(e,t,n)=>{e.fillStyle="#221b17",e.fillRect(0,0,t,n),e.fillStyle="#ffb41b",s<0&&(e.translate(256,0),e.scale(-1,1));for(let i=0;i<2;i++){let r=6+114*i;e.beginPath(),e.moveTo(r,7),e.lineTo(r+63,7),e.lineTo(r+133,96),e.lineTo(r+63,185),e.lineTo(r,185),e.lineTo(r+70,96),e.closePath(),e.fill()}},1.6)}function i2(s,e,t){let n=[],i=[],r=[],o=[],a=[],c=[[0,-.18,.21],[0,.19,.36],[.24,.55,.62],[.29,.78,.76],[.61,.78,1],[.61,-.35,.38]];for(let f of[-1,1])for(let d=0;d<=e.points.length;d++){let m=d*e.step,b=e.at(m);for(let[g,[p,y,M]]of c.entries()){let _=Un(b,y,(hi+p)*f),S=n.length/3,A=c.length;n.push(..._.toArray()),i.push(m/3,(y+p)/2),a.push((f<0?56:60)+Ye.clamp(y/.78*4,.5,3.5),m/e.length),o.push(M*.84,M*.92,M),d&&g&&r.push(S-A-1,S-1,S,S-A-1,S,S-A)}}let l=new ct;l.setAttribute("position",new Oe(n,3)),l.setAttribute("uv",new Oe(i,2)),l.setAttribute("bakeUV",new Oe(a,2)),l.setAttribute("color",new Oe(o,3)),l.setIndex(r),l.computeVertexNormals();let h=new it({map:t.concrete,normalMap:t.concreteNormal,vertexColors:!0,normalScale:new ae(.42,.42),side:wt,roughness:.8});h.userData.lightChart="barrier";let u=new Ge(l,h);u.castShadow=u.receiveShadow=!0,s.add(u)}function tg(s,e,t,{bake:n=!1}={}){let{box:i,beam:r,commit:o}=n2(s,n),a=Ca(9016732),c=Ca(3685699,.68,.35),l=Ca(9975844,.62,.37),h=Ca(9735814,.89,.03),u=Ca(10332587,.55,.27),f=Pa(16760436,9),d=Pa(10347519,6),m=Pa(16722195,5),b=Pa(16741390,2.7),g=[th("\u6E7E \u5CB8 \u7DDA","Bayshore","B"),th("\u65B0   \u6E2F","Shinko","K5"),th("\u5927 \u9ED2 \u753A","Daikoku","K1"),th("\u6A2A    \u6D5C","Yokohama","K3")],p=[eg(-1),eg(1)];i2(s,e,t);let y=[50,100,150].map(x=>nh(256,192,(v,E,P)=>{v.fillStyle="#f1e9dc",v.fillRect(0,0,E,P),v.fillStyle="#101820",v.textAlign="center",v.font="bold 114px Arial",v.fillText(x,128,139),v.fillStyle="#f13d12",v.fillRect(0,161,E,31)},.34));for(let x of[359,562,803,1050,1380,1590]){let v=Math.sign(wn(e.at(x+19).heading,e.at(x-18).heading));for(let[E,P]of y.entries()){let C=e.at(x-50*(E+1),v*10.54);i(a,Un(C,1.13),.09,1.4,.09,C.heading),i(P,Un(C,1.73),1.04,.78,.041,C.heading-v*.18)}}let M=nh(1536,162,(x,v,E)=>{x.fillStyle="#11171e",x.fillRect(0,0,v,E),x.fillStyle="#eee",x.textAlign="center",x.font="italic 900 112px Arial",x.fillText("BAYSIDE   86",768,123);for(let P of[38,1183])for(let C=0;C<10;C++)x.fillStyle=C%3===0?"#b32914":"#ff5730",x.beginPath(),x.moveTo(P+C*27,138),x.lineTo(P+19+C*27,138),x.lineTo(P+67+C*27,24),x.lineTo(P+48+C*27,24),x.closePath(),x.fill()},.68),_=e.at(-.35);for(let x of[-1,1])i(c,Un(_,3.36,11.05*x),.49,6.84,.66,_.heading,!0),i(b,Un(_,3.34,10.78*x),.062,5.18,.068,_.heading);i(c,Un(_,6),22.6,1.93,.57,_.heading,!0),i(M,Un(_,6,0,-.31),17.61,1.86,.04,_.heading);let S=Pa(15201279,3.34),A=(x,v,E,P,C,D,L)=>i(x,Un(_,E,v,-P),C,D,L,_.heading);for(let x of[5.072,6.932])A(a,0,x,.353,22.18,.071,.14);for(let x=-2;x<=2;x++){let v=x*3.86;A(c,v,5.025,.45,2.22,.182,.224),A(S,v,5.012,.573,2.07,.06,.03),A(a,v,4.941,.505,2.27,.037,.348);for(let E of[-1,1])A(a,v+E*.884,5.096,.41,.08,.198,.217),A(c,v+E*.52,5.006,.599,.038,.083,.039)}for(let x of[5.28,6.81])A(a,0,x,-.341,21.58,.079,.116);for(let x=-6;x<=6;x++){let v=x*1.66;A(a,v,6,-.353,.082,1.83,.123),A(c,v+.224,5.66,-.39,.339,.52,.193),A(b,v+.226,5.781,-.49,.132,.045,.013);for(let E of[5.44,6.57])A(c,v,E,-.437,.169,.16,.074)}for(let x of[-1,1]){let v=x*9.78;for(let E of[5.53,6,6.47]){A(a,v,E,.378,1.08,.338,.152),A(c,v,E,.47,.982,.282,.12);for(let P=-2;P<=2;P++)A(m,v+P*.18,E,.54,.122,.138,.032)}}for(let x of[-1,1]){let v=(P,C,D=.45)=>Un(e.at(P),C,(hi+D)*x),E=Math.ceil(e.length/3.7);for(let P=0;P<E;P++){let C=e.length*P/E,D=C+e.length/E,L=e.at(C),q=wn(e.at(C+14).heading,e.at(C-14).heading)*x>.34;if(i(a,v(C,.95),.113,.49,.11,L.heading),r(a,v(C,1.13),v(D,1.13),.101),i(c,v(C,.37,.11),.046,.77,.033,L.heading),P%2===0&&i(x>0?b:d,v(C,.67,.24),.055,.096,.27,L.heading),q&&P%2===0&&(i(c,v(C,1.49),.084,1.52,.081,L.heading),i(p[x>0?0:1],v(C,1.97,.39),1.93,1.36,.068,L.heading-x*.83)),C>480&&C<656||C>970&&C<1120||C>1330&&C<1480){i(a,v(C,1.83),.105,2.48,.072,L.heading);for(let H=0;H<6;H++)r(u,v(C,1.41+H*.32),v(D,1.41+H*.32),.032)}}for(let P=7;P<e.length;P+=32){if(P<85||P>e.length-22)continue;let C=e.at(P),D=(L,k)=>Un(C,L,x*k);i(c,D(1.32,10.91),.32,1.29,.32,C.heading),r(a,D(.72,10.91),D(8.1,10.91),.164,!0),r(a,D(8.07,10.91),D(9.18,10.08),.137,!0),r(a,D(9.16,10.1),D(9.52,8.27),.13),i(c,D(9.52,8.04),1.88,.145,.53,C.heading),i(f,D(9.438,8.02),1.61,.044,.434,C.heading),mn(s,D(9.32,8.02).toArray(),[1,.486,.186],88,.87,[-x*.22*Math.cos(C.heading),-1,x*.22*Math.sin(C.heading)]),i(l,D(1.77,10.912),.203,.42,.199,C.heading)}}for(let x=0;x<e.length;x+=6){let v=e.at(x+3);i(c,Un(v,-1.11),22.1,2.09,9.25,v.heading),x%36===0&&(i(h,Un(v,-5.68),5.8,7.2,3.6,v.heading),i(h,Un(v,-2.78),17,1.48,3.6,v.heading))}[111,459,562,787,1015,1308,1526,1760].forEach((x,v)=>{let E=e.at(x),P=E.heading,C=(D,L,k=0)=>Un(E,L,D,k);for(let D of[-1,1]){r(a,C(D*11.11,-.1),C(D*11.11,9),.39,!0);for(let k of[6.1,8.8])r(a,C(D*11.11,k),C(0,k),.27,!0);for(let k=0;k<7;k++)r(a,C(k*1.58*D,k%2?8.8:6.1),C((k+1)*1.58*D,k%2?6.1:8.8),.098);let L=D*4.47;i(c,C(L,7.54,-.29),8.24,2.95,.16,P,!0),i(g[(v+(D===1?1:0))%4],C(L,7.54,-.397),8.12,2.82,.054,P);for(let k of[-2.42,2.42])i(a,C(L+k,9.05,-.76),.105,.085,1.16,P),i(d,C(L+k,9.018,-1.27),1.19,.082,.29,P),mn(s,C(L+k,8.909,-1.27).toArray(),[.49,.81,1],13,.53);i(m,C(D*11.11,9.11),.2,.22,.2,P)}});for(let x of[37,-70]){for(let v of[-1,1]){let E=(P,C,D=0)=>an(v*P,C,x+D);r(h,E(13,-9),E(13,14),2.25,!0,3.7),r(h,E(13,13),E(2.1,54),2.22,!0,3.62),r(a,E(11.95,13,1.84),E(1.15,53,1.84),.26),r(d,E(12.9,14,1.85),E(2.55,53,1.85),.099),r(d,E(12.9,14,-1.85),E(2.55,53,-1.85),.099),i(l,E(2.1,54.8),2.26,1.9,3.63),i(m,E(2.1,55.91),.37,.56,.38);for(let P of[-1,1])for(let C=0;C<13;C++){let D=26+C*2.17,L=E(13-(D-13)*10.9/41,D,P*1.71),k=E(11.59,.1,P*(9+C*3.63));r(u,L,k,.114),r(a,k,k.clone().lerp(L,.087),.28),C%3===0&&i(f,k.clone().lerp(L,.092),.23,.15,.22)}}i(h,an(0,53,x),5.45,2,3.65),i(h,an(0,14.2,x),26.58,1.28,3.66,0,!0);for(let v of[-1,1])i(d,an(0,13.95,x+v*1.837),24,.037,.036)}let w=-39;for(let x=-575;x<w;x+=13){i(h,an(x,11.15,5),13.03,1.6,8.36,0,!0);for(let v of[-1,1])i(a,an(x,12.42,5+v*4.06),13.01,1.16,.19),i(c,an(x,10.31,5+v*3.2),13.03,.37,.46),i(b,an(x,12.39,5+v*4.16),.3,.14,.06),r(c,an(x,12.5,5+v*3.88),an(x,17.88,5+v*3.88),.104);i(c,an(x,17.84,5),.129,.14,8),i(c,an(x,17.35,5),13.12,.055,.045),e.nearest(x,5).distance>17&&x%26===-3&&(i(h,an(x,.95,5),2.39,19.18,4.4),i(h,an(x,9.69,5),3.49,1.27,7.6))}o()}var Wt=(s,e=1)=>new xe(s).multiplyScalar(e),et=Wt(3422275),cn=Wt(2107185),xs=Wt(16756307,2.4),ao=Wt(12444415,1.72),bs=Wt(16722449,3.9),ih=null,or={kind:-2},sh=s=>({kind:8+s}),fi=(s,e,t=3.62)=>({kind:s,seed:e,floorHeight:t}),s2=[["\u6681\u904B\u8F38","AKATSUKI     /     TRANSIT","#0a4950","#f5eecf"],["\u6771\u6E7E\u88FD\u9244","TOH-WAN    STEEL","#8d2414","#ffdb9b"],["\u73C8\u7432  \u5F25\u751F","KISSA    YAYOI","#1a1919","#fc854c"],["\u6D5C\u98A8\u30DB\u30C6\u30EB","HAMAKAZE    HOTEL","#1b2f47","#fedba2"],["\u6771\u6D0B\u96FB\u6A5F","TOYO     ELECTRIC","#092139","#7caad0"],["\u9752\u8449\u5009\u5EAB","A O B A      /      F R E I G H T","#153126","#bed7ac"],["\u30E2\u30FC\u30BF\u30FC\u5546\u4F1A","KAI    MOTOR    WORKS","#391b19","#ed5722"],["\u6F6E\u898B\u6E2F","S H I O M I     B A Y","#092936","#99e5de"]];function r2(){let s=document.createElement("canvas");s.width=1024,s.height=2048;let e=s.getContext("2d");for(let[n,[i,r,o,a]]of s2.entries()){let c=n*256;e.fillStyle=o,e.fillRect(0,c,1024,256),e.strokeStyle=a,e.lineWidth=6,e.strokeRect(18,c+17,988,222),e.lineWidth=2,e.strokeRect(29,c+28,966,200),e.fillStyle=a,e.font='900 136px "Hiragino Sans", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,512,c+107,908),e.font="bold 31px Arial",e.fillText(r,512,c+198,904),e.fillStyle="#02060b5c";for(let l=0;l<32;l++)e.fillRect(0,c+8*l,1024,2);for(let l=0;l<8;l++)e.fillRect(l*128,c,2,256)}let t=new Gt(s);return t.colorSpace=lt,t.anisotropy=4,t}function ng(s,e,t){let n=new gt({vertexColors:!0,fog:!1,name:"Bayside elevations"});n.userData.bakeTint=new xe(.095,.112,.134);let i=r2();return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{offices:{value:s.office},homes:{value:s.homes},flashA:{value:t?.[0].flash??new Ve(0,0,0,0)},flashB:{value:t?.[1].flash??new Ve(0,0,0,0)},stone:{value:s.concrete},lettering:{value:i},citySky:e?.uniform??{value:new Ve},solar:{value:Pn}}),r.vertexShader=`
      attribute vec2 faceStyle;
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
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,r.fragmentShader=`
      uniform sampler2D offices,homes,stone,lettering;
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
          float neighbour=dice(vec2(floor(tile.x*3.),floor(tile.y*5.))+variant*122.);
          float on=smoothstep(.18,.69,neighbour+.17*r);
          float emissive=(.14+.86*on)*bulb;
          vec3 tenant=mix(vec3(1.,.85,.71),vec3(.83,.97,1.21),smoothstep(.37,.97,neighbour));
          vec3 indoor=tenant*photo*emissive*(.78+2.66*night);
          float glass=1.-smoothstep(.05,.24,photo.g);
          float thin=clamp(1.-dot(n,V),0.,1.);
          vec3 refl=reflect(-V,n);
          float spec=smoothstep(-.34,.24,refl.y);
          vec3 skyTint=mix(vec3(.075,.114,.167),vec3(.018,.035,.062),night);
          vec3 reflected=skyTint*(.15+.69*spec)*(.13+pow(thin,3.));
          reflected+=vec3(.28,.133,.049)*pow(max(0.,dot(refl,solar)),36.)*sunlight*(.21+min(1.,photo.b*5.));
          float module=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
          float joint=mix(.72,1.,smoothstep(.001,.015,module));
          float low=mix(.84,1.12,r);
          c=(photo*light*pigment*low+glass*reflected)*occlusion*joint+indoor;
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
    `},n}var o2=[18.8,22,21,19,16.5,15.1,17.6,18],a2=[5,6,5,5,5,3,5,5];function ar(){let s=[],e=[],t=[],n=[],i=[];function r(c,l,h,u,f,d=ih,m=1,b=1){let g=s.length/3;s.push(...c,...l,...h,...u);for(let M of[b,b,1,1])e.push(f.r*M*m,f.g*M*m,f.b*M*m),n.push(d?.kind??-1,d?.seed||0);let p=1,y=1;if(d?.kind>=0&&d.kind<8){let M=Math.hypot(l[0]-c[0],l[2]-c[2]);p=Math.max(.25,Math.round(M/o2[d.kind]*2)*.5),y=Math.max(.2,Math.abs(u[1]-c[1])/(d.floorHeight*a2[d.kind]))}else d?.kind===-2&&(p=Math.hypot(l[0]-c[0],l[2]-c[2])*.13,y=(u[1]-c[1])*.13);t.push(0,0,p,0,p,y,0,y),i.push(g,g+1,g+2,g,g+2,g+3)}function o(c,l,h,u,f,d,m,b=ih,g=m,p=0){let y=u*.5,M=d*.5,_=Math.min(y*.74,M*.74,p),S=_?[[_-y,M],[y-_,M],[y,M-_],[y,_-M],[y-_,-M],[_-y,-M],[-y,_-M],[-y,M-_]]:[[-y,M],[y,M],[y,-M],[-y,-M]],A=S.map(([x,v])=>[c+x,l,h+v]),T=S.map(([x,v])=>[c+x,l+f,h+v]),w=S.length;for(let x=0;x<w;x++){let v=(x+1)%w,E=b?.kind>=0&&b.kind<8,P=_&&x%2===1&&_<2.2;r(A[x],A[v],T[v],T[x],P?et:m,P?null:b,E?.88+.12*Math.cos(x*6.283/w):.79+.21*Math.cos(x*6.283/w),E?.77:.91)}for(let[x,v]of[[T,!0],[A.slice().reverse(),!1]]){let E=s.length/3;for(let P of x){s.push(...P),n.push(-1,0),t.push(0,0);let C=v?1:.48;e.push(g.r*C,g.g*C,g.b*C)}for(let P=1;P<w-1;P++)i.push(E,E+P,E+P+1)}}function a(c){let l=new ct;return l.setAttribute("position",new Oe(s,3)),l.setAttribute("color",new Oe(e,3)),l.setAttribute("uv",new Oe(t,2)),l.setAttribute("faceStyle",new Oe(n,2)),l.setIndex(i),l.computeVertexNormals(),new Ge(l,c)}return{block:o,quad:r,mesh:a}}function c2({block:s},e){s(337,10.25,-95,18,1.65,58,et),s(337,19.9,-95,19,1,58,cn),s(337,20.9,-95,14,.6,54,et),s(337,-4.7,-119,18,24.6,10,Wt(16773855),fi(2,e()),et);for(let t of[-1,1]){s(337+t*6.65,11.9,-95,4.7,.63,58,et),s(337+t*4.65,12.53,-95,.31,.06,58,xs),s(337+t*6,19.55,-95,.55,.35,58,ao),s(337+t*8.75,12.53,-95,.5,1.3,58,et);for(let n=0;n<6;n++){let i=-68-10*n;s(337+t*6,-4.7,i,1.55,15,1.55,et),s(337+t*8.75,12.4,i,.5,7.5,.56,et),s(337+t*8.75,16.6,i-4.75,.5,.3,9.5,et)}}s(337,19.8,-65.93,19.2,.27,.36,xs)}function l2(s,e){let{block:t,quad:n}=s,i=Wt(16738332,1.36),r=Wt(11678738,.89),o=Wt(16771278,2);t(0,-4.7,0,68,6,68,et),t(0,1.3,0,44,10,42,cn),t(0,9.4,0,44.8,.55,42.8,xs);function c(h,u,f,d){let m=new U().subVectors(u,h).normalize(),b=Math.abs(m.y)>.9?new U(1,0,0):new U(0,1,0);b.cross(m).normalize();let g=new U().crossVectors(m,b),p=_=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([S,A])=>_.clone().addScaledVector(b,S*f/2).addScaledVector(g,A*f/2).toArray()),y=p(h),M=p(u);for(let _=0;_<4;_++){let S=(_+1)%4;n(y[_],y[S],M[S],M[_],d,ih,_%2?.55:1)}}let l=[[1.3,30],[13,24],[24,19],[33,15.4],[42,12.5],[50,10.5],[58,9],[65,8],[72,7],[79,6.6],[87,6],[94,5.6],[101,5],[108,4.4],[115,3.8],[122,3.2],[128,2.7],[135,2.1],[142,1.65]].map(([h,u])=>[[u,u],[-u,u],[-u,-u],[u,-u]].map(([f,d])=>new U(f,h,d)));for(let h=1;h<l.length;h++){let u=l[h-1],f=l[h],d=h<6?.9:h<14?.55:.37;for(let m=0;m<4;m++){let b=(m+1)%4;if(c(u[m],f[m],2.1*d,i),c(f[m],f[b],d,i),h>2)c(u[m],f[b],d,r),c(u[b],f[m],d,r);else{let g=new U().subVectors(u[b],u[m]).normalize();for(let p of[m,b]){let y=p===m?1:-1,M=u[p].clone().addScaledVector(g,y*(h===1?5:9)),_=f[p].clone().addScaledVector(g,y*(h===1?9:19));c(M,_,1.4,i),c(M,f[p],d,r)}}}}for(let[h,u,f]of[[71,22,8],[121,11,5]]){t(0,h,0,u,f,u,r),t(0,h+1.4,0,u+.4,f*.48,u+.4,cn);for(let d=0;d<2;d++)t(0,h+1.6+d*f*.3,0,u+.6,.86,u+.6,o);t(0,h+f,0,u+1.4,.94,u+1.4,i);for(let d of[-u/2,u/2])e(d,h+f+1.2,u/2,bs)}for(let h=0;h<9;h++){let u=3.3-.32*h;t(0,142+h*4,0,u,4,u,h%2?o:r)}t(0,178,0,1.2,1.5,1.2,bs),e(0,180,0,bs),e(0,142,1.8,o)}var rh=[11984122,10798302,15852240,8623531,15067638,15320228],oh=Wt(9274752),sg=Wt(2236973),h2=Wt(13616296),u2=Wt(16034129,1.9),Wf=Wt(6314323),In=-4.7,ig=[0,1,2,3,4,6,7];function rg(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=1.5+o()*4,u=e+(o()-.5)*n*.29;if(l(u,r,t,n*.39,h,i*.42,et),l(u,r+h,t,n*.42,.32,i*.46,cn),!c){let f=2+Math.floor(o()*3);for(let d=0;d<f;d++){let m=e+(d-(f-1)/2)*2.36;l(m,r,t-i*.34,1.85,1.3,2.16,Wf),l(m,r+1.3,t-i*.34,1.62,.19,1.78,cn)}if(o()<.45){let d=e-n*.31,m=t+i*.26;for(let b of[-1,1])l(d+b*1.16,r,m,.29,2.15,2.8,cn);l(d,r+2.15,m,3.6,3.42,3.6,oh,null,et,1.04),l(d,r+5.57,m,3.9,.38,3.9,et,null,et,1.12)}}if(c||o()<.23){let f=r+h+.32,d=(c?7:2)+o()*12;if(l(u,f,t,.65,d*.39,.65,et),l(u,f+d*.39,t,.32,d*.61,.32,Wf),l(u,f+d,t,.53,.58,.53,bs),a(u,f+d+.36,t,bs),c)for(let m of[-1,1])l(u+1.05*m,f+d*.27,t,1.69,.23,.27,cn),l(u+1.816*m,f+d*.218,t,.36,2.35,.59,oh)}}function f2(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=Math.floor(o()*5),u=h===3?Math.min(n,i)*.24:.72+o()*.92,f=[3,0,2,0,7][h],d=Wt(rh[Math.floor(o()*rh.length)],.64+.61*o()),m=c<3,b=h===0?3:h===2?1:2,g=h%2===0?u2:ao,p=In,y=3.16+o()*.68,M=fi(f,o(),y),_=Math.max(6,r*(.09+o()*.12));l(e,p,t,n,_,i,d,fi(1,o(),3.7),cn,.64),p+=_;for(let S=0;S<=b;S++){let A=S===0,T=A?(r-_)*(.68+.13*o()):(r+In-p)/(b-S+1);if(l(e,p,t,n+.34,.86,i+.34,sg,null,et,u),A?(n*=.91,i*=.92):(n*=h===0?.76:.88,i*=.82),l(e,p+.86,t,n,T-.86,i,d,M,cn,u),m&&h===0)for(let w of[-1,1]){let x=e+w*(n*.5-u-1.13);l(x,p+.86,t+i*.5+.18,1.23,T-.86,.64,et)}p+=T}if(l(e,p,t,n+.78,.59,i+.78,cn,null,et,u),p+=.59,h===0||h===4){let S=Math.max(5,Math.floor(n/1.44)),A=h===0?5.8:2.6;l(e,p,t,n*.93,A,i*.93,g,null,et,u);for(let T=0;T<S;T++)l(e+((T+.5)/S-.5)*(n*.89-u),p,t+i*.465+.21,.57,A+.77,.66,et);p+=A}else l(e,p,t,n+.42,.53,i+.42,g,null,et,u),p+=.53;l(e,p,t,n+.56,.64,i+.56,cn,null,et,u),rg(s,e,t,n,i,p+.64,o,a,!0)}function d2(s,e,t,n,i,r,o,a,c,l){let{block:h,quad:u}=s,f=ig[Math.floor(ig.length*o())],d=Wt(rh[Math.floor(o()*rh.length)],.61+.58*o()),m=4.62+o()*.7;h(e,In,t,n,m,i,d,fi(3,o(),4.5),cn);let b=In+m;h(e,b,t,n+.71,.63,i+.81,et);let g=r-m-.63,p=fi(f,o(),3.05+o()*.59),y=f===0||f===3?1.51:0,M=b+.63+g,_=c<2&&o()<.58,S=_?n-5.15:n,A=_?e-2.575:e;if(h(A,b+.63,t,S,g,i,d,p,cn,y),_){let T=e+n*.5-2.575;h(T,b+.63,t-1.27,5.15,g+2.7,i-2.54,d,fi(5,o(),4.25),sg),h(T,M+2.7,t-1.27,5.43,.31,i-2.21,et)}if(h(A,M,t,S+.27,.6,i+.36,cn,null,et,y),c<2){let T=t+i*.5;if(f===4||f===7){let w=Math.round(g/(p.floorHeight*1.03));for(let x=1;x<w;x++){let v=M-g+g*x/w;h(A,v,T+.35,S+.12,.27,.83,x%2?oh:et)}}if(o()<.44){let w=1.25+o()*.955;for(let x of[-1,1])h(A+x*(S*.5-1.48),b+.64,T+.38,.46,g,.93,et);h(A,b+.64,T+.74,S-1.51,.14,w,o()<.5?xs:ao)}}if(c<3&&rg(s,A,t,S,i,M+.6,o,a,!1),c<2&&S>13&&o()<.34){let T=Math.floor(o()*8),w=Math.min(19,S*.69),x=w/4,v=A+(o()-.5)*S*.18,E=M+1.48,P=t+i*.5+1.08;for(let C of[-1,1])h(v+C*w*.34,M+.6,P-1.54,.32,x+1.61,.38,et);h(v,E-.24,P-1.18,w+.48,x+.48,1.18,cn),u([v-w*.5,E,P],[v+w*.5,E,P],[v+w*.5,E+x,P],[v-w*.5,E+x,P],Wt(16777215,.65+.18*o()),sh(T))}}function og(s,e,t={},n){let i=At(43901),r=ng(t,e,n),o=[],a=[],c=new mt;c.name="Harbour skyline";let l={towers:0,blocks:0};s.add(c);let h=ar(),u=At(3435);for(let p=0;p<5;p++){let y=-116+p*18.6,M=9+u()*4,_=9+u()*8,S=-301-M*.5;h.block(y,In,S,17.18,_,M,Wt(14081760),fi(p%2?6:5,u(),3.3),et,.41),h.block(y,In+_,S,17.53,.48,M+.43,et),h.block(y+2,In+_+.48,S-1,6.3,2.58,4.7,oh,or,et);for(let A of[-1,1])h.block(y+5.1*A,In+_+.48,S+1,.71,u()*6+2.5,.76,et),h.block(y+5.13*A,In+.13,-296.7,.182,6.27,.21,et),h.block(y+5.13*A,In+6.4,-296.4,.27,.23,1.22,xs)}let f=h.mesh(r);f.name="Quay buildings",c.add(f);for(let[p,y,M,_,S,A]of[["north",-900,-290,0,1400,260],["west",-475,342,Math.PI/2,587,205],["south",440,342,Math.PI,902,243],["tower",42,-330,0,0,0]]){let T=function(v,E,P,C){o.push(y+v*Math.cos(_)+P*Math.sin(_),E,M-v*Math.sin(_)+P*Math.cos(_)),a.push(C.r,C.g,C.b)},w=Math.max(1,Math.ceil(S/215)),x=S/w;for(let v=0;v<w;v++){let E=ar(),{block:P}=E,C=v*x,D=C+x;if(p==="tower")l2(E,T);else{p==="west"&&C<=337&&D>337&&c2(E,i),P((C+D)*.5,-10,-A/2,x,5.3,A,h2,or,et),P((C+D)*.5,In,-.77,x,.66,1.54,Wf);for(let H=C+9;H<D;H+=32)P(H,In-1.95,.29,.59,2.42,.62,et),P(H,In,-2.12,.22,5.5,.22,et),P(H,In+5.5,-1.86,.7,.2,.96,xs),T(H,In+5.72,-1.3,xs);let k=Math.floor(A/46),q=(A-7)/k;for(let H=0;H<k;H++)for(let ie=C+4;ie<D-18;){let se=Math.min(D-ie-3,18+i()*29),he=18+i()*(q-24),ue=ie+se/2,le=-7-q*(H+.5)+i()*2-.96,be=ue+y;if(ie+=se+4.6+i()*9,p==="north"&&Math.abs(be-42)<39+se/2&&le>-111||p==="north"&&be+se/2>-178&&be-se/2<9&&le>-135||p==="west"&&Math.abs(ue-337)<12+se/2&&H<3)continue;let Ee=p==="north"&&be>94&&be<273-.35*le,oe=!Ee&&H>0&&i()<(H===1?.24:.44)?68+i()*92:14+i()*(H?41:23);Ee&&(oe=10+i()*13),p==="north"&&be>-156&&be<106&&(oe=Math.min(oe,42+i()*22)),oe>62?(f2(E,ue,le,se,he,oe,i,T,H),l.towers++):(d2(E,ue,le,se,he,oe,i,T,H,p),l.blocks++)}}let L=E.mesh(r);L.name="Skyline / "+p+" / "+v,L.position.set(y,0,M),L.rotation.y=_,c.add(L)}}let d=document.createElement("canvas");d.width=d.height=64;let m=d.getContext("2d"),b=m.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"#ffffff"),b.addColorStop(.12,"#ffffffba"),b.addColorStop(.33,"#ffffff20"),b.addColorStop(1,"#ffffff00"),m.fillStyle=b,m.fillRect(0,0,64,64);let g=new ct;return g.setAttribute("position",new Oe(o,3)),g.setAttribute("color",new Oe(a,3)),c.add(new Bi(g,new fs({map:new Gt(d),vertexColors:!0,size:4.6,fog:!0,opacity:.54,blending:Cn,depthWrite:!1,transparent:!0}))),c.userData=l,c}var di=(s,e,t)=>new U(s,e,t),vs=2639695,$i=3161669,co=1054753,Qi=5465447,ys=9668473,Xf=16746549,qf=5892821;function _s(s,e,t,n=8){let i=At(n),r=[],o=[],a=[],c=[],l=[];function h(m,b,g=16,p=0,y=.03){let M=new xe(b),_=r.length/3,S=di(0,1,0),A=di(1,0,0),T=null,w=null,x=0,v=m.map(([L,k,q])=>di(L,k,q)),E=v[1].clone().sub(v[0]).normalize(),P=Math.abs(E.x)<.93?A:S,C=m.reduce((L,k)=>Math.max(L,k[3]),0),D=Array.from({length:g},()=>1+(i()-.5)*y);for(let L=0;L<m.length;L++){let k=v[L],q=v[Math.min(L+1,v.length-1)].clone().sub(v[Math.max(L-1,0)]).normalize();w?(w.applyQuaternion(new Dt().setFromUnitVectors(T,q)),x+=v[L-1].distanceTo(k)):w=P.clone().addScaledVector(q,-P.dot(q)).normalize();let H=new U().crossVectors(q,w).normalize();T=q;let[,,,ie,se=ie,he=1]=m[L];for(let ue=0;ue<g;ue++){let le=2*Math.PI*ue/g,be=D[ue]*(1+y*(Math.sin(5*le+.17*L)+.6*Math.cos(9*le-.51*L))),Ee=k.clone().addScaledVector(w,Math.cos(le)*ie*be).addScaledVector(H,Math.sin(le)*se*be);r.push(...Ee.toArray());let J=he*(.91+i()*.18);if(a.push(M.r*J,M.g*J,M.b*J),c.push(p),l.push(C*6.28*ue/(g*14),x/14),L){let oe=_+L*g,Q=(ue+1)%g;o.push(oe+ue-g,oe+Q-g,oe+ue,oe+Q-g,oe+Q,oe+ue)}}}}function u(m,b,g,p,y,M,_,S=0,A=14){let T=[];for(let w=0;w<=8;w++){let x=(w/8-.5)*Math.PI;T.push([m,b+Math.sin(x)*y,g,Math.cos(x)*p,Math.cos(x)*M,.68+.31*w/8])}h(T,_,A,S,S?0:.036)}function f(m,b,g,p,y,M=0,_=.043){let S=[];for(let A=0;A<=7;A++){let T=A/7,w=1-T,x=m.map((E,P)=>w*w*E+2*w*T*b[P]+T*T*g[P]),v=p*(.017+Math.pow(w,.79));S.push([...x,v,v*.86,.68+.41*T])}h(S,y,p<1?6:10,M,_)}function d(){let m=new ct;for(let[g,p,y]of[["position",r,3],["color",a,3],["glow",c,1],["uv",l,2]])m.setAttribute(g,new Oe(p,y));m.setIndex(o),m.computeVertexNormals();let b=new Ge(m,e);return b.name=t,b.userData.skipBake=!0,s.add(b),b}return{loft:h,bulb:u,spine:f,finish:d}}function ag(s,e,t){return new pt({name:"Salt and chitin",vertexColors:!0,side:wt,uniforms:{skin:{value:e},sky:s.uniform,solar:{value:Pn},tide:{value:0},strikeA:{value:t[0].flash},strikeB:{value:t[1].flash}},vertexShader:`
      attribute float glow;
      varying float emission;
      varying vec3 P,N,C,rest;
      void main(){
        C=color;emission=glow;
        vec4 w=modelMatrix*vec4(position,1.);
        P=w.xyz;rest=position;
        N=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform sampler2D skin;
      uniform vec4 sky,strikeA,strikeB;
      uniform vec3 solar;
      uniform float tide;
      varying float emission;
      varying vec3 P,N,C,rest;
      float lightFrom(vec4 source,vec3 n){
        vec3 delta=source.xyz-P;
        return source.w*(.38+.62*max(0.,dot(normalize(delta),n)))/(1.+.0023*dot(delta,delta));
      }
      void main(){
        vec3 view=normalize(cameraPosition-P);
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 weight=pow(abs(normalize(cross(dFdx(rest),dFdy(rest)))),vec3(3.));
        weight/=max(.001,weight.x+weight.y+weight.z);
        vec3 albedo=texture2D(skin,rest.xy*.047).rgb*weight.z+
          texture2D(skin,rest.zy*.047).rgb*weight.x+texture2D(skin,rest.zx*.047).rgb*weight.y;
        vec3 rx=cross(dFdy(P),n),ry=cross(n,dFdx(P));
        float det=dot(rx,dFdx(P));
        float height=albedo.g*.61;
        n=normalize(n-(rx*dFdx(height)+ry*dFdy(height))*sign(det)/max(.00001,abs(det)));
        float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float direct=clamp(dot(solar,n),0.,1.);
        float edge=clamp(.22+.8*dot(n,normalize(vec3(-.57,.6,.16))),.0,1.);
        float hit=lightFrom(strikeA,n)+lightFrom(strikeB,n);
        vec3 key=vec3(3.24,1.74,.72)*sky.w*direct;
        vec3 fill=mix(vec3(.18,.27,.35),vec3(.037,.074,.14),sky.x);
        float salt=smoothstep(.24,.74,albedo.g);
        vec3 shell=(albedo*2.31+.29)*C+vec3(.083,.069,.045)*salt;
        vec3 c=shell*(key+fill*(.38+.62*n.y+edge*1.75)+vec3(24.,6.,1.)*hit);
        float sunGlint=pow(max(0.,dot(n,normalize(view+solar))),17.);
        float skyGlint=pow(max(0.,dot(n,normalize(view+vec3(-.51,.86,.04)))),28.);
        c+=sky.w*vec3(1.,.51,.2)*(.53*sunGlint+.86*rim*direct);
        c+=vec3(.061,.103,.126)*(rim*edge+skyGlint);
        if(emission>.001)c=C*emission*(.91+.09*sin(tide*1.8+P.y*.22)+hit*.6);
        float d=length(P-cameraPosition);
        float fog=1.-exp(-(.0008+.00059*sky.y)*max(0.,d-66.)-.00000081*d*d-.26*exp(-max(P.y,0.)*.071));
        vec3 haze=mix(vec3(.11,.127,.168),vec3(.012,.028,.049),sky.x);
        haze+=vec3(.18,.068,.023)*sky.w*pow(max(0.,dot(-view,solar)),5.);
        gl_FragColor=vec4(mix(c,haze,fog),1.);
      }`})}var p2=di(0,1,0),cg=(s,e,t)=>Ye.smoothstep(s,e,t);function lg(s,e,t,n,i,r){let o=e.clone().sub(s),a=Math.max(1e-4,o.length());o.multiplyScalar(1/a);let c=Ye.clamp((n*n-i*i+a*a)/(2*a),0,a),l=Math.sqrt(Math.max(.001,n*n-c*c)),h=t.clone().addScaledVector(o,-t.dot(o)).normalize();return r.copy(s).addScaledVector(o,c).addScaledVector(h,l)}function ah(s,e,t,n){let i=t.clone().sub(e);s.position.copy(e),s.scale.y=i.length()/n,s.quaternion.setFromUnitVectors(p2,i.normalize())}function ch(s,e,t,n,i,r){let o=_s(s,e,t,r),a=t.includes("tibia"),c=i,l=n;o.loft([[0,-1.4,0,c*.37],[0,.6,0,c*.86],[0,l*.18,.1,c],[0,l*.34,.4,c*.86],[0,l*.63,.28,c*.62],[0,l*.86,0,c*.48],[0,l,0,a?.24:c*.68],[0,l+.91,0,.11]],$i,15,0,.095),a||o.bulb(0,n,0,c*.72,c*.79,c*.74,co,0,10);for(let h=0;h<4;h++){let u=l*(.06+.174*h),f=c*(1-.136*h);o.loft([[0,u,0,f*.84],[0,u+.14*l,0,f*1.12],[0,u+.151*l,0,f*.82]],h%2?vs:Qi,12,0,.071),o.spine([.1,u,f*.78],[.32,u+.11*l,f*1.29],[.56,u+.21*l,f*1.59],f*.23,ys)}return o.finish()}function m2(s,e,t){let n=_s(s,e,"Sickle palm",17+t);n.bulb(0,0,0,8.1,8.6,8,$i),n.loft([[0,2,0,8.6,7.8],[5*t,-6,3,8.9,8.5],[8*t,-12,4,6,5],[9*t,-18,5,3.5,3],[6*t,-24,6,1.95,1.5],[t,-27,7,.09]],vs,17,0,.066);for(let a=0;a<5;a++){let c=a*.82;n.spine([8*t,-4-2.1*a,c],[13*t,-8-2*a,c],[t*(17-1.04*a),-13-1.3*a,c],2-a*.14,Qi),a<3&&n.spine([t*6.6,-12-2*a,5],[t*3.2,-14-2*a,5],[t*.63,-15.4-2*a,5],1.15,ys)}let i=n.finish(),r=_s(i,e,"Articulated thumb",271+t);r.loft([[0,1,0,3.6],[-3.4*t,-5.3,.3,4.4],[-5.2*t,-10.4,.75,3.55],[-4.6*t,-14.1,1,2.59],[-3.5*t,-17,1,1.94],[0,-20.8,1,.09]],Qi,13,0,.07);let o=r.finish();return o.position.set(-2*t,-4,3),{base:i,tip:o}}function g2(s,e){let t=_s(s,e,"Carapace",112);t.loft([[0,-36,-8,2],[0,-26,-8,14],[0,-13,-5,17,15],[0,1,-3,25,18],[0,10,-2,28,19],[0,16,0,24,17],[0,22,0,13],[0,29,2,3]],vs,37,0,.054);for(let h=0;h<6;h++){let u=-24+h*6;t.bulb(0,u,u*.28+9,9+h*1.6,6,6.7,$i);for(let f of[-1,1])t.spine([f*(5+h*2),u,12+u*.3],[f*(17+h),u+1,9],[f*(19+h*2.8),u+9,-6],3+h*.31,Qi),t.spine([f*(10+h),u+2,13+u*.28],[f*18,u+4,8],[f*20,u+6,1],.52,qf,1.2)}for(let h of[-1,1]){t.bulb(20*h,10,0,14.1,13,15.3,$i);for(let u=0;u<8;u++){let f=9-u*3.6;t.spine([h*20,12,f],[h*(34+u),20,f-3],[h*(39+4*Math.sin(u)),24+u*2.1,f-11],5.2-u*.15,vs),t.spine([h*(9+u*.92),16,f],[h*(13+u),23,f-2],[h*(21+u),25+u*2.7,f-3],4.2,$i)}for(let u=0;u<4;u++)t.spine([h*18,3+u*3,14],[h*24,7+u*3,15],[h*29,10+u*3,8],.63,qf,1.87)}let n=t.finish(),i=_s(n,e,"Crowned head",27);i.bulb(0,1,0,19.5,13,17,co,0,31),i.loft([[0,-4,16,5.8,3.4],[0,0,9,17,12],[0,4,4,21,16],[0,10,-1,19.3,16.7],[0,16,-5,14.8,11.4],[0,19,-9,8,7],[0,21,-13,2]],Qi,28,0,.071);let r=At(680);for(let h of[-1,1]){for(let u=0;u<6;u++){let f=1.46+h*.44+u*2.13,d=6.6+.4*u,m=20.6-.75*u,b=18.8-.52*u;i.loft([[h*f,d,b,.61,.69],[h*(f+1),d+3.74,b-1.95,1.93,1.15],[h*(f+1.64),m-2,7.8-.51*u,2.41,1.86],[h*(f+1.8),m,1.63-u,2.54,1.57],[h*(f+1.36),m+1.63,-7.78,1.68,1.17],[h*(f+.3),m+5.4-u*.51,-14.46,.04]],u%2?vs:$i,12,0,.057),u%2===0&&i.spine([h*(f+1),m-1,7.64],[h*(f+2.7),m+3.4,-3.4],[h*(f+1.74),m+7,-11],1.24,Qi)}i.loft([[h*9,4,3,8,8.5],[h*17,9,1,7.1,6.8],[h*23,14,-1,4.7,5.4],[h*28,20,-3,3.8,4.2],[h*30,28,-5,2.55,3.1],[h*28,35,-6,1.12],[h*25,39,-4,.07]],$i,19,0,.047);for(let u=0;u<5;u++)i.spine([h*(16+u*2.4),9+u*3.9,0],[h*(21+u*2.5),17+u*3.6,-1],[h*(21+u*2.23),20+u*4.45,-3],2-u*.27,ys),i.spine([h*(6+u*1.34),6,17.3-u*.44],[h*(15+u),9,14-u],[h*(18+u*1.8),13+u*2,7-u],2.82,vs);i.spine([h*5,2,18],[h*14,4,18],[h*20,10,11],3,co),i.bulb(h*10,1.83,17.43,3.54,1.52,2.06,Xf,5.9),i.bulb(h*10,1.77,19.44,.54,1.12,.49,co);for(let u=0;u<3;u++)i.bulb(h*(14+u*1.57),2.89+u*1.24,15.64-u*.91,.85,.67,.9,Xf,3.7);i.spine([h*13,-3,9],[h*8,-4,24],[h*3,-14,24],4.44,Qi);for(let u=0;u<6;u++){let f=11+2*u,d=12.8-.84*u;i.spine([h*d,-2.6,f],[h*(d+3.6),-7.7,f+1.3],[h*(d+1.97),-12.7-u*.47,f+3.39],2.54-.22*u,$i)}for(let u=0;u<21;u++){let f=r(),d=.28+.67*r(),m=25.3+5.1*f+r()*.52;i.bulb(h*m,18.77+f*11,-.17-3.43*f,d,d*.84,d*1.11,u%4===0?ys:Qi,0,8)}for(let u=0;u<8;u++){let f=h*(1+u*1.3);i.spine([f,-2,17-u*.3],[f,-6,19-u*.3],[f*.82,-7-r()*2.9,18-u*.32],.87,ys)}}let o=i.finish();o.position.set(0,21,13);let a=_s(o,e,"Lower jaw",36);a.bulb(0,-1.06,6,12.3,4.9,8.2,co),a.bulb(0,1.22,8.2,9.6,2.5,5.2,6823959);let c=[];for(let h of[-1,1]){a.spine([h*10,0,5],[h*13,-1,12],[h*7,4.8,18],2.46,ys);for(let u=0;u<6;u++){let f=h*(.88+u*1.67);a.spine([f,0,12.33-u*.18],[f,2.45,13.98-u*.19],[f*.85,3.13+r()*1.95,14-u*.29],.82,ys)}}let l=a.finish();l.position.set(0,-7.11,7.9);for(let h of[-1,1])for(let u=0;u<3;u++){let f=_s(o,e,"Sensory barbel",u+8),d=h*(2.1+u);f.spine([0,0,0],[d,-8,7],[-d,-21-u*3.3,12],u===2?1.2:.7,vs);let m=f.finish();m.position.set(h*(10.5+u*1.8),-3,11-u),c.push(m)}return{thorax:n,head:o,jaw:l,tendrils:c}}function es(s,e,t,n,i){return cg(s,e,t)*(1-cg(s,n,i))}function hg(s,e,t,n){let i=ag(e,t.chitin,n),{thorax:r,head:o,jaw:a,tendrils:c}=g2(s,i),l=[],h=[],u=(m,b,g)=>di(m,b,g).applyQuaternion(r.quaternion).add(r.position);for(let m of[-1,1]){for(let b=-1;b<=1;b++){let g=154+3*m+b;l.push({side:m,row:b,upper:ch(s,i,"Walking leg",35,5.1,g),lower:ch(s,i,"Walking tibia",52,4.51,g+8),foot:di(-84+m*(b===0?72:55),-5,-359+b*37),pole:di(m,1.29,.47*b)})}h.push({side:m,action:n.find(b=>b.side===m),upper:ch(s,i,"Crusher humerus",41,9.49,23+m),lower:ch(s,i,"Crusher forearm",46,7.5,29+m),pole:di(m*.88,.52,-.87),...m2(s,i,m)})}let f=di(0,0,0),d=di(0,0,0);return function(b){i.uniforms.tide.value=b;let g=Math.sin(b*1.43),p=0,y=0,M=0,_=0,S=0;for(let A of n){let T=b-A.at,w=es(T,-3,-1,.32,2.3),x=es(T,-2.4,-.84,-.66,.16),v=es(T,-.62,.16,.74,2.21);p+=A.side*(.34*w+.19*v),y+=A.side*(x-.85*v),M+=x,_+=v,S+=es(T,-2.3,-1.3,-.43,.82)}r.position.set(-84+Math.sin(b*.61)*3+p*9.5,43+1.8*g+6*M-12*_,-357+4*_),r.rotation.set(.042*Math.sin(b*.71)+.28*_-.14*M,.14+.11*Math.sin(b*.42)+.53*p,.164*y+.022*g,"YXZ"),o.rotation.set(-.028-.24*S+.29*_+.066*g,.11*Math.sin(b*.88)+p*.72,-.107*y,"YXZ"),a.rotation.x=.18+.06*Math.sin(b*1.95)+.63*S;for(let A=0;A<c.length;A++){let T=A%3,w=Math.sin(b*(1+T*.153)+A*1.4);c[A].rotation.set(-.16+.13*w-.46*_,.12*Math.cos(b+A),w*.087+y*.27)}for(let{side:A,row:T,foot:w,pole:x,upper:v,lower:E}of l){let P=u(A*16,-10+T*2,10*T-5);lg(P,w,x,35,52,f),ah(v,P,f,35),ah(E,f,w,52)}for(let{side:A,action:T,upper:w,lower:x,base:v,tip:E,pole:P}of h){let C=b-T.at,D=es(C,-2.58,-.78,-.64,.035),L=es(C,-.08,.44,.69,2.39),k=es(C,-2.13,-.17,1.1,3.02),q=es(C,-1.86,-.94,-.67,.07),H=es(C,.1,.66,1,2.8),ie=u(A*23,9.4,1),se=Math.sin(b*.8+A*2),he=-84+A*(74+4*se),ue=44+3*g+4*se,le=-351+7*Math.sin(A+b*.74);d.set(Ye.lerp(he,T.x,k)+A*(7*D-3*H),Ye.lerp(ue,T.h+24,k)+D*26-L*17,Ye.lerp(le,T.z-6,k)+H*8),lg(ie,d,P,41,46,f),ah(w,ie,f,41),ah(x,f,d,46),v.position.copy(d),v.rotation.set(-.55-.08*se+.54*k+.22*H,A*(.2+.1*se),A*(-.33+.28*k+.77*q),"YXZ"),E.rotation.z=-A*(.21+.12*se+.48*D-.18*L)}}}var jf=Wt(9077114),lh=Wt(2631729),Yf=Wt(16182753),hh=15.7,Ai=Ye.smoothstep,x2=Ye.clamp;function b2(s,e,t,n){let i=e.side===1?15:18,r=6,o=9.22,a=(e.h-r)/i,c=11.84,l=ar(),h=ar(),u=ar();h.block(0,-4.7,0,31,10.1,26,Yf,fi(6,.29,3.46),et,.43),h.block(0,5.4,0,31.6,.6,26.6,jf,or),h.block(0,4.2,13.2,18,.21,.4,ao);for(let S of[-1,1])h.block(S*13.31,5.99,0,.9,11+n()*9,3.45,et);let f=h.mesh(t);s.add(f);let d=fi(e.side===1?0:2,.481,a);l.block(0,-a/2+.16,0,o-.07,a-.29,c-.07,Yf,d,lh,.21),l.block(0,-a/2,0,o-.011,.16,c-.011,jf,or,lh),l.block(0,a/2-.13,0,o-.01,.121,c-.01,et);for(let S of[-1,1])l.block(S*(o/2-.17),-a/2+.16,0,.22,a-.29,c-.013,et),l.block(S*o*.29,-a/2+.16,0,.12,a-.29,c-.014,cn);let m=6*i,b=new Kt(l.mesh(t).geometry,t,m),g=new Rn(new Float32Array(m*3),3);b.geometry.setAttribute("damage",g),g.setUsage(ti),b.name="Seismic joints",b.instanceMatrix.setUsage(ti),b.boundingSphere=new fn(new U(0,26,0),99),s.add(b),u.block(0,0,0,28.21,.83,24.4,et),u.block(.75,.83,-1,18.6,4.76,11.5,jf,or,cn,.28);for(let S=-1;S<=1;S++)u.block(6*S,5.59,-.33,5.02,1.34,5.3,lh),u.block(6*S,6.93,-.33,4.74,.3,4.82,et);for(let S=-1;S<=1;S++)u.block(S*7,.83,9,.22,6.28,.18,et);u.block(0,2.25,9.3,19,5.6,.78,lh),u.quad([-9.3,2.48,9.73],[9.3,2.48,9.73],[9.3,7.66,9.73],[-9.3,7.66,9.73],Yf,sh(e.side===1?1:7)),u.block(-11,.83,-7,.241,12.3,.24,et),u.block(-11,13.13,-7,.43,.33,.42,bs);let p=u.mesh(t);p.name="Escaping roof deck",s.add(p);let y=[];for(let S=0;S<i;S++)for(let A=-1;A<=1;A++)for(let T=0;T<=1;T++){let w=(S+1)/i,x=r+(S+.5)*a,v=(1-w)*1.21+n()*.24+(A*e.side>0?.1:0);y.push({x:A*o,y:x,z:(T-.5)*c,delay:v,vx:(A*5.5-e.side*3+(n()-.5)*6.2)*w,vy:-4.2-n()*7+Math.abs(A)*w*9,vz:((T-.5)*9+n()*4)*w,seed:n(),rx:(T-.5)*.84+n()*.87,ry:n()*.92-.46,rz:e.side*.41-A*.72+n()*.72,stop:3.5+n()*5+w*3.2})}let M=new Rt,_=-1;return function(A){let T=x2(A,0,5);if(_===T)return;_=T;for(let[x,v]of y.entries()){let E=Math.max(0,T-v.delay),P=(v.vy+Math.sqrt(v.vy*v.vy+2*hh*Math.max(0,v.y-v.stop)))/hh,C=Math.min(P,E),D=Math.max(0,E-P),L=D*Math.exp(-9*D)*7,k=C*(.75+.18*C)+L*.17;M.position.set(v.x+v.vx*C,v.y+v.vy*C-hh*.5*C*C+L,v.z+v.vz*C),M.rotation.set(v.rx*k,v.ry*k,v.rz*k,"ZXY"),M.updateMatrix(),g.setXYZ(x,x%6*.5,Math.floor(x/6)*.2,Ai(C,0,.55)*(.2+.8*v.seed)),b.setMatrixAt(x,M.matrix)}g.needsUpdate=b.instanceMatrix.needsUpdate=!0;let w=Math.min(T,Math.sqrt((e.h-4)/9.4));p.position.set(-e.side*5.4*w,e.h-9.4*w*w,3.9*w),p.rotation.set(.34*w,.18*w,.79*w*e.side)}}function v2(){let e=At(55984),t=new ci(Uint8Array.from({length:1024*32},()=>e()*255),32,32,32);return t.format=ei,t.magFilter=t.minFilter=at,t.wrapS=t.wrapT=t.wrapR=un,t.needsUpdate=!0,t}function y2(s,e,t,n,i,r){let o=r?36:65,a=new Ct(2,2),c=new Rn(new Float32Array(3*o),3).setUsage(ti);a.setAttribute("plume",c);let l=new pt({name:"Concrete dust and fuel vapour",depthWrite:!1,transparent:!0,uniforms:{noiseField:{value:n},sky:t.uniform,t:{value:0},light:{value:e.flash}},vertexShader:`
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
      }`}),h=new Kt(a,l,o);h.instanceMatrix.setUsage(ti),h.boundingSphere=new fn(new U(0,48,0),134),h.name="Rolling dust",h.renderOrder=2,s.add(h);let u=[];for(let d=0;d<o;d++){let m=i()*Math.PI*2,b=d>=o*.7,g=d%2===0&&!b,p=(g?7:b?2:4)+i()*8;u.push({fire:b,base:g,delay:g?.93+i()*.87:b?(d%4===0?1.54:0)+i()*.45:i()*1.45,life:(b?1.71:g?9.03:7.1)*(.76+i()*.64),x:Math.cos(m)*p,z:Math.sin(m)*p,seed:i()*4.25,r:(g?27:b?15:17)*(.64+.58*i()),y:g?6.22:e.h-(b?i()*12:i()*26),vy:g?i()*2.81:2.8+i()*5.29})}u.sort((d,m)=>d.z-m.z);let f=new Ce;return function(m){if(h.visible=m>0&&m<16,!h.visible)return;let b=0;l.uniforms.t.value=m;for(let g of u){let p=m-g.delay;if(p<=0||p>=g.life)continue;let y=p/g.life,M=1-Math.exp(-p*(g.fire?4.4:1.39)),_=1-Math.exp(-p*1.28),S=g.base?0:Math.min(25,g.delay*g.delay*16),A=g.vy*p*(.8+.3*y),T=(1-Ai(y,g.fire?.37:.42,1))*Ai(p,0,.118),w=g.r*M*(.86+.63*y);f.makeScale(w,w,w).setPosition(g.x*(.51+1.41*_)+p*3.72+Math.sin(g.seed+p*1.39)*p,g.y+A-S,g.z*(.66+_)+p*.86+2.8),h.setMatrixAt(b,f),c.setXYZ(b,(g.fire?1:.14)*(1-Ai(y,.11,.79)),T*(g.fire?.92:.72),g.seed),b++}h.count=b,h.instanceMatrix.needsUpdate=c.needsUpdate=!0}}function _2(s,e,t,n){let i=n?185:414,r=new sa(1,0),o=new gt({fog:!0}),a=new Kt(r,o,i);a.name="Facade fragments",a.instanceMatrix.setUsage(ti),a.boundingSphere=new fn(new U(0,33,0),153),s.add(a);let c=[];for(let h=0;h<i;h++){let u=h%5===0,f=t()*Math.PI*2,d=7+t()*25,m=t()**2*1.67+.2,b=t()**2*1.68;c.push({delay:b,dx:Math.cos(f),dz:Math.sin(f),h:e.h-t()*10-b**2*12,speed:d,vy:t()*25-6,rate:1+t()*5,w:u?.29:m*.56,h2:u?1.23:m,d:m*.4,flame:u});let g=t();a.setColorAt(h,u?new xe(5.7,.98,.086):g<.78?new xe(.028,.023,.022):new xe(.45,.44,.49))}let l=new Rt;return function(u){if(a.visible=u>0&&u<7.4,!!a.visible){for(let[f,d]of c.entries()){let m=u-d.delay,b=d.h+d.vy*m-.5*hh*m*m;if(m<=0||b<-3)l.position.setScalar(0),l.quaternion.identity(),l.scale.setScalar(0);else{let g=4.6+d.speed*m/(1+m*.25),p=1-Ai(m,d.flame?.74:2.8,d.flame?1.78:4.6);l.scale.set(d.w*p,d.h2*p,d.d*p),l.position.set(g*d.dx-e.side*2*m,b,g*d.dz),l.rotation.set(d.rate*m,m*4.71,d.rate*.71*m)}l.updateMatrix(),a.setMatrixAt(f,l.matrix)}a.instanceMatrix.needsUpdate=!0}}}function ug(s,e,t,n,i){let r=v2(),o=e.map(a=>{let c=At(817+a.side),l=new mt;l.name=a.side>0?"North Quay offices":"Shipyard elevator",l.position.set(a.x,0,a.z),s.add(l);let h=b2(l,a,t,c),u=y2(l,a,n,r,c,i),f=_2(l,a,c,i);return d=>{let m=d-a.at,b=a.h-4-31*Ai(m,.58,2.28),g=Ai(m,-.06,.19)*(1-Ai(m,.22,1.67))+.47*Ai(m,1.43,1.8)*(1-Ai(m,1.8,3.45));a.flash.set(a.x,b,a.z+6,g*3.51),h(m),u(m),f(m)}});return a=>{for(let c of o)c(a)}}var fg=[3.92,7.18];function dg(){return[{side:1,x:-15,z:-319,h:52,at:fg[0],flash:new Ve(0,0,0,0)},{side:-1,x:-145,z:-325,h:61,at:fg[1],flash:new Ve(0,0,0,0)}]}var uh=class{constructor(e=!0){this.enabled=e,this.reset()}reset(){this.history=[{time:-1/0,start:null}]}toggle(e,t){this.enabled=!this.enabled,this.reset(),this.enabled&&e>=74&&e<=530&&this.history.push({time:t,start:t})}tick(e,t,n){if(!this.enabled||!n)return;let i=this.history.at(-1).start!==null,r=e>=74&&e<371,o=e>925&&e<1190;(i&&o||!i&&r)&&(this.history.push({time:t,start:r?t:null}),this.history.length>5&&this.history.shift())}at(e){if(!this.enabled)return-1/0;for(let t=this.history.length-1;t>=0;t--){let n=this.history[t];if(e>=n.time)return n.start===null?null:e-n.start}return null}};function pg(s,e,t,n,i,r){let o=ug(s,n,i,e,r),a=new mt;a.name="Undertow",s.add(a);let c=hg(a,e,t,n),l=-1/0;return function(u,f,d,m,b){a.visible=u!==-1/0;let g=u??-1;if(a.visible){let p=-.11*Math.sin(f*.8)-.54;c(Ye.lerp(p,g,Ye.smoothstep(g,0,1.22)))}if(o(g),b>0&&g>l&&g-l<.16)for(let p of n){let y=Math.hypot(d.x-p.x,d.z-p.z),M=p.at+Math.min(1.8,y/343),_=M-2.02,S=Ye.clamp(219/Math.max(y,1),.14,1);l<_&&g>=_&&m.bellow(S),l<M&&g>=M&&m.collapse(S)}return l=g,g>=0&&g<17&&d.z<134&&d.x>-247}}function mg(s){return Ye.smoothstep(s,56,156)*(1-Ye.smoothstep(s,359,447))}var tt=-4.5,xt=4147537,fh=2503227,cr=1515301,Ut=8752785,Zt=14539986,ln=12862502,Ms=14918191,ws=1848126,Ei=16756051,dh=14349567,Ia=16721424,gg=new U(0,1,0);function M2(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function w2(s,e,t,n,i){let r=document.createElement("canvas");r.width=1024,r.height=512;let o=r.getContext("2d"),a=(h,u,f,d,m)=>{o.fillStyle=m,o.fillRect(h,u,f,d)},c=(h,u,f,d,m=n)=>{o.fillStyle=m,o.font=d,o.fillText(f,h,u)};a(0,0,1024,512,s),t&&(c(82,129,t,"italic 900 85px Arial, sans-serif"),a(65,140,246,6,n),a(61,151,180,4,n));for(let h of[0,218]){for(let f=19;f<1001;f+=23)a(f,h+9,9,198,"#0002"),a(f,h+9,3,198,"#0004"),a(f+10,h+9,2,198,"#ffffff47");for(let f=0;f<280;f++){let d=i()*1024,m=i()**4*165;a(d,h+9,1+i()*4,m,"#44251617"),a(d,h+208-m*.5,1.5,m*.5,"#1e181126")}let u=o.createLinearGradient(0,h,0,h+216);u.addColorStop(0,"#080505cc"),u.addColorStop(.15,"#0000"),u.addColorStop(.7,"#0000"),u.addColorStop(1,"#19110899"),a(0,h,1024,216,u),a(0,h,1024,3,"#f9f3e84d"),a(0,h+209,1024,4,"#ffffff2d");for(let f of[0,1006])a(f,h,18,216,"#14131057"),a(f+3,h+2,9,8,"#131818"),a(f+3,h+204,9,8,"#131818")}c(903,39,e+" 7812","bold 15px monospace"),c(906,57,"45G1","13px monospace"),a(900,157,40,29,"#ffd06f"),a(904,167,31,4,"#3f3931");for(let h=0;h<8;h++)a(25+h*137,201,22,5,"#ffd36e");a(805,218,219,218,s);for(let h=235;h<428;h+=42)a(813,h,199,13,"#0807063d"),a(813,h+13,199,3,"#ffffff45");a(911,218,5,215,"#161b1b");for(let h of[833,887,935,985])a(h-4,224,12,202,"#0006"),a(h,224,4,202,"#999a91"),a(h,224,1,202,"#d9d7c7"),a(h-7,383,20,6,"#ccc6b8");c(939,262,e,"bold 13px monospace"),c(940,274,"22G1","10px monospace");let l=new Gt(r);return l.colorSpace=lt,l.anisotropy=4,l}function S2(){let s=new dn(1,1,1),e=s.attributes.uv;for(let t=0;t<e.count;t++){let n=Math.floor(t/4),i=n<2,r=n===2||n===3,o=i?808:2,a=i||r?220:2,c=i?211:r?797:1020;e.setXY(t,(o+e.getX(t)*c)/1024,1-(a+(1-e.getY(t))*212)/512)}return s}function T2(){let s=new Uint8Array(16384);for(let t=0;t<4096;t++){let n=(t%64-31.5)/32,i=(Math.floor(t/64)-31.5)/32,r=Math.max(0,1-n*n-i*i);s.set([255,255,255,Math.round(255*r**3)],t*4)}let e=new vn(s,64,64);return e.magFilter=at,e.needsUpdate=!0,e}function xg(s,e,t){let n=new mt;n.name="Port";let i=M2(971),r=[],o=new dn(1,1,1),a=new xi(.5,.5,1,24),c=new Ct(1,1).rotateX(-Math.PI/2),l=new it({roughness:.64,metalness:.28}),h=new it({map:t,roughness:.7,metalness:.19});h.color.setRGB(3.15,3.15,3.15);let u=new gt,f=new gt({map:T2(),transparent:!0,depthWrite:!1,blending:Cn,opacity:.33}),d=new gt({transparent:!0,opacity:.44,depthWrite:!1,color:1514529});function m(I,O,B){let z={name:I,geometry:O,material:B,matrices:[],colors:[]};return r.push(z),z}function b(I,O,B,z,W,K,X,$,fe=g,ve=1){I.matrices.push(new Ce().compose(y.set(B,z,W),fe,M.set(K,X,$))),I.colors.push(new xe(O).multiplyScalar(ve))}let g=new Dt,p=new Dt().setFromAxisAngle(gg,Math.PI/2),y=new U,M=new U,_=new U,S=new Dt,A=m("Cladding",o,h),T=m("Floodlight spill",c,f),w=m("Contact shadows",c,d),x=(...I)=>b(k,...I),v=(...I)=>b(A,...I),E=(I,O,B,z,W,K,X,$=3)=>b(q,I,O,B,z,W,K,X,g,$),P=(I,O,B,z,W,K)=>b(H,I,O,B,z,W,K,W),C=(I,O,B,z,W=tt)=>b(w,16777215,I,W+.024,O,B,1,z),D=(I,O,B,z,W=tt)=>b(T,Ei,I,W+.045,O,B,1,z);function L(I,O,B,z,W,K,X,$,fe=$){_.set(W-O,K-B,X-z);let ve=_.length();S.setFromUnitVectors(gg,_.normalize()),x(I,(O+W)*.5,(B+K)*.5,(z+X)*.5,$,ve,fe,S)}let k,q,H;function ie(I){k=m(I+" structures",o,l),q=m(I+" lighting",o,u),H=m(I+" vessels",a,l)}let se=S2(),he=[["#943b28","TSYU","TOYO","#e9e7d8"],["#2f536f","HKTU","HOKUTO","#d7e3ec"],["#c4c2b6","JMLU","\u6D77\u904B","#263848"],["#17726f","KSCU","KAISEI","#eee3bd"],["#b3542f","HKEU","","#fff8d5"],["#414958","NCRU","NORTH","#f3cb5a"]].map(([I,O,B,z])=>m("Container "+O,se,new it({map:w2(I,O,B,z,i),roughness:.76,metalness:.15})));function ue(I,O,B,z=!1,W=tt){B>0&&C(I,O,z?3.1:13,z?13:3.1,W);for(let fe=0;fe<B;fe++){let ve=he[Math.floor(i()*he.length)];b(ve,16777215,I,W+2.59*(fe+.5),O,12.19,2.59,2.44,z?p:g,(.7+i()*.36)*(fe+1===B?1:.78))}}function le(I,O,B,z){let W=(I+O)*.5,K=(B+z)*.5,X=O-I,$=z-B;x(5395544,W,tt-2.2,K,X,4.4,$);for(let fe of[I,O]){x(Ut,fe,tt-.3,K,1.4,.6,$);for(let ve=B+4;ve<z-2;ve+=9)x(cr,fe,tt-1.7,ve,2.2,2.7,1.45),x(Ms,fe,tt-.23,ve,1.55,.48,2.6),x(xt,fe,tt+.3,ve,.48,.6,.58),x(Ms,fe,tt+.68,ve,.64,.17,.78)}for(let fe of[B,z]){x(Ut,W,tt-.25,fe,X,.5,1.35);for(let ve=I+4;ve<O-2;ve+=10)x(cr,ve,tt-1.7,fe,1.5,2.7,2.2),x(Ms,ve,tt-.23,fe,2.6,.48,1.55)}}function be(I,O,B,z){let fe=O*Math.PI/180,ve=R=>74-Math.cos(fe)*R,N=R=>31.5+Math.sin(fe)*R;for(let R of[-1,1]){let V=I+R*9,Z=I+R*5;for(let re of[74,104]){C(re,V,5,13),x(xt,re,tt+1.05,V,2.7,1.7,11);for(let ne=-2;ne<=2;ne++)x(cr,re,tt+.62,V+ne*2,3,1.24,1.3);x(ln,re,tt+2.4,V,2.95,1.35,9.2),L(ln,re,tt+2.9,V,re,31.5,Z,1.9,2.1),L(Zt,re,9.5,V-R*1.3,re,15,V-R*1.95,2.06,2.24),x(ln,re,8.8,V,2.85,1.5,4.9),E(Ei,re,7.94,V+R*1.7,1.1,.35,.55,5),D(re,V,15,17)}x(ln,89,9,V,30,1.7,1.65),L(ln,74,9.5,V,89,31.5,Z,.98),L(ln,104,9.5,V,89,31.5,Z,.98),L(ln,74,31.5,Z,83,57,Z,1.32),L(ln,102,31.5,Z,83,57,Z,1.32),L(Zt,79,45,Z,83,57,Z,1.4),L(Zt,92,45,Z,83,57,Z,1.4);for(let re of[112,127])L(fh,83,57,Z,re,31.5+2.4,Z,.17);for(let re of[50*.5,50*.98])L(fh,83,57,Z,ve(re),N(re)+2.6,Z,.16);for(let re of[!1,!0]){let Ue=ge=>re?[ve(50*ge/14),N(50*ge/14)]:[74+54*ge/14,31.5];for(let ge=0;ge<14;ge++){let[Ae,Le]=Ue(ge),[de,Te]=Ue(ge+1),We=re&&Math.floor(ge/3)%2?Zt:ln;for(let ze of[0,2.7])L(We,Ae,Le+ze,Z,de,Te+ze,Z,.52,.69);L(We,Ae,Le+(ge%2?0:2.7),Z,de,Te+(ge%2?2.7:0),Z,.29),R===1&&ge%2===0&&x(We,Ae,Le,I,.54,.6,10)}}x(Zt,101,31.5+3,Z,54,.21,.43),x(Ut,101,31.5+4.1,Z,54,.1,.12);for(let re=0;re<14;re++)x(Ut,74+re*4,31.5+3.55,Z,.11,1.16,.1);x(ln,83,57,Z,2.4,2.6,2.4),E(Ia,83,57+1.7,Z,.47,.82,.47,8);for(let re of[75,96,116])x(fh,re,31.5-.53,Z,2,.6,1.24),E(dh,re,31.5-.92,Z,1.9,.25,1.2,5);E(Ia,ve(50),N(50)+2.96,Z,.5,.72,.5,7)}x(ln,83,57-.85,I,1.6,1.9,10),x(Zt,83,57+1.15,I,3,.25,12.6),x(xt,83,57+3.5,I,.14,5,.14),x(ln,ve(50),N(50),I,1,.87,10.7),x(ln,ve(50),N(50)+2.6,I,.76,.76,10.7),x(ln,128,31.5+1.2,I,1.2,3.3,11),v(Zt,110,31.5+5.65,I,17,5.8,8.9),x(xt,110,31.5+8.56,I,17.8,.48,9.8);for(let R of[-1,1]){x(ws,110,31.5+6.44,I+R*4.49,15.7,1.5,.12);for(let V=-3;V<=3;V++)x(Ut,110+V*2.17,31.5+6.44,I+R*4.58,.12,1.57,.13);x(Zt,101.7,15,I+R*6.8,.15,33,.15),x(Zt,100.8,15,I+R*6.8,.15,33,.15);for(let V=0;V<44;V++)x(Ut,101.25,-1+V*.74,I+R*6.8,.94,.13,.1)}x(xt,122,31.5-2.8,I,8,5.6,8.8),x(Zt,B,31.5-1.12,I,7.1,1.8,12.5),x(Zt,B,31.5-3.54,I+5.64,3.62,3.24,3.28),x(ws,B,31.5-3.45,I+5.64,3.76,2.12,3.39);for(let R of[-1,1])for(let V of[-1,1])L(cr,B+R*2.24,31.5-2,I+V*4.1,B+R*1.17,z,I+V*5.3,.09);x(Ms,B,z,I,2.9,1.25,12.6),x(fh,B,z+.79,I,1.7,.6,9.6);for(let R of[-5.3,5.3])E(Ei,B,z+.45,I+R,3.01,.24,.48);z>15&&ue(B,I,1,!0,z-3.22)}function Ee(I,O,B,z){let W=tt+B;x(Ut,I,W-B/2,O,.4,B,.4),x(xt,I,W,O,4.2,1.3,2.45),x(Ut,I,W+.73,O,4.45,.15,2.8);for(let K of[-1,1]){for(let X=-1;X<2;X++)E(z,I+1.35*X,W,O+K*1.3,1.06,.85,.21,5);E(z,I+K*2.15,W,O,.22,.84,1.95,5)}D(I,O,28,28)}function J(I,O,B,z,W,K){let X=tt+W;C(I,O,B+3,z+3),v(10396835,I,tt+W/2,O,B,W,z),x(xt,I,X,O,B+1.5,1,z+1.4),x(K,I,X-1.1,O,B+.24,.94,z+.24);for(let $ of[-1,1]){x(ws,I,X-3.2,O+$*z/2,B-2,2.25,.25);for(let fe=-B/2+3;fe<B/2-1;fe+=4.2)x(Ut,I+fe,X-3.2,O+$*z/2,.2,2.36,.42);for(let fe=-z/2+4;fe<z/2-3;fe+=9){let ve=I+$*B/2;v(5397859,ve,tt+2.5,O+fe,.28,5,6.7),x(xt,ve,tt+5.5,O+fe,.68,.33,7.2),E(Ei,ve,tt+5.22,O+fe,.56,.21,2.6),W>=10&&(x(ws,ve,X-3.22,O+fe,.25,1.93,8.7),i()>.64&&E(dh,ve+$*.17,X-3.22,O+fe,.16,1.75,2,.86)),x(Ut,ve,tt+W/2,O+fe-4,.66,W,.42),$===-1&&D(ve-3,O+fe,9,11)}for(let fe=-z/2+5;fe<z/2;fe+=13)x(xt,I+$*B*.28,X+1,O+fe,3.1,1.7,2.4),x(Ut,I+$*B*.28,X+2,O+fe,3.45,.35,2.7)}}function oe(){let B=new qr;B.moveTo(-12,109),B.lineTo(-13.5,91),B.lineTo(-13.5,-51),B.quadraticCurveTo(-13.5,-76,0,-88),B.quadraticCurveTo(13.5,-76,13.5,-51),B.lineTo(13.5,91),B.lineTo(12,109),B.closePath();let z=new na(B,{depth:7.4,bevelSegments:2,bevelThickness:.24,bevelSize:.34}).rotateX(-Math.PI/2),W=new Ge(z,new it({color:2110017,roughness:.61,metalness:.32}));W.name="Container ship",W.position.set(43,-1.7-7.65,0),n.add(W),x(Zt,43,-1.7+8.5,-87,17,17,14),x(Zt,43,-1.7+17.6,-85,25.2,3.7,10),x(xt,43,-1.7+19.58,-85,26.2,.56,10.8),x(ws,43,-1.7+17.78,-85,25.45,1.75,10.23);for(let K=-6;K<=6;K++)x(Zt,43+K*2,-1.7+17.78,-79.84,.14,1.78,.2),K%3===0&&E(Ei,43+K*2+1,-1.7+17.78,-79.86,1.68,1.57,.13,.7);for(let K=1;K<6;K++){x(Ut,43,-1.7+K*3,-87,20,.3,16);for(let X=-3;X<=3;X++)x(ws,43+X*2.3,-1.7+K*3-1.1,-80,1.1,1,.17),x(ws,43,-1.7+K*3-1.1,-87+X*2,17.16,.82,.95)}x(Ut,43,-1.7+25,-85,.42,11,.42);for(let K of[21,24,26])x(Zt,43,-1.7+K,-85,31-K,.26,.26);E(Ia,43,-1.7+30.5,-85,.44,.55,.44,6),x(ln,45,-1.7+9.8,-99,6,19.6,5),x(cr,45,-1.7+19.8,-99,6.2,3.1,5.2);for(let K=0;K<3;K++)P(xt,43+.6+K*1.4,-1.7+22,-99,.9,2.4);for(let K of[-1,1]){x(ln,43+K*13.86,-7,-20,.1,1.1,142),x(Ut,43+K*13.62,-1.7+.07,-20,.38,.48,142);for(let X=-90;X<51;X+=4)x(Zt,43+K*13.5,-1.7+.62,X,.1,1.24,.1);x(Zt,43+K*13.5,-1.7+1.18,-20,.1,.1,142);for(let X=-66;X<=56;X+=24.8)x(xt,43+K*12,-1.7+2,X,.72,4,.72),E(Ei,43+K*12,-1.7+4,X,.77,.48,.77)}for(let K=0;K<10;K++){let X=2+Math.floor(i()*3);for(let $=-4;$<=4;$++)ue(43+$*2.51,-61+K*12.45,X-(i()<.28?1:0),!0,-1.7)}x(Zt,43,-1.7+5,79,.48,10,.48),E(Ei,43,-1.7+10,79,.7,.7,.7);for(let K of[-1,1])L(xt,43,-1.7+8,79,43+K*4,-1.7,74,.11),L(cr,51,-1.7,K*70,66,tt+.74,K*89,.19)}function Q(I,O,B,z,W){let K=B*.5,X=tt+z;P(W,I,X-z/2,O,B,z),P(xt,I,tt+.56,O,B+.44,1.12),P(Ut,I,X,O,B+.78,.42),P(xt,I,X+.42,O,B-3.2,.32),P(ln,I,X-2,O,B+.13,.82);for(let $=1;$<5;$++)P(Ut,I,tt+$*z/5,O,B+.11,.13);for(let $=0;$<24;$++){let fe=$*Math.PI/12,ve=($+1)*Math.PI/12,N=I+Math.sin(fe)*K,R=O+Math.cos(fe)*K;x(xt,N,X+.8,R,.12,1.5,.12),L(xt,N,X+1.5,R,I+Math.sin(ve)*K,X+1.5,O+Math.cos(ve)*K,.12)}for(let $ of[-.6,.6])x(xt,I+K+.45,X-z/2,O+$,.14,z+3.2,.14);for(let $=1;$<z+2;$+=.64)x(Ut,I+K+.45,tt+$,O,.14,.13,1.32);P(xt,I-K*.62,X+1.3,O-1,1.4,2.3),E(Ia,I-K*.62,X+2.6,O-1,.33,.5,.33,5)}function me(I,O,B){P(xt,I,tt+6,O,7,12);for(let z=0;z<9;z++){let W=(B-12)/9,K=tt+12+(z+.5)*W,X=5.9-z*.26;if(P(z%2?Zt:ln,I,K,O,X,W),P(Ut,I,K+W/2,O,X+.35,.28),z%3===2){P(xt,I,K+W/2,O,X+2.3,.51);for(let $ of[-1,1])E(Ia,I+$*(X/2+1),K+W/2+.5,O,.45,.64,.45,7)}}P(cr,I,tt+B,O,3.72,.82),L(xt,I-3.8,tt,O,I-2.45,tt+B,O,.44)}function we(){ie("East quay"),le(66,438,-122,339);for(let I of[74,104])x(xt,I,tt+.12,108.5,1.34,.22,461),x(Ut,I,tt+.25,108.5,.28,.14,461),x(Ms,I-2.8,tt+.02,108.5,.22,.03,461);for(let I of[-116,-13,127,208,298])Ee(113,I,24,Ei);for(let I of[-80,6,92,178,264]){J(238,I,68,67,12+i()*6,6190468),J(357,I,84,72,17+i()*9,ln),Ee(192,I,20,dh);for(let O=0;O<4;O++)for(let B=0;B<17;B++)i()<.13||ue(125+O*16,I-24+B*2.86,2+Math.floor(i()*4))}for(let I of[-110,-42,-2,54,126,171,213,301,326])for(let O=0;O<7;O++){let B=1+Math.floor(i()*4);ue(81.5+2.53*O,I,B,!0)}be(-76,0,61,14),be(22,0,59,19),be(86,49,91,12),be(253,14,87,15),oe()}function Re(){ie("West quay"),le(-254,-64,-68,148);for(let I of[-48,-17,36,74,112])Q(-85,I,I<0?26:30,12+i()*6,12236714),Q(-122,I,I<0?25:28,12+i()*6,9542813);for(let I of[-60,15,92,138])Ee(-146,I,21,Ei);J(-207,-34,59,54,15,4610662),J(-207,67,59,72,15,4610662),me(-198,126,72),me(-220,126,57);for(let I=0;I<13;I++){let O=-48+I*14;if(O>-5&&O<15)continue;let B=15+i()*18;P(Ut,-163,tt+B/2,O,5.1,B);for(let z=5;z<B;z+=5)P(xt,-163,tt+z,O,7.7,.47),E(Ei,-159.3,tt+z+.45,O,.58,.58,2.8,2.2);for(let z=0;z<3;z++){let W=-161+z*1.22,K=tt+B-2.3*z;P(z===1?Ms:xt,W,(tt+K)/2,O+z-2,.65,K-tt),x(Ut,W-2,K,O+z-2,4.5,.68,.68)}}for(let I of[-151,-103]){for(let O=0;O<4;O++)x(O===2?Ms:Ut,I+O-1.5,tt+5.7,38,.76,.76,195);for(let O=-58;O<138;O+=9){x(xt,I,tt+5.14,O,5.68,.42,.6);for(let B of[-1,1])x(xt,I+B*2,tt+2.5,O,.57,5,.57)}}}function Xe(){for(let X of[-1,1]){let $=5+X*8.6;x(Ut,-69,11.72,5+X*6.48,70,1.94,4.58),x(Ms,-69,12.73,5+X*4.88,70,.08,.47),x(xt,-69,12.78,$,70,1.56,.32),x(xt,-69,16.95,$,70,.66,.32);for(let fe=0;fe<15;fe++){let ve=-104+fe*5;x(Zt,ve,14.95,$,.45,6.35,.42),L(Ut,ve,17.77,$,ve,20.4,5,.41),fe!==14&&(fe%5<2&&(x(ws,ve+2.5,14.92,$,4.72,3.41,.21),x(Ut,ve+2.5,14.92,$,.13,3.41,.27)),E(dh,ve+2.5,17.32,$-X*2,4.36,.2,.54,2.9),fe%3===0&&(x(xt,ve+2,13.1,$-X*1.25,3.2,.78,.74),x(xt,ve+2,13.79,$-X,3.2,.96,.2)))}L(6714754,-69,17.88,5+X*9.42,-69,20.69,5,71.8,.54),x(2648190,-69,17.72,5+X*9.48,71.8,.92,.52);for(let fe of[-94,-68,-42])x(Ut,fe,1,5+X*6.5,1.32,20,1.52),L(xt,fe,5,5+X*6.5,fe,10.9,5+X*1.2,.95),x(xt,fe,10.39,5+X*5.5,2.11,.89,7.04)}v(Zt,-34.5,14.79,5,1.8,7.88,17.48),x(xt,-34.5,18.62,5,.5,1.2,12),x(xt,-34.5,19.68,5,.5,1.2,5.8),x(2648190,-34.5+.9,12.4,5,.34,1,17.6);let B=document.createElement("canvas");B.width=768,B.height=192;let z=B.getContext("2d");z.fillStyle="#102835",z.fillRect(0,0,768,192),z.fillStyle="#f4fcfc",z.textAlign="center",z.font='bold 99px "Hiragino Sans", "Yu Gothic", sans-serif',z.fillText("\u6E7E \u5CB8 \u3075 \u982D \u99C5",384,104),z.font="bold 49px Arial, sans-serif",z.fillText("Wangan-futo",384,168);let W=new Gt(B);W.colorSpace=lt;let K=new Ge(new Ct(12,3),new gt({map:W,color:new xe(1.5,1.5,1.5)}));K.name="Station sign",K.rotation.y=Math.PI/2,K.position.set(-34.5+.95,15.75,5),n.add(K)}we(),Re(),Xe();for(let{name:I,geometry:O,material:B,matrices:z,colors:W}of r){if(!z.length)continue;let K=new Kt(O,B,z.length);K.name=I;for(let X=0;X<z.length;X++)K.setMatrixAt(X,z[X]),K.setColorAt(X,W[X]);K.computeBoundingSphere(),n.add(K)}return s.add(n),n}function bg(s,e,t,n){let i=[],r=[],o=[],a=[],c=At(84374);function l(f,d,m,b,g,p=0,y=1){let M=o.length/3,_=d%2*.5+.006,S=(d<2?.5:0)+.006;for(let[A,T]of f.entries()){let w=A===1||A===2?1:0,x=A>=2?1:0;o.push(T.x,T.y,T.z),i.push(_+.488*(w*b+m),S+.488*(x?y:p));let v=x?.94:.54;r.push(v,g,d===3?1:0)}a.push(M,M+1,M+2,M,M+2,M+3)}function h({j:f,p:d,h:m,trim:b,tube:g,iron:p,grey:y,side:M,strut:_,metal:S}){let A=.57+c()*.55;for(let w=5;w<m-.1;w+=6){let x=Math.min(w+6,m);l([d(-4.52,w,.281),d(4.52,w,.281),d(4.52,x,.281),d(-4.52,x,.281)],(f+Math.floor(w/12))%2,0,1,A,0,(x-w)/6)}for(let w of[-1,1]){let x=w*4.667,v=(P,C)=>d(x,C,P);for(let P=.27,C=0;P<m-.12;P+=7.14,C++){let D=w===M&&(C===0&&f%4!==1||f%3===0&&C===1),L=Math.min(P+7.14,m),k=v(.199,P),q=v(-7.52,P),H=v(-7.52,L),ie=v(.199,L),se=c()*.11,he=Math.min(1,(L-P)/7.14);if(l(w>0?[k,q,H,ie]:[q,k,ie,H],D?3:2,se,.88,A,0,he),D){let ue=d(w*5.42,P+(L-P)*.51,-3.32),le=ue.clone().sub(d(w*4.42,P+(L-P)*.51,-3.32));mn(n,ue.toArray(),[1,.284,.11],33,2.1,le.toArray())}}let E=(P,C,D)=>d(w*P,C,D);for(let[P,C,D]of[[4.786,-.42,.145],[4.74,-.68,.047],[4.87,-6.98,.091]])_(S,p,E(P,.25,C),E(P,m-.31,C),D),_(S,y,E(P,m-.31,C),E(4.27,m+.13,C),D+.025);for(let P=1.24;P<m-.26;P+=2.92)b(y,4.74*w,P,-.42,.298,.091,.26);if(f%3!==2)for(let P=2.1;P<m-1.35;P+=4.53){let C=P<3?-5.43:-2.05-c()*.73,D=(4.93+c()*.08)*w;b(2696481,D,P-.514,C,.61,.09,1.62),b(c()<.5?9209987:6511703,D,P,C,.54,.928,1.48),b(2631206,D+.28*w,P,C,.04,.77,1.21);for(let L=0;L<6;L++)b(7367780,D+.303*w,P-.33+L*.132,C,.051,.052,1.21);_(S,y,d(D,P+.12,C+.72),d(x,P+.33,C+1.39),.058)}}for(let w of[-7.56,.42])b(4539200,0,m+.513,w,9.45,.331,.182);for(let w=0;w<5;w++)b(p,1.66,m+.54+w*.172,-.922,2.02,.081,.084);let T=-2.93+c()*1.16;if(f%4!==3){let w=1.9+c()*4.68;_(S,p,d(T,m+.36,-3),d(T,m+w,-3),.093);for(let x=0;x<3;x++){let v=m+w-.14-x*.37;b(y,T,v,-3,1.74-.31*x,.042,.071)}w>5&&g([3.1,.098,.015],T,m+w+.023,-3,.093,.137,.093)}for(let w=0;w<3;w++)b(p,-3.044+w*3.06,.288,4.57,.068,.024,.64)}function u(){let f=new ct;f.setAttribute("position",new Oe(o,3)),f.setAttribute("uv",new Oe(i,2)),f.setAttribute("color",new Oe(r,3)),f.setIndex(a),f.computeVertexNormals();let d=new it({name:"West quay flats",map:e.quay,roughness:.69,metalness:.15,vertexColors:!0});d.userData.bakeTint=new xe(.11,.09,.08),d.onBeforeCompile=b=>{b.uniforms.illumination=t.uniform,b.fragmentShader=`uniform vec4 illumination;
`+b.fragmentShader.replace("#include <color_fragment>",`
        vec3 details=diffuseColor.rgb;
        float warm=smoothstep(.04,.29,details.r-.59*details.b);
        float core=smoothstep(.13,.86,dot(details,vec3(.3,.57,.13)));
        float mask=clamp(core+.75*warm,.0,1.);
        float level=vColor.g*(.77+.36*vColor.b)*(.76+illumination.x*.94);
        totalEmissiveRadiance+=details*mask*level;
        diffuseColor.rgb*=vColor.r*mix(1.24,.32,mask);
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=roughness*(1.-.52*mask);
      `)};let m=new Ge(f,d);m.name="Glazed shop houses and tiled end walls",m.receiveShadow=!0,s.add(m)}return{dress:h,commit:u}}var A2=[.74,.39,.15],ph=[4.75,2.4,.71],vg=[.19,2.33,2.22],La=7557177,lr=2432540;function E2(s,e,t,n){let i=document.createElement("canvas");i.width=1536,i.height=512;let r=i.getContext("2d");r.fillStyle="#102728",r.fillRect(0,0,1536,512),r.textAlign="center",r.textBaseline="middle",r.font="900 234px sans-serif",r.fillStyle="#ffe2ad",r.shadowColor="#ffa031",r.shadowBlur=22,r.fillText("\u6C50 \u898B \u9280 \u5EA7",768,200,1260),r.font="bold 61px serif",r.fillText("S H I O M I       \u2022       G I N Z A",768,389,1024),r.shadowBlur=0;for(let[h,u]of[[21,7],[41,2]])r.lineWidth=u,r.strokeStyle="#de9c46",r.strokeRect(h,h,1536-2*h,512-2*h);for(let h of[87,1449])for(let u=0;u<5;u++)r.beginPath(),r.arc(h,117+u*69,9.6,0,Math.PI*2),r.fill();let o=At(602);for(let h=0;h<8154;h++)r.fillStyle=o()<.5?"#bb835d28":"#0f0d174d",r.fillRect(o()*1536,o()*512,.5+2*o(),11*o());let a=new Gt(i);a.colorSpace=lt,a.anisotropy=8;let c=new gt({map:a,color:new xe(1.92,1.75,1.58),name:"Nameplate"});c.onBeforeCompile=h=>{h.uniforms.sky=e.uniform,h.fragmentShader=`uniform vec4 sky;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.48+sky.x*.71;`)};let l=new Ge(new Ct(7.16,2.36),c);l.userData.skipBake=!0,l.rotation.y=n,l.position.copy(t(0,10.76,.47)),s.add(l)}function yg(s,e,t,n,{block:i,strut:r},o,a){let c=t.at(874),l=c.heading,h=Math.cos(l),u=Math.sin(l),f=(S,A,T)=>je(c.x+h*S+u*T,A,c.z+h*T-u*S),d=ui(0,l,0);function m(S,A,T,w,x,v,E,P,C=!1){let D=f(T,w,x);i(S,A,D.x,w,D.z,v,E,P,d,C)}let b=(S,A,T)=>f(S,A+7.45+2.27*(1-S*S/128.82),T);for(let S of[-1,1]){let A=S*11.35;m(o,La,A,4.45,0,.74,9.4,1.41,!0),m(o,lr,A,.8,0,1.59,1.7,1.93);for(let T of[2.6,6.15,8.96])m(o,La,A,T,0,1.27,.37,1.71);for(let T of[-.726,.726])for(let w of[-1,1])m(a,ph,A+w*.23,5.22,T,.075,6.11,.054);m(a,vg,A,9.7,0,.51,1.11,.51),m(o,lr,A,10.34,0,.95,.21,.95);for(let T=0;T<4;T++){let w=T*1.78+3.9,x=b(w*S,.61,.56);mn(s,x.toArray(),[1,.46,.155],32,1.12)}}for(let S=0;S<36;S++){let A=22.7*S/36-11.35,T=A+22.7/36;for(let w of[-.41,.41]){for(let x of[0,1.23])r(o,La,b(A,x,w),b(T,x,w),.2,.22,!0),r(a,x?ph:vg,b(A,x,w+.134),b(T,x,w+.134),.067);r(o,lr,b(A,S%2*1.23,w),b(T,(1-S%2)*1.23,w),.11,.07)}S%2===0&&r(o,La,b(A,0,.41),b(A,1.2,-.41),.19,.135);for(let w=0;w<3;w++){let x=b(A+.21*w,.98,.63);i(a,ph,x.x,x.y,x.z,.117,.138,.116,d,!1)}}m(o,lr,0,10.76,.12,7.33,2.46,.62,!0),E2(e,n,f,l);for(let S=-2;S<=2;S++)m(a,A2,S*1.5,9.49,.22,1.23,.06,.12);mn(s,f(0,10.14,.78).toArray(),[1,.56,.239],167,2.73,[u,-.7,h]);let g=new Bs(.25,12,8),p=[],y=At(9783);for(let S of[1047,1060,1074,1087]){let A=t.at(S),T=new U(Math.cos(A.heading),0,-Math.sin(A.heading)),w=v=>je(A.x,6.53+v*v*.016,A.z).addScaledVector(T,v);for(let v of[-1,1]){let E=w(v*12.1),P=E.clone();P.y=-2.72,r(o,La,P,E,.151)}let x=w(-12.1);for(let v=-8;v<=9;v++){let E=w(v*12.1/9);if(r(o,lr,x,E,.039),x=E,v===9)break;let P=E.clone();P.y-=.162+y()*.16,r(o,lr,E,P,.048);let C=P.clone();C.y-=.31;let D=(v+8)%3===0;p.push([C,D?ph:[3.14,.204,.048]]);for(let L of[-.32,.32]){let k=C.clone();k.y+=L,i(o,lr,k.x,k.y,k.z,.267,.055,.265,d,!1)}v%2===0&&mn(s,C.toArray(),D?[1,.53,.22]:[1,.132,.035],17,.72)}}let M=new Kt(g,a,p.length),_=new Ce;p.forEach(([S,A],T)=>{M.setColorAt(T,new xe(...A)),M.setMatrixAt(T,_.makeScale(1,1.42,1).setPosition(S))}),M.name="Bon festival lanterns",M.userData.lightSource=!0,e.add(M)}var wg=[["\u6E2F\u30BF\u30A4\u30E4","BAY   \u2022   TIRE",6674684],["\u97F3\u76E4\u6A2A\u4E01","ANALOG   RECORDS",16147286],["\u6C50\u98A8\u3089\u30FC\u3081\u3093","SHIOKAZE",16743994],["\u307F\u306A\u3068\u5E02\u5834","MINATO   MARKET",6086352],["\u6DF1\u591C\u6574\u5099","MIDNIGHT    AUTO",9547775],["\u55AB\u8336\u307F\u305A\u304D","MIZUKI    JAZZ",15099286],["\u6771\u6E7E\u9152\u5834","EAST   BAY",16729638],["\u6F6E\u898B\u5546\u5E97","SHIOMI    24H",7655418]],Da=5725538,ts=2304043,Kf=1119776,R2=8663064,Zf=13551791,_g=[7428934,6452599,12957851,4610148,12366494,7754832],hr=4604486,mh=[.46,1.37,2.42],gh=[2.52,1.24,.38],C2=[3.28,.26,.064];function P2(){let s=document.createElement("canvas");s.width=s.height=2048;let e=s.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=At(70832);for(let[i,[r,o,a]]of wg.entries()){let c="#"+a.toString(16).padStart(6,"0");for(let l of[!1,!0]){e.save();let h=l?1536+i%4*128:0,u=l?1024*Math.floor(i/4):i*256,f=l?128:1536,d=l?1024:256;e.translate(h,u);let m=!l&&(i===6||i===4||i===3);if(e.fillStyle=m?["#c3aa83","#cc955b","#d9c4a4"][i%3]:i===2||i===6?"#8c1e09":i===3?"#10515b":"#0e111a",e.fillRect(0,0,f,d),e.shadowColor=m?"#00000000":c,e.strokeStyle=m?"#59371b":c,e.shadowBlur=14,e.lineWidth=5,i%3!==1&&e.strokeRect(10,10,f-20,d-20),e.fillStyle=m?i===4?"#152140":"#661303":c,l){let b=Array.from(r);e.font="900 91px sans-serif";for(let[g,p]of b.entries())e.fillText(p,64,120+690*(g+.5)/b.length,105);e.fillStyle="#fff7de",e.font="900 50px Arial",e.fillText(i===3||i===7?"24H":"\u25C9",64,926,100),e.fillRect(28,80,72,9)}else if(i===1||i===5){e.font="italic 900 154px serif",e.fillText(o,752,123,1290),e.fillStyle="#f3ded3";for(let b of[64,1472])for(let g=40;g<230;g+=33)e.beginPath(),e.arc(b,g,7,0,2*Math.PI),e.fill()}else m?(e.font="900 198px serif",e.fillText(Array.from(r).join("  "),769,145,1334),e.lineWidth=10,e.strokeRect(36,24,f-72,d-48)):(e.font="900 152px sans-serif",e.fillText(r,524,133,948),e.fillStyle="#fff2d0",e.font="bold 49px Arial",e.fillText(o,1243,131,473),e.fillRect(1023,64,438,7),e.fillRect(1023,194,438,7));e.shadowBlur=0;for(let b=0;b<f*d/260;b++)e.fillStyle=t()<.61?"#09060645":"#ffebb226",e.fillRect(f*t(),d*t(),.5+2*t(),1+8*t());e.restore()}}let n=new Gt(s);return n.colorSpace=lt,n.anisotropy=8,n}function Mg(s,e,t,n){let i=[],r=[],o=[];function a(l,h,u,f,d){let m=i.length/3;for(let g of l)i.push(...g.toArray());let b=.006;for(let[g,p]of[[0,0],[1,0],[1,1],[0,1]])r.push(h+b+g*(f-b*2),u+b+p*(d-b*2));o.push(m,m+1,m+2,m,m+2,m+3)}function c(){let l=new ct;l.setAttribute("position",new Oe(i,3)),l.setAttribute("uv",new Oe(r,2)),l.setIndex(o);let h=new gt({name:"Shop lights",map:e,side:wt,color:new xe().setScalar(t?3.3:1.83)});h.onBeforeCompile=f=>{f.uniforms.climate=n.uniform,f.fragmentShader=`uniform vec4 climate;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.47+.53*climate.x;`)};let u=new Ge(l,h);u.userData.skipBake=!0,s.add(u)}return{quad:a,commit:c}}function I2(){let s=new it({name:"Salt-stained cladding",metalness:.08,roughness:.73});return s.onBeforeCompile=function(e){e.uniforms.pitting={value:s.userData.surface},e.vertexShader=`varying vec3 facadePos;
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
      `)},s}function L2(s){let e=[];for(let[t,n]of[[830,958],[1034,1141]])for(let i of[1,-1]){let r;for(let o=t;o<=n;o+=.5){let a=s.at(o,i*16.3);if(r&&Math.hypot(a.x-r.x,a.z-r.z)<10.83)continue;let c=a.heading-i*Math.PI/2,l=Math.cos(c),h=Math.sin(c),u=(d,m,b)=>je(a.x+d*l+b*h,m,a.z+b*l-d*h),f=!0;for(let d of[-4.8,4.8])for(let m of[-8,2.1]){let b=u(d,0,m);(Math.abs(b.z-5)<8.8||s.nearest(b.x,b.z).distance<12.9)&&(f=!1)}f&&(e.push({side:i,m:o,pos:a,local:u,heading:c}),r=a)}}return e}function Sg(s,e,t,n){let i=new mt;i.name="West quay / commercial district";let{block:r,strut:o,run:a,commit:c}=Kl(i,"West quay"),l=I2();l.userData.surface=t.concrete;let h=new it({name:"Shutters and ducts",roughness:.53,metalness:.46}),u=new it({name:"Storefront glass",color:9881821,metalness:.7,roughness:.18,transparent:!0,depthWrite:!1,opacity:.145}),f=new gt({name:"Western district tubes"}),d=Mg(i,t.shops,!1,n),m=Mg(i,P2(),!0,n),b=At(232314),g=bg(i,t,n,s),p=new Map,y=L2(e);for(let[M,{m:_,local:S,side:A,heading:T}]of y.entries()){let w=ui(0,T,0),x=(Q,me,we,Re,Xe,I,O,B,z=!1,W=w)=>{let K=S(we,Re,Xe);r(Q,me,K.x,K.y,K.z,I,O,B,W,z)},v=(...Q)=>x(h,...Q),E=(...Q)=>x(f,...Q),P=(Q,me,we,Re,Xe)=>[S(Q-Re/2,me-Xe/2,we),S(Q+Re/2,me-Xe/2,we),S(Q+Re/2,me+Xe/2,we),S(Q-Re/2,me+Xe/2,we)],C=1+Math.floor(b()**1.7*5.49),D=5+3*C,L=_g[Math.floor(b()*_g.length)],k=(M*3+Math.floor(M/4))%8,q=wg[k][2],H=new xe(q).multiplyScalar(3).toArray(),ie=[Math.sin(T),-.43,Math.cos(T)];x(l,6578524,0,-4.13,-2.22,11.77,8.54,14.42,!0),x(l,10657163,0,.14,4.93,11.7,.28,.2),x(l,L,0,D*.5,-4.38,9.26,D,6.4,!0),x(l,L,0,(D+3.4)/2,-.49,9.25,D-3.4,1.44,!0);for(let Q of[-1,1])x(l,L,Q*4.21,1.82,-.48,.84,3.29,1.45,!0),v(hr,Q*3.56,1.8,.08,.128,3.16,.24);x(l,12170664,0,D+.175,-3.6,9.56,.35,8.2,!0),x(l,Da,1.74,D+.87,-2.6,2.4,1.47,3.3,!0);let se=k%4;if(d.quad(P(-1.16,1.898,-1.155,5.32,3.14),se%2*.5,Math.floor(se/2)*.5,.5,.5),v(ts,2.67,1.79,-.28,2.67,3.22,.45),b()>.45){for(let Q=0;Q<23;Q++)v(Da,2.57,.36+.135*Q,-.044,2.13,.105,.076);v(Zf,2.56,2.5,.05,.72,.29,.038)}else{E(se===2?gh:mh,2.54,1.74,-.038,1.88,2.72,.04);for(let Q of[1.61,2.54,3.47])v(ts,Q,1.76,.01,.08,3,.08);for(let Q of[.42,1.07,2.69])v(ts,2.54,Q,.019,2,.08,.113);v(Zf,2.67,1.43,.14,.038,.71,.036)}for(let Q=0;Q<4;Q++)v(ts,-3.74+1.74*Q,1.84,.05,.061,3.18,.092);for(let Q of[.39,2.82,3.31])v(ts,-1.1,Q,.042,5.25,.065,.092);x(u,8559521,-1.111,1.86,-.027,5.21,3,.036),v(ts,-1.1,3.23,-.38,5.25,.055,1.51),E(se>=2?gh:mh,-1.1,3.18,-.41,3.84,.048,.079);let ue=ui(.211,T,0);v(q,0,3.503,.91,8.12,.143,1.86,!0,ue);for(let Q=-4;Q<=4;Q++)v(13813416,Q*.92,3.584,.91,.179,.019,1.837,!1,ue);v(q,0,3.15,1.806,8.164,.31,.055);let le=[.12,0,-1.23,0,-.8,.42,0,-.22][k],be=[7.87,8.8,5.82,8.65,6.73,6.46,7.1,8][k],Ee=[1.12,1.4,1.16,1.25,1.03,1.82,1.47,1.19][k],J=3.75+.5*Ee+(k===5?.38:0);if(v(ts,le,J,.511,be+.17,Ee+.12,.372,!0),m.quad(P(le,J,.715,be,Ee),0,1-(k+1)*.125,.75,.125),k%2===1&&E(H,le,J-Ee*.5-.085,.652,be,.062,.069),k===5||k===1)for(let Q=0;Q<24;Q++)E(gh,le+be*((Q+.5)/24-.5),J+Ee*.5+.06,.703,.066,.082,.071);if(mn(s,S(0,3.07,1.94).toArray(),new xe(q).toArray(),73,2.24,ie),b()>.18){let Q=4.13+k%3*.96+M%2*.45,me=A*4.174,we=Math.min(5.33+Q*.5+b()*1.55,D+.8),Re=1.48;for(let Xe of[-.36*Q,.36*Q])v(Da,me,we+Xe,.7,.16,.16,1.73);v(ts,me,we,Re,.28,Q,1.033,!0);for(let Xe of[-1,1]){let I=me+.151*Xe,O=.483*Q,B=[S(I,we-O,Re+.468*Xe),S(I,we-O,Re-.468*Xe),S(I,we+O,Re-.468*Xe),S(I,we+O,Re+.468*Xe)];m.quad(B,.75+.0625*(k%4),.5-.5*Math.floor(k/4),.0625,.5)}E(H,me,we,Re+.523,.113,Q*.959,.053),mn(s,S(me,we,Re+.64).toArray(),new xe(q).toArray(),63,1.65,ie)}g.dress({j:M,p:S,h:D,trim:v,tube:E,iron:hr,grey:Da,side:A,strut:o,metal:h});for(let Q=0;Q<C;Q++){let me=6.54+3*Q,we=Q%2===0;for(let Re of[-4.337,4.193])v(ts,Re,me,.293,.074,2.98,.074);if(v(hr,0,me-1.173,.323,8.73,.117,.179),we){x(l,8290680,0,me-1.09,.73,9.27,.184,1.37);for(let Re=-10;Re<=10;Re++)v(hr,.44*Re,me-.568,1.336,.042,1.03,.041);v(hr,0,me-.113,1.336,9.12,.082,.078),v(12368044,2.79,me-.66,.89,1.18,.73,.61);for(let Re=0;Re<7;Re++)v(hr,2.79,me-.4-.083*Re,1.206,.89,.036,.03)}}o(h,Da,S(-4.3,.12,2.91),S(-4.3,10.54,2.91),.219,0,!0);for(let Q of[7.914,9.641])v(hr,-4.3,Q,2.91,.1,.16,2.428);let oe=p.get(A);if(oe&&_-oe.m<19)for(let Q=0;Q<4;Q++){let me=2.023+Q%2*1.783,we=Q<2?7.975:9.72,Re=[];for(let Xe=0;Xe<=6;Xe++){let I=oe.p(-4.3,we,me).lerp(S(-4.3,we,me),Xe/6);I.y-=Math.sin(Xe*Math.PI/6)*(.45+Q*.091),Re.push(I)}a(h,Kf,Re,.031)}if(p.set(A,{p:S,m:_}),M%3===1){v(b()>.42?R2:Zf,3.25,1.14,1.08,1.26,1.86,.86),E([.4,.48,.53],3.25,1.51,1.529,1.12,.952,.025),v(Kf,3.19,.49,1.519,.69,.186,.05);for(let Q=1.18;Q<1.96;Q+=.253){v(Kf,3.25,Q-.105,1.558,1.13,.048,.05);for(let me=2.77;me<3.77;me+=.14)E(b()<.45?gh:b()<.53?C2:mh,me,Q,1.555,.083,.146,.047),E(mh,me,Q-.105,1.584,.064,.013,.012)}}}return yg(s,i,e,n,{block:r,strut:o},h,f),c(),d.commit(),m.commit(),g.commit(),i.userData.plots=y.length,s.add(i),i}var Rg=5,lo=2*Rg,Fa=.557;function Qf(s,e){return(1-Ye.smoothstep(e,.054-.042*s,.142-.042*s))*(.135+.865*Math.exp(-2.61*s*s-10.84*e*e))}function ed(s){return 242+151*s.night+46*s.shelter}function Tg(s,e){let t=[],n=Math.tan(Fa);for(let i=0;i<s;i++)for(let r=0;r<e;r++){let o=2*(i+.5)/s-1,a=1.19*(r+.5)/e-1,c=o*o+a*a;if(c>=1)continue;let l=1/Math.sqrt(1+n*n*c),h=Ye.smoothstep(l,Math.cos(Fa),Math.cos(Fa*.6)),u=l**3*n*n*2*1.19/(s*e),f=Qf(o,a)*h*u;f>1e-5&&t.push({u:o*n,v:a*n,flux:f})}return t}function Jf(s,e,t,n,i,r,o){return{x:s.x,z:s.z,dx:e.x-s.x,dz:e.z-s.z,normalX:t,normalZ:n,low:i,high:r,kind:o}}function D2(s,e){let t=s.x,n=s.z,i=Math.sin(s.heading),r=Math.cos(s.heading),o=(a,c)=>({x:t+r*a+i*c,z:n-i*a+r*c});for(let a of[-1,1])e.push(Jf(o(.838*a,-2.03),o(.838*a,2.03),r*a,-i*a,.15,.963,4)),e.push(Jf(o(-.838,2.03*a),o(.838,2.03*a),i*a,r*a,.15,.93,4))}var $f=class{constructor(){this.reset()}reset(){this.flux=this.x=this.y=this.z=this.nx=this.ny=this.nz=this.squared=0}add(e,t,n,i,r,o,a){this.flux+=e,this.x+=t*e,this.y+=n*e,this.z+=i*e,this.nx+=r*e,this.ny+=o*e,this.nz+=a*e,this.squared+=e*(t*t+n*n+i*i)}store(e,t,n){if(this.flux<1e-8)return;let i=this.flux,r=this.x/i,o=this.y/i,a=this.z/i,c=Math.max(.265,this.squared/i-r*r-o*o-a*a),l=Math.max(1e-8,Math.hypot(this.nx,this.ny,this.nz)),h=t*12,u=n,f=i/(Math.PI*Math.PI);e[h]=r,e[h+1]=o,e[h+2]=a,e[h+3]=c,e[h+4]=this.nx/l,e[h+5]=this.ny/l,e[h+6]=this.nz/l,e[h+7]=i,e[h+8]=u.r*f,e[h+9]=.855*u.g*f,e[h+10]=.642*u.b*f}},Ag=new xe(.074,.079,.092),Eg=new xe(.184,.192,.21),F2=new xe(.35,.32,.31),xh=class{constructor(e,t=!1){this.track=e,this.rays=t?Tg(8,7):Tg(15,12),this.patches=Array.from({length:lo},()=>new $f),this.lights=new Float32Array(lo*12),this.edges=[],this.rails=[];for(let n=0;n<e.points.length;n++)for(let i of[-1,1]){let r=e.at(n*e.step,i*(hi+.145)),o=e.at((n+1)*e.step,i*(hi+.145)),a=Math.hypot(o.x-r.x,o.z-r.z);this.rails.push(Jf(r,o,i*(o.z-r.z)/a,-i*(o.x-r.x)/a,0,.78,i<0?2:3))}}cast(e,t,n,i,r,o){let{track:a,edges:c,rails:l,rays:h,patches:u,lights:f}=this;c.length=0;let d=Math.floor(t.m/a.step),m=Math.ceil(36/a.step);i&&Math.hypot(e.x-i.x,e.z-i.z)<31&&D2(i,c);for(let y=d-m;y<=d+m;y++){let M=(y*2+l.length)%l.length;for(let _=M;_<=M+1;_++){let S=l[_];(S.x-e.x)**2+(S.z-e.z)**2<32**2&&c.push(S)}}let b=Math.cos(e.heading),g=Math.sin(e.heading),p=ed({night:n.night,shelter:Zi(e.x,e.z)});for(let y of[-1,1]){let M=e.x+.515*y*b-2.014*g,_=e.z-.515*y*g-2.014*b;for(let S of h){let A=S.u+y*.0318,T=-g+b*A,w=-b-g*A,x=S.v-.0598,v=x<-.001?-.697/x:30,E=null;v>30&&(v=30);for(let L=0;L<c.length;L++){let k=c[L],q=T*k.dz-w*k.dx;if(Math.abs(q)<1e-6)continue;let H=k.x-M,ie=k.z-_,se=(H*k.dz-ie*k.dx)/q;if(se<.015||se>=v)continue;let he=(H*w-ie*T)/q;if(he<0||he>1)continue;let ue=.697+se*x;ue<k.low||ue>k.high||T*k.normalX+w*k.normalZ>=0||(v=se,E=k)}if(v>=30)continue;let P=v*Math.sqrt(1+A*A+x*x),C=S.flux*p*P**.23*(1-(P/54)**4)**2,D=.697+v*x;if(E)u[o+E.kind].add(C,M+v*T,D,_+v*w,E.normalX,0,E.normalZ);else{let L=Ye.smoothstep(P,5,9),k=C*(1-.32*n.wetness);u[o].add(k*(1-L),M+v*T,0,_+v*w,0,1,0),u[o+1].add(k*L,M+v*T,0,_+v*w,0,1,0)}}}u[o].store(f,o,Ag),u[o+1].store(f,o+1,Ag),u[o+2].store(f,o+2,Eg),u[o+3].store(f,o+3,Eg),u[o+4].store(f,o+4,r||F2)}update(e,t,n,i,r,o){this.lights.fill(0);for(let a of this.patches)a.reset();return this.cast(e,t,n,i,o,0),i&&this.cast(i,this.track.nearest(i.x,i.z),n,e,r,Rg),this.lights}},Cg=`
  uniform vec4 bounceLights[${lo*3}];
  vec3 lampBounce(vec3 point,vec3 N){
    vec3 sum=vec3(0.);
    for(int k=0;k<${lo};k++){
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
`;var{width:td,rows:nd,probeCols:ho,probeRows:uo,probeHeights:yh}=tn,Lg=yh.length,bh=td*nd*4,vh=54,U2=ho*Lg*uo,Pg=Ye.clamp;var k2=`
  uniform vec4 bodyFrame;
  uniform vec3 fieldSH[36];
  vec3 irradianceSH(vec3 n,int i){
    return fieldSH[i]+1.732051*(n.x*fieldSH[i+1]+n.y*fieldSH[i+2]+n.z*fieldSH[i+3])
      +3.872983*(n.x*n.y*fieldSH[i+4]+n.y*n.z*fieldSH[i+5]+n.z*n.x*fieldSH[i+7])
      +1.118034*(3.*n.y*n.y-1.)*fieldSH[i+6]+1.936492*(n.x*n.x-n.z*n.z)*fieldSH[i+8];
  }
`,N2=`
  uniform sampler2D solarMap;
  uniform sampler2D practicalMap;
  uniform vec2 energy;
`,O2={road:"vec2 luxUV=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);",barrier:"vec2 luxUV=vec2(vBakeUV.x/128.,vBakeUV.y);",props:`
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
  `},Ig=`varying vec3 hallPos, hallN, localCoord;
`,z2=`
  vec4 localHall=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localHall=instanceMatrix*localHall;
  #endif
  hallPos=(modelMatrix*localHall).xyz;
  hallN=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  localCoord=position;
`,B2=`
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
`,H2=`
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
`,V2=`
  // Perturb the shading normal by the measured screen-space albedo gradient.
  vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
  vec3 rx=cross(dpdy,normal),ry=cross(normal,dpdx);
  float det=dot(dpdx,rx);
  float heightMM=.0034*coat.g+.0015*grime;
  vec3 grad=sign(det)*(dFdx(heightMM)*rx+dFdy(heightMM)*ry);
  normal=normalize(max(abs(det),.000000001)*normal-grad);
`,Ua=class{constructor(e,t,n={},i=null){if(e.byteLength!==32+bh*2+vh*U2*2)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");let r=new Uint32Array(e,0,8);if(![943081289,1,td,nd,ho,uo,Lg].every((a,c)=>r[c]===a))throw Error("\u0423\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");this.samples=r[7],this.length=t,this.data=new Int16Array(e,32+bh*2),this.mix=new Float32Array(vh),this.harmonics=new Float32Array(27),this.patches=new Float32Array(108),this.bodyFrame=new Ve,this.energy=new ae(1,.72);let o=a=>{let c=new vn(new Uint8Array(e,32+a,bh),td,nd);return c.minFilter=c.magFilter=at,c.wrapT=un,c.needsUpdate=!0,c};this.uniforms={solarMap:{value:o(0)},practicalMap:{value:o(bh)},fieldSH:{value:this.patches},bodyFrame:{value:this.bodyFrame},energy:{value:this.energy},inverseLength:{value:1/t},useBake:{value:1},bounceLights:{value:i||new Float32Array(lo*12)},weathering:{value:n.concrete},scaleMap:{value:n.cracks},patina:{value:n.shed}},this.applied=new Set}sample(e,t,n=.95){let i=Pg((.5+.5*t/tn.probeSpan)*(ho-1),0,ho-1),r=(e/this.length%1+1)*uo-.5,o=Pg((n-yh[0])/(yh[1]-yh[0]),0,1),a=Math.min(ho-2,Math.floor(i)),c=Math.floor(r),l=i-a,h=r-c,u=this.mix;u.fill(0);for(let f=0;f<2;f++)for(let d=0;d<2;d++)for(let m=0;m<2;m++){let b=((f*uo+(c+d+uo)%uo)*ho+(a+m))*vh,g=(f?o:1-o)*(d?h:1-h)*(m?l:1-l)*(8/32767**2);for(let p=0;p<vh;p++){let y=this.data[b+p];u[p]+=Math.abs(y)*y*g}}for(let f=0;f<9;f++)for(let d=0;d<3;d++)this.harmonics[f*3+d]=u[f*6+d]*this.energy.x+u[f*6+d+3]*this.energy.y;return this.harmonics}sampleBody(e,t){let n=e.heading-t.heading,i=Math.cos(n),r=Math.sin(n);this.bodyFrame.set(e.x,e.z,Math.cos(e.heading),-Math.sin(e.heading));for(let o=0;o<4;o++){let a=o%2?.72:-.72,c=o<2?-1.56:1.56,l=this.sample(t.m+i*c+r*a,t.lateral+i*a-r*c);this.patches.set(l,o*27)}return this.patches}apply(e,t){e.traverse(n=>{if(!n.isMesh||!n.material.isMeshStandardMaterial)return;let i=n.material,r=t||i.userData.lightChart;if(!r||this.applied.has(i))return;this.applied.add(i);let o=i.onBeforeCompile,a=i.customProgramCacheKey();i.customProgramCacheKey=()=>a+"|diffuse-"+r+"|"+(i.userData.wear||""),i.onBeforeCompile=(c,l)=>{o.call(i,c,l),this.shade(c,r,i)},i.needsUpdate=!0})}shade(e,t,n){Object.assign(e.uniforms,this.uniforms);let i=e.vertexShader,r=e.fragmentShader,o=`uniform float useBake;
`+Cg;t==="barrier"&&(o+=`varying vec2 vBakeUV;
`,i=`attribute vec2 bakeUV; varying vec2 vBakeUV;
`+i.replace("#include <begin_vertex>",`#include <begin_vertex>
vBakeUV=bakeUV;`)),t==="hall"&&(o+=Ig+B2,n.userData.wear==="paint"&&(o+=`#define STEEL_SURFACE
`),i=Ig+i.replace("#include <begin_vertex>",`#include <begin_vertex>
`+z2),r=r.replace("#include <map_fragment>",`#include <map_fragment>
`+H2).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+V2).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.31*(age-.39),.14,1.);`)),t==="road"&&(o+=`uniform float inverseLength;
`);let a=t==="vehicle";o+=a?k2:N2;let c=a?`
      vec3 carWorldPosition=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      vec2 dBody=carWorldPosition.xz-bodyFrame.xy;
      vec2 patchUV=clamp(.5+vec2(dot(dBody,bodyFrame.zw),dot(dBody,vec2(bodyFrame.w,-bodyFrame.z)))/vec2(1.44,3.12),0.,1.);
      vec3 fieldN=inverseTransformDirection(normal,viewMatrix);
      vec3 rearIrr=mix(irradianceSH(fieldN,0),irradianceSH(fieldN,9),patchUV.x);
      vec3 frontIrr=mix(irradianceSH(fieldN,18),irradianceSH(fieldN,27),patchUV.x);
      vec3 fieldIrr=max(vec3(.001),mix(rearIrr,frontIrr,patchUV.y));
      float skyRear=mix(fieldSH[0].b,fieldSH[9].b,patchUV.x);
      float skyFront=mix(fieldSH[18].b,fieldSH[27].b,patchUV.x);
      float exposureSky=clamp(mix(skyRear,skyFront,patchUV.y)*4.,.12,1.);
    `:`
      ${O2[t]}
      vec4 solar=texture2D(solarMap,luxUV);
      vec4 luminaire=texture2D(practicalMap,luxUV);
      float exposureSky=solar.a;
      vec3 fieldIrr=4.*(solar.rgb*solar.rgb*energy.x+luminaire.rgb*luminaire.rgb*energy.y);
    `,l="#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )",h=st.lights_fragment_begin.replace(l,`reflectedLight.directDiffuse*=1.-useBake;
`+l);if(t==="road"){let u="getSpotLightInfo( spotLight, geometryPosition, directLight );";h=h.replace(u,u+`
if(directLight.visible)directLight.color*=beamVisibility(spotLight.position);`)}(t==="road"||t==="barrier")&&(h=h.replace("getDirectionalLightInfo( directionalLight, directLight );",`
        getDirectionalLightInfo( directionalLight, directLight );
        directLight.color *= mix(1.,luminaire.a,smoothstep(22.,43.,length(vViewPosition))*useBake);
      `)),r=r.replace("#include <lights_fragment_begin>",c+h).replace("#include <lights_fragment_maps>",`
        #include <lights_fragment_maps>
        // Replacing the sky terms prevents double-counting the HDR hemisphere.
        irradiance *= 1.-useBake;
        if(useBake>.5&&dot(vViewPosition,vViewPosition)<1600.){
          vec3 pointWorld=${a?"carWorldPosition":"cameraPosition-transpose(mat3(viewMatrix))*vViewPosition"};
          fieldIrr+=lampBounce(pointWorld,inverseTransformDirection(normal,viewMatrix));
        }
        iblIrradiance = mix(iblIrradiance,PI*fieldIrr,useBake);
        float specVis=mix(1.,mix(.12,1.,exposureSky),useBake);
        radiance *= specVis;
        clearcoatRadiance *= specVis;
      `),e.vertexShader=i,e.fragmentShader=o+r}};var id=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Dg(s){let[e,t,n]=sr.shape;if(s.byteLength!==e*t*n*4)throw new Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0431\u044A\u0451\u043C\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430");let i=new ci(new Uint8Array(s),e,t,n);return i.magFilter=i.minFilter=at,i.needsUpdate=!0,i}function G2(){let s=At(7351),e=Uint8Array.from({length:32**3},()=>Math.floor(s()*256)),t=new ci(e,32,32,32);return t.format=ei,t.magFilter=t.minFilter=at,t.wrapS=t.wrapT=t.wrapR=un,t.needsUpdate=!0,t}var Fg=`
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
`,{lo:W2,hi:X2,side:q2}=tn.hall,j2=`
  #include <packing>
  precision highp sampler3D;
  uniform sampler3D scatterVolume,noiseTex;
  uniform sampler3D wheelMist;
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
    return mix(farVisibility,step(coord.z-.000038,z),smoothstep(0.,.036,edge));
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
      float inShed=step(abs(p.x),${q2})*step(${W2}.,p.z)*step(p.z,${X2}.)*step(p.y,15.);
      float solar=conditions.w>.001?visibility(s,distant):0.;
      float h=clamp(1.06-p.y*.039,.14,1.);
      float drifting=textureLod(noiseTex,p*.013+vec3(time*.0017,-time*.00055,0.),0.).r;
      float density=(.00093+.0011*conditions.y+inShed*.00335)*h*(.59+.82*drifting);
      vec3 ground=mix(vec3(.106,.133,.166),vec3(.014,.025,.044),conditions.x);
      vec3 incident=key*solar+ground*(1.-.74*inShed);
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
            float detail=textureLod(noiseTex,p*.384+vec3(.0,-.39*time,time*.23),0.).r;
            sigma*=smoothstep(.64,1.94,travel)*(.44+1.12*detail);
            float brake=taillights(p,motor)*rearPower.x;
            if(rearPower.y>.0)brake+=taillights(p,secondMotor)*rearPower.y;
            vec3 light=incident-key*solar+smokeKey*solar+vec3(1.36,.035,.006)*brake;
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
`;function Ug(s,e,t,n,i,r){let o=new Vt(2,2,{type:s,depthBuffer:!1,minFilter:$t,magFilter:$t}),a=new zi,c={depthTex:{value:n},scatterVolume:{value:i},noiseTex:{value:G2()},sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},eye:{value:new U},sun:{value:Pn},origin:{value:new U(...sr.base)},extent:{value:new U(...sr.span)},rayBasis:{value:new Ce},motor:{value:new Ve},electric:{value:1},conditions:e.uniform,time:{value:0},slices:{value:32},sampleShift:{value:0},...r.uniforms},l=new pt({name:"Sun shafts and local scattering",uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:id,fragmentShader:j2});a.add(new Ge(new Ct(2,2),l));let h=new ae;return{uniforms:{fogLight:{value:o.texture},volumeSize:{value:h}},resize(u,f,d){let m=d?Math.min(.42,Math.sqrt(272e3/(u*f))):.247;h.set(Math.ceil(u*m),Math.ceil(f*m)),o.setSize(h.x,h.y),c.slices.value=d?60:24},compute(u,f,d,m,b,g){c.time.value=b,c.sampleShift.value=g*.6180339887,c.electric.value=e.electric,c.motor.value.set(m.x,m.z,Math.cos(m.heading),Math.sin(m.heading)),c.sunDepth.value=t.shadow.map?.texture||null,c.eye.value.setFromMatrixPosition(f.matrixWorld),c.rayBasis.value.copy(f.matrixWorld).setPosition(0,0,0).multiply(f.projectionMatrixInverse),u.setRenderTarget(o),u.render(a,d)}}}var{side:Y2,lo:_h,hi:sd}=tn.hall,kg=`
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
`;function K2(s,e,t){let n=new Ct(1,1),i=new qs;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("sampleOffset",new Rn(Float32Array.from({length:e*4},t),4)),i.instanceCount=e;let r=new pt({name:"World rain streaks",uniforms:s,depthWrite:!1,blending:Cn,transparent:!0,side:wt,vertexShader:kg+`
      attribute vec4 sampleOffset;
      varying vec2 loc;
      void main(){
        loc=position.xy;
        vec3 size=vec3(50.,16.,50.);
        vec3 fall=vec3(-1.72,-13.7-6.2*sampleOffset.w,.93);
        vec3 center=vec3(cameraPosition.x,6.,cameraPosition.z);
        vec3 p=mod(sampleOffset.xyz*size+fall*time-center+.5*size,size)-.5*size+center;
        float d=length(p-cameraPosition);
        bool covered=abs(p.x)<${Y2} && p.z>${_h}. && p.z<${sd}. && p.y<14.;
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
      }`});return r.forceSinglePass=!0,new Ge(i,r)}function Z2(s,e,t){let n=new ct,i=[];for(let o=0;o<e;o++)i.push((t()-.5)*26,.12+t()**1.45*11,_h+t()*(sd-_h));n.setAttribute("position",new Oe(i,3));let r=new pt({name:"Airborne dust in light shafts",uniforms:s,blending:Cn,transparent:!0,depthWrite:!1,vertexShader:kg+`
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
      }`});return new Bi(n,r)}function Ng(s,e,t,n,i){let r=At(42995),o={time:{value:0},driver:{value:new Ve},velocity:{value:new U},grid:{value:n},base:{value:new U(...sr.base)},span:{value:new U(...sr.span)},shadows:{value:null},worldToSun:{value:i.shadow.matrix},sunlight:{value:1},rain:{value:0},night:{value:0},electric:{value:1}},a=K2(o,t?5300:14400,r),c=Z2(o,t?3600:12900,r);e.layers.enable(1);for(let l of[c,a])l.frustumCulled=!1,l.layers.set(1),l.renderOrder=5,s.add(l);return c.onBeforeRender=()=>{o.shadows.value=i.shadow.map?.texture||null},(l,h,u)=>{o.time.value=h,o.driver.value.set(l.x,l.z,Math.cos(l.heading),Math.sin(l.heading)),o.velocity.value.set(l.vx,0,l.vz),o.rain.value=u.rain,o.night.value=u.night,o.sunlight.value=u.sun,o.electric.value=u.electric,a.visible=u.rain>.003,c.visible=Math.abs(l.x)<36&&l.z>_h-24&&l.z<sd+24}}function Og(s){let e=new mt,t=new dn,n=new it({color:12961740,roughness:.38,metalness:.57}),i=new it({color:1976883,roughness:.58}),r=new it({color:13386266}),o=new gt({color:new xe(1.54,1.28,.91)}),a=new Map;function c(l,h,u,f,d,m,b){a.has(l)||a.set(l,[]),a.get(l).push(new Ce().makeScale(d,m,b).setPosition(h,u,f))}for(let l=-1;l<=1;l++){let h=l*19.4;c(i,h,.46,0,19.46,.82,2.38),c(n,h,2,0,19,2.78,2.98),c(n,h,3.53,0,16.8,.23,2.54),c(i,h,2.32,0,19.02,1.18,3.03),c(r,h,1.48,0,19.03,.33,3.05);for(let u of[-1,1]){for(let f=0;f<12;f++){let d=(f-5.5)*1.47;c(o,h+d,2.34,u*1.524,1.27,.92,.032),c(i,h+d+.09,2.22,u*1.548,.046,.72,.025)}for(let f=-1;f<=1;f++)c(n,h+6.02*f,1.83,u*1.568,1.83,2.33,.04),c(i,h+6.02*f,2.31,u*1.6,1.38,.94,.04),c(o,h+6.02*f,2.31,u*1.63,1.14,.83,.04);c(o,h+9.52*u,1.3,0,.05,.22,1.8)}}for(let[l,h]of a){let u=new Kt(t,l,h.length);h.forEach((f,d)=>u.setMatrixAt(d,f)),e.add(u)}return s.add(e),l=>e.position.set(-312+243*Math.sin(l*.107),12,5)}function ka(s,e,t){let n=s.nearest(e.x,e.z);if(n.distance>9.64){let r=n.distance-9.64,o=Math.sign(n.lateral)*(9.64+.22*Math.tanh(r/.22));e.x=n.x+o*Math.cos(n.heading),e.z=n.z-o*Math.sin(n.heading);let a=(e.x-t.x)**2+(e.z-t.z)**2,c=.74+Math.sqrt(Math.max(0,4.08**2-a));e.y=Math.max(e.y+.82*ot(r,0,1),c)}let i=Math.abs(e.x)<14?1-Ye.smoothstep(Math.abs(e.z-186.35),1.83,5):0;e.y=ot(e.y,.23,5.68-.82*i)}var Mh=class{constructor(e,t,n){this.camera=e,this.track=n,this.mode=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.reset(),t.addEventListener("pointerdown",i=>{i.button!==0||this.mode>=2||this.blocked||(t.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),t.addEventListener("pointermove",i=>{this.drag?.id!==i.pointerId||this.blocked||(this.orbit+=(this.drag.x-i.clientX)*.007,this.height=ot(this.height+(i.clientY-this.drag.y)*.016,-.76,3.5),this.drag.x=i.clientX,this.drag.y=i.clientY)}),t.addEventListener("lostpointercapture",()=>{this.drag=null})}reset(){this.yaw=this.orbit=this.height=this.shake=this.nitro=0,this.preview=1}change(){return this.mode=(this.mode+1)%4,this.height=this.orbit=this.preview=0,["\u041F\u043E\u0433\u043E\u043D\u044F","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043A\u0430\u043C\u0435\u0440\u0430","\u041A\u0430\u043F\u043E\u0442","\u0418\u0437 \u0441\u0430\u043B\u043E\u043D\u0430"][this.mode]}update(e,t,n,i,r,o,a=0){let c=this.camera,l=c.aspect,h=this.mode===2&&!r,u=this.mode===1,f=1-Math.exp(-t*7),d=e.heading-e.slip*.84;this.yaw+=wn(d,this.yaw)*f,i&&(this.preview*=Math.exp(-t*3.5),this.drag||(this.orbit*=1-f,this.height*=1-f)),this.shake*=Math.exp(-t*9),this.nitro=Ye.damp(this.nitro,e.boosting?1:0,7,t);let m=this.preview,b=this.reduced?0:this.shake,g=this.orbit-m*(.412+(this.reduced?0:.061*Math.sin(n*.21))),p=ot(e.speed/54,0,1),y=r?e.heading+Math.PI:this.yaw+g,M=b*Math.sin(102*n),_=ot((1.48-l)*20,0,18),S=this.reduced?0:p*7+this.nitro*9;if(this.inside=this.mode===3&&!r&&!!o,c.near=this.inside?.055:h?.155:.42,this.inside){let A=this.reduced?0:ot(e.lateralAccel*66e-5,-.013,.013);c.position.set(.3668+A,1.07+M*.021,.275+ot(e.accel*.0014,-.03,.018)).applyMatrix4(o),c.quaternion.setFromRotationMatrix(o),c.rotateY(-e.slip*.38),c.rotateX(-.091+M*.014),c.fov=67.5+_*.85+S*.47}else if(h){let A=Math.sin(e.heading),T=Math.cos(e.heading);c.position.set(e.x-A*.77,1.116+M*.033,e.z-T*.77),c.lookAt(e.x-A*14,.52,e.z-T*14),c.fov=67+_+S}else{let A=ot(1/l-.85,0,2),T=(u?8:5.76)+.57*p+A*(2.67-m*.36)-m*.46,w=(u?3.56:2.01)+this.height+p*.27-m*.82,x=c.position;x.set(e.x+Math.sin(y)*T,w+M*.11,e.z+Math.cos(y)*T),ka(this.track,x,e);let v=r?-1:1,E=(1-m)*v*(u?2:1.27),P=-m*Math.sin(g)*.78,C=r?0:a*(1-m)*(1-Ye.smoothstep(Math.abs(g),.25,1.2));c.lookAt(e.x-E*Math.sin(d)+P*Math.cos(y),.87+.13*m+C*(u?1.26:.72),e.z-E*Math.cos(d)-P*Math.sin(y)),c.fov=(u?56:49)-m*7+_+S+4.1*C}this.reduced||c.rotateZ(ot(-e.lateralAccel*.00145,-.037,.037)+M*.018),c.updateProjectionMatrix()}};var J2=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],$2=[[-2,-6],[6,-2],[-6,2],[2,6]];function Oa(s,e,t,n,i=!0){let r=i?J2:$2,[o,a]=r[n%r.length],c=s.projectionMatrix;return c.elements[8]+=o/(8*e),c.elements[9]+=a/(8*t),s.projectionMatrixInverse.copy(c).invert(),n+1<r.length}function zg(s,e){return["\u0410\u0432\u0442\u043E",...s===en?["TAA"]:[],...e?["MSAA"]:[],"FXAA","\u0412\u044B\u043A\u043B"]}function Bg(s,e,t,n){return t?e&&n.includes("MSAA")?"MSAA":"\u0412\u044B\u043A\u043B":n.includes(s)&&s!=="\u0410\u0432\u0442\u043E"?s:e&&n.includes("MSAA")?"MSAA":"FXAA"}var Na=class{constructor(){this.frame=new Ve(0,0,0,0),this.project=new Ce,this.previous=new Ce,this.inverse=new Ce,this.valid=!1}update(e,t){if(!e){this.valid=!1,this.frame.set(0,0,0,0);return}let n=e.elements,i=1/Math.hypot(n[0],n[2]);this.frame.set(n[12],n[14],n[0]*i,n[2]*i),this.project.copy(t),this.valid&&this.project.multiply(this.previous).multiply(this.inverse.copy(e).invert()),this.previous.copy(e),this.valid=!0}},rd=`
  uniform mat4 viewToWorld,previousVP,bodyHistory,partnerHistory;
  uniform vec4 motor,companion;
  bool onChassis(vec3 p,vec4 box){
    vec2 v=p.xz-box.xy;
    vec2 at=vec2(dot(v,box.zw),dot(v,vec2(-box.w,box.z)));
    return abs(at.x)<.876 && abs(at.y)<2.137;
  }
  vec4 projectLast(vec2 uv,float d,out bool moving){
    vec4 w=viewToWorld*vec4(uv*2.-1.,2.*d-1.,1.);
    w/=w.w;
    moving=true;
    if(w.y>.032 && w.y<1.5){
      if(onChassis(w.xyz,motor))return bodyHistory*w;
      if(dot(companion.zw,companion.zw)>.5 && onChassis(w.xyz,companion))return partnerHistory*w;
    }
    moving=false;
    return previousVP*w;
  }
`,Q2=`
  varying vec2 st;
  uniform sampler2D rawColor,lastColor,depthTex;
  uniform bool validHistory;
  uniform vec2 clip;
  ${rd}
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
`;function Hg(s,e,t){let n={rawColor:{value:t},lastColor:{value:null},validHistory:{value:!1}};for(let a of["viewToWorld","previousVP","bodyHistory","partnerHistory","motor","companion","depthTex","clip"])n[a]=e[a];let i=s("Temporal resolve",n,Q2),r=[],o=0;return{resize(a,c,l){if(l)if(r.length)for(let h of r)h.setSize(a,c);else for(let h=0;h<2;h++)r.push(new Vt(a,c,{type:en,depthBuffer:!1,generateMipmaps:!0,minFilter:Ft}));else{for(let h of r)h.dispose();r.length=0}n.lastColor.value=null,o=0},apply(a,c,l){if(!r.length)return t;let h=r[o];return n.validHistory.value=l,n.lastColor.value=l?r[1-o].texture:null,a.setRenderTarget(h),a.render(i,c),o=1-o,h.texture}}}var Vg=`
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
`;var od=[1.2,2,2.8,4,5.6,8,16],wh=class{constructor(e,t,n){this.track=t,this.active=!1,this.stop=2,this.lens=44,this.bokeh=new ae,e.addEventListener("pointerdown",i=>{!this.active||i.button!==0||(e.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),e.addEventListener("pointermove",i=>{!this.active||this.drag?.id!==i.pointerId||(this.orbit+=(this.drag.x-i.clientX)*.0085,this.pitch=ot(this.pitch+(i.clientY-this.drag.y)*.005,-.075,1.27),this.drag.x=i.clientX,this.drag.y=i.clientY,n())}),e.addEventListener("lostpointercapture",()=>{this.drag=null}),e.addEventListener("wheel",i=>{this.active&&(i.preventDefault(),this.lens=ot(this.lens*Math.exp(-.0013*i.deltaY),23,105),n())},{passive:!1})}begin(e,t){this.drag=null,this.active=!0;let n=t.position.x-e.x,i=t.position.z-e.z,r=Math.hypot(n,i);this.orbit=r>2.5?Math.atan2(n,i):e.heading-.61,this.pitch=r>2.5?ot(Math.atan2(t.position.y-.68,r),-.075,1.27):.095}update(e,t){let n=35.9/Math.min(1,t.aspect),i=6.83/Math.min(1,Math.max(.69,t.aspect)),r=i*Math.cos(this.pitch),o=Math.sin(this.orbit),a=Math.cos(this.orbit),c=t.position;c.set(e.x+o*r,.68+Math.sin(this.pitch)*i,e.z+a*r),ka(this.track,c,e),t.lookAt(e.x,.68,e.z),t.near=.29,t.filmGauge=n,t.setFocalLength(this.lens);let l=Math.max(.28,Math.hypot(c.x-e.x,c.z-e.z,c.y-.68)-.73),h=this.lens*.001;this.bokeh.set(l,.5*h*h/(od[this.stop]*(l-h)*t.getFilmHeight()*.001)),De("focal").textContent=Math.round(this.lens)+" \u043C\u043C",De("aperture").textContent="\u0192/"+od[this.stop]}aperture(){this.stop=(this.stop+1)%od.length}zoom(){this.lens=this.lens>=77?25:this.lens+13}},Gg=`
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
`;var Sh=class{constructor(){this.clear()}clear(){this.frames=this.total=this.slow=0}adapt(e,t){if(t<=0||t>.8)return e;this.frames++,this.total+=t,t>1/25&&this.slow++;let n=this.frames>=14&&this.slow>=this.frames*.8;if(!n&&this.frames<72)return e;let i=this.frames/this.total;return this.clear(),n?Math.max(.65,e-.2):i<41?Math.max(.65,e-.12):i>58?Math.min(1,e+.04):e}};function Wg(s,e){let t=s.getContext();if(!t.getInternalformatParameter)return 0;let n=c=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,c,t.SAMPLES)||[]),i=n(e===en?t.RGBA16F:t.RGBA8),r=n(t.DEPTH_COMPONENT24),o=c=>c.filter(l=>l>=2).sort((l,h)=>l-h)[0],a=o(i);return a&&a===o(r)?2:0}function za(s,e,t){let n=new zi,i=new pt({name:s,uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:id,fragmentShader:t});return n.add(new Ge(new Ct(2,2),i)),n}function eM(s,{frameTex:e,depthTex:t,sunScreen:n}){let i=new Vt(1,1,{type:s,depthBuffer:!1}),r=i.clone(),o={frameTex:e,depthTex:t,sunScreen:n,disk:{value:new ae},previous:{value:null},delta:{value:0},first:{value:!0}},a=za("Eye adaptation",o,`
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
  `);return function(l,h,u,f,d){f&&(o.first.value=!0);let m=d.projectionMatrix.elements;o.disk.value.set(.00435*m[0],.00435*m[5]),o.previous.value=i.texture,o.delta.value=u,l.setRenderTarget(r),l.render(a,h),o.first.value=!1;let b=i;return i=r,r=b,i.texture}}function tM(s,e){if(s===pn)return{resize(){},apply(){return e.value}};let t=new Vt(1,1,{type:s,depthBuffer:!1,generateMipmaps:!0,minFilter:Ft}),n=za("Glare prefilter",{frameTex:e},`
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
  `);return{resize(i,r){t.setSize(Math.ceil(i/2),Math.ceil(r/2))},apply(i,r){return i.setRenderTarget(t),i.render(n,r),t.texture}}}var nM=`
  ${rd}
  uniform float shutterAngle;
  vec3 integrate(vec3 rgb,vec2 uv,float z){
    bool onBody;
    vec4 past=projectLast(uv,texture2D(depthTex,uv).r,onBody);
    vec2 movement=(.5+.5*past.xy/max(.01,past.w)-uv)*shutterAngle;
    float extent=length(movement);
    if(extent<.00056||past.w<.05)return rgb;
    movement*=min(1.,.042/max(extent,.00001));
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
`,Xg=`
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  gl_FragColor.rgb=(gl_FragColor.rgb-.19)*1.027+.19;
  #include <colorspace_fragment>
  // Screen-locked 1.25-LSB dither breaks bands in the fog without turning
  // an otherwise still reflection into a moving noise field.
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(grain-.5)*.0049;
`;function qg(s,e,t,n,i,r,o){let a=Wg(s,t),c=zg(t,a),l=new Na,h=new Na,u="\u0412\u044B\u043A\u043B",f=0,d=new Os(1,1,Mi),m=new Vt(1,1,{type:t,generateMipmaps:!0,minFilter:Ft,samples:e?0:a,depthTexture:d}),b=new Xi(-1,1,1,-1,0,1),g=Ug(t,n,i,d,r,o),p={frameTex:{value:m.texture},time:{value:0},speed:{value:0},boost:{value:0},previousPhoto:{value:null},portion:{value:0},bladeRotation:{value:0},depthTex:{value:d},sunScreen:{value:new U},clip:{value:new ae},glareMap:{value:null},glareShift:{value:t===pn?0:1},screen:{value:new ae},fine:{value:!e},meter:{value:null},bokeh:{value:new ae},clipToCabin:{value:new Ce},driverEye:{value:new U},windshield:{value:new ae},shutterAngle:{value:0},viewToWorld:{value:new Ce},previousVP:{value:new Ce},bodyHistory:{value:l.project},motor:{value:l.frame},partnerHistory:{value:h.project},companion:{value:h.frame},spatial:{value:0},...g.uniforms},y=Hg(za,p,m.texture),M=eM(t,p),_=tM(t,p.frameTex),S=za("Photo resolve",{previousPhoto:p.previousPhoto,time:p.time},`
    uniform sampler2D previousPhoto;
    uniform float time;
    varying vec2 st;
    void main(){
      vec3 c=texture2D(previousPhoto,st).rgb;
      ${Xg}
    }`),A=za("Optics",p,`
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
    ${Vg}
    ${Fg}
    ${nM}
    ${qm}
    ${Gg}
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
      if(fine && shutterAngle>.01)c=integrate(c,st,z);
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
      c*=1.-.65*r;
      if(portion>0.){
        if(portion<1.)c=mix(texture2D(previousPhoto,st).rgb,c,portion);
        gl_FragColor=vec4(c,1.);
        return;
      }
      ${Xg}
    }
  `),T=new Ce,w=new Ce,x=!1,v=!1,E=0,P=[];function C(D,L){if(!L){p.portion.value=0,D.setRenderTarget(null),D.render(A,b);return}if(!P.length)for(let q=0;q<2;q++)P.push(new Vt(m.width,m.height,{type:t,depthBuffer:!1}));let k=P[E%2];p.portion.value=1/(E+1),p.previousPhoto.value=E?P[1-E%2].texture:null,D.setRenderTarget(k),D.render(A,b),p.previousPhoto.value=k.texture,D.setRenderTarget(null),D.render(S,b),E++}return{options:c,cut(){x=!1,f=0},invalidate(){E=0},meterCut(){v=!0,x=!1},quality(D,L,k){p.fine.value=D,u=Bg(L,D,k,c),p.spatial.value=u==="TAA"?2:u==="FXAA"?1:0;let q=u==="MSAA"?a:0,H=u!=="TAA";return(m.samples!==q||m.texture.generateMipmaps!==H)&&(m.dispose(),m.samples=q,m.texture.generateMipmaps=H,m.texture.minFilter=H?Ft:at),u},resize(D,L){x=!1,E=0,f=0,p.frameTex.value=m.texture,y.resize(D,L,u==="TAA");for(let k of P)k.dispose();P.length=0,p.previousPhoto.value=null,s.setSize(D,L,!1),m.setSize(D,L),_.resize(D,L),g.resize(D,L,p.fine.value)},render(D,L,k,q,H,ie,se,he,ue,le=null){let be=he.cockpit?he.main:null,Ee=ue&&Oa(L,m.width,m.height,E,p.fine.value);p.bladeRotation.value=E*2.399963,ue||le?.bokeh?p.bokeh.value.copy((ue||le).bokeh):p.bokeh.value.set(0,0),p.time.value=k,p.speed.value=q,p.boost.value=H,p.clip.value.set(L.near,L.far),p.screen.value.set(L.aspect,1),L.updateMatrixWorld();let J=p.sunScreen.value.copy(Pn).transformDirection(L.matrixWorldInverse);J.z<0?(J.applyMatrix4(L.projectionMatrix).multiplyScalar(.5).addScalar(.5),J.z=n.sun*Ye.smoothstep(Math.min(J.x,J.y,1-J.x,1-J.y),0,.071)):J.z=0,l.update(he.main,p.previousVP.value),h.update(he.partner,p.previousVP.value);let oe=le?.shutter??Math.min(.62,.0086/Math.max(1e-4,se))*Math.min(1,q*2.1+H);p.shutterAngle.value=x&&se>0?oe:0,w.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),p.viewToWorld.value.copy(w).invert(),p.windshield.value.set(be?n.glassWet:0,n.wipePhase),be&&(p.clipToCabin.value.copy(be).invert(),p.driverEye.value.copy(L.position).applyMatrix4(p.clipToCabin.value),p.clipToCabin.value.multiply(p.viewToWorld.value));let Q=u==="TAA"&&se>0;return Q&&(T.copy(L.projectionMatrix),Oa(L,m.width,m.height,f++)),s.setRenderTarget(m),s.render(D,L),g.compute(s,L,b,ie,k,E),Q&&(L.projectionMatrix.copy(T),L.projectionMatrixInverse.copy(T).invert()),p.frameTex.value=y.apply(s,b,Q&&x),p.glareMap.value=_.apply(s,b),p.meter.value=M(s,b,se,v,L),v=!1,C(s,ue),p.previousVP.value.copy(w),x=se>0,Ee}}}function iM(s){let e=s.attributes.position,t=s.attributes.normal,n=s.index.array,i=Array.from({length:e.count},(u,f)=>new U().fromBufferAttribute(e,f)),r=i.map(()=>[]),o=i.map(()=>new Set),a=new U,c=new U;for(let u=0;u<n.length;u+=3){let f=n[u],d=n[u+1],m=n[u+2],b=new U().crossVectors(a.subVectors(i[d],i[f]),c.subVectors(i[m],i[f])),g=b.length();if(g){b.multiplyScalar(1/g);for(let p=0;p<3;p++){let y=n[u+p],M=n[u+(p+1)%3],_=n[u+(p+2)%3];a.subVectors(i[M],i[y]),c.subVectors(i[_],i[y]);let S=Math.atan2(g,a.dot(c));r[y].push({face:b,weight:Math.sqrt(g)*S}),o[y].add(M),o[y].add(_)}}}let l=r.map((u,f)=>{if(!u.length)return new U().fromBufferAttribute(t,f).normalize();let d=u.reduce((b,g)=>g.weight>b.weight?g:b),m=new U;for(let{face:b,weight:g}of u){let p=d.face.dot(b);p>.87&&m.addScaledVector(b,g*Ye.smoothstep(p,.87,.99))}return m.normalize()}),h=new Oe(new Float32Array(l.length*3),3);for(let u=0;u<l.length;u++){let f=l[u],d=f.clone();for(let m of o[u]){let b=Ye.smoothstep(f.dot(l[m]),.977,.9999);d.addScaledVector(l[m],b*.51)}d.normalize(),h.setXYZ(u,d.x,d.y,d.z)}s.setAttribute("normal",h)}function sM(s){let t=Array.from({length:6},()=>new Float64Array(7));for(let[c,l,h]of s){let u=[1,c,l,c*c,c*l,l*l,h];for(let f=0;f<6;f++)for(let d=0;d<=6;d++)t[f][d]+=u[f]*u[d]}for(let c=0;c<6;c++){t[c][c]+=1e-8;let l=t[c][c];for(let h=c;h<=6;h++)t[c][h]/=l;for(let h=0;h<6;h++)if(h!==c){let u=t[h][c];for(let f=c;f<=6;f++)t[h][f]-=u*t[c][f]}}let[,n,i,r,o,a]=t.map(c=>c[6]);return(c,l)=>[n+2*r*c+o*l,i+o*c+2*a*l]}function rM(s,e){let t=s.attributes.position,n=s.index.array,i=new Uint32Array(t.count).map((g,p)=>p),r=g=>i[g]===g?g:i[g]=r(i[g]),o=Array.from(i,(g,p)=>new U().fromBufferAttribute(t,p).applyMatrix4(e));for(let g=0;g<n.length;g+=3){let p=r(n[g]);i[r(n[g+1])]=p,i[r(n[g+2])]=p}let a=new Map;for(let g=0;g<t.count;g++){let p=r(g);a.has(p)||a.set(p,[]),a.get(p).push(g)}let c=s.attributes.normal,l=new Oe(new Float32Array(t.count*3),3),h=new Oe(new Float32Array(t.count),1),u=new nt().getNormalMatrix(e),f=u.clone().invert(),d=new U,m=new U,b=0;for(let g of a.values()){let p=new An().setFromPoints(g.map(x=>o[x])),y=p.getCenter(new U),M=p.getSize(new U);if(M.y<.16||M.z<.32){for(let x of g)m.fromBufferAttribute(c,x),l.setXYZ(x,m.x,m.y,m.z);continue}let _=M.x<.5,S=Math.sign(y.x),A=x=>{let{x:v,y:E,z:P}=o[x];return _?[E-y.y,P-y.z,S*v]:[v,P-y.z,E]},T=sM(g.map(A));d.setScalar(0);for(let x of g)d.add(m.fromBufferAttribute(c,x).applyMatrix3(u));let w=_?d.x*S>0:d.y>0;w&&b++;for(let x of g){let[v,E]=T(...A(x));_?m.set(S,-v,-E):m.set(-v,1,-E),m.applyMatrix3(f).normalize().multiplyScalar(w?1:-1),l.setXYZ(x,m.x,m.y,m.z),h.setX(x,w?1:0)}}s.setAttribute("normal",l),s.setAttribute("outerPane",h),s.userData.exteriorPanes=b}function jg(s){s.updateWorldMatrix(!0,!0),s.traverse(e=>{if(!e.isMesh||!["Primary","Secondary","Windows"].includes(e.material.name))return;let t=e.geometry;t.userData.normalsRestored||(e.material.name==="Windows"?rM(t,e.matrixWorld):iM(t),t.userData.normalsRestored=!0)})}function oM(){let e=At(186927),t=new Uint8Array(512*512*4);for(let i=0;i<t.length;i+=4)t[i]=t[i+1]=128,t[i+2]=Math.floor(e()*256);for(let i=0;i<2150;i++){let r=512*e(),o=512*e(),a=1.3+5.3*e()**3;for(let c=Math.floor(r-a);c<r+a;c++)for(let l=Math.floor(o-a);l<o+a;l++){let h=(c-r)/a,u=(l-o)/a,f=h*h+u*u;if(f>=1)continue;let d=4*((l+512)%512*512+(c+512)%512);t[d]=128+Math.round(124*h),t[d+1]=128+Math.round(124*u),t[d+3]=Math.floor(255*(1-f*f))}}let n=new vn(t,512,512);return n.wrapS=n.wrapT=un,n.generateMipmaps=!0,n.minFilter=Ft,n.magFilter=at,n.anisotropy=4,n.needsUpdate=!0,n}var{lo:aM,hi:cM,side:Yg}=tn.hall,ad=`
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
    vec3 farBox=vec3(${Yg},13.,${cM}.);
    vec3 nearBox=vec3(-${Yg},0.,${aM}.);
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
    float sweep=length(dx)*filmWater.y*max(0.,dir.y)*112./height;
    vec2 pixel=max(vec2(1.),spread*91.)*exp2(gloss);
    vec2 level=clamp(.5*log2(pixel*pixel+sweep*sweep),.87,5.);
    vec3 a=textureLod(oldSky,previous,level.x).rgb;
    vec3 b=textureLod(localSky,current,level.y).rgb;
    vec3 reflected=mix(a,b,skyMix);
    // Soft shoulder for the sun and small saturated fluorescent panels.
    return reflected/(1.+.138*max(max(reflected.r,reflected.g),reflected.b));
  }
`,lM=`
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
  vec3 warp=mat3(viewMatrix)*transpose(mat3(bodyToLocal))*micro;
  clearcoatNormal=normalize(clearcoatNormal+warp*beadMask*.81);
  roughnessFactor=clamp(roughnessFactor+.044*flake-.057*beadMask,.06,.66);
  diffuseColor.rgb*=1.+.126*flake;
`,hM=`
  vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),clearcoatNormal),viewMatrix);

  float cosine=clamp(dot(normalize(vViewPosition),clearcoatNormal),0.,1.);
  float layer=polish*(.082+.64*pow(1.-cosine,4.1));
  vec3 shine=localReflection(lacquerPoint,R,.96+material.roughness*1.8);
  outgoingLight=mix(outgoingLight,shine,min(.92,layer+beadMask*.24));
  // The directional sun is mathematically a point. Compress only extreme
  // clear-coat peaks before mip generation. A subpixel glint must not light
  // up the entire rear window via the low frequency bloom levels.
  float peakLacquer=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
  float excess=max(0.,peakLacquer-4.);
  outgoingLight*=(4.+excess/(1.+.085*excess))/max(4.,peakLacquer);
`;function Kg(s,e){let t=new ae,n=new Ce,i={...s.uniforms||{localSky:{value:s},oldSky:{value:s},skyMix:{value:1},probeCenter:{value:new U},oldCenter:{value:new U}},droplets:{value:oM()},bodyToLocal:{value:n},filmWater:{value:t},coatTravel:{value:new U}},r=new pt({name:"Laminated glass",transparent:!0,side:wt,depthWrite:!1,forceSinglePass:!1,uniforms:{...i},vertexShader:`
      attribute float outerPane;
      varying float exterior;
      varying vec3 lacquerPoint,glassNormal;
      void main(){
        exterior=outerPane;
        glassNormal=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        vec4 p=modelMatrix*vec4(position,1.);
        lacquerPoint=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:ad+`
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
      }`});function o(c,l,h,u){let f=new yn({color:c,metalness:u,roughness:h,clearcoat:.94,clearcoatRoughness:.143,envMapIntensity:.21,side:wt});return f.onBeforeCompile=d=>{Object.assign(d.uniforms,i,{polish:{value:l}}),d.vertexShader=`varying vec3 lacquerPoint;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=ad+d.fragmentShader.replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
`+lM).replace("#include <opaque_fragment>",hM+`
#include <opaque_fragment>`)},f}function a(c,l){c.metalness=l?0:.76,c.roughness=l?.82:.91,l&&c.color.setScalar(.72),c.customProgramCacheKey=()=>l?"wheel-rubber":"wheel-gunmetal",c.onBeforeCompile=h=>{Object.assign(h.uniforms,i),h.vertexShader=`varying vec3 lacquerPoint;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),h.fragmentShader=ad+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+(l?"diffuseColor.rgb+=vec3(.007);":"diffuseColor.rgb=diffuseColor.rgb*.82+vec3(.077,.071,.068);")).replace("#include <opaque_fragment>",`
          vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
          float facing=1.-max(0.,dot(normalize(vViewPosition),normal));
          vec3 environment=localReflection(lacquerPoint,ray,${l?"4.14":"2.95"});
          float contact=smoothstep(.004,.24,lacquerPoint.y);
          outgoingLight+=environment*contact*${l?"(.013+.051*filmWater.x+.085*facing*facing)":"(vec3(.174,.163,.153)+.16*facing*facing)"};
          #include <opaque_fragment>
        `)}}return{paint:o(15461608,.91,.218,.25),skirt:o(1382172,.54,.354,.18),glass:r,wheel:a,bodyToLocal:i.bodyToLocal,update(c,l,h){n.copy(c).invert();let u=Math.min(.018,.64*l);i.coatTravel.value.set((h?.vx||0)*u,0,(h?.vz||0)*u),t.x=Ye.damp(t.x,.035*e.wetness+.965*e.glassWet,.76,l),t.y=e.shelter}}}function uM(s){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eaeadd",t.fillRect(0,0,1024,512),t.fillStyle=t.strokeStyle="#123b30",t.lineWidth=13,t.strokeRect(18,18,988,476),t.textAlign="center",t.font="bold 134px sans-serif",t.fillText("\u6A2A\u6D5C  330",512,155),t.font="bold 115px sans-serif",t.fillText("\u305B",112,390),t.font="bold 328px Arial",t.fillText(s?"86-21":"86-07",562,445,771);for(let i of[143,881])t.beginPath(),t.arc(i,86,17,0,2*Math.PI),t.fill();let n=new Gt(e);return n.colorSpace=lt,n}function fM(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,i]of[[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Gt(s)}function cd(s,e,t,n=new Ti,i=!1){let r=new mt,o=new mt;s.add(r),r.add(o),o.add(e),e.scale.setScalar(.01),e.rotation.y=Math.PI,e.position.y=-.006,jg(e);let a=Kg(t,n),{paint:c,skirt:l,glass:h}=a;i&&c.color.setHex(12982027),c.shadowSide=l.shadowSide=Qt;let u={value:0},f={value:0};e.traverse(w=>{if(!w.isMesh)return;w.receiveShadow=!0,w.castShadow=!/Interior|SteeringWheel|Caliper|Brake Disc|RimMaterial|LampCovers|Reflector|LicensePlate/.test(w.name);let x=w.material;if(x.map&&(x.map.anisotropy=4),x.name==="Primary"&&(w.material=c),x.name==="Secondary"&&(w.material=l),x.name==="Windows"&&(w.material=h,w.castShadow=!1),/^(Interior|Seatbelt|SteeringWheel)/.test(x.name)&&(x.metalness=Math.min(x.metalness,.19),x.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=max(.42,roughnessFactor);`).replace("#include <lights_fragment_end>",`
            #include <lights_fragment_end>
            reflectedLight.directDiffuse*=.77;
            reflectedLight.directSpecular*=.57;
          `)}),x.name==="LicensePlate"&&(x.map=uM(i),x.normalMap=null,x.emissiveMap=x.map,x.emissive.setScalar(.17)),w.castShadow&&w.material.side===wt&&(w.material.shadowSide=Qt),(x.name==="TireMaterial"||x.name==="RimMaterial")&&a.wheel(x,x.name==="TireMaterial"),w.name==="Headlights_Reflector_0"&&(w.material=new pt({name:"Prismatic headlamps",side:wt,uniforms:{bodyToLocal:a.bodyToLocal},vertexShader:`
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
          }`})),w.name==="CarBody_LampCovers_0"){let v=x.clone();w.material=v,v.metalness=.12,v.roughness=.24,v.opacity=.89,v.side=Gn,v.onBeforeCompile=E=>{Object.assign(E.uniforms,{braking:u,reverseGear:f,bodyToLocal:a.bodyToLocal}),E.vertexShader=`uniform mat4 bodyToLocal;varying vec3 lensPosition;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lensPosition=(bodyToLocal*modelMatrix*vec4(transformed,1.)).xyz;`),E.fragmentShader=`uniform float braking,reverseGear;varying vec3 lensPosition;
`+E.fragmentShader.replace("#include <emissivemap_fragment>",`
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
          `)}}});let d=["FL","FR","RL","RR"].map(w=>{let x=e.getObjectByName(w+"_Wheel"),v=e.getObjectByName(w+"_Caliper"),E=new mt;E.position.copy(x.getWorldPosition(new U)),r.add(E),E.attach(x),E.attach(v);let P=new mt;return E.add(P),P.attach(x),{pivot:E,axle:P}}),m=fM();function b(w,x,v,E,P,C){let D=new Hr({map:m,color:w,blending:Cn,depthWrite:!1,transparent:!0,fog:!1}),L=new Ho(D);return L.position.set(x,v,E),L.scale.set(P,C,1),o.add(L),L}let g=[];for(let w of[-1,1])g.push(b(16714244,w*.37,.68,2.073,.72,.56),b(16715778,w*.573,.68,2.065,.67,.54)),b(16770224,w*.515,.698,-1.995,.88,.72).material.opacity=.71,b(16766637,w*.515,.698,-1.995,1.34,.077).material.opacity=.47;let p=dM(),y=[-1,1].map(w=>{let x=new Gs(16773075,345,54,Fa,.4,1.77);return x.position.set(.515*w,.697,-2.014),x.target.position.set(.96*w,-.14,-16),x.map=p,o.add(x,x.target),x}),M=Xm(o,e,h),_=b(2670591,-.469,.246,2.12,.43,.39),S=new Ge(new jo(.046,.42,8),new gt({color:new xe(1,2.2,7),blending:Cn,transparent:!0,depthWrite:!1}));S.rotation.x=Math.PI/2,S.position.set(-.469,.246,2.248),o.add(S);let A=0,T=1;return{rig:r,paint:c,suspension:o,cabinPose:o.matrixWorld,record(w){w.pitch=o.rotation.x,w.roll=o.rotation.z,w.frontRotation=d[0].axle.rotation.x,w.rearRotation=d[2].axle.rotation.x,w.flare=S.visible},update(w,x,v,E=!1){r.position.set(w.x,0,w.z),r.rotation.y=w.heading;let P=w.frontRotation!==void 0;o.rotation.z=w.roll??Ye.damp(o.rotation.z,ot(-w.lateralAccel*.0018,-.044,.044),10,v),o.rotation.x=w.pitch??Ye.damp(o.rotation.x,ot(w.accel*.00145,-.022,.014),12,v),o.updateWorldMatrix(!0,!1),M?.(w,v,E,n),a.update(o.matrixWorld,v,w);let C=ed({night:n.night,shelter:Zi(w.x,w.z)});for(let D of y)D.intensity=C;for(let D=0;D<4;D++){let{axle:L,pivot:k}=d[D];D<2&&(k.rotation.y=w.steerAngle),P?L.rotation.x=D>1?w.rearRotation:w.frontRotation:L.rotation.x-=v*(D>1?w.wheelSpin:w.speed/.311*Math.sign(w.gear))}u.value=Math.max(x.handbrake,x.brake*(w.gear>0?1:0)),f.value=w.gear<0?1:0;for(let D of g)D.material.opacity=.34+u.value*.65;P||(T<w.gear&&T>0&&w.rpm>5e3&&(A=.09),T=w.gear,A=Math.max(A-v,0)),_.visible=S.visible=P?w.flare:w.boosting||A>0,_.visible&&v>0&&(_.material.color.set(w.boosting?3718143:16743203),S.material.color.copy(_.material.color).multiplyScalar(5),S.scale.y=.62+Math.random()*.47,_.scale.setScalar(.26+Math.random()*.58))}}}function dM(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=(i+.5)/128*2-1,o=(n+.5)/128*2-1,a=Math.round(255*Qf(r,o));e.set([a,a,a,255],(n*128+i)*4)}let t=new vn(e,128,128);return t.minFilter=t.magFilter=at,t.needsUpdate=!0,t}function ld(s,e,t){let n=new Uint32Array(e,0,2);if(n[0]!==943082564)throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n[1]))),r=8+n[1]+n[1]%2,o=!1,a=new Set;for(let[c,l,h,u]of i){let f=s.getObjectByName(c),d=f?.geometry;if(!d||d.attributes.position.count!==l||d.index.count!==h||a.has(f))throw Error("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.add(f);let m=new Uint16Array(e,r,u);for(let p of m)if(p>=l)throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438");let b=d.index,g=new qt(m,1);r+=2*u,f.onBeforeRender=(p,y,M)=>{d.index=M===t&&!o?b:g},f.onBeforeShadow=()=>{d.index=g},f.onAfterRender=f.onAfterShadow=()=>{d.index=b}}if(r!==e.byteLength)throw Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0434\u043B\u0438\u043D\u044B \u0444\u0430\u0439\u043B\u0430 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");return c=>{o=c}}function Zg(s){let e=[],t=new U,n=new Ce;s.updateMatrixWorld(!0),s.traverse(a=>{if(!a.isInstancedMesh||a.count<24||a.material.isMeshBasicMaterial)return;let c=a.instanceMatrix.array.slice(),l=a.instanceColor?.array.slice(),h=a.count,u=new Float32Array(h),f=1/0;for(let m=0;m<h;m++){let b=16*m,g=M=>Math.hypot(c[b+M],c[b+M+1],c[b+M+2]),p=[g(0),g(4),g(8)].sort((M,_)=>M-_),y=p[1]+Math.min(.16,.011*p[2]);u[m]=y,f=Math.min(f,y)}if(f>1.1)return;a.computeBoundingSphere(),a.instanceMatrix.setUsage(ti),a.instanceColor?.setUsage(ti);let d=(a.geometry.index?.count||a.geometry.attributes.position.count)/3;e.push({o:a,max:h,spans:u,original:c,colors:l,retained:new Uint8Array(h).fill(1),cost:d})});let i=new U(1/0,0,1/0),r=-1,o=0;return function(c,l){if(r===l&&Math.hypot(i.x-c.x,i.z-c.z)<7)return o;let h=[1730,2790,970][l]||1730;r=l,i.set(c.x,1.38,c.z),o=0;for(let{o:u,original:f,max:d,spans:m,retained:b,colors:g,cost:p}of e){t.copy(i).applyMatrix4(n.copy(u.matrixWorld).invert());let y=0,M=!1;for(let _=0;_<d;_++){let S=16*_,A=(t.x-f[S+12])**2+(t.z-f[S+14])**2,T=Math.max(78,h*m[_])+(b[_]?10:0),w=+(A<T*T);if(b[_]!==w&&(M=!0,b[_]=w),!!w){if(M){for(let x=0;x<16;x++)u.instanceMatrix.array[16*y+x]=f[S+x];if(g)for(let x=0;x<3;x++)u.instanceColor.array[3*y+x]=g[3*_+x]}y++}}M&&(u.count=y,u.visible=!!y,u.instanceMatrix.needsUpdate=!0,g&&(u.instanceColor.needsUpdate=!0)),o+=(d-y)*p}return o}}var Th=class{constructor(e,t){this.renderer=e,this.element=t,this.on=!1,this.samples=[],this.gpu=null,this.pending=[]}toggle(){if(this.on=!this.on,this.element.hidden=!this.on,!this.renderer.info)return;this.renderer.info.autoReset=!this.on;let e=this.renderer.getContext();if(!this.on){for(let t of this.pending)e.deleteQuery(t);this.pending=[];return}this.timer=e.getExtension?.("EXT_disjoint_timer_query_webgl2"),this.samples=[],this.gpu=null,this.element.textContent="\u0417\u0430\u043C\u0435\u0440 \u0447\u0430\u0441\u0442\u043E\u0442\u044B \u043A\u0430\u0434\u0440\u043E\u0432\u2026"}begin(){if(!this.on||!this.renderer.info||(this.renderer.info.reset(),!this.timer))return;let e=this.renderer.getContext(),t=this.timer,n=e.getParameter(t.GPU_DISJOINT_EXT);for(;this.pending.length;){let i=this.pending[0];if(!n&&!e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE))break;if(!n){let r=e.getQueryParameter(i,e.QUERY_RESULT)*1e-6;this.gpu=this.gpu===null?r:.84*this.gpu+.16*r}e.deleteQuery(i),this.pending.shift()}n&&(this.gpu=null),this.pending.length<5&&!e.getQuery(t.TIME_ELAPSED_EXT,e.CURRENT_QUERY)&&(this.current=e.createQuery(),this.current&&e.beginQuery(t.TIME_ELAPSED_EXT,this.current))}end(e,t){if(!this.on||!this.renderer.info)return;if(this.current&&(this.renderer.getContext().endQuery(this.timer.TIME_ELAPSED_EXT),this.pending.push(this.current),this.current=null),e<=0||e>.8){this.samples=[];return}this.samples.push(e);let n=this.samples.reduce((o,a)=>o+a,0);if(n<.66)return;let i=this.renderer.info.render,r=this.gpu===null?"":"  \xB7  GPU "+this.gpu.toFixed(1)+" \u043C\u0441";this.element.textContent=Math.round(this.samples.length/n)+" FPS"+r+"  \xB7  "+t.width+" \xD7 "+t.height+"  \xB7  "+i.calls+" \u0432\u044B\u0437\u043E\u0432\u043E\u0432  \xB7  "+Math.round(i.triangles/1e3)+" \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433.",this.samples=[]}};var Jg=12,Ba=4096,n0=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost","frontRotation","rearRotation","pitch","roll"],i0=["gear","boosting","flare"],s0=["throttle","brake","steer","handbrake","boost"],$g=[.5,.25,1],Qg=["\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u043D\u043E\u0432","\u0423 \u0442\u0440\u0430\u0441\u0441\u044B","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","\u041F\u0435\u0440\u0435\u0434 \u043C\u0430\u0448\u0438\u043D\u043E\u0439"],hd=()=>({car:{},input:{},tandem:{active:!1,car:{},input:{}},time:0});function e0(s,e,t,n,i){for(let r of n0)n[r]=s[r]||0;for(let r of i0)n[r]=s[r];for(let r of s0)i[r]=e[r]||0;t?.record(n)}function t0(s,e,t,n,i){for(let r of n0)n[r]=s.car[r]+(e.car[r]-s.car[r])*t;for(let r of i0)n[r]=(t<.5?s:e).car[r];for(let r of s0)i[r]=s.input[r]+(e.input[r]-s.input[r])*t}var Ah=class{constructor(){this.buffer=new Array(Ba),this.current=hd(),this.ahead=hd(),this.speed=0,this.mode=0,this.reset()}reset(){this.active=this.hold=!1,this.count=this.index=this.clock=this.end=this.begin=0}get length(){return this.end-this.begin}get available(){return this.length>=1}get rate(){return $g[this.speed]}get viewLabel(){return Qg[this.mode]}get shot(){let e=Math.floor((this.clock-this.begin)/3);return this.mode||[1,2,3,1][Math.min(e,3)]}get cut(){return this.shot+" / "+Math.floor((this.clock-this.begin)/3)}at(e){return this.buffer[(this.index+Ba-this.count+e)%Ba]}record(e,t,n,i,r,o){var c,l;if(this.active||e<=this.end&&this.count)return;this.count&&i.active!==this.at(this.count-1).tandem.active&&this.reset();let a=(c=this.buffer)[l=this.index]??(c[l]=hd());for(a.time=e,e0(t,n,r,a.car,a.input),a.tandem.active=i.active,i.active&&e0(i.car,i.input,o,a.tandem.car,a.tandem.input),this.index=(this.index+1)%Ba,this.count=Math.min(Ba,this.count+1);this.count>2&&this.at(1).time<e-Jg;)this.count--;this.end=e,this.begin=Math.max(this.at(0).time,this.end-Jg)}sample(e,t=this.current){if(!this.count)return null;let n=ot(e,this.begin,this.end),i=0,r=this.count-1;for(;r-i>1;){let l=i+r>>1;this.at(l).time<=n?i=l:r=l}let o=this.at(i),a=this.at(r),c=r===i?0:(n-o.time)/(a.time-o.time);return t.time=n,t0(o,a,c,t.car,t.input),t.tandem.active=o.tandem.active,o.tandem.active&&t0(o.tandem,a.tandem,c,t.tandem.car,t.tandem.input),t}start(){return this.available?(this.active=!0,this.hold=!1,this.clock=this.begin,this.sample(this.clock),!0):!1}toggle(){this.clock>=this.end?(this.clock=this.begin,this.hold=!1):this.hold=!this.hold}seek(e){return this.clock=this.begin+ot(e,0,1)*this.length,this.hold=!0,this.sample(this.clock)}advance(e){return this.hold||(this.clock=Math.min(this.end,this.clock+e*this.rate),this.clock>=this.end&&(this.hold=!0)),this.sample(this.clock)}angle(){this.mode=(this.mode+1)%Qg.length}changeSpeed(){this.speed=(this.speed+1)%$g.length}direct(e,t){let n=this.current.car,i=e.position,r=this.clock-this.begin,o=Math.min(3,Math.floor(r/3)),a=n.heading-n.slip,c;if(this.shot===1){let h=this.begin+3*o+1.64,u=this.sample(h,this.ahead).car,f=t.nearest(u.x,u.z),d=f.lateral>.16?-1:f.lateral<-.16||o%2?1:-1,m=t.at(f.m,d*9.19);i.set(m.x,o%2?1.68:.81,m.z);let b=Math.hypot(n.x-m.x,n.z-m.z);i.y+=3.93*(1-ot((b-1)/3,0,1)),c=ot(7.1+.112*b,7.1,14)}else{let h=this.shot===2,u=Math.sin(r*.73),f=h?a-.795+u*.24:a+Math.PI+.36*u,d=h?5.66:6.14;i.set(n.x+d*Math.sin(f),h?.764+.23*u:1.19,n.z+d*Math.cos(f)),c=h?6.74:6.24}ka(t,i,n);let l=Math.hypot(i.x-n.x,i.y-.695,i.z-n.z);e.near=.29,e.fov=ot(Math.atan(c/(Math.min(e.aspect,2.15)*2*l))*360/Math.PI,8,91),e.lookAt(n.x,.695,n.z),e.updateProjectionMatrix()}};var pM=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyB"];function mM(s=0){let e=Math.max(0,Math.min(1,(Math.abs(s)-.115)/.885));return-Math.sign(s)*e*(.56+.44*e)||0}function r0(s,e){let t=new Set,n=new Map,i,r=0,o=!1,a=d=>i?.buttons?.[d]?.value||0;function c(){if(o||!globalThis.navigator?.getGamepads)return;if(document.hidden||document.hasFocus?.()===!1){i=null;return}try{i=Array.from(navigator.getGamepads()).find(b=>b?.connected&&b.mapping==="standard")}catch{o=!0,i=null;return}let d=(a(9)>.5?1:0)|(a(3)>.5?2:0)|(a(12)>.5?4:0),m=d&~r;r=d,m&1&&s.pause(),m&2&&s.camera(),m&4&&s.climate()}function l(){t.clear();for(let d of n.values())d.classList.remove("down");n.clear()}let h={KeyM:s.mute,KeyC:s.camera,KeyH:s.hide,KeyI:s.telemetry,KeyK:s.harbour,KeyR:s.restart,KeyV:s.replay,Escape:s.pause,KeyP:s.pause,KeyN:s.climate,KeyG:s.lighting,KeyF:s.photo,KeyE:s.aperture,KeyQ:s.focal,KeyT:s.tandem};window.addEventListener("keydown",d=>{d.ctrlKey||d.metaKey||d.altKey||!h[d.code]&&!pM.includes(d.code)||d.code==="Space"&&d.target.tagName==="BUTTON"||(d.preventDefault(),!d.repeat&&(e.unlock(),!(d.code==="Space"&&s.playClip())&&(h[d.code]?h[d.code]():t.add(d.code))))}),window.addEventListener("keyup",d=>t.delete(d.code));for(let d of document.querySelectorAll("[data-key]"))d.addEventListener("pointerdown",m=>{m.preventDefault(),d.setPointerCapture(m.pointerId),n.set(m.pointerId,d),d.classList.add("down"),e.unlock()}),d.addEventListener("lostpointercapture",m=>{n.delete(m.pointerId),d.classList.remove("down")});for(let[d,m]of Object.entries({pause:s.pause,resume:s.pause,restart:s.restart,camera:s.camera,sound:s.mute,paint:s.paint,quality:s.quality,alias:s.alias,climate:s.climate,lighting:s.lighting,tandem:s.tandem,harbour:s.harbour,photo:s.photo,exitPhoto:s.photo,aperture:s.aperture,focal:s.focal,studioGI:s.lighting,studioWeather:s.climate,replay:s.replay,exitReplay:s.replay,clipRate:s.focal,clipAngle:s.camera,clipPhoto:s.photo,playClip:s.playClip}))De(d).addEventListener("click",b=>{b.currentTarget.blur(),e.unlock(),m()});De("timeline").addEventListener("input",d=>s.seek(Number(d.currentTarget.value)*.001));function u(){l(),s.suspend()}window.addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()});let f=(d,m)=>{if(t.has(d)||t.has(m))return 1;for(let b of n.values())if(b.dataset.key===d)return 1;return 0};return{clear:l,poll:c,read:()=>({throttle:f("KeyW","ArrowUp")||a(7),brake:f("KeyS","ArrowDown")||a(6),steer:f("KeyA","ArrowLeft")-f("KeyD","ArrowRight")||mM(i?.axes?.[0]),handbrake:f("Space")||a(0),boost:f("ShiftLeft","ShiftRight")||a(2),back:f("KeyB")||a(1)})}}var Eh=[["\u0416\u0435\u043C\u0447\u0443\u0433",15461608],["\u041A\u0430\u0440\u043C\u0438\u043D",12062741],["\u0421\u0438\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",1465533],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D",16738332],["\u0413\u0440\u0430\u0444\u0438\u0442",2698808]],ud=["\u0410\u0432\u0442\u043E","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F"],ns=1/120,o0=()=>new Promise(s=>requestAnimationFrame(s));function gM(){try{let s=JSON.parse(localStorage.getItem("bayside-86-v1"))||{},e=(n,i)=>Number.isInteger(n)&&n>=0&&n<i?n:0,t=n=>Number.isFinite(n)&&n>0?n:0;return{quality:e(s.quality,ud.length),paint:e(s.paint,Eh.length),aa:typeof s.aa=="string"?s.aa:"\u0410\u0432\u0442\u043E",climate:e(s.climate,Ra.length),muted:s.muted===!0,leviathan:s.leviathan!==!1,record:t(s.record),lap:t(s.lap),pairBest:t(s.pairBest)}}catch{return{}}}function xM(s){try{localStorage.setItem("bayside-86-v1",JSON.stringify(s))}catch{}}async function bM(s){let e=new Hs().setPath("/assets/"),t={asphalt:"asphalt_04_diff_2k",normal:"asphalt_04_nor_gl_2k",roughness:"asphalt_04_rough_2k",cracks:"asphalt_02_diff_1k",concrete:"cracked_concrete_wall_diff_1k",concreteNormal:"cracked_concrete_wall_nor_gl_1k",shutter:"painted_metal_shutter_diff_1k",shed:"shed-diff.png",shops:"shops-diff.png",office:"office-diff.png",homes:"homes-diff.png",quay:"quay-diff.png",chitin:"chitin-diff.png"},n=0;function i(f){return De("progress").style.transform="scaleX("+ ++n/(Object.keys(t).length+6)+")",f}let r=f=>new Wi().setResponseType("arraybuffer").loadAsync("/assets/"+f+".bin").then(i),[o,a,c,l,h,...u]=await Promise.all([new Bl().setMeshoptDecoder(Pm).loadAsync("/assets/trueno.glb").then(i),new Vl().loadAsync("/assets/belfast.hdr").then(i),r("irradiance"),r("air"),r("trueno-lod"),...Object.entries(t).map(async([f,d])=>{let m=await e.loadAsync(d.includes(".")?d:d+".jpg");return d.includes("diff")&&(m.colorSpace=lt),m.wrapS=m.wrapT=un,m.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i([f,m])})]);return{model:o.scene,hdr:a,irradiance:c,volume:Dg(l),lod:h,maps:Object.fromEntries(u)}}async function a0(s,e=n=>new Ol(n),t=null){let n=gM(),i=matchMedia("(pointer: coarse)").matches,r=new zi,o=new Ot(45,1,.065,1220),a=De("world"),c=e({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1}),l=new Th(c,De("telemetry"));c.toneMapping=Kc,c.toneMappingExposure=.97,c.shadowMap.enabled=!0,c.shadowMap.type=Hc;let h=c.extensions.has("EXT_color_buffer_float")||c.extensions.has("EXT_color_buffer_half_float")?en:pn,{model:u,hdr:f,irradiance:d,volume:m,lod:b,maps:g}=await bM(c);De("stage").textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F",await o0();let p=new Gl,y=new oo,M=new Wl(p,n.pairBest||0),_=new ya(y),S=new ya(M.car),A=Object.create(M);A.car=S.visible;let T=new ql;a.addEventListener("pointerdown",()=>T.unlock());let w=new Yl(p.length,n.record,n.lap),x=new Ah,v=fd(p),E=new Mh(o,a,p),P=!t&&new URLSearchParams(globalThis.location?.search).get("demo")==="lap",C=n.climate||0,D=null,L=new Ti(P?2:C),k=new xh(p,i),q=new Ua(d,p.length,g,k.lights),H=Zm(r,f,g.normal,i,L);h===pn&&(r.environment=null);let ie=jm(r,p,g,L);ie.mirror.texture.type=h;let se=Jm(c,r,ie.road,i,h,q,L);tg(r,p,g);let he=dg(),ue=new uh(n.leviathan),le=og(r,L,g,he);xg(r,p,g.shutter),Bm(r,g),Sg(r,p,g,L);let be=Zg(r),Ee=pg(r,L,g,he,le.children[0].material,i),J=Og(r),oe=u.clone(!0);oe.traverse(Be=>{Be.isMesh&&(Be.material=Be.material.clone())});let Q=ld(u,b,o),me=cd(r,u,se,L),we=$m(me,se,i,h);q.apply(r),q.apply(ie.road,"road"),q.apply(me.rig,"vehicle");let Re=new wa(r),Xe=Ng(r,o,i,m,H.sunLight),I=new jl(i),O=qg(c,i,h,L,H.sunLight,m,I),B=p.at(0),z=!1,W=!1,K=!1,X=!0,$=!0,fe=!1,ve="",N={},R=new wh(a,p,()=>{$=!0}),V=p.nearest(B.x,B.z),Z=0,re=0,ne=0,Ue=-1,ge=0,Ae=n.quality||0,Le=n.paint||0,de=1,Te=O.options.includes(n.aa)?n.aa:"\u0410\u0432\u0442\u043E",We={main:me.cabinPose,partner:null,cockpit:!1},ze=new Sh,Me=null,$e=null,G=null,ye=!1;function Se(){D&&(D=null,De("run").hidden=!1,w.join(V.m),v.say("\u0422\u044B \u0437\u0430 \u0440\u0443\u043B\u0451\u043C"))}function ke(Be){Se(),x.reset(),O.cut(),Be&&!Me&&(ld(oe,b,o)(!0),Me=cd(r,oe,se,L,!0),$e=new Ua(d,p.length,g,k.lights),$e.uniforms.useBake=q.uniforms.useBake,$e.apply(Me.rig,"vehicle"),G=new wa(r)),M.active=Be,M.reset(y,V),S.reset(),Me&&(Me.rig.visible=Be),G?.reset(),ye=!0,v.pair(M),$=!0,bt()}function pe(){xM({quality:Ae,aa:Te,paint:Le,muted:T.muted,record:w.record,lap:w.bestLap,climate:C,pairBest:M.best,leviathan:ue.enabled})}function ce(){let Be=innerWidth||1,Nt=innerHeight||1,Yt=t?.fullSize?Be*Nt:Ae===1?4e6:Ae===2?76e4:i?105e4:244e4,vt=R.active?1:de,Pt=Math.min(devicePixelRatio,2,Math.sqrt(Yt/(Be*Nt)))*vt,yt=Math.max(1,Math.floor(Be*Pt)),gn=Math.max(1,Math.floor(Nt*Pt));o.aspect=Be/Nt,Q(!R.active&&(Ae===2||Ae===0&&(i||de<=.71)));let On=Ae===1||!i&&Ae===0&&vt>.71,Ln=O.quality(On,Te,R.active);De("aliasLabel").textContent=Te==="\u0410\u0432\u0442\u043E"?"\u0410\u0432\u0442\u043E \xB7 "+Ln:Te,O.resize(yt,gn);let pi=Ae===2?.41:i?.49:.66;ie.mirror.setSize(Math.ceil(yt*pi),Math.ceil(gn*pi)),De("qualityLabel").textContent=ud[Ae],$=!0}function Fe(){me.paint.color.setHex(Eh[Le][1]),De("finish").textContent=Eh[Le][0],De("weather").textContent=L.name,De("harbourLabel").textContent=ue.enabled?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",De("giLabel").textContent=q.uniforms.useBake.value?"\u0412\u043A\u043B\u044E\u0447\u0451\u043D":"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D",De("sound").classList.toggle("muted",T.muted),De("sound").setAttribute("aria-pressed",String(!T.muted)),$=!0}function Je(){if(R.active){Mt();return}if(x.active){kn();return}W=!W,Nn.clear(),T.setPaused(W),De("menu").hidden=!W,De("hud").hidden=W||K,v.records(w),v.pair(M),bt(),W&&M.active&&pe(),W||(ne=0)}function Mt(){W&&Je(),R.active?R.active=!1:R.begin(x.active?x.current.car:_.visible,o),E.drag=null,E.blocked=R.active||x.active,Nn.clear(),T.setPaused(R.active||x.active&&x.hold),De("studio").hidden=!R.active,De("hud").hidden=R.active||K||x.active,De("playback").hidden=R.active||!x.active,X=!0,ne=0,ce()}function bt(){De("replay").disabled=!x.available,De("replayLength").textContent=x.available?x.length.toFixed(1)+" \u0441 \xB7 V":"\u041D\u0443\u0436\u043D\u0430 1 \u0441 \u0437\u0430\u0435\u0437\u0434\u0430"}function kn(){if(R.active&&Mt(),x.active){let Be=x.sample(x.end);me.update(Be.car,Be.input,0),M.active&&Me.update(Be.tandem.car,Be.tandem.input,0),Re.resume(),G?.resume(),x.active=!1}else{if(!x.start()){W||v.say("\u0414\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0435\u0434\u044C \u0435\u0449\u0451 \u0441\u0435\u043A\u0443\u043D\u0434\u0443");return}W&&(W=!1,De("menu").hidden=!0)}Nn.clear(),E.drag=null,E.blocked=x.active,De("playback").hidden=!x.active,De("hud").hidden=x.active||K,T.setPaused(!1),X=$=!0,ne=0,O.cut()}function jn(){De("clipTime").textContent=(x.clock-x.begin).toFixed(2)+" / "+x.length.toFixed(2)+" \u0441",De("timeline").value=String(Math.round((x.clock-x.begin)/x.length*1e3)),De("playClip").textContent=x.clock>=x.end?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":x.hold?"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",De("clipAngle").textContent=x.viewLabel,De("clipRate").textContent=String(x.rate).replace(".",",")+"\xD7",T.paused!==(x.hold||R.active)&&T.setPaused(x.hold||R.active)}function fo(Be=!1){R.active&&Mt(),x.active&&kn(),W&&Je(),x.reset(),w.reset(),Re.reset(),E.reset(),ue.reset(),D=Be?new Xl(p):null,De("run").hidden=Be,y.reset(B.x,B.z,Be?B.heading:0),_.reset(),V=p.nearest(y.x,y.z),M.active&&ke(!0),z=Be,X=!0,re=0,Ue=-1,O.cut(),De("notice").classList.remove("show"),E.mode!==0&&(E.preview=0)}let Nn=r0({pause:Je,restart:fo,photo:Mt,replay:kn,playClip(){return!x.active||R.active?!1:(x.clock>=x.end&&(X=!0,O.cut()),x.toggle(),$=!0,ne=0,!0)},seek(Be){!x.active||R.active||(x.seek(Be),X=$=!0,O.cut())},telemetry(){l.toggle()},tandem(){R.active||x.active||(ke(!M.active),pe(),W||v.say(M.active?"\u0422\u0430\u043D\u0434\u0435\u043C \xB7 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430\u043D\u043E\u0441 \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 24 \u043C":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u0435\u0437\u0434"))},aperture(){R.active&&(R.aperture(),$=!0)},focal(){R.active?R.zoom():x.active&&x.changeSpeed(),$=!0},suspend(){x.active?(x.hold=!0,$=!0,T.setPaused(!0)):z&&!W&&!R.active&&Je()},mute(){T.setMuted(!T.muted),Fe(),pe()},camera(){R.active||W||(x.active?(x.angle(),O.cut(),$=!0):v.say(E.change()))},hide(){R.active?De("studio").hidden=!De("studio").hidden:x.active?De("playback").hidden=!De("playback").hidden:W||(K=!K,De("hud").hidden=K)},paint(){Le=(Le+1)%Eh.length,Fe(),pe()},harbour(){x.active||R.active||(ue.toggle(V.m,Z),X=!0,O.cut(),Fe(),pe(),W||v.say(ue.enabled?"\u041B\u0435\u0432\u0438\u0430\u0444\u0430\u043D \u0432 \u043F\u043E\u0440\u0442\u0443":"\u041F\u043E\u0440\u0442 \u0441\u043F\u043E\u043A\u043E\u0435\u043D"))},climate(){L.next(),C=L.index,W||R.active||x.active?(L.change=0,X=!0,O.meterCut()):v.say(L.name),Fe(),pe()},lighting(){let Be=q.uniforms.useBake;Be.value=1-Be.value,O.cut(),W||v.say(Be.value?"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"),X=!0,Fe()},alias(){Te=O.options[(O.options.indexOf(Te)+1)%O.options.length],ce(),pe()},quality(){Ae=(Ae+1)%ud.length,de=1,ze.clear(),ce(),pe()}},T);T.setMuted(!!n.muted),Fe(),ce(),fo(P),window.addEventListener("resize",ce),a.addEventListener("webglcontextlost",Be=>{Be.preventDefault(),s(new Error("\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0432\u0438\u0434\u0435\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C")),W=!0,T.setPaused(!0)});function po(Be){D&&D.plan(y,V,L.rain,ns),y.step(ns,Be,L.rain*(1-.72*Zi(y.x,y.z))),V=p.nearest(y.x,y.z);let Nt=M.link>0,Yt=M.car,vt=M.step(y,V,L.rain*(1-.72*Zi(Yt.x,Yt.z)),ns);M.active&&(V=p.nearest(y.x,y.z)),Nt&&!M.link&&pe();let Pt=Math.max(vt,p.contain(y,V));if(Pt>1&&Z-Ue>.17){let gn=vt>1?{x:(y.x+M.car.x)*.5,z:(y.z+M.car.z)*.5}:p.at(V.m,(hi-.18)*Math.sign(V.lateral));Re.impact(gn.x,gn.z,y.vx,y.vz,Pt),T.crash(Pt),E.shake=ot(Pt/14,0,1),Ue=Z}if(D)return;let yt=w.update(y,V.m,ns,Pt);Pt>3.3&&M.breakLink(),yt.lapTime?v.say("\u041A\u0440\u0443\u0433 \u0437\u0430 "+Ha(yt.lapTime)):yt.points?v.say("+"+yt.points.toLocaleString("ru-RU")+" \u043E\u0447\u043A\u043E\u0432"):yt.lost&&v.say("\u0421\u0432\u044F\u0437\u043A\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430"),(yt.points||yt.lapTime)&&pe()}function mo(Be){if(t){let{cut:Ln,time:pi,dt:fr,input:F,inside:Y}=t.frame({track:p,car:y,weather:L,scene:r,toyota:me,camera:o});Ln&&(Re.reset(),O.cut(),O.meterCut(),X=$=!0),E.mode=Y?3:0,z=!0,V=p.nearest(y.x,y.z),ur(y,V,F,M,pi,fr,fr,!1);return}Nn.poll();let Nt=W||R.active||x.active&&x.hold;if(Nt&&!$&&!fe)return;$&&O.invalidate();let Yt=ne?(Be-ne)*.001:1/60,vt=Nt?0:Math.min(.09,Yt);if(ne=Be,x.active){let Ln=x.advance(vt);jn();let pi=p.nearest(Ln.car.x,Ln.car.z);ur(Ln.car,pi,Ln.input,Ln.tandem,Ln.time,vt*x.rate,Yt,Nt);return}let Pt=Nt?N:Nn.read();D&&!Nt&&Lm(Pt)&&Se();let yt=D?D.input:Pt;if(D&&!Nt&&(yt.back=Pt.back),N=yt,!Nt&&(yt.throttle||yt.brake)&&(z=!0),Z+=vt,z)for(re+=vt;re>=ns;)re<2*ns&&(_.beforeStep(),M.active&&S.beforeStep()),po(yt),re-=ns;let gn=_.at(re/ns);M.active&&S.at(re/ns);let On=p.nearest(gn.x,gn.z);Nt||ue.tick(On.m,Z,z&&gn.speed>.1),ur(gn,On,yt,A,Z,vt,Yt,Nt),z&&!Nt&&x.record(Z,gn,yt,A,me,Me)}function ur(Be,Nt,Yt,vt,Pt,yt,gn,On){let Ln=L.change>0;L.update(Be,yt);let pi=t?.eventTime??ue.at(Pt),fr=Ee(pi,Pt,Be,T,yt);if(q.energy.set(L.day,L.electric),q.sampleBody(Be,Nt),q.uniforms.useBake.value&&(!On||$)&&k.update(Be,Nt,L,vt.active?vt.car:null,me.paint.color,Me?.paint.color),me.update(Be,Yt,yt,!R.active&&!x.active&&E.mode===3&&!Yt.back),vt.active){let j=vt.car;$e.energy.copy(q.energy),$e.sampleBody(j,p.nearest(j.x,j.z)),Me.update(j,vt.input,yt),x.active||(G.update(j,vt.input,yt,L),v.pair(vt))}x.active?(!On||$)&&(Re.rewind(x.end-Pt),vt.active&&G.rewind(x.end-Pt)):Re.update(Be,Yt,yt,L),(!On||$)&&I.update(Be,Re,vt.active?G:null,vt.car),Xe(Be,Pt,L),ie.update(Be,Yt,Pt,vt);let F=R.active?"still":x.active?x.cut:Yt.back?"rear":E.mode;F!==ve&&O.cut(),ve=F,R.active?(R.update(Be,o),E.inside=!1,De("studioGI").textContent=q.uniforms.useBake.value?"GI \u0432\u043A\u043B":"GI \u0432\u044B\u043A\u043B",De("studioWeather").textContent=L.name):x.active?(x.direct(o,p),E.inside=!1):E.update(Be,yt,Pt,z,Yt.back,me.cabinPose,ue.enabled?mg(Nt.m):0),t&&t.scripted!==!1&&!E.inside&&t.place(o,Be,p),De("meter").hidden=E.inside;let Y=J(Pt),ee=x.active?{position:o.position,heading:Math.atan2(o.position.x-Be.x,o.position.z-Be.z),fixed:x.shot===1,rate:x.rate}:null;if(T.update(Be,Yt,yt,L,E.inside,Y,vt,ee),H(Be,Pt,ye||vt.active&&vt.car.speed>.08),ye=!1,be(Be,R.active?1:Ae||(!i&&de>.71?0:2)),l.begin(),X||!On){let j=X&&H.sunLight.shadow.needsUpdate;j&&(c.shadowMap.needsUpdate=!0),Me&&(Me.rig.visible=!1),se.refresh(me.rig,X,Ln||fr,Be,yt,Ae===2||i),Me&&(Me.rig.visible=vt.active),j&&(H.sunLight.shadow.needsUpdate=!0)}we(Be,E.inside&&o.aspect>1.03,ge,i||Ae===2,X),X=$=!1;let te=E.reduced||R.active||On;if(We.cockpit=E.inside,We.partner=vt.active?Me.cabinPose:null,fe=O.render(r,o,Pt,te?0:ot((Be.speed-25)/46,0,1),te||x.active?0:E.nitro,Be,yt,We,R.active?R:null,t),l.end(On?0:gn,a),!K&&!R.active&&!x.active&&v.update(Be,w,z,vt),ge++,!Ae&&ge>16&&yt){let j=ze.adapt(de,gn);j!==de&&(de=j,ce())}}De("progress").style.transform="scaleX(.95)",await o0(),mo(performance.now()),De("hud").hidden=!1,De("loading").hidden=!0,P&&v.say(i?"\u0414\u0435\u043C\u043E \xB7 \u043A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0435\u0434\u0430\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C":"\u0414\u0435\u043C\u043E \xB7 WASD, \u0447\u0442\u043E\u0431\u044B \u0441\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C"),ne=0,c.setAnimationLoop(mo)}function c0(s){console.error(s),De("loading").hidden=!1,De("stage").textContent=/WebGL/.test(s.message)?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443. "+s.message,De("retry").hidden=!1,De("retry").onclick=()=>location.reload()}var vM=Sm();a0(c0).catch(c0).finally(vM);})();
