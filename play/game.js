(()=>{var ze=s=>document.getElementById(s),Qh=s=>Math.round(s).toLocaleString("ru-RU"),eu=s=>String(s).padStart(2,"0"),hc=s=>Math.floor(s/60)+":"+eu(Math.floor(s%60))+"."+eu(Math.floor(100*s)%100);function g1(){let s=(r,o)=>[120+Math.sin(r*Math.PI/180)*o,120-Math.cos(r*Math.PI/180)*o],e=(r,o,a)=>"M"+s(r,a)+" A"+a+" "+a+" 0 "+(o-r>180?1:0)+" 1 "+s(o,a),t=(r,o,a,c="")=>'<path d="'+r+'" fill="none" stroke="'+o+'" stroke-width="'+a+'" '+c+"/>",n=t(e(-129,129,109),"#ffffff60",2)+t(e(-129,129,100),"#22283399",10)+t(e(77,129,100),"#ff4e30a6",10)+t(e(-129,129,100),"#fff",8,'id="rpm" pathLength="1"');for(let r=0;r<=40;r++){let o=-129+r*258/40,a=r%5===0,c=r>=32?"#ff6541":"white";if(n+=t("M"+s(o,94)+" L"+s(o,a?82:89),c,a?2.2:1),a){let[l,h]=s(o,73);n+='<text x="'+l+'" y="'+(h+4)+'" fill="'+c+'" font-size="12" font-weight="bold" text-anchor="middle">'+r/5+"</text>"}}let i=e(138,222,99);n+=t(i,"#143849",7)+t(i,"#65efff",5,'id="fuel" pathLength="1"'),ze("dial").innerHTML=n}function x1(s){let e=document.createElement("canvas"),t=ze("map"),n=t.getContext("2d");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),r=c=>c*.744+363,o=c=>c*.744+207;i.lineJoin="round",i.lineCap="round",i.beginPath();for(let c of s.points)i.lineTo(r(c.x),o(c.z));i.closePath(),i.strokeStyle="#151e2cc9",i.lineWidth=19,i.stroke(),i.strokeStyle="#fcfcfccc",i.lineWidth=9,i.stroke(),i.fillStyle="#151e2c",i.fillRect(r(0)-15,o(186)-5,30,10),i.fillStyle="white";for(let c=0;c<6;c++)i.fillRect(r(0)-15+c*5,o(186)-5+c%2*5,5,5);function a(c,l,h){n.save(),n.translate(r(c.x),o(c.z)),n.rotate(-c.heading),n.scale(h,h),n.lineJoin="round",n.fillStyle=l,n.strokeStyle="#fff",n.lineWidth=3.4,n.beginPath(),n.moveTo(0,-25),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.fill(),n.stroke(),n.restore()}return(c,l)=>{n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0),l?.active&&(n.beginPath(),n.arc(r(l.car.x),o(l.car.z),l.near?23:16,0,2*Math.PI),n.fillStyle="#15355e",n.fill(),n.strokeStyle="#65efff",n.lineWidth=5,n.stroke(),a(l.car,"#65efff",.56)),a(c,"#ff562a",1)}}function Xd(s){g1();let e=x1(s),t;function n(r){clearTimeout(t),ze("notice").textContent=r,ze("notice").classList.add("show"),t=setTimeout(()=>ze("notice").classList.remove("show"),1580)}let i=(r,o)=>{let a=ze(r);a.textContent!==String(o)&&(a.textContent=o)};return{say:n,pair(r){ze("linkInfo").hidden=!r.active,ze("pairGuide").hidden=!r.active,i("pairLabel",r.active?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),i("pairBest",r.best.toFixed(2)+" \u0441"),r.active&&(i("separation",Math.round(r.distance)+" \u043C"),i("linkTime",r.link.toFixed(2)+" \u0441"),ze("linkInfo").classList.toggle("matched",r.near))},records(r){i("best",Qh(r.record)),i("lapbest",r.bestLap?hc(r.bestLap):"\u2014")},update(r,o,a,c){e(r,c),i("score",Qh(o.total)),i("lap",o.outlap?"\u2014":eu(o.lap)),i("time",o.outlap?"\u0434\u043E \u0441\u0442\u0430\u0440\u0442\u0430":hc(o.lapTime)),i("speed",Math.round(r.speed*3.6)),i("gear",r.gear===-1?"R":r.gear),ze("rpm").setAttribute("stroke-dasharray",r.rpm/8e3+" 1"),ze("rpm").setAttribute("stroke",r.rpm>=6400?"#ff512a":"white"),ze("fuel").setAttribute("stroke-dasharray",r.boost+" 1"),ze("combo").hidden=o.chain<1,o.chain>=1&&(i("chain","+"+Qh(o.chain)),i("multi","\xD7"+o.multiplier),ze("grace").style.transform="scaleX("+o.grace/1.55+")"),ze("keys").style.opacity=a?"0":"1"}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fp=0,ju=1,kp=2;var Yu=1,ll=2,vi=3,Gn=0,en=1,xt=2,Ki=0,Oi=1,In=2,Ku=3,Zu=4,Up=5,ms=100,Np=101,zp=102,Op=103,Bp=104,Vp=200,Hp=201,Gp=202,Wp=203,Hc=204,Gc=205,Xp=206,qp=207,jp=208,Yp=209,Kp=210,Zp=211,Jp=212,$p=213,Qp=214,hl=0,ul=1,fl=2,Ns=3,dl=4,pl=5,ml=6,gl=7,Ju=0,em=1,tm=2,Zi=0,nm=1,im=2,sm=3,xl=4,rm=5,om=6,am=7,Lu="attached",cm="detached",$u=300,Qs=301,er=302,oo=303,bl=304,Aa=306,dn=1e3,Jn=1001,Gr=1002,Jt=1003,vl=1004;var tr=1005;var ct=1006,ao=1007;var Ft=1008;var bn=1009,Qu=1010,ef=1011,co=1012,yl=1013,yi=1014,wn=1015,tn=1016,_l=1017,Ml=1018,lo=1020,tf=35902,nf=35899,sf=1021,rf=1022,Xn=1023,Wr=1026,ho=1027,Qn=1028,wl=1029,of=1030,Sl=1031;var Tl=1033,Ea=33776,Ra=33777,Ca=33778,Pa=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37808,Fl=37809,kl=37810,Ul=37811,Nl=37812,zl=37813,Ol=37814,Bl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,jl=36492,Yl=36494,Kl=36495,Zl=36283,Jl=36284,$l=36285,Ql=36286;var zs=2300,Os=2301,Vc=2302,Du=2400,Fu=2401,ku=2402,lm=2500;var af=0,Ia=1,uo=2,hm=3200,eh=3201;var cf=0,um=1,Ji="",dt="srgb",on="srgb-linear",jo="linear",Et="srgb";var ks=7680;var Uu=519,fm=512,dm=513,pm=514,lf=515,mm=516,gm=517,xm=518,bm=519,Wc=35044,Ln=35048;var hf="300 es",ri=2e3,Yo=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Go=Math.PI/180,Bs=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function uf(s,e){return(s%e+e)%e}function b1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function v1(s,e,t){return s!==e?(t-s)/(e-s):0}function Wo(s,e,t){return(1-t)*s+t*e}function y1(s,e,t,n){return Wo(s,e,1-Math.exp(-t*n))}function _1(s,e=1){return e-Math.abs(uf(s,e*2)-e)}function M1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function w1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function S1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function T1(s,e){return s+Math.random()*(e-s)}function A1(s){return s*(.5-Math.random())}function E1(s){s!==void 0&&(qd=s);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R1(s){return s*Go}function C1(s){return s*Bs}function P1(s){return(s&s-1)===0&&s!==0}function I1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function L1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function D1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function At(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ke={DEG2RAD:Go,RAD2DEG:Bs,generateUUID:$n,clamp:ut,euclideanModulo:uf,mapLinear:b1,inverseLerp:v1,lerp:Wo,damp:y1,pingpong:_1,smoothstep:M1,smootherstep:w1,randInt:S1,randFloat:T1,randFloatSpread:A1,seededRandom:E1,degToRad:R1,radToDeg:C1,isPowerOfTwo:P1,ceilPowerOfTwo:I1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:D1,normalize:At,denormalize:si},ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,p*M);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let y=a*M;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new U,jd=new Rt,rt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],_=i[4],y=i[7],S=i[2],T=i[5],A=i[8];return r[0]=o*x+a*M+c*S,r[3]=o*g+a*_+c*T,r[6]=o*p+a*y+c*A,r[1]=l*x+h*M+u*S,r[4]=l*g+h*_+u*T,r[7]=l*p+h*y+u*A,r[2]=f*x+d*M+m*S,r[5]=f*g+d*_+m*T,r[8]=f*p+d*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nu.makeScale(e,t)),this}rotate(e){return this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new rt;function ff(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vm(){let s=Xr("canvas");return s.style.display="block",s}var Yd={};function qr(s){s in Yd||(Yd[s]=!0,console.warn(s))}function ym(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F1(){let s={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ji?jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[on]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),s}var gt=F1();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sr,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Xr("canvas")),Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k1=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(iu(i[o].image)):r.push(iu(i[o]))}else r=iu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function iu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U1=0,su=new U,an=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=ct,o=Ft,a=Xn,c=bn,l=s.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=$n(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=$u;an.DEFAULT_ANISOTROPY=1;var He=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,S=(p+1)/2,T=(h+f)/4,A=(u+x)/4,w=(m+g)/4;return _>y&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=A/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=w/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new He(0,0,e,t),this.scissorTest=!1,this.viewport=new He(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new an(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends qc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oi=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),fc.subVectors(this.max,Io),Tr.subVectors(e.a,Io),Ar.subVectors(e.b,Io),Er.subVectors(e.c,Io),ls.subVectors(Ar,Tr),hs.subVectors(Er,Ar),Is.subVectors(Tr,Er);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Is.z,Is.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Is.z,0,-Is.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Is.y,Is.x,0];return!ru(t,Tr,Ar,Er,fc)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,Tr,Ar,Er,fc))?!1:(dc.crossVectors(ls,hs),t=[dc.x,dc.y,dc.z],ru(t,Tr,Ar,Er,fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,uc=new Rn,Tr=new U,Ar=new U,Er=new U,ls=new U,hs=new U,Is=new U,Io=new U,fc=new U,dc=new U,Ls=new U;function ru(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var N1=new Rn,Lo=new U,ou=new U,$t=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Lo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(ou)),this.expandByPoint(Lo.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new U,au=new U,pc=new U,us=new U,cu=new U,mc=new U,lu=new U,Vs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){au.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),us.copy(this.origin).sub(au);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=us.dot(this.direction),c=-us.dot(pc),l=us.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(au).addScaledVector(pc,f),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,i,r){cu.subVectors(t,e),mc.subVectors(n,e),lu.crossVectors(cu,mc);let o=this.direction.dot(lu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);let c=a*this.direction.dot(mc.crossVectors(us,mc));if(c<0)return null;let l=a*this.direction.dot(cu.cross(us));if(l<0||c+l>o)return null;let h=-a*us.dot(lu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z1,e,O1)}lookAt(e,t,n){let i=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),fs.crossVectors(n,Vn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),fs.crossVectors(n,Vn)),fs.normalize(),gc.crossVectors(Vn,fs),i[0]=fs.x,i[4]=gc.x,i[8]=Vn.x,i[1]=fs.y,i[5]=gc.y,i[9]=Vn.y,i[2]=fs.z,i[6]=gc.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],_=n[7],y=n[11],S=n[15],T=i[0],A=i[4],w=i[8],b=i[12],v=i[1],E=i[5],R=i[9],C=i[13],L=i[2],I=i[6],D=i[10],O=i[14],z=i[3],ee=i[7],Z=i[11],re=i[15];return r[0]=o*T+a*v+c*L+l*z,r[4]=o*A+a*E+c*I+l*ee,r[8]=o*w+a*R+c*D+l*Z,r[12]=o*b+a*C+c*O+l*re,r[1]=h*T+u*v+f*L+d*z,r[5]=h*A+u*E+f*I+d*ee,r[9]=h*w+u*R+f*D+d*Z,r[13]=h*b+u*C+f*O+d*re,r[2]=m*T+x*v+g*L+p*z,r[6]=m*A+x*E+g*I+p*ee,r[10]=m*w+x*R+g*D+p*Z,r[14]=m*b+x*C+g*O+p*re,r[3]=M*T+_*v+y*L+S*z,r[7]=M*A+_*E+y*I+S*ee,r[11]=M*w+_*R+y*D+S*Z,r[15]=M*b+_*C+y*O+S*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,T=t*M+n*_+i*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=M*A,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*A,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*A,e[4]=_*A,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*A,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*A,e[8]=y*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=S*A,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,_=c*h,y=c*u,S=n.x,T=n.y,A=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+y)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+_)*A,i[9]=(g-M)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Rr.set(i[0],i[1],i[2]).length(),o=Rr.set(i[4],i[5],i[6]).length(),a=Rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ri,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ri,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===ri)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new U,ni=new Ee,z1=new U(0,0,0),O1=new U(1,1,1),fs=new U,gc=new U,Vn=new U,Jd=new Ee,$d=new Rt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B1=0,Qd=new U,Cr=new Rt,Li=new Ee,xc=new U,Do=new U,V1=new U,H1=new Rt,ep=new U(1,0,0),tp=new U(0,1,0),np=new U(0,0,1),ip={type:"added"},G1={type:"removed"},Pr={type:"childadded",child:null},hu={type:"childremoved",child:null},Ct=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Cn,n=new Rt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new rt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xc.copy(e):xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Do,xc,this.up):Li.lookAt(xc,Do,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(Li),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G1),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,V1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,H1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new U,Di=new U,uu=new U,Fi=new U,Ir=new U,Lr=new U,sp=new U,fu=new U,du=new U,pu=new U,mu=new He,gu=new He,xu=new He,Ui=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Di.subVectors(n,t),uu.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Di),c=ii.dot(uu),l=Di.dot(Di),h=Di.dot(uu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Di.subVectors(e,t),ii.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ii.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ir.subVectors(i,n),Lr.subVectors(r,n),fu.subVectors(e,n);let c=Ir.dot(fu),l=Lr.dot(fu);if(c<=0&&l<=0)return t.copy(n);du.subVectors(e,i);let h=Ir.dot(du),u=Lr.dot(du);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ir,o);pu.subVectors(e,r);let d=Ir.dot(pu),m=Lr.dot(pu);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Lr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return sp.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(sp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ir,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},bc={h:0,s:0,l:0};function bu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=uf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bu(o,r,e+1/3),this.g=bu(o,r,e),this.b=bu(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=_m[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return gt.workingToColorSpace(_n.copy(this),e),Math.round(ut(_n.r*255,0,255))*65536+Math.round(ut(_n.g*255,0,255))*256+Math.round(ut(_n.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=dt){gt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(bc);let n=Wo(ds.h,bc.h,t),i=Wo(ds.s,bc.s,t),r=Wo(ds.l,bc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ge;ge.NAMES=_m;var W1=0,Pn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Oi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ft=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=X1();function X1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function q1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ut(s,-65504,65504),Ni.floatView[0]=s;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function j1(s){let e=s>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(s&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var gs=class{static toHalfFloat(e){return q1(e)}static fromHalfFloat(e){return j1(e)}},Zt=new U,vc=new ce,Y1=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var Vi=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},K1=0,Kn=new Ee,vu=new Ct,Dr=new U,Hn=new Rn,Fo=new Rn,fn=new U,lt=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ff(e)?Jo:Vi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Hn.min,Fo.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,Fo.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(Fo.min),Hn.expandByPoint(Fo.max))}Hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),fn.add(Dr)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new U,c[w]=new U;let l=new U,h=new U,u=new U,f=new ce,d=new ce,m=new ce,x=new U,g=new U;function p(w,b,v){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(E),a[w].add(x),a[b].add(x),a[v].add(x),c[w].add(g),c[b].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,b=M.length;w<b;++w){let v=M[w],E=v.start,R=v.count;for(let C=E,L=E+R;C<L;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new U,y=new U,S=new U,T=new U;function A(w){S.fromBufferAttribute(i,w),T.copy(S);let b=a[w];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(T,b);let E=y.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,E)}for(let w=0,b=M.length;w<b;++w){let v=M[w],E=v.start,R=v.count;for(let C=E,L=E+R;C<L;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rp=new Ee,Ds=new Vs,yc=new $t,op=new U,_c=new U,Mc=new U,wc=new U,yu=new U,Sc=new U,ap=new U,Tc=new U,Ge=class extends Ct{constructor(e=new lt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Sc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yu.fromBufferAttribute(u,e),o?Sc.addScaledVector(yu,h):Sc.addScaledVector(yu.sub(t),h))}t.add(Sc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(yc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(yc,op)===null||Ds.origin.distanceToSquared(op)>(e.far-e.near)**2))&&(rp.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(rp),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,S=_;y<S;y+=3){let T=a.getX(y),A=a.getX(y+1),w=a.getX(y+2);i=Ac(this,p,e,n,l,h,u,T,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Ac(this,o,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,S=_;y<S;y+=3){let T=y,A=y+1,w=y+2;i=Ac(this,p,e,n,l,h,u,T,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=g,_=g+1,y=g+2;i=Ac(this,o,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Z1(s,e,t,n,i,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;Tc.copy(a),Tc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Tc);return l<t.near||l>t.far?null:{distance:l,point:Tc.clone(),object:s}}function Ac(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,_c),s.getVertexPosition(c,Mc),s.getVertexPosition(l,wc);let h=Z1(s,e,t,n,_c,Mc,wc,ap);if(h){let u=new U;Ui.getBarycoord(ap,_c,Mc,wc,u),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,c,l,u,new ce)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,c,l,u,new ce)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Ui.getNormal(_c,Mc,wc,f.normal),h.face=f,h.barycoord=u}return h}var Qt=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function m(x,g,p,M,_,y,S,T,A,w,b){let v=y/A,E=S/w,R=y/2,C=S/2,L=T/2,I=A+1,D=w+1,O=0,z=0,ee=new U;for(let Z=0;Z<D;Z++){let re=Z*E-C;for(let ue=0;ue<I;ue++){let le=ue*v-R;ee[x]=le*M,ee[g]=re*_,ee[p]=L,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(ue/A),u.push(1-Z/w),O+=1}}for(let Z=0;Z<w;Z++)for(let re=0;re<A;re++){let ue=f+re+I*Z,le=f+re+I*(Z+1),ve=f+(re+1)+I*(Z+1),Te=f+(re+1)+I*Z;c.push(ue,le,Te),c.push(le,ve,Te),z+=6}a.addGroup(d,z,b),d+=z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=nr(s[t]);for(let i in n)e[i]=n[i]}return e}function J1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function df(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var th={clone:nr,merge:Sn},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=J1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$o=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new U,cp=new ce,lp=new ce,Ot=class extends $o{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,cp,lp),t.subVectors(lp,cp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,kr=1,Yr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(Fr,kr,e,t);i.layers=this.layers,this.add(i);let r=new Ot(Fr,kr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Fr,kr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Fr,kr,e,t);a.layers=this.layers,this.add(a);let c=new Ot(Fr,kr,e,t);c.layers=this.layers,this.add(c);let l=new Ot(Fr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qo=class extends an{constructor(e=[],t=Qs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Qo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qt(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ki});r.uniforms.tEquirect.value=t;let o=new Ge(i,r),a=t.minFilter;return t.minFilter===Ft&&(t.minFilter=ct),new Yr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},at=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new U,pi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,ko=new U,Nr=new U,zr=new U,Or=new ce,Uo=new ce,Mm=new Ee,Ec=new U,No=new U,Rc=new U,hp=new ce,_u=new ce,up=new ce,ta=class extends Ct{constructor(e=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xs(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new pi(n,3,0,!1)),Ur.setAttribute("uv",new pi(n,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Mm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Cc(Ec.set(-.5,-.5,0),zr,o,Nr,i,r),Cc(No.set(.5,-.5,0),zr,o,Nr,i,r),Cc(Rc.set(.5,.5,0),zr,o,Nr,i,r),hp.set(0,0),_u.set(1,0),up.set(1,1);let a=e.ray.intersectTriangle(Ec,No,Rc,!1,ko);if(a===null&&(Cc(No.set(-.5,.5,0),zr,o,Nr,i,r),_u.set(0,1),a=e.ray.intersectTriangle(Ec,Rc,No,!1,ko),a===null))return;let c=e.ray.origin.distanceTo(ko);c<e.near||c>e.far||t.push({distance:c,point:ko.clone(),uv:Ui.getInterpolation(ko,Ec,No,Rc,hp,_u,up,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cc(s,e,t,n,i,r){Or.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Uo.x=r*Or.x-i*Or.y,Uo.y=i*Or.x+r*Or.y):Uo.copy(Or),s.copy(e),s.x+=Uo.x,s.y+=Uo.y,s.applyMatrix4(Mm)}var fp=new U,dp=new He,pp=new He,tx=new U,mp=new Ee,Pc=new U,Mu=new $t,gp=new Ee,wu=new Vs,na=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingBox.expandByPoint(Pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingSphere.expandByPoint(Pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(i),e.ray.intersectsSphere(Mu)!==!1&&(gp.copy(i).invert(),wu.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new He,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dp.fromBufferAttribute(i.attributes.skinIndex,e),pp.fromBufferAttribute(i.attributes.skinWeight,e),fp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=pp.getComponent(r);if(o!==0){let a=dp.getComponent(r);mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tx.copy(fp).applyMatrix4(mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},pn=class extends an{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Jt,h=Jt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new Ee,nx=new Ee,ia=class s{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:nx;xp.multiplyMatrices(a,t[r]),xp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pn(t,e,e,Xn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $r),this.bones.push(o),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},xn=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Ee,bp=new Ee,Ic=[],vp=new Rn,ix=new Ee,zo=new Ge,Oo=new $t,Nt=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),vp.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Oo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Br),bp.multiplyMatrices(n,Br),zo.matrixWorld=bp,zo.raycast(e,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,t.push(c)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(i*this.count),i,this.count,Qn,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new U,sx=new U,rx=new rt,Zn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Su.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Su),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),i=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new $t,ox=new ce(.5,.5),Lc=new U,Qr=class{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],_=r[13],y=r[14],S=r[15];if(i[0].setComponents(l-o,d-h,p-m,S-M).normalize(),i[1].setComponents(l+o,d+h,p+m,S+M).normalize(),i[2].setComponents(l+a,d+u,p+x,S+_).normalize(),i[3].setComponents(l-a,d-u,p-x,S-_).normalize(),n)i[4].setComponents(c,f,g,y).normalize(),i[5].setComponents(l-c,d-f,p-g,S-y).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-y).normalize(),t===ri)i[5].setComponents(l+c,d+f,p+g,S+y).normalize();else if(t===Yo)i[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=ox.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lc.x=i.normal.x>0?e.max.x:e.min.x,Lc.y=i.normal.y>0?e.max.y:e.min.y,Lc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jc=new U,Yc=new U,yp=new Ee,Bo=new Vs,Dc=new $t,Tu=new U,_p=new U,Hs=class extends Ct{constructor(e=new lt,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jc.fromBufferAttribute(t,i-1),Yc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jc.distanceTo(Yc);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(i),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;yp.copy(i).invert(),Bo.copy(e.ray).applyMatrix4(yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),M=h.getX(x+1),_=Fc(this,e,Bo,c,p,M,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Fc(this,e,Bo,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Fc(this,e,Bo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Fc(this,e,Bo,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(jc.fromBufferAttribute(a,i),Yc.fromBufferAttribute(a,r),t.distanceSqToSegment(jc,Yc,Tu,_p)>n)return;Tu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Tu);if(!(l<e.near||l>e.far))return{distance:l,point:_p.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Mp=new U,wp=new U,sa=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mp.fromBufferAttribute(t,i),wp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mp.distanceTo(wp);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ra=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sp=new Ee,Nu=new Vs,kc=new $t,Uc=new U,Gs=class extends Ct{constructor(e=new lt,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(i),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;Sp.copy(i).invert(),Nu.copy(e.ray).applyMatrix4(Sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Uc.fromBufferAttribute(u,g),Tp(Uc,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Uc.fromBufferAttribute(u,m),Tp(Uc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(s,e,t,n,i,r,o){let a=Nu.distanceSqToPoint(s);if(a<t){let c=new U;Nu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yt=class extends an{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends an{constructor(e,t,n=yi,i,r,o,a=Jt,c=Jt,l,h=Wr,u=1){if(h!==Wr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oa=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function M(){let y=new U,S=new U,T=0,A=(t-e)/n;for(let w=0;w<=r;w++){let b=[],v=w/r,E=v*(t-e)+e;for(let R=0;R<=i;R++){let C=R/i,L=C*c+a,I=Math.sin(L),D=Math.cos(L);S.x=E*I,S.y=-v*n+g,S.z=E*D,u.push(S.x,S.y,S.z),y.set(I,A,D).normalize(),f.push(y.x,y.y,y.z),d.push(C,1-v),b.push(m++)}x.push(b)}for(let w=0;w<i;w++)for(let b=0;b<r;b++){let v=x[b][w],E=x[b+1][w],R=x[b+1][w+1],C=x[b][w+1];(e>0||b!==0)&&(h.push(v,E,C),T+=3),(t>0||b!==r-1)&&(h.push(E,R,C),T+=3)}l.addGroup(p,T,0),p+=T}function _(y){let S=m,T=new ce,A=new U,w=0,b=y===!0?e:t,v=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let E=m;for(let R=0;R<=i;R++){let L=R/i*c+a,I=Math.cos(L),D=Math.sin(L);A.x=b*D,A.y=g*v,A.z=b*I,u.push(A.x,A.y,A.z),f.push(0,v,0),T.x=I*.5+.5,T.y=D*.5*v+.5,d.push(T.x,T.y),m++}for(let R=0;R<i;R++){let C=S+R,L=E+R;y===!0?h.push(L,L+1,C):h.push(L+1,L,C),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},aa=class s extends mi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kc=class s extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new U,y=new U,S=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],y),d(t[T+2],S),c(_,y,S,M)}function c(M,_,y,S){let T=S+1,A=[];for(let w=0;w<=T;w++){A[w]=[];let b=M.clone().lerp(y,w/T),v=_.clone().lerp(y,w/T),E=T-w;for(let R=0;R<=E;R++)R===0&&w===T?A[w][R]=b:A[w][R]=b.clone().lerp(v,R/E)}for(let w=0;w<T;w++)for(let b=0;b<2*(T-w)-1;b++){let v=Math.floor(b/2);b%2===0?(f(A[w][v+1]),f(A[w+1][v]),f(A[w][v])):(f(A[w][v+1]),f(A[w+1][v+1]),f(A[w+1][v]))}}function l(M){let _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(M),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let M=new U;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let y=g(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(y,1-S)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],y=o[M+2],S=o[M+4],T=Math.max(_,y,S),A=Math.min(_,y,S);T>.9&&A<.1&&(_<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let M=new U,_=new U,y=new U,S=new U,T=new ce,A=new ce,w=new ce;for(let b=0,v=0;b<r.length;b+=9,v+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),w.set(o[v+4],o[v+5]),S.copy(M).add(_).add(y).divideScalar(3);let E=g(S);x(T,v+0,M,E),x(A,v+2,_,E),x(w,v+4,y,E)}}function x(M,_,y,S){S<0&&M.x===1&&(o[_]=M.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ce:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,c=new Ee;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ut(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},no=class extends Wn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends no{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pf(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Nc=new U,Au=new pf,Eu=new pf,Ru=new pf,bs=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Nc.subVectors(i[0],i[1]).add(i[0]),l=Nc);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Nc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Au.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Eu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ru.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Eu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ru.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Au.calc(c),Eu.calc(c),Ru.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function ax(s,e){let t=1-s;return t*t*e}function cx(s,e){return 2*(1-s)*s*e}function lx(s,e){return s*s*e}function Xo(s,e,t,n){return ax(s,e)+cx(s,t)+lx(s,n)}function hx(s,e){let t=1-s;return t*t*t*e}function ux(s,e){let t=1-s;return 3*t*t*s*e}function fx(s,e){return 3*(1-s)*s*s*e}function dx(s,e){return s*s*s*e}function qo(s,e,t,n,i){return hx(s,e)+ux(s,t)+fx(s,n)+dx(s,i)}var ca=class extends Wn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Wn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y),qo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Wn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y),Xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ap(a,c.x,l.x,h.x,u.x),Ap(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:bs,CubicBezierCurve:ca,CubicBezierCurve3:Jc,EllipseCurve:no,LineCurve:la,LineCurve3:$c,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Qc,SplineCurve:ua}),el=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new zu[i.type]().fromJSON(i))}return this}},fa=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ha(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ca(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new no(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends fa{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fa().fromJSON(i))}return this}};function px(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=wm(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vx(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return da(r,o,t,a,c,l,0),o}function wm(s,e,t,n,i){let r;if(i===Px(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ep(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ep(o/n|0,s[o],s[o+1],r);return r&&so(r,r.next)&&(ma(r),r=r.next),r}function Xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(so(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Sx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?gx(s,n,i,r):mx(s)){e.push(c.i,s.i,l.i),ma(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=xx(Xs(s),e),da(s,e,t,n,i,r,2)):o===2&&bx(s,e,t,n,i,r):da(Xs(s),e,t,n,i,r,1);break}}}function mx(s){let e=s.prev,t=s,n=s.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ho(i,a,r,c,o,l,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ht(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Ou(d,m,e,t,n),M=Ou(x,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ho(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ho(a,h,c,u,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Ho(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ho(a,h,c,u,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!so(n,i)&&Tm(n,t,t.next,i)&&pa(n,i)&&pa(i,n)&&(e.push(n.i,t.i,i.i),ma(t),ma(t.next),t=s=i),t=t.next}while(t!==s);return Xs(t)}function bx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ex(o,a)){let c=Am(o,a);o=Xs(o,o.next),c=Xs(c,c.next),da(o,e,t,n,i,r,0),da(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function vx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=wm(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Ax(l))}i.sort(yx);for(let r=0;r<i.length;r++)t=_x(i[r],t);return t}function yx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _x(s,e){let t=Mx(s,e);if(!t)return e;let n=Am(t,s);return Xs(n,n.next),Xs(t,t.next)}function Mx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(so(s,t))return t;do{if(so(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Sm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);pa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&wx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function wx(s,e){return Ht(s.prev,s,e.prev)<0&&Ht(e.next,s,s.next)<0}function Sx(s,e,t,n){let i=s;do i.z===0&&(i.z=Ou(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tx(i)}function Tx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Ou(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ax(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Sm(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ho(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Sm(s,e,t,n,i,r,o,a)}function Ex(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Rx(s,e)&&(pa(s,e)&&pa(e,s)&&Cx(s,e)&&(Ht(s.prev,s,e.prev)||Ht(s,e.prev,e))||so(s,e)&&Ht(s.prev,s,s.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function so(s,e){return s.x===e.x&&s.y===e.y}function Tm(s,e,t,n){let i=Oc(Ht(s,e,t)),r=Oc(Ht(s,e,n)),o=Oc(Ht(t,n,s)),a=Oc(Ht(t,n,e));return!!(i!==r&&o!==a||i===0&&zc(s,t,e)||r===0&&zc(s,n,e)||o===0&&zc(t,s,n)||a===0&&zc(t,e,n))}function zc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oc(s){return s>0?1:s<0?-1:0}function Rx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function pa(s,e){return Ht(s.prev,s,s.next)<0?Ht(s,e,s.next)>=0&&Ht(s,s.prev,e)>=0:Ht(s,e,s.prev)<0||Ht(s,s.next,e)<0}function Cx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Am(s,e){let t=Bu(s.i,s.x,s.y),n=Bu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ep(s,e,t,n){let i=Bu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Px(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Vu=class{static triangulate(e,t,n=2){return px(e,t,n)}},Us=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rp(e),Cp(n,e);let o=e.length;t.forEach(Rp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Cp(n,t[c]);let a=Vu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Rp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Cp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ga=class s extends lt{constructor(e=new io([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ix,_,y=!1,S,T,A,w;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,S=p.computeFrenetFrames(h,!1),T=new U,A=new U,w=new U),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(l),v=b.shape,E=b.holes;if(!Us.isClockWise(v)){v=v.reverse();for(let B=0,H=E.length;B<H;B++){let V=E[B];Us.isClockWise(V)&&(E[B]=V.reverse())}}function C(B){let V=10000000000000001e-36,Y=B[0];for(let K=1;K<=B.length;K++){let q=K%B.length,ie=B[q],pe=ie.x-Y.x,de=ie.y-Y.y,N=pe*pe+de*de,P=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(Y.x),Math.abs(Y.y)),G=V*P*P;if(N<=G){B.splice(q,1),K--;continue}Y=ie}}C(v),E.forEach(C);let L=E.length,I=v;for(let B=0;B<L;B++){let H=E[B];v=v.concat(H)}function D(B,H,V){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,V)}let O=v.length;function z(B,H,V){let Y,K,q,ie=B.x-H.x,pe=B.y-H.y,de=V.x-B.x,N=V.y-B.y,P=ie*ie+pe*pe,G=ie*N-pe*de;if(Math.abs(G)>Number.EPSILON){let J=Math.sqrt(P),oe=Math.sqrt(de*de+N*N),se=H.x-pe/J,xe=H.y+ie/J,fe=V.x-N/oe,De=V.y+de/oe,Fe=((fe-se)*N-(De-xe)*de)/(ie*N-pe*de);Y=se+ie*Fe-B.x,K=xe+pe*Fe-B.y;let be=Y*Y+K*K;if(be<=2)return new ce(Y,K);q=Math.sqrt(be/2)}else{let J=!1;ie>Number.EPSILON?de>Number.EPSILON&&(J=!0):ie<-Number.EPSILON?de<-Number.EPSILON&&(J=!0):Math.sign(pe)===Math.sign(N)&&(J=!0),J?(Y=-pe,K=ie,q=Math.sqrt(P)):(Y=ie,K=pe,q=Math.sqrt(P/2))}return new ce(Y/q,K/q)}let ee=[];for(let B=0,H=I.length,V=H-1,Y=B+1;B<H;B++,V++,Y++)V===H&&(V=0),Y===H&&(Y=0),ee[B]=z(I[B],I[V],I[Y]);let Z=[],re,ue=ee.concat();for(let B=0,H=L;B<H;B++){let V=E[B];re=[];for(let Y=0,K=V.length,q=K-1,ie=Y+1;Y<K;Y++,q++,ie++)q===K&&(q=0),ie===K&&(ie=0),re[Y]=z(V[Y],V[q],V[ie]);Z.push(re),ue=ue.concat(re)}let le;if(g===0)le=Us.triangulateShape(I,E);else{let B=[],H=[];for(let V=0;V<g;V++){let Y=V/g,K=d*Math.cos(Y*Math.PI/2),q=m*Math.sin(Y*Math.PI/2)+x;for(let ie=0,pe=I.length;ie<pe;ie++){let de=D(I[ie],ee[ie],q);Me(de.x,de.y,-K),Y===0&&B.push(de)}for(let ie=0,pe=L;ie<pe;ie++){let de=E[ie];re=Z[ie];let N=[];for(let P=0,G=de.length;P<G;P++){let J=D(de[P],re[P],q);Me(J.x,J.y,-K),Y===0&&N.push(J)}Y===0&&H.push(N)}}le=Us.triangulateShape(B,H)}let ve=le.length,Te=m+x;for(let B=0;B<O;B++){let H=f?D(v[B],ue[B],Te):v[B];y?(A.copy(S.normals[0]).multiplyScalar(H.x),T.copy(S.binormals[0]).multiplyScalar(H.y),w.copy(_[0]).add(A).add(T),Me(w.x,w.y,w.z)):Me(H.x,H.y,0)}for(let B=1;B<=h;B++)for(let H=0;H<O;H++){let V=f?D(v[H],ue[H],Te):v[H];y?(A.copy(S.normals[B]).multiplyScalar(V.x),T.copy(S.binormals[B]).multiplyScalar(V.y),w.copy(_[B]).add(A).add(T),Me(w.x,w.y,w.z)):Me(V.x,V.y,u/h*B)}for(let B=g-1;B>=0;B--){let H=B/g,V=d*Math.cos(H*Math.PI/2),Y=m*Math.sin(H*Math.PI/2)+x;for(let K=0,q=I.length;K<q;K++){let ie=D(I[K],ee[K],Y);Me(ie.x,ie.y,u+V)}for(let K=0,q=E.length;K<q;K++){let ie=E[K];re=Z[K];for(let pe=0,de=ie.length;pe<de;pe++){let N=D(ie[pe],re[pe],Y);y?Me(N.x,N.y+_[h-1].y,_[h-1].x+V):Me(N.x,N.y,u+V)}}}$(),ae();function $(){let B=i.length/3;if(f){let H=0,V=O*H;for(let Y=0;Y<ve;Y++){let K=le[Y];Se(K[2]+V,K[1]+V,K[0]+V)}H=h+g*2,V=O*H;for(let Y=0;Y<ve;Y++){let K=le[Y];Se(K[0]+V,K[1]+V,K[2]+V)}}else{for(let H=0;H<ve;H++){let V=le[H];Se(V[2],V[1],V[0])}for(let H=0;H<ve;H++){let V=le[H];Se(V[0]+O*h,V[1]+O*h,V[2]+O*h)}}n.addGroup(B,i.length/3-B,0)}function ae(){let B=i.length/3,H=0;ne(I,H),H+=I.length;for(let V=0,Y=E.length;V<Y;V++){let K=E[V];ne(K,H),H+=K.length}n.addGroup(B,i.length/3-B,1)}function ne(B,H){let V=B.length;for(;--V>=0;){let Y=V,K=V-1;K<0&&(K=B.length-1);for(let q=0,ie=h+g*2;q<ie;q++){let pe=O*q,de=O*(q+1),N=H+Y+pe,P=H+K+pe,G=H+K+de,J=H+Y+de;Ne(N,P,G,J)}}}function Me(B,H,V){c.push(B),c.push(H),c.push(V)}function Se(B,H,V){Ye(B),Ye(H),Ye(V);let Y=i.length/3,K=M.generateTopUV(n,i,Y-3,Y-2,Y-1);F(K[0]),F(K[1]),F(K[2])}function Ne(B,H,V,Y){Ye(B),Ye(H),Ye(Y),Ye(H),Ye(V),Ye(Y);let K=i.length/3,q=M.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);F(q[0]),F(q[1]),F(q[3]),F(q[1]),F(q[2]),F(q[3])}function Ye(B){i.push(c[B*3+0]),i.push(c[B*3+1]),i.push(c[B*3+2])}function F(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zu[i.type]().fromJSON(i)),new s(n,e.options)}},Ix={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ce(r,o),new ce(a,c),new ce(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-u),new ce(f,1-m),new ce(x,1-p)]:[new ce(a,1-c),new ce(h,1-u),new ce(d,1-m),new ce(g,1-p)]}};function Lx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xa=class s extends lt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new ce,d=new U,m=new U,x=new U,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=t;M++){let _=n+M*h*i,y=Math.sin(_),S=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*S,o.push(u.x,u.y,u.z),f.x=M/t,f.y=T/(e.length-1),a.push(f.x,f.y);let A=c[3*T+0]*y,w=c[3*T+1],b=c[3*T+0]*S;l.push(A,w,b)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let y=_+M*e.length,S=y,T=y+e.length,A=y+e.length+1,w=y+1;r.push(S,T,w),r.push(A,w,T)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ba=class s extends Kc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tt=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-M,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,y=M+l*(p+1),S=M+1+l*(p+1),T=M+1+l*p;d.push(_,y,T),d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let T=S/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=h[p][M+1],y=h[p][M],S=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(_,y,T),(p!==n-1||c<Math.PI)&&d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xe=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Em(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=e,a=2*t-n;break;case ku:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=e,c=2*n-t;break;case ku:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[l+S]+_*o[c+S]+y*o[u+S];return r}},il=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},sl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bc(t,this.TimeBufferType),this.values=Bc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bc(e.times,Array),values:Bc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Dx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Os;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=zs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};va.prototype.ValueTypeName="color";var gi=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="number";var rl=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Rt.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=zs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],i=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ux(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Fx(c);c=Pp(c,1,h),l=Pp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Em(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new gi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(bi,d+".position",f,"pos",i),n(xi,d+".quaternion",f,"rot",i),n(bi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function kx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return va;case"quaternion":return xi;case"bool":case"boolean":return Wi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ux(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kx(s.type);if(s.times===void 0){let t=[],n=[];Em(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ol=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nh=new ol,ai=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Hu=class extends Error{constructor(e,t){super(e),this.response=t}},qi=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:i});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ki[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let w=h[T];w.onProgress&&w.onProgress(S)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{di.add(`file:${e}`,l);let h=ki[e];delete ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,al=class extends ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Xr("img");function c(){h(),t&&t(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),di.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var _a=class extends ai{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new pn,a=new qi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Jn,o.wrapT=l.wrapT!==void 0?l.wrapT:Jn,o.magFilter=l.magFilter!==void 0?l.magFilter:ct,o.minFilter=l.minFilter!==void 0?l.minFilter:ct,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ft),l.mipmapCount===1&&(o.minFilter=ct),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},js=class extends ai{constructor(e){super(e)}load(e,t,n,i){let r=new an,o=new al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ys=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cu=new Ee,Ip=new U,Lp=new U,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gu=class extends wa{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ks=class extends Ys{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dp=new Ee,Vo=new U,Pu=new U,Wu=class extends wa{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vo),Pu.copy(n.position),Pu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pu),n.updateMatrixWorld(),i.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp,n.coordinateSystem,n.reversedDepth)}},Zs=class extends Ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ji=class extends $o{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends wa{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$s=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Iu=new WeakMap,Sa=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Iu.has(o)===!0)i&&i(Iu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Iu.set(c,l),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mf="\\[\\]\\.:\\/",Nx=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",zx="[^"+mf.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",gf),Bx=/(WCOD+)?/.source.replace("WCOD",zx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),Gx=new RegExp("^"+Ox+Bx+Vx+Hx+"$"),Wx=["material","materials","bones","map"],qu=class{constructor(e,t,n){let i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=qu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K3=new Float32Array(1);var Ta=class extends xs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function xf(s,e,t,n){let i=Xx(n);switch(t){case sf:return s*e;case Qn:return s*e/i.components*i.byteLength;case wl:return s*e/i.components*i.byteLength;case of:return s*e*2/i.components*i.byteLength;case Sl:return s*e*2/i.components*i.byteLength;case rf:return s*e*3/i.components*i.byteLength;case Xn:return s*e*4/i.components*i.byteLength;case Tl:return s*e*4/i.components*i.byteLength;case Ea:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jl:case Yl:case Kl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xx(s){switch(s){case bn:case Qu:return{byteLength:1,components:1};case co:case ef:case tn:return{byteLength:2,components:1};case _l:case Ml:return{byteLength:2,components:4};case yi:case yl:case wn:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jx(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eb=`#ifdef USE_AOMAP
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
#endif`,tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nb=`#ifdef USE_BATCHING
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
#endif`,ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ob=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ab=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xb=`#define PI 3.141592653589793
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
#endif`,vb=`vec3 transformedNormal = objectNormal;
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
#endif`,yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ab=`#ifdef USE_ENVMAP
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
#endif`,Eb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kb=`#ifdef USE_GRADIENTMAP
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
}`,Ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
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
#endif`,Bb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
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
#endif`,qb=`struct PhysicalMaterial {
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
}`,jb=`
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Yx,alphahash_pars_fragment:Kx,alphamap_fragment:Zx,alphamap_pars_fragment:Jx,alphatest_fragment:$x,alphatest_pars_fragment:Qx,aomap_fragment:eb,aomap_pars_fragment:tb,batching_pars_vertex:nb,batching_vertex:ib,begin_vertex:sb,beginnormal_vertex:rb,bsdfs:ob,iridescence_fragment:ab,bumpmap_pars_fragment:cb,clipping_planes_fragment:lb,clipping_planes_pars_fragment:hb,clipping_planes_pars_vertex:ub,clipping_planes_vertex:fb,color_fragment:db,color_pars_fragment:pb,color_pars_vertex:mb,color_vertex:gb,common:xb,cube_uv_reflection_fragment:bb,defaultnormal_vertex:vb,displacementmap_pars_vertex:yb,displacementmap_vertex:_b,emissivemap_fragment:Mb,emissivemap_pars_fragment:wb,colorspace_fragment:Sb,colorspace_pars_fragment:Tb,envmap_fragment:Ab,envmap_common_pars_fragment:Eb,envmap_pars_fragment:Rb,envmap_pars_vertex:Cb,envmap_physical_pars_fragment:Bb,envmap_vertex:Pb,fog_vertex:Ib,fog_pars_vertex:Lb,fog_fragment:Db,fog_pars_fragment:Fb,gradientmap_pars_fragment:kb,lightmap_pars_fragment:Ub,lights_lambert_fragment:Nb,lights_lambert_pars_fragment:zb,lights_pars_begin:Ob,lights_toon_fragment:Vb,lights_toon_pars_fragment:Hb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Wb,lights_physical_fragment:Xb,lights_physical_pars_fragment:qb,lights_fragment_begin:jb,lights_fragment_maps:Yb,lights_fragment_end:Kb,logdepthbuf_fragment:Zb,logdepthbuf_pars_fragment:Jb,logdepthbuf_pars_vertex:$b,logdepthbuf_vertex:Qb,map_fragment:ev,map_pars_fragment:tv,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:cv,morphtarget_pars_vertex:lv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:dv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:bv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:_v,packing:Mv,premultiplied_alpha_fragment:wv,project_vertex:Sv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Fv,skinning_vertex:kv,skinnormal_vertex:Uv,specularmap_fragment:Nv,specularmap_pars_fragment:zv,tonemapping_fragment:Ov,tonemapping_pars_fragment:Bv,transmission_fragment:Vv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:jv,background_frag:Yv,backgroundCube_vert:Kv,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:$v,depth_vert:Qv,depth_frag:ey,distanceRGBA_vert:ty,distanceRGBA_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:cy,meshlambert_vert:ly,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:by,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:_y,points_frag:My,shadow_vert:wy,shadow_frag:Sy,sprite_vert:Ty,sprite_frag:Ay},Ie={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},_i={basic:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Sn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Sn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Sn([Ie.points,Ie.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Sn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Sn([Ie.common,Ie.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Sn([Ie.sprite,Ie.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Sn([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Sn([Ie.lights,Ie.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};_i.physical={uniforms:Sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var ih={r:0,b:0,g:0},ir=new Cn,Ey=new Ee;function Ry(s,e,t,n,i,r,o){let a=new ge(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,S=m(_);S===null?p(a,c):S&&S.isColor&&(p(S,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===Aa)?(h===void 0&&(h=new Ge(new Qt(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:nr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ir.copy(y.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(ir)),h.material.toneMapped=gt.getTransfer(S.colorSpace)!==Et,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ge(new Tt(2,2),new pt({name:"BackgroundMaterial",uniforms:nr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ih,df(s)),n.buffers.color.setClear(ih.r,ih.g,ih.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:M}}function Cy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(v,E,R,C,L){let I=!1,D=u(C,R,E);r!==D&&(r=D,l(r.object)),I=d(v,C,R,L),I&&m(v,C,R,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(v,E,R,C),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,E,R){let C=R.wireframe===!0,L=n[v.id];L===void 0&&(L={},n[v.id]=L);let I=L[E.id];I===void 0&&(I={},L[E.id]=I);let D=I[C];return D===void 0&&(D=f(c()),I[C]=D),D}function f(v){let E=[],R=[],C=[];for(let L=0;L<t;L++)E[L]=0,R[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:v,attributes:{},index:null}}function d(v,E,R,C){let L=r.attributes,I=E.attributes,D=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let Z=L[z],re=I[z];if(re===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),Z===void 0||Z.attribute!==re||re&&Z.data!==re.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function m(v,E,R,C){let L={},I=E.attributes,D=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let Z=I[z];Z===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let re={};re.attribute=Z,Z&&Z.data&&(re.data=Z.data),L[z]=re,D++}r.attributes=L,r.attributesNum=D,r.index=C}function x(){let v=r.newAttributes;for(let E=0,R=v.length;E<R;E++)v[E]=0}function g(v){p(v,0)}function p(v,E){let R=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;R[v]=1,C[v]===0&&(s.enableVertexAttribArray(v),C[v]=1),L[v]!==E&&(s.vertexAttribDivisor(v,E),L[v]=E)}function M(){let v=r.newAttributes,E=r.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==v[R]&&(s.disableVertexAttribArray(R),E[R]=0)}function _(v,E,R,C,L,I,D){D===!0?s.vertexAttribIPointer(v,E,R,L,I):s.vertexAttribPointer(v,E,R,C,L,I)}function y(v,E,R,C){x();let L=C.attributes,I=R.getAttributes(),D=E.defaultAttributeValues;for(let O in I){let z=I[O];if(z.location>=0){let ee=L[O];if(ee===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){let Z=ee.normalized,re=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let le=ue.buffer,ve=ue.type,Te=ue.bytesPerElement,$=ve===s.INT||ve===s.UNSIGNED_INT||ee.gpuType===yl;if(ee.isInterleavedBufferAttribute){let ae=ee.data,ne=ae.stride,Me=ee.offset;if(ae.isInstancedInterleavedBuffer){for(let Se=0;Se<z.locationSize;Se++)p(z.location+Se,ae.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<z.locationSize;Se++)g(z.location+Se);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Se=0;Se<z.locationSize;Se++)_(z.location+Se,re/z.locationSize,ve,Z,ne*Te,(Me+re/z.locationSize*Se)*Te,$)}else{if(ee.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae,ee.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,le);for(let ae=0;ae<z.locationSize;ae++)_(z.location+ae,re/z.locationSize,ve,Z,re*Te,re/z.locationSize*ae*Te,$)}}else if(D!==void 0){let Z=D[O];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(z.location,Z);break;case 3:s.vertexAttrib3fv(z.location,Z);break;case 4:s.vertexAttrib4fv(z.location,Z);break;default:s.vertexAttrib1fv(z.location,Z)}}}}M()}function S(){w();for(let v in n){let E=n[v];for(let R in E){let C=E[R];for(let L in C)h(C[L].object),delete C[L];delete E[R]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let R in E){let C=E[R];for(let L in C)h(C[L].object),delete C[L];delete E[R]}delete n[v.id]}function A(v){for(let E in n){let R=n[E];if(R[v.id]===void 0)continue;let C=R[v.id];for(let L in C)h(C[L].object),delete C[L];delete R[v.id]}}function w(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Py(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Iy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Xn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!w)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function Ly(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Zn,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,_=M*4,y=p.clippingState||null;c.value=y,y=h(m,f,_,d);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Dy(s){let e=new WeakMap;function t(o,a){return a===oo?o.mapping=Qs:a===bl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kr(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var po=4,Rm=[.125,.215,.35,.446,.526,.582],or=20,bf=new ji,Cm=new ge,vf=null,yf=0,_f=0,Mf=!1,rr=(1+Math.sqrt(5))/2,fo=1/rr,Pm=[new U(-rr,fo,0),new U(rr,fo,0),new U(-fo,0,rr),new U(fo,0,rr),new U(0,rr,-fo),new U(0,rr,fo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Fy=new U,oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Fy}=r;vf=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vf,yf,_f),this._renderer.xr.enabled=Mf,e.scissorTest=!1,sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vf=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ct,minFilter:ct,generateMipmaps:!1,type:tn,format:Xn,colorSpace:on,depthBuffer:!1},i=Im(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Im(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ky(r)),this._blurMaterial=Uy(r,e,t)}return i}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,bf)}_sceneToCubeUV(e,t,n,i,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Cm),u.toneMapping=Zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new ft({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Ge(new Qt,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Cm),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;sh(i,y*S,_>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qs||e.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pm[(i-r-1)%Pm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let p=[],M=0;for(let A=0;A<or;++A){let w=A/x,b=Math.exp(-w*w/2);p.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[i],S=3*y*(i>_-po?i-_+po:0),T=4*(this._cubeSize-y);sh(t,S,T,3*y,2*y),c.setRenderTarget(t),c.render(u,bf)}};function ky(s){let e=[],t=[],n=[],i=s,r=s-po+1+Rm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-po?c=Rm[o-s+po-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,w=T>2?0:-1,b=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];M.set(b,x*m*T),_.set(f,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let S=new lt;S.setAttribute("position",new Dt(M,x)),S.setAttribute("uv",new Dt(_,g)),S.setAttribute("faceIndex",new Dt(y,p)),e.push(S),i>po&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Im(s,e,t){let n=new Gt(s,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Uy(s,e,t){let n=new Float32Array(or),i=new U(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Lm(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Dm(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}function Ny(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oo||c===bl,h=c===Qs||c===er;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new oh(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new oh(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Oy(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,y=M.length;_<y;_+=3){let S=M[_+0],T=M[_+1],A=M[_+2];f.push(S,T,T,A,A,S)}}else if(m!==void 0){let M=m.array;x=m.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let S=_+0,T=_+1,A=_+2;f.push(S,T,T,A,A,S)}}else return;let g=new(ff(f)?Jo:Vi)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function By(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hy(s,e,t){let n=new WeakMap,i=new He;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*S*4*u),A=new Ko(T,y,S,u);A.type=wn,A.needsUpdate=!0;let w=_*4;for(let v=0;v<u;v++){let E=g[v],R=p[v],C=M[v],L=y*S*4*v;for(let I=0;I<E.count;I++){let D=I*w;d===!0&&(i.fromBufferAttribute(E,I),T[L+D+0]=i.x,T[L+D+1]=i.y,T[L+D+2]=i.z,T[L+D+3]=0),m===!0&&(i.fromBufferAttribute(R,I),T[L+D+4]=i.x,T[L+D+5]=i.y,T[L+D+6]=i.z,T[L+D+7]=0),x===!0&&(i.fromBufferAttribute(C,I),T[L+D+8]=i.x,T[L+D+9]=i.y,T[L+D+10]=i.z,T[L+D+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ce(y,S)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Gy(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var $m=new an,Fm=new Ws(1,1),Qm=new Ko,eg=new oi,tg=new Qo,km=[],Um=[],Nm=new Float32Array(16),zm=new Float32Array(9),Om=new Float32Array(4);function go(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=km[i];if(r===void 0&&(r=new Float32Array(i),km[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ch(s,e){let t=Um[e];t===void 0&&(t=new Int32Array(e),Um[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Wy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function Yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Om.set(n),s.uniformMatrix2fv(this.addr,!1,Om),ln(t,n)}}function Ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;zm.set(n),s.uniformMatrix3fv(this.addr,!1,zm),ln(t,n)}}function Zy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Nm.set(n),s.uniformMatrix4fv(this.addr,!1,Nm),ln(t,n)}}function Jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function e2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function t2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function n2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function i2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function s2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function r2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fm.compareFunction=lf,r=Fm):r=$m,t.setTexture2D(e||r,i)}function o2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||eg,i)}function a2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tg,i)}function c2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qm,i)}function l2(s){switch(s){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return jy;case 35674:return Yy;case 35675:return Ky;case 35676:return Zy;case 5124:case 35670:return Jy;case 35667:case 35671:return $y;case 35668:case 35672:return Qy;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return c2}}function h2(s,e){s.uniform1fv(this.addr,e)}function u2(s,e){let t=go(e,this.size,2);s.uniform2fv(this.addr,t)}function f2(s,e){let t=go(e,this.size,3);s.uniform3fv(this.addr,t)}function d2(s,e){let t=go(e,this.size,4);s.uniform4fv(this.addr,t)}function p2(s,e){let t=go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function m2(s,e){let t=go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function g2(s,e){let t=go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function x2(s,e){s.uniform1iv(this.addr,e)}function b2(s,e){s.uniform2iv(this.addr,e)}function v2(s,e){s.uniform3iv(this.addr,e)}function y2(s,e){s.uniform4iv(this.addr,e)}function _2(s,e){s.uniform1uiv(this.addr,e)}function M2(s,e){s.uniform2uiv(this.addr,e)}function w2(s,e){s.uniform3uiv(this.addr,e)}function S2(s,e){s.uniform4uiv(this.addr,e)}function T2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||$m,r[o])}function A2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||eg,r[o])}function E2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||tg,r[o])}function R2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Qm,r[o])}function C2(s){switch(s){case 5126:return h2;case 35664:return u2;case 35665:return f2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return x2;case 35667:case 35671:return b2;case 35668:case 35672:return v2;case 35669:case 35673:return y2;case 5125:return _2;case 36294:return M2;case 36295:return w2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return R2}}var Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l2(t.type)}},Tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C2(t.type)}},Af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function Bm(s,e){s.seq.push(e),s.map[e.id]=e}function P2(s,e,t){let n=s.name,i=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),o=wf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Bm(t,l===void 0?new Sf(a,s,e):new Tf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Af(a),Bm(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);P2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Vm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var I2=37297,L2=0;function D2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hm=new rt;function F2(s){gt._getMatrix(Hm,gt.workingColorSpace,s);let e=`mat3( ${Hm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case jo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+D2(s.getShaderSource(e),a)}else return r}function k2(s,e){let t=F2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function U2(s,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="Cineon";break;case xl:t="ACESFilmic";break;case om:t="AgX";break;case am:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new U;function N2(){gt.getLuminanceCoefficients(rh);let s=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function O2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function La(s){return s!==""}function Wm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(s){return s.replace(V2,G2)}var H2=new Map;function G2(s,e){let t=ht[e];if(t===void 0){let n=H2.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ef(t)}var W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qm(s){return s.replace(W2,X2)}function X2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function q2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function j2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function K2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ju:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function Z2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q2(t),l=j2(t),h=Y2(t),u=K2(t),f=Z2(t),d=z2(t),m=O2(r),x=i.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(La).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(La).join(`
`),p.length>0&&(p+=`
`)):(g=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Zi?U2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,k2("linearToOutputTexel",t.outputColorSpace),N2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=Ef(o),o=Wm(o,t),o=Xm(o,t),a=Ef(a),a=Wm(a,t),a=Xm(a,t),o=qm(o),a=qm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+g+o,y=M+p+a,S=Vm(i,i.VERTEX_SHADER,_),T=Vm(i,i.FRAGMENT_SHADER,y);i.attachShader(x,S),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(E){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(S)||"",L=i.getShaderInfoLog(T)||"",I=R.trim(),D=C.trim(),O=L.trim(),z=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,T);else{let Z=Gm(i,S,"vertex"),re=Gm(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+Z+`
`+re)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||O==="")&&(ee=!1);ee&&(E.diagnostics={runnable:z,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:O,prefix:p}})}i.deleteShader(S),i.deleteShader(T),w=new mo(i,x),b=B2(i,x)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,I2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var $2=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cf(e),t.set(e,n)),n}},Cf=class{constructor(e){this.id=$2++,this.code=e,this.usedTimes=0}};function Q2(s,e,t,n,i,r,o){let a=new Zo,c=new Rf,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,v,E,R,C){let L=R.fog,I=C.geometry,D=b.isMeshStandardMaterial?R.environment:null,O=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),z=O&&O.mapping===Aa?O.image.height:null,ee=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,re=Z!==void 0?Z.length:0,ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let le,ve,Te,$;if(ee){let vt=_i[ee];le=vt.vertexShader,ve=vt.fragmentShader}else le=b.vertexShader,ve=b.fragmentShader,c.update(b),Te=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let ae=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),Me=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,Ne=!!b.map,Ye=!!b.matcap,F=!!O,B=!!b.aoMap,H=!!b.lightMap,V=!!b.bumpMap,Y=!!b.normalMap,K=!!b.displacementMap,q=!!b.emissiveMap,ie=!!b.metalnessMap,pe=!!b.roughnessMap,de=b.anisotropy>0,N=b.clearcoat>0,P=b.dispersion>0,G=b.iridescence>0,J=b.sheen>0,oe=b.transmission>0,se=de&&!!b.anisotropyMap,xe=N&&!!b.clearcoatMap,fe=N&&!!b.clearcoatNormalMap,De=N&&!!b.clearcoatRoughnessMap,Fe=G&&!!b.iridescenceMap,be=G&&!!b.iridescenceThicknessMap,Ce=J&&!!b.sheenColorMap,je=J&&!!b.sheenRoughnessMap,Le=!!b.specularMap,Re=!!b.specularColorMap,et=!!b.specularIntensityMap,X=oe&&!!b.transmissionMap,we=oe&&!!b.thicknessMap,Ae=!!b.gradientMap,Oe=!!b.alphaMap,me=b.alphaTest>0,he=!!b.alphaHash,Ve=!!b.extensions,tt=Zi;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(tt=s.toneMapping);let St={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:ve,defines:b.defines,customVertexShaderID:Te,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:Me,instancingColor:Me&&C.instanceColor!==null,instancingMorph:Me&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:on,alphaToCoverage:!!b.alphaToCoverage,map:Ne,matcap:Ye,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:z,aoMap:B,lightMap:H,bumpMap:V,normalMap:Y,displacementMap:f&&K,emissiveMap:q,normalMapObjectSpace:Y&&b.normalMapType===um,normalMapTangentSpace:Y&&b.normalMapType===cf,metalnessMap:ie,roughnessMap:pe,anisotropy:de,anisotropyMap:se,clearcoat:N,clearcoatMap:xe,clearcoatNormalMap:fe,clearcoatRoughnessMap:De,dispersion:P,iridescence:G,iridescenceMap:Fe,iridescenceThicknessMap:be,sheen:J,sheenColorMap:Ce,sheenRoughnessMap:je,specularMap:Le,specularColorMap:Re,specularIntensityMap:et,transmission:oe,transmissionMap:X,thicknessMap:we,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:me,alphaHash:he,combine:b.combine,mapUv:Ne&&x(b.map.channel),aoMapUv:B&&x(b.aoMap.channel),lightMapUv:H&&x(b.lightMap.channel),bumpMapUv:V&&x(b.bumpMap.channel),normalMapUv:Y&&x(b.normalMap.channel),displacementMapUv:K&&x(b.displacementMap.channel),emissiveMapUv:q&&x(b.emissiveMap.channel),metalnessMapUv:ie&&x(b.metalnessMap.channel),roughnessMapUv:pe&&x(b.roughnessMap.channel),anisotropyMapUv:se&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(b.sheenRoughnessMap.channel),specularMapUv:Le&&x(b.specularMap.channel),specularColorMapUv:Re&&x(b.specularColorMap.channel),specularIntensityMapUv:et&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:we&&x(b.thicknessMap.channel),alphaMapUv:Oe&&x(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Y||de),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ne||Oe),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ne&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:q&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xt,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)v.push(E),v.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(v,b),_(v,b),v.push(s.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function _(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=m[b.type],E;if(v){let R=_i[v];E=th.clone(R.uniforms)}else E=b.uniforms;return E}function S(b,v){let E;for(let R=0,C=h.length;R<C;R++){let L=h[R];if(L.cacheKey===v){E=L,++E.usedTimes;break}}return E===void 0&&(E=new J2(s,v,b,r),h.push(E)),E}function T(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:w}}function e_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function t_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Km(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||t_),n.length>1&&n.sort(f||Ym),i.length>1&&i.sort(f||Ym)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function n_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Km,s.set(n,[o])):i>=r.length?(o=new Km,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function i_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ge};break;case"SpotLight":t={position:new U,direction:new U,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function s_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var r_=0;function o_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function a_(s){let e=new i_,t=s_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Ee,o=new Ee;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,_=0,y=0,S=0,T=0,A=0;l.sort(o_);for(let b=0,v=l.length;b<v;b++){let E=l[b],R=E.color,C=E.intensity,L=E.distance,I=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*C,u+=R.g*C,f+=R.b*C;else if(E.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(E.sh.coefficients[D],C);A++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=D,d++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(R).multiplyScalar(C),D.distance=L,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[x]=D;let O=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=I,y++}x++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(R).multiplyScalar(C),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=D,g++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=D,m++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(C),D.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=D,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==_||w.numSpotShadows!==y||w.numSpotMaps!==S||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=_,w.numSpotShadows=y,w.numSpotMaps=S,w.numLightProbes=A,n.version=r_++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Zm(s){let e=new a_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function c_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Zm(s),e.set(i,[a])):r>=o.length?(a=new Zm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`;function u_(s,e,t){let n=new Qr,i=new ce,r=new ce,o=new He,a=new ro({depthPacking:eh}),c=new tl,l={},h=t.maxTextureSize,u={[Gn]:en,[en]:Gn,[xt]:xt},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:l_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let p=this.type;this.render=function(T,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),v=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Ki),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==vi&&this.type===vi,L=p===vi&&this.type!==vi;for(let I=0,D=T.length;I<D;I++){let O=T[I],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ee=z.getFrameExtents();if(i.multiply(ee),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,z.mapSize.y=r.y)),z.map===null||C===!0||L===!0){let re=this.type!==vi?{minFilter:Jt,magFilter:Jt}:{};z.map!==null&&z.map.dispose(),z.map=new Gt(i.x,i.y,re),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let Z=z.getViewportCount();for(let re=0;re<Z;re++){let ue=z.getViewport(re);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(o),z.updateMatrices(O,re),n=z.getFrustum(),y(A,w,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&M(z,w),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,v,E)};function M(T,A){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gt(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,w,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,w,d,x,null)}function _(T,A,w,b){let v=null,E=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)v=E;else if(v=w.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=v.uuid,C=A.uuid,L=l[R];L===void 0&&(L={},l[R]=L);let I=L[C];I===void 0&&(I=v.clone(),L[C]=I,A.addEventListener("dispose",S)),v=I}if(v.visible=A.visible,v.wireframe=A.wireframe,b===vi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let R=s.properties.get(v);R.light=w}return v}function y(T,A,w,b,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===vi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let C=e.update(T),L=T.material;if(Array.isArray(L)){let I=C.groups;for(let D=0,O=I.length;D<O;D++){let z=I[D],ee=L[z.materialIndex];if(ee&&ee.visible){let Z=_(T,ee,b,v);T.onBeforeShadow(s,T,A,w,C,Z,z),s.renderBufferDirect(w,null,C,Z,T,z),T.onAfterShadow(s,T,A,w,C,Z,z)}}}else if(L.visible){let I=_(T,L,b,v);T.onBeforeShadow(s,T,A,w,C,I,null),s.renderBufferDirect(w,null,C,I,T,null),T.onAfterShadow(s,T,A,w,C,I,null)}}let R=T.children;for(let C=0,L=R.length;C<L;C++)y(R[C],A,w,b,v)}function S(T){T.target.removeEventListener("dispose",S);for(let w in l){let b=l[w],v=T.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var f_={[hl]:ul,[fl]:ml,[dl]:gl,[Ns]:pl,[ul]:hl,[ml]:fl,[gl]:dl,[pl]:Ns};function d_(s,e){function t(){let X=!1,we=new He,Ae=null,Oe=new He(0,0,0,0);return{setMask:function(me){Ae!==me&&!X&&(s.colorMask(me,me,me,me),Ae=me)},setLocked:function(me){X=me},setClear:function(me,he,Ve,tt,St){St===!0&&(me*=tt,he*=tt,Ve*=tt),we.set(me,he,Ve,tt),Oe.equals(we)===!1&&(s.clearColor(me,he,Ve,tt),Oe.copy(we))},reset:function(){X=!1,Ae=null,Oe.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,Ae=null,Oe=null,me=null;return{setReversed:function(he){if(we!==he){let Ve=e.get("EXT_clip_control");he?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),we=he;let tt=me;me=null,this.setClear(tt)}},getReversed:function(){return we},setTest:function(he){he?ae(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(he){Ae!==he&&!X&&(s.depthMask(he),Ae=he)},setFunc:function(he){if(we&&(he=f_[he]),Oe!==he){switch(he){case hl:s.depthFunc(s.NEVER);break;case ul:s.depthFunc(s.ALWAYS);break;case fl:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case dl:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=he}},setLocked:function(he){X=he},setClear:function(he){me!==he&&(we&&(he=1-he),s.clearDepth(he),me=he)},reset:function(){X=!1,Ae=null,Oe=null,me=null,we=!1}}}function i(){let X=!1,we=null,Ae=null,Oe=null,me=null,he=null,Ve=null,tt=null,St=null;return{setTest:function(vt){X||(vt?ae(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(vt){we!==vt&&!X&&(s.stencilMask(vt),we=vt)},setFunc:function(vt,qn,jt){(Ae!==vt||Oe!==qn||me!==jt)&&(s.stencilFunc(vt,qn,jt),Ae=vt,Oe=qn,me=jt)},setOp:function(vt,qn,jt){(he!==vt||Ve!==qn||tt!==jt)&&(s.stencilOp(vt,qn,jt),he=vt,Ve=qn,tt=jt)},setLocked:function(vt){X=vt},setClear:function(vt){St!==vt&&(s.clearStencil(vt),St=vt)},reset:function(){X=!1,we=null,Ae=null,Oe=null,me=null,he=null,Ve=null,tt=null,St=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,y=null,S=null,T=null,A=new ge(0,0,0),w=0,b=!1,v=null,E=null,R=null,C=null,L=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=O>=2);let ee=null,Z={},re=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),le=new He().fromArray(re),ve=new He().fromArray(ue);function Te(X,we,Ae,Oe){let me=new Uint8Array(4),he=s.createTexture();s.bindTexture(X,he),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<Ae;Ve++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(we+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return he}let $={};$[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Ns),V(!1),Y(ju),ae(s.CULL_FACE),B(Ki);function ae(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function ne(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function Me(X,we){return u[X]!==we?(s.bindFramebuffer(X,we),u[X]=we,X===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=we),X===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=we),!0):!1}function Se(X,we){let Ae=d,Oe=!1;if(X){Ae=f.get(we),Ae===void 0&&(Ae=[],f.set(we,Ae));let me=X.textures;if(Ae.length!==me.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ve=me.length;he<Ve;he++)Ae[he]=s.COLOR_ATTACHMENT0+he;Ae.length=me.length,Oe=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(Ae)}function Ne(X){return m!==X?(s.useProgram(X),m=X,!0):!1}let Ye={[ms]:s.FUNC_ADD,[Np]:s.FUNC_SUBTRACT,[zp]:s.FUNC_REVERSE_SUBTRACT};Ye[Op]=s.MIN,Ye[Bp]=s.MAX;let F={[Vp]:s.ZERO,[Hp]:s.ONE,[Gp]:s.SRC_COLOR,[Hc]:s.SRC_ALPHA,[Kp]:s.SRC_ALPHA_SATURATE,[jp]:s.DST_COLOR,[Xp]:s.DST_ALPHA,[Wp]:s.ONE_MINUS_SRC_COLOR,[Gc]:s.ONE_MINUS_SRC_ALPHA,[Yp]:s.ONE_MINUS_DST_COLOR,[qp]:s.ONE_MINUS_DST_ALPHA,[Zp]:s.CONSTANT_COLOR,[Jp]:s.ONE_MINUS_CONSTANT_COLOR,[$p]:s.CONSTANT_ALPHA,[Qp]:s.ONE_MINUS_CONSTANT_ALPHA};function B(X,we,Ae,Oe,me,he,Ve,tt,St,vt){if(X===Ki){x===!0&&(ne(s.BLEND),x=!1);return}if(x===!1&&(ae(s.BLEND),x=!0),X!==Up){if(X!==g||vt!==b){if((p!==ms||y!==ms)&&(s.blendEquation(s.FUNC_ADD),p=ms,y=ms),vt)switch(X){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case Ku:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,_=null,S=null,T=null,A.set(0,0,0),w=0,g=X,b=vt}return}me=me||we,he=he||Ae,Ve=Ve||Oe,(we!==p||me!==y)&&(s.blendEquationSeparate(Ye[we],Ye[me]),p=we,y=me),(Ae!==M||Oe!==_||he!==S||Ve!==T)&&(s.blendFuncSeparate(F[Ae],F[Oe],F[he],F[Ve]),M=Ae,_=Oe,S=he,T=Ve),(tt.equals(A)===!1||St!==w)&&(s.blendColor(tt.r,tt.g,tt.b,St),A.copy(tt),w=St),g=X,b=!1}function H(X,we){X.side===xt?ne(s.CULL_FACE):ae(s.CULL_FACE);let Ae=X.side===en;we&&(Ae=!Ae),V(Ae),X.blending===Oi&&X.transparent===!1?B(Ki):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Oe=X.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),q(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(X){v!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),v=X)}function Y(X){X!==Fp?(ae(s.CULL_FACE),X!==E&&(X===ju?s.cullFace(s.BACK):X===kp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),E=X}function K(X){X!==R&&(D&&s.lineWidth(X),R=X)}function q(X,we,Ae){X?(ae(s.POLYGON_OFFSET_FILL),(C!==we||L!==Ae)&&(s.polygonOffset(we,Ae),C=we,L=Ae)):ne(s.POLYGON_OFFSET_FILL)}function ie(X){X?ae(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function pe(X){X===void 0&&(X=s.TEXTURE0+I-1),ee!==X&&(s.activeTexture(X),ee=X)}function de(X,we,Ae){Ae===void 0&&(ee===null?Ae=s.TEXTURE0+I-1:Ae=ee);let Oe=Z[Ae];Oe===void 0&&(Oe={type:void 0,texture:void 0},Z[Ae]=Oe),(Oe.type!==X||Oe.texture!==we)&&(ee!==Ae&&(s.activeTexture(Ae),ee=Ae),s.bindTexture(X,we||$[X]),Oe.type=X,Oe.texture=we)}function N(){let X=Z[ee];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function P(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(X){le.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),le.copy(X))}function je(X){ve.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),ve.copy(X))}function Le(X,we){let Ae=l.get(we);Ae===void 0&&(Ae=new WeakMap,l.set(we,Ae));let Oe=Ae.get(X);Oe===void 0&&(Oe=s.getUniformBlockIndex(we,X.name),Ae.set(X,Oe))}function Re(X,we){let Oe=l.get(we).get(X);c.get(we)!==Oe&&(s.uniformBlockBinding(we,Oe,X.__bindingPointIndex),c.set(we,Oe))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,Z={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,y=null,S=null,T=null,A=new ge(0,0,0),w=0,b=!1,v=null,E=null,R=null,C=null,L=null,le.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ne,bindFramebuffer:Me,drawBuffers:Se,useProgram:Ne,setBlending:B,setMaterial:H,setFlipSided:V,setCullFace:Y,setLineWidth:K,setPolygonOffset:q,setScissorTest:ie,activeTexture:pe,bindTexture:de,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:G,texImage2D:Fe,texImage3D:be,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:fe,texStorage3D:De,texSubImage2D:J,texSubImage3D:oe,compressedTexSubImage2D:se,compressedTexSubImage3D:xe,scissor:Ce,viewport:je,reset:et}}function p_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,P){return d?new OffscreenCanvas(N,P):Xr("canvas")}function x(N,P,G){let J=1,oe=de(N);if((oe.width>G||oe.height>G)&&(J=G/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let se=Math.floor(J*oe.width),xe=Math.floor(J*oe.height);u===void 0&&(u=m(se,xe));let fe=P?m(se,xe):u;return fe.width=se,fe.height=xe,fe.getContext("2d").drawImage(N,0,0,se,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+se+"x"+xe+")."),fe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,P,G,J,oe=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=P;if(P===s.RED&&(G===s.FLOAT&&(se=s.R32F),G===s.HALF_FLOAT&&(se=s.R16F),G===s.UNSIGNED_BYTE&&(se=s.R8)),P===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(se=s.R8UI),G===s.UNSIGNED_SHORT&&(se=s.R16UI),G===s.UNSIGNED_INT&&(se=s.R32UI),G===s.BYTE&&(se=s.R8I),G===s.SHORT&&(se=s.R16I),G===s.INT&&(se=s.R32I)),P===s.RG&&(G===s.FLOAT&&(se=s.RG32F),G===s.HALF_FLOAT&&(se=s.RG16F),G===s.UNSIGNED_BYTE&&(se=s.RG8)),P===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(se=s.RG8UI),G===s.UNSIGNED_SHORT&&(se=s.RG16UI),G===s.UNSIGNED_INT&&(se=s.RG32UI),G===s.BYTE&&(se=s.RG8I),G===s.SHORT&&(se=s.RG16I),G===s.INT&&(se=s.RG32I)),P===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(se=s.RGB8UI),G===s.UNSIGNED_SHORT&&(se=s.RGB16UI),G===s.UNSIGNED_INT&&(se=s.RGB32UI),G===s.BYTE&&(se=s.RGB8I),G===s.SHORT&&(se=s.RGB16I),G===s.INT&&(se=s.RGB32I)),P===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),G===s.UNSIGNED_INT&&(se=s.RGBA32UI),G===s.BYTE&&(se=s.RGBA8I),G===s.SHORT&&(se=s.RGBA16I),G===s.INT&&(se=s.RGBA32I)),P===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),P===s.RGBA){let xe=oe?jo:gt.getTransfer(J);G===s.FLOAT&&(se=s.RGBA32F),G===s.HALF_FLOAT&&(se=s.RGBA16F),G===s.UNSIGNED_BYTE&&(se=xe===Et?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(N,P){let G;return N?P===null||P===yi||P===lo?G=s.DEPTH24_STENCIL8:P===wn?G=s.DEPTH32F_STENCIL8:P===co&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===yi||P===lo?G=s.DEPTH_COMPONENT24:P===wn?G=s.DEPTH_COMPONENT32F:P===co&&(G=s.DEPTH_COMPONENT16),G}function S(N,P){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Jt&&N.minFilter!==ct?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function T(N){let P=N.target;P.removeEventListener("dispose",T),w(P),P.isVideoTexture&&h.delete(P)}function A(N){let P=N.target;P.removeEventListener("dispose",A),v(P)}function w(N){let P=n.get(N);if(P.__webglInit===void 0)return;let G=N.source,J=f.get(G);if(J){let oe=J[P.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(N),Object.keys(J).length===0&&f.delete(G)}n.remove(N)}function b(N){let P=n.get(N);s.deleteTexture(P.__webglTexture);let G=N.source,J=f.get(G);delete J[P.__cacheKey],o.memory.textures--}function v(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(P.__webglFramebuffer[J]))for(let oe=0;oe<P.__webglFramebuffer[J].length;oe++)s.deleteFramebuffer(P.__webglFramebuffer[J][oe]);else s.deleteFramebuffer(P.__webglFramebuffer[J]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[J])}else{if(Array.isArray(P.__webglFramebuffer))for(let J=0;J<P.__webglFramebuffer.length;J++)s.deleteFramebuffer(P.__webglFramebuffer[J]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let J=0;J<P.__webglColorRenderbuffer.length;J++)P.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[J]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let G=N.textures;for(let J=0,oe=G.length;J<oe;J++){let se=n.get(G[J]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(N)}let E=0;function R(){E=0}function C(){let N=E;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),E+=1,N}function L(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function I(N,P){let G=n.get(N);if(N.isVideoTexture&&ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,N,P);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+P)}function D(N,P){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){$(G,N,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+P)}function O(N,P){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){$(G,N,P);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+P)}function z(N,P){let G=n.get(N);if(N.version>0&&G.__version!==N.version){ae(G,N,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+P)}let ee={[dn]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Gr]:s.MIRRORED_REPEAT},Z={[Jt]:s.NEAREST,[vl]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[ct]:s.LINEAR,[ao]:s.LINEAR_MIPMAP_NEAREST,[Ft]:s.LINEAR_MIPMAP_LINEAR},re={[fm]:s.NEVER,[bm]:s.ALWAYS,[dm]:s.LESS,[lf]:s.LEQUAL,[pm]:s.EQUAL,[xm]:s.GEQUAL,[mm]:s.GREATER,[gm]:s.NOTEQUAL};function ue(N,P){if(P.type===wn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===ct||P.magFilter===ao||P.magFilter===tr||P.magFilter===Ft||P.minFilter===ct||P.minFilter===ao||P.minFilter===tr||P.minFilter===Ft)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ee[P.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ee[P.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ee[P.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Z[P.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Z[P.minFilter]),P.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,re[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Jt||P.minFilter!==tr&&P.minFilter!==Ft||P.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function le(N,P){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",T));let J=P.source,oe=f.get(J);oe===void 0&&(oe={},f.set(J,oe));let se=L(P);if(se!==N.__cacheKey){oe[se]===void 0&&(oe[se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[se].usedTimes++;let xe=oe[N.__cacheKey];xe!==void 0&&(oe[N.__cacheKey].usedTimes--,xe.usedTimes===0&&b(P)),N.__cacheKey=se,N.__webglTexture=oe[se].texture}return G}function ve(N,P,G){return Math.floor(Math.floor(N/G)/P)}function Te(N,P,G,J){let se=N.updateRanges;if(se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,G,J,P.data);else{se.sort((be,Ce)=>be.start-Ce.start);let xe=0;for(let be=1;be<se.length;be++){let Ce=se[xe],je=se[be],Le=Ce.start+Ce.count,Re=ve(je.start,P.width,4),et=ve(Ce.start,P.width,4);je.start<=Le+1&&Re===et&&ve(je.start+je.count-1,P.width,4)===Re?Ce.count=Math.max(Ce.count,je.start+je.count-Ce.start):(++xe,se[xe]=je)}se.length=xe+1;let fe=s.getParameter(s.UNPACK_ROW_LENGTH),De=s.getParameter(s.UNPACK_SKIP_PIXELS),Fe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let be=0,Ce=se.length;be<Ce;be++){let je=se[be],Le=Math.floor(je.start/4),Re=Math.ceil(je.count/4),et=Le%P.width,X=Math.floor(Le/P.width),we=Re,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,et,X,we,Ae,G,J,P.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,fe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function $(N,P,G){let J=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(J=s.TEXTURE_3D);let oe=le(N,P),se=P.source;t.bindTexture(J,N.__webglTexture,s.TEXTURE0+G);let xe=n.get(se);if(se.version!==xe.__version||oe===!0){t.activeTexture(s.TEXTURE0+G);let fe=gt.getPrimaries(gt.workingColorSpace),De=P.colorSpace===Ji?null:gt.getPrimaries(P.colorSpace),Fe=P.colorSpace===Ji||fe===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let be=x(P.image,!1,i.maxTextureSize);be=pe(P,be);let Ce=r.convert(P.format,P.colorSpace),je=r.convert(P.type),Le=_(P.internalFormat,Ce,je,P.colorSpace,P.isVideoTexture);ue(J,P);let Re,et=P.mipmaps,X=P.isVideoTexture!==!0,we=xe.__version===void 0||oe===!0,Ae=se.dataReady,Oe=S(P,be);if(P.isDepthTexture)Le=y(P.format===ho,P.type),we&&(X?t.texStorage2D(s.TEXTURE_2D,1,Le,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,Le,be.width,be.height,0,Ce,je,null));else if(P.isDataTexture)if(et.length>0){X&&we&&t.texStorage2D(s.TEXTURE_2D,Oe,Le,et[0].width,et[0].height);for(let me=0,he=et.length;me<he;me++)Re=et[me],X?Ae&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,Ce,je,Re.data):t.texImage2D(s.TEXTURE_2D,me,Le,Re.width,Re.height,0,Ce,je,Re.data);P.generateMipmaps=!1}else X?(we&&t.texStorage2D(s.TEXTURE_2D,Oe,Le,be.width,be.height),Ae&&Te(P,be,Ce,je)):t.texImage2D(s.TEXTURE_2D,0,Le,be.width,be.height,0,Ce,je,be.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){X&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Le,et[0].width,et[0].height,be.depth);for(let me=0,he=et.length;me<he;me++)if(Re=et[me],P.format!==Xn)if(Ce!==null)if(X){if(Ae)if(P.layerUpdates.size>0){let Ve=xf(Re.width,Re.height,P.format,P.type);for(let tt of P.layerUpdates){let St=Re.data.subarray(tt*Ve/Re.data.BYTES_PER_ELEMENT,(tt+1)*Ve/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,tt,Re.width,Re.height,1,Ce,St)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,be.depth,Ce,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,Le,Re.width,Re.height,be.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,be.depth,Ce,je,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,Le,Re.width,Re.height,be.depth,0,Ce,je,Re.data)}else{X&&we&&t.texStorage2D(s.TEXTURE_2D,Oe,Le,et[0].width,et[0].height);for(let me=0,he=et.length;me<he;me++)Re=et[me],P.format!==Xn?Ce!==null?X?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,me,Le,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ae&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Re.width,Re.height,Ce,je,Re.data):t.texImage2D(s.TEXTURE_2D,me,Le,Re.width,Re.height,0,Ce,je,Re.data)}else if(P.isDataArrayTexture)if(X){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Le,be.width,be.height,be.depth),Ae)if(P.layerUpdates.size>0){let me=xf(be.width,be.height,P.format,P.type);for(let he of P.layerUpdates){let Ve=be.data.subarray(he*me/be.data.BYTES_PER_ELEMENT,(he+1)*me/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,be.width,be.height,1,Ce,je,Ve)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ce,je,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,be.width,be.height,be.depth,0,Ce,je,be.data);else if(P.isData3DTexture)X?(we&&t.texStorage3D(s.TEXTURE_3D,Oe,Le,be.width,be.height,be.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ce,je,be.data)):t.texImage3D(s.TEXTURE_3D,0,Le,be.width,be.height,be.depth,0,Ce,je,be.data);else if(P.isFramebufferTexture){if(we)if(X)t.texStorage2D(s.TEXTURE_2D,Oe,Le,be.width,be.height);else{let me=be.width,he=be.height;for(let Ve=0;Ve<Oe;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,Le,me,he,0,Ce,je,null),me>>=1,he>>=1}}else if(et.length>0){if(X&&we){let me=de(et[0]);t.texStorage2D(s.TEXTURE_2D,Oe,Le,me.width,me.height)}for(let me=0,he=et.length;me<he;me++)Re=et[me],X?Ae&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ce,je,Re):t.texImage2D(s.TEXTURE_2D,me,Le,Ce,je,Re);P.generateMipmaps=!1}else if(X){if(we){let me=de(be);t.texStorage2D(s.TEXTURE_2D,Oe,Le,me.width,me.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,je,be)}else t.texImage2D(s.TEXTURE_2D,0,Le,Ce,je,be);g(P)&&p(J),xe.__version=se.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ae(N,P,G){if(P.image.length!==6)return;let J=le(N,P),oe=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+G);let se=n.get(oe);if(oe.version!==se.__version||J===!0){t.activeTexture(s.TEXTURE0+G);let xe=gt.getPrimaries(gt.workingColorSpace),fe=P.colorSpace===Ji?null:gt.getPrimaries(P.colorSpace),De=P.colorSpace===Ji||xe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Fe=P.isCompressedTexture||P.image[0].isCompressedTexture,be=P.image[0]&&P.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!Fe&&!be?Ce[he]=x(P.image[he],!0,i.maxCubemapSize):Ce[he]=be?P.image[he].image:P.image[he],Ce[he]=pe(P,Ce[he]);let je=Ce[0],Le=r.convert(P.format,P.colorSpace),Re=r.convert(P.type),et=_(P.internalFormat,Le,Re,P.colorSpace),X=P.isVideoTexture!==!0,we=se.__version===void 0||J===!0,Ae=oe.dataReady,Oe=S(P,je);ue(s.TEXTURE_CUBE_MAP,P);let me;if(Fe){X&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,et,je.width,je.height);for(let he=0;he<6;he++){me=Ce[he].mipmaps;for(let Ve=0;Ve<me.length;Ve++){let tt=me[Ve];P.format!==Xn?Le!==null?X?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,tt.width,tt.height,Le,tt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,et,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,0,0,tt.width,tt.height,Le,Re,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve,et,tt.width,tt.height,0,Le,Re,tt.data)}}}else{if(me=P.mipmaps,X&&we){me.length>0&&Oe++;let he=de(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,et,he.width,he.height)}for(let he=0;he<6;he++)if(be){X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,Le,Re,Ce[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Ce[he].width,Ce[he].height,0,Le,Re,Ce[he].data);for(let Ve=0;Ve<me.length;Ve++){let St=me[Ve].image[he].image;X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,St.width,St.height,Le,Re,St.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,et,St.width,St.height,0,Le,Re,St.data)}}else{X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Le,Re,Ce[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Le,Re,Ce[he]);for(let Ve=0;Ve<me.length;Ve++){let tt=me[Ve];X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,0,0,Le,Re,tt.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ve+1,et,Le,Re,tt.image[he])}}}g(P)&&p(s.TEXTURE_CUBE_MAP),se.__version=oe.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ne(N,P,G,J,oe,se){let xe=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),De=_(G.internalFormat,xe,fe,G.colorSpace),Fe=n.get(P),be=n.get(G);if(be.__renderTarget=P,!Fe.__hasExternalTextures){let Ce=Math.max(1,P.width>>se),je=Math.max(1,P.height>>se);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,De,Ce,je,P.depth,0,xe,fe,null):t.texImage2D(oe,se,De,Ce,je,0,xe,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),q(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,oe,be.__webglTexture,0,K(P)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,oe,be.__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(N,P,G){if(s.bindRenderbuffer(s.RENDERBUFFER,N),P.depthBuffer){let J=P.depthTexture,oe=J&&J.isDepthTexture?J.type:null,se=y(P.stencilBuffer,oe),xe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=K(P);q(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,se,P.width,P.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,se,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,se,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,N)}else{let J=P.textures;for(let oe=0;oe<J.length;oe++){let se=J[oe],xe=r.convert(se.format,se.colorSpace),fe=r.convert(se.type),De=_(se.internalFormat,xe,fe,se.colorSpace),Fe=K(P);G&&q(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,De,P.width,P.height):q(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,De,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,De,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(P.depthTexture);J.__renderTarget=P,(!J.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);let oe=J.__webglTexture,se=K(P);if(P.depthTexture.format===Wr)q(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(P.depthTexture.format===ho)q(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ne(N){let P=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),J){let oe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),P.__depthDisposeCallback=oe}P.__boundDepthTexture=J}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=N.texture.mipmaps;J&&J.length>0?Se(P.__webglFramebuffer[0],N):Se(P.__webglFramebuffer,N)}else if(G){P.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[J]),P.__webglDepthbuffer[J]===void 0)P.__webglDepthbuffer[J]=s.createRenderbuffer(),Me(P.__webglDepthbuffer[J],N,!1);else{let oe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=P.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,se)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),Me(P.__webglDepthbuffer,N,!1);else{let oe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,se)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(N,P,G){let J=n.get(N);P!==void 0&&ne(J.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ne(N)}function F(N){let P=N.texture,G=n.get(N),J=n.get(P);N.addEventListener("dispose",A);let oe=N.textures,se=N.isWebGLCubeRenderTarget===!0,xe=oe.length>1;if(xe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=P.version,o.memory.textures++),se){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(P.mipmaps&&P.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let De=0;De<P.mipmaps.length;De++)G.__webglFramebuffer[fe][De]=s.createFramebuffer()}else G.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<P.mipmaps.length;fe++)G.__webglFramebuffer[fe]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xe)for(let fe=0,De=oe.length;fe<De;fe++){let Fe=n.get(oe[fe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&q(N)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<oe.length;fe++){let De=oe[fe];G.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let Fe=r.convert(De.format,De.colorSpace),be=r.convert(De.type),Ce=_(De.internalFormat,Fe,be,De.colorSpace,N.isXRRenderTarget===!0),je=K(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Ce,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Me(G.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(se){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ue(s.TEXTURE_CUBE_MAP,P);for(let fe=0;fe<6;fe++)if(P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ne(G.__webglFramebuffer[fe][De],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De);else ne(G.__webglFramebuffer[fe],N,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(P)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let fe=0,De=oe.length;fe<De;fe++){let Fe=oe[fe],be=n.get(Fe),Ce=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ce=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ce,be.__webglTexture),ue(Ce,Fe),ne(G.__webglFramebuffer,N,Fe,s.COLOR_ATTACHMENT0+fe,Ce,0),g(Fe)&&p(Ce)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),ue(fe,P),P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ne(G.__webglFramebuffer[De],N,P,s.COLOR_ATTACHMENT0,fe,De);else ne(G.__webglFramebuffer,N,P,s.COLOR_ATTACHMENT0,fe,0);g(P)&&p(fe),t.unbindTexture()}N.depthBuffer&&Ne(N)}function B(N){let P=N.textures;for(let G=0,J=P.length;G<J;G++){let oe=P[G];if(g(oe)){let se=M(N),xe=n.get(oe).__webglTexture;t.bindTexture(se,xe),p(se),t.unbindTexture()}}}let H=[],V=[];function Y(N){if(N.samples>0){if(q(N)===!1){let P=N.textures,G=N.width,J=N.height,oe=s.COLOR_BUFFER_BIT,se=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(N),fe=P.length>1;if(fe)for(let Fe=0;Fe<P.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let De=N.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Fe=0;Fe<P.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let be=n.get(P[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,be,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,oe,s.NEAREST),c===!0&&(H.length=0,V.length=0,H.push(s.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(H.push(se),V.push(se),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Fe=0;Fe<P.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Fe]);let be=n.get(P[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function K(N){return Math.min(i.maxSamples,N.samples)}function q(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ie(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function pe(N,P){let G=N.colorSpace,J=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==on&&G!==Ji&&(gt.getTransfer(G)===Et?(J!==Xn||oe!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),P}function de(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Ye,this.setupRenderTarget=F,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=q}function m_(s,e){function t(n,i=Ji){let r,o=gt.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===_l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return s.BYTE;if(n===ef)return s.SHORT;if(n===co)return s.UNSIGNED_SHORT;if(n===yl)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===tn)return s.HALF_FLOAT;if(n===sf)return s.ALPHA;if(n===rf)return s.RGB;if(n===Xn)return s.RGBA;if(n===Wr)return s.DEPTH_COMPONENT;if(n===ho)return s.DEPTH_STENCIL;if(n===Qn)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===of)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Ea||n===Ra||n===Ca||n===Pa)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Fl||n===kl||n===Ul||n===Nl||n===zl||n===Ol||n===Bl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Yl||n===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===$l||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Pf,p={},M=t.getContextAttributes(),_=null,y=null,S=[],T=[],A=new ce,w=null,b=new Ot;b.viewport=new He;let v=new Ot;v.viewport=new He;let E=[b,v],R=new cl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ae=S[$];return ae===void 0&&(ae=new Zr,S[$]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function($){let ae=S[$];return ae===void 0&&(ae=new Zr,S[$]=ae),ae.getGripSpace()},this.getHand=function($){let ae=S[$];return ae===void 0&&(ae=new Zr,S[$]=ae),ae.getHandSpace()};function I($){let ae=T.indexOf($.inputSource);if(ae===-1)return;let ne=S[ae];ne!==void 0&&(ne.update($.inputSource,$.frame,l||o),ne.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",O);for(let $=0;$<S.length;$++){let ae=T[$];ae!==null&&(T[$]=null,S[$].disconnect(ae))}C=null,L=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",D),i.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Me=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=M.stencil?ho:Wr,Me=M.stencil?lo:yi);let Ne={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Gt(f.textureWidth,f.textureHeight,{format:Xn,type:bn,depthTexture:new Ws(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Gt(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O($){for(let ae=0;ae<$.removed.length;ae++){let ne=$.removed[ae],Me=T.indexOf(ne);Me>=0&&(T[Me]=null,S[Me].disconnect(ne))}for(let ae=0;ae<$.added.length;ae++){let ne=$.added[ae],Me=T.indexOf(ne);if(Me===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=T.length){T.push(ne),Me=Ne;break}else if(T[Ne]===null){T[Ne]=ne,Me=Ne;break}if(Me===-1)break}let Se=S[Me];Se&&Se.connect(ne)}}let z=new U,ee=new U;function Z($,ae,ne){z.setFromMatrixPosition(ae.matrixWorld),ee.setFromMatrixPosition(ne.matrixWorld);let Me=z.distanceTo(ee),Se=ae.projectionMatrix.elements,Ne=ne.projectionMatrix.elements,Ye=Se[14]/(Se[10]-1),F=Se[14]/(Se[10]+1),B=(Se[9]+1)/Se[5],H=(Se[9]-1)/Se[5],V=(Se[8]-1)/Se[0],Y=(Ne[8]+1)/Ne[0],K=Ye*V,q=Ye*Y,ie=Me/(-V+Y),pe=ie*-V;if(ae.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pe),$.translateZ(ie),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Se[10]===-1)$.projectionMatrix.copy(ae.projectionMatrix),$.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let de=Ye+ie,N=F+ie,P=K-pe,G=q+(Me-pe),J=B*F/N*de,oe=H*F/N*de;$.projectionMatrix.makePerspective(P,G,J,oe,de,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function re($,ae){ae===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ae.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ae=$.near,ne=$.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),R.near=v.near=b.near=ae,R.far=v.far=b.far=ne,(C!==R.near||L!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,L=R.far),R.layers.mask=$.layers.mask|6,b.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let Me=$.parent,Se=R.cameras;re(R,Me);for(let Ne=0;Ne<Se.length;Ne++)re(Se[Ne],Me);Se.length===2?Z(R,b,v):R.projectionMatrix.copy(b.projectionMatrix),ue($,R,Me)};function ue($,ae,ne){ne===null?$.matrix.copy(ae.matrixWorld):($.matrix.copy(ne.matrixWorld),$.matrix.invert(),$.matrix.multiply(ae.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ae.projectionMatrix),$.projectionMatrixInverse.copy(ae.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function($){return p[$]};let le=null;function ve($,ae){if(h=ae.getViewerPose(l||o),m=ae,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Me=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,Me=!0);for(let F=0;F<ne.length;F++){let B=ne[F],H=null;if(d!==null)H=d.getViewport(B);else{let Y=u.getViewSubImage(f,B);H=Y.viewport,F===0&&(e.setRenderTargetTextures(y,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(y))}let V=E[F];V===void 0&&(V=new Ot,V.layers.enable(F),V.viewport=new He,E[F]=V),V.matrix.fromArray(B.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(B.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(H.x,H.y,H.width,H.height),F===0&&(R.matrix.copy(V.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Me===!0&&R.cameras.push(V)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(ne[0]);F&&F.isValid&&F.texture&&g.init(F,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<ne.length;F++){let B=ne[F].camera;if(B){let H=p[B];H||(H=new oa,p[B]=H);let V=u.getCameraImage(B);H.sourceTexture=V}}}}for(let ne=0;ne<S.length;ne++){let Me=T[ne],Se=S[ne];Me!==null&&Se!==void 0&&Se.update(Me,ae,l||o)}le&&le($,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Te=new Jm;Te.setAnimationLoop(ve),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},sr=new Cn,b_=new Ee;function v_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,df(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,sr.copy(y),sr.x*=-1,sr.y*=-1,sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),g.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(sr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function y_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let y=_.program;n.uniformBlockBinding(M,y)}function l(M,_){let y=i[M.id];y===void 0&&(m(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(M,S);let T=e.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){let _=u();M.__bindingPointIndex=_;let y=s.createBuffer(),S=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=i[M.id],y=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,v=w.length;b<v;b++){let E=w[b];if(d(E,T,b,S)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],L=0;for(let I=0;I<C.length;I++){let D=C[I],O=x(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,R+L,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,_,y,S){let T=M.value,A=_+"_"+y;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let w=S[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return S[A]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function m(M){let _=M.uniforms,y=0,S=16;for(let A=0,w=_.length;A<w;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,E=b.length;v<E;v++){let R=b[v],C=Array.isArray(R.value)?R.value:[R.value];for(let L=0,I=C.length;L<I;L++){let D=C[L],O=x(D),z=y%S,ee=z%O.boundary,Z=z+ee;y+=ee,Z!==0&&S-Z<O.storage&&(y+=S-Z),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=O.storage}}}let T=y%S;return T>0&&(y+=S-T),M.__size=y,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var ah=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=dt;let T=0,A=0,w=null,b=-1,v=null,E=new He,R=new He,C=null,L=new ge(0),I=0,D=t.width,O=t.height,z=1,ee=null,Z=null,re=new He(0,0,D,O),ue=new He(0,0,D,O),le=!1,ve=new Qr,Te=!1,$=!1,ae=new Ee,ne=new U,Me=new He,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ye(){return w===null?z:1}let F=n;function B(k,W){return t.getContext(k,W)}try{let k={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let W="webgl2";if(F=B(W,k),F===null)throw B(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let H,V,Y,K,q,ie,pe,de,N,P,G,J,oe,se,xe,fe,De,Fe,be,Ce,je,Le,Re,et;function X(){H=new zy(F),H.init(),Le=new m_(F,H),V=new Iy(F,H,e,Le),Y=new d_(F,H),V.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),K=new Vy(F),q=new e_,ie=new p_(F,H,Y,q,V,Le,K),pe=new Dy(y),de=new Ny(y),N=new jx(F),Re=new Cy(F,N),P=new Oy(F,N,K,Re),G=new Gy(F,P,N,K),be=new Hy(F,V,ie),fe=new Ly(q),J=new Q2(y,pe,de,H,V,Re,fe),oe=new v_(y,q),se=new n_,xe=new c_(H),Fe=new Ry(y,pe,de,Y,G,d,c),De=new u_(y,G,V),et=new y_(F,K,V,Y),Ce=new Py(F,H,K),je=new By(F,H,K),K.programs=J.programs,y.capabilities=V,y.extensions=H,y.properties=q,y.renderLists=se,y.shadowMap=De,y.state=Y,y.info=K}X();let we=new If(y,F);this.xr=we,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let k=H.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=H.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(k){k!==void 0&&(z=k,this.setSize(D,O,!1))},this.getSize=function(k){return k.set(D,O)},this.setSize=function(k,W,Q=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=k,O=W,t.width=Math.floor(k*z),t.height=Math.floor(W*z),Q===!0&&(t.style.width=k+"px",t.style.height=W+"px"),this.setViewport(0,0,k,W)},this.getDrawingBufferSize=function(k){return k.set(D*z,O*z).floor()},this.setDrawingBufferSize=function(k,W,Q){D=k,O=W,z=Q,t.width=Math.floor(k*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,k,W)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(re)},this.setViewport=function(k,W,Q,te){k.isVector4?re.set(k.x,k.y,k.z,k.w):re.set(k,W,Q,te),Y.viewport(E.copy(re).multiplyScalar(z).round())},this.getScissor=function(k){return k.copy(ue)},this.setScissor=function(k,W,Q,te){k.isVector4?ue.set(k.x,k.y,k.z,k.w):ue.set(k,W,Q,te),Y.scissor(R.copy(ue).multiplyScalar(z).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(k){Y.setScissorTest(le=k)},this.setOpaqueSort=function(k){ee=k},this.setTransparentSort=function(k){Z=k},this.getClearColor=function(k){return k.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(k=!0,W=!0,Q=!0){let te=0;if(k){let j=!1;if(w!==null){let _e=w.texture.format;j=_e===Tl||_e===Sl||_e===wl}if(j){let _e=w.texture.type,Pe=_e===bn||_e===yi||_e===co||_e===lo||_e===_l||_e===Ml,ke=Fe.getClearColor(),Ue=Fe.getClearAlpha(),Ze=ke.r,$e=ke.g,qe=ke.b;Pe?(m[0]=Ze,m[1]=$e,m[2]=qe,m[3]=Ue,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Ze,x[1]=$e,x[2]=qe,x[3]=Ue,F.clearBufferiv(F.COLOR,0,x))}else te|=F.COLOR_BUFFER_BIT}W&&(te|=F.DEPTH_BUFFER_BIT),Q&&(te|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe.dispose(),se.dispose(),xe.dispose(),q.dispose(),pe.dispose(),de.dispose(),G.dispose(),Re.dispose(),et.dispose(),J.dispose(),we.dispose(),we.removeEventListener("sessionstart",jt),we.removeEventListener("sessionend",Ci),kn.stop()};function Ae(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let k=K.autoReset,W=De.enabled,Q=De.autoUpdate,te=De.needsUpdate,j=De.type;X(),K.autoReset=k,De.enabled=W,De.autoUpdate=Q,De.needsUpdate=te,De.type=j}function me(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function he(k){let W=k.target;W.removeEventListener("dispose",he),Ve(W)}function Ve(k){tt(k),q.remove(k)}function tt(k){let W=q.get(k).programs;W!==void 0&&(W.forEach(function(Q){J.releaseProgram(Q)}),k.isShaderMaterial&&J.releaseShaderCache(k))}this.renderBufferDirect=function(k,W,Q,te,j,_e){W===null&&(W=Se);let Pe=j.isMesh&&j.matrixWorld.determinant()<0,ke=lc(k,W,Q,te,j);Y.setMaterial(te,Pe);let Ue=Q.index,Ze=1;if(te.wireframe===!0){if(Ue=P.getWireframeAttribute(Q),Ue===void 0)return;Ze=2}let $e=Q.drawRange,qe=Q.attributes.position,nt=$e.start*Ze,Mt=($e.start+$e.count)*Ze;_e!==null&&(nt=Math.max(nt,_e.start*Ze),Mt=Math.min(Mt,(_e.start+_e.count)*Ze)),Ue!==null?(nt=Math.max(nt,0),Mt=Math.min(Mt,Ue.count)):qe!=null&&(nt=Math.max(nt,0),Mt=Math.min(Mt,qe.count));let Xt=Mt-nt;if(Xt<0||Xt===1/0)return;Re.setup(j,te,ke,Q,Ue);let Ut,It=Ce;if(Ue!==null&&(Ut=N.get(Ue),It=je,It.setIndex(Ut)),j.isMesh)te.wireframe===!0?(Y.setLineWidth(te.wireframeLinewidth*Ye()),It.setMode(F.LINES)):It.setMode(F.TRIANGLES);else if(j.isLine){let Je=te.linewidth;Je===void 0&&(Je=1),Y.setLineWidth(Je*Ye()),j.isLineSegments?It.setMode(F.LINES):j.isLineLoop?It.setMode(F.LINE_LOOP):It.setMode(F.LINE_STRIP)}else j.isPoints?It.setMode(F.POINTS):j.isSprite&&It.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))It.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Je=j._multiDrawStarts,Bt=j._multiDrawCounts,_t=j._multiDrawCount,On=Ue?N.get(Ue).bytesPerElement:1,wr=q.get(te).currentProgram.getUniforms();for(let Bn=0;Bn<_t;Bn++)wr.setValue(F,"_gl_DrawID",Bn),It.render(Je[Bn]/On,Bt[Bn])}else if(j.isInstancedMesh)It.renderInstances(nt,Xt,j.count);else if(Q.isInstancedBufferGeometry){let Je=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Bt=Math.min(Q.instanceCount,Je);It.renderInstances(nt,Xt,Bt)}else It.render(nt,Xt)};function St(k,W,Q){k.transparent===!0&&k.side===xt&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,Cs(k,W,Q),k.side=Gn,k.needsUpdate=!0,Cs(k,W,Q),k.side=xt):Cs(k,W,Q)}this.compile=function(k,W,Q=null){Q===null&&(Q=k),p=xe.get(Q),p.init(W),_.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),k!==Q&&k.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let te=new Set;return k.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let ke=_e[Pe];St(ke,Q,j),te.add(ke)}else St(_e,Q,j),te.add(_e)}),p=_.pop(),te},this.compileAsync=function(k,W,Q=null){let te=this.compile(k,W,Q);return new Promise(j=>{function _e(){if(te.forEach(function(Pe){q.get(Pe).currentProgram.isReady()&&te.delete(Pe)}),te.size===0){j(k);return}setTimeout(_e,10)}H.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let vt=null;function qn(k){vt&&vt(k)}function jt(){kn.stop()}function Ci(){kn.start()}let kn=new Jm;kn.setAnimationLoop(qn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(k){vt=k,we.setAnimationLoop(k),k===null?kn.stop():kn.start()},we.addEventListener("sessionstart",jt),we.addEventListener("sessionend",Ci),this.render=function(k,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,W,w),p=xe.get(k,_.length),p.init(W),_.push(p),ae.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ve.setFromProjectionMatrix(ae,ri,W.reversedDepth),$=this.localClippingEnabled,Te=fe.init(this.clippingPlanes,$),g=se.get(k,M.length),g.init(),M.push(g),we.enabled===!0&&we.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&os(_e,W,-1/0,y.sortObjects)}os(k,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ee,Z),Ne=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ne&&Fe.addToRenderList(g,k),this.info.render.frame++,Te===!0&&fe.beginShadows();let Q=p.state.shadowsArray;De.render(Q,k,W),Te===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,j=g.transmissive;if(p.setupLights(),W.isArrayCamera){let _e=W.cameras;if(j.length>0)for(let Pe=0,ke=_e.length;Pe<ke;Pe++){let Ue=_e[Pe];Ro(te,j,k,Ue)}Ne&&Fe.render(k);for(let Pe=0,ke=_e.length;Pe<ke;Pe++){let Ue=_e[Pe];Rs(g,k,Ue,Ue.viewport)}}else j.length>0&&Ro(te,j,k,W),Ne&&Fe.render(k),Rs(g,k,W);w!==null&&A===0&&(ie.updateMultisampleRenderTarget(w),ie.updateRenderTargetMipmap(w)),k.isScene===!0&&k.onAfterRender(y,k,W),Re.resetDefaultState(),b=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],Te===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function os(k,W,Q,te){if(k.visible===!1)return;if(k.layers.test(W.layers)){if(k.isGroup)Q=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(W);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ve.intersectsSprite(k)){te&&Me.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ae);let Pe=G.update(k),ke=k.material;ke.visible&&g.push(k,Pe,ke,Q,Me.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ve.intersectsObject(k))){let Pe=G.update(k),ke=k.material;if(te&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Me.copy(k.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Me.copy(Pe.boundingSphere.center)),Me.applyMatrix4(k.matrixWorld).applyMatrix4(ae)),Array.isArray(ke)){let Ue=Pe.groups;for(let Ze=0,$e=Ue.length;Ze<$e;Ze++){let qe=Ue[Ze],nt=ke[qe.materialIndex];nt&&nt.visible&&g.push(k,Pe,nt,Q,Me.z,qe)}}else ke.visible&&g.push(k,Pe,ke,Q,Me.z,null)}}let _e=k.children;for(let Pe=0,ke=_e.length;Pe<ke;Pe++)os(_e[Pe],W,Q,te)}function Rs(k,W,Q,te){let j=k.opaque,_e=k.transmissive,Pe=k.transparent;p.setupLightsView(Q),Te===!0&&fe.setGlobalState(y.clippingPlanes,Q),te&&Y.viewport(E.copy(te)),j.length>0&&as(j,W,Q),_e.length>0&&as(_e,W,Q),Pe.length>0&&as(Pe,W,Q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ro(k,W,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Gt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?tn:bn,minFilter:Ft,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[te.id],Pe=te.viewport||E;_e.setSize(Pe.z*y.transmissionResolutionScale,Pe.w*y.transmissionResolutionScale);let ke=y.getRenderTarget(),Ue=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(L),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),Ne&&Fe.render(Q);let $e=y.toneMapping;y.toneMapping=Zi;let qe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Te===!0&&fe.setGlobalState(y.clippingPlanes,te),as(k,Q,te),ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e),H.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Mt=0,Xt=W.length;Mt<Xt;Mt++){let Ut=W[Mt],It=Ut.object,Je=Ut.geometry,Bt=Ut.material,_t=Ut.group;if(Bt.side===xt&&It.layers.test(te.layers)){let On=Bt.side;Bt.side=en,Bt.needsUpdate=!0,ac(It,Q,te,Je,Bt,_t),Bt.side=On,Bt.needsUpdate=!0,nt=!0}}nt===!0&&(ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e))}y.setRenderTarget(ke,Ue,Ze),y.setClearColor(L,I),qe!==void 0&&(te.viewport=qe),y.toneMapping=$e}function as(k,W,Q){let te=W.isScene===!0?W.overrideMaterial:null;for(let j=0,_e=k.length;j<_e;j++){let Pe=k[j],ke=Pe.object,Ue=Pe.geometry,Ze=Pe.group,$e=Pe.material;$e.allowOverride===!0&&te!==null&&($e=te),ke.layers.test(Q.layers)&&ac(ke,W,Q,Ue,$e,Ze)}}function ac(k,W,Q,te,j,_e){k.onBeforeRender(y,W,Q,te,j,_e),k.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),j.onBeforeRender(y,W,Q,te,k,_e),j.transparent===!0&&j.side===xt&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,y.renderBufferDirect(Q,W,te,j,k,_e),j.side=Gn,j.needsUpdate=!0,y.renderBufferDirect(Q,W,te,j,k,_e),j.side=xt):y.renderBufferDirect(Q,W,te,j,k,_e),k.onAfterRender(y,W,Q,te,j,_e)}function Cs(k,W,Q){W.isScene!==!0&&(W=Se);let te=q.get(k),j=p.state.lights,_e=p.state.shadowsArray,Pe=j.state.version,ke=J.getParameters(k,j.state,_e,W,Q),Ue=J.getProgramCacheKey(ke),Ze=te.programs;te.environment=k.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(k.isMeshStandardMaterial?de:pe).get(k.envMap||te.environment),te.envMapRotation=te.environment!==null&&k.envMap===null?W.environmentRotation:k.envMapRotation,Ze===void 0&&(k.addEventListener("dispose",he),Ze=new Map,te.programs=Ze);let $e=Ze.get(Ue);if($e!==void 0){if(te.currentProgram===$e&&te.lightsStateVersion===Pe)return cc(k,ke),$e}else ke.uniforms=J.getUniforms(k),k.onBeforeCompile(ke,y),$e=J.acquireProgram(ke,Ue),Ze.set(Ue,$e),te.uniforms=ke.uniforms;let qe=te.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(qe.clippingPlanes=fe.uniform),cc(k,ke),te.needsLights=We(k),te.lightsStateVersion=Pe,te.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=$e,te.uniformsList=null,$e}function cs(k){if(k.uniformsList===null){let W=k.currentProgram.getUniforms();k.uniformsList=mo.seqWithValue(W.seq,k.uniforms)}return k.uniformsList}function cc(k,W){let Q=q.get(k);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function lc(k,W,Q,te,j){W.isScene!==!0&&(W=Se),ie.resetTextureUnits();let _e=W.fog,Pe=te.isMeshStandardMaterial?W.environment:null,ke=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on,Ue=(te.isMeshStandardMaterial?de:pe).get(te.envMap||Pe),Ze=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!Q.morphAttributes.position,nt=!!Q.morphAttributes.normal,Mt=!!Q.morphAttributes.color,Xt=Zi;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,It=Ut!==void 0?Ut.length:0,Je=q.get(te),Bt=p.state.lights;if(Te===!0&&($===!0||k!==v)){let An=k===v&&te.id===b;fe.setState(te,k,An)}let _t=!1;te.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Bt.state.version||Je.outputColorSpace!==ke||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Ue||te.fog===!0&&Je.fog!==_e||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==fe.numPlanes||Je.numIntersection!==fe.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==$e||Je.morphTargets!==qe||Je.morphNormals!==nt||Je.morphColors!==Mt||Je.toneMapping!==Xt||Je.morphTargetsCount!==It)&&(_t=!0):(_t=!0,Je.__version=te.version);let On=Je.currentProgram;_t===!0&&(On=Cs(te,W,j));let wr=!1,Bn=!1,Po=!1,Vt=On.getUniforms(),jn=Je.uniforms;if(Y.useProgram(On.program)&&(wr=!0,Bn=!0,Po=!0),te.id!==b&&(b=te.id,Bn=!0),wr||v!==k){Y.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Vt.setValue(F,"projectionMatrix",k.projectionMatrix),Vt.setValue(F,"viewMatrix",k.matrixWorldInverse);let Un=Vt.map.cameraPosition;Un!==void 0&&Un.setValue(F,ne.setFromMatrixPosition(k.matrixWorld)),V.logarithmicDepthBuffer&&Vt.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Vt.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),v!==k&&(v=k,Bn=!0,Po=!0)}if(j.isSkinnedMesh){Vt.setOptional(F,j,"bindMatrix"),Vt.setOptional(F,j,"bindMatrixInverse");let An=j.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Vt.setValue(F,"boneTexture",An.boneTexture,ie))}j.isBatchedMesh&&(Vt.setOptional(F,j,"batchingTexture"),Vt.setValue(F,"batchingTexture",j._matricesTexture,ie),Vt.setOptional(F,j,"batchingIdTexture"),Vt.setValue(F,"batchingIdTexture",j._indirectTexture,ie),Vt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Vt.setValue(F,"batchingColorTexture",j._colorsTexture,ie));let Yn=Q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&be.update(j,Q,On),(Bn||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,Vt.setValue(F,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(jn.envMap.value=Ue,jn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(jn.envMapIntensity.value=W.environmentIntensity),Bn&&(Vt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&Co(jn,Po),_e&&te.fog===!0&&oe.refreshFogUniforms(jn,_e),oe.refreshMaterialUniforms(jn,te,z,O,p.state.transmissionRenderTarget[k.id]),mo.upload(F,cs(Je),jn,ie)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(mo.upload(F,cs(Je),jn,ie),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Vt.setValue(F,"center",j.center),Vt.setValue(F,"modelViewMatrix",j.modelViewMatrix),Vt.setValue(F,"normalMatrix",j.normalMatrix),Vt.setValue(F,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let An=te.uniformsGroups;for(let Un=0,$h=An.length;Un<$h;Un++){let Ps=An[Un];et.update(Ps,On),et.bind(Ps,On)}}return On}function Co(k,W){k.ambientLightColor.needsUpdate=W,k.lightProbe.needsUpdate=W,k.directionalLights.needsUpdate=W,k.directionalLightShadows.needsUpdate=W,k.pointLights.needsUpdate=W,k.pointLightShadows.needsUpdate=W,k.spotLights.needsUpdate=W,k.spotLightShadows.needsUpdate=W,k.rectAreaLights.needsUpdate=W,k.hemisphereLights.needsUpdate=W}function We(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(k,W,Q){let te=q.get(k);te.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),q.get(k.texture).__webglTexture=W,q.get(k.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,W){let Q=q.get(k);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let zt=F.createFramebuffer();this.setRenderTarget=function(k,W=0,Q=0){w=k,T=W,A=Q;let te=!0,j=null,_e=!1,Pe=!1;if(k){let Ue=q.get(k);if(Ue.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(F.FRAMEBUFFER,null),te=!1;else if(Ue.__webglFramebuffer===void 0)ie.setupRenderTarget(k);else if(Ue.__hasExternalTextures)ie.rebindTextures(k,q.get(k.texture).__webglTexture,q.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let qe=k.depthTexture;if(Ue.__boundDepthTexture!==qe){if(qe!==null&&q.has(qe)&&(k.width!==qe.image.width||k.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(k)}}let Ze=k.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let $e=q.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray($e[W])?j=$e[W][Q]:j=$e[W],_e=!0):k.samples>0&&ie.useMultisampledRTT(k)===!1?j=q.get(k).__webglMultisampledFramebuffer:Array.isArray($e)?j=$e[Q]:j=$e,E.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else E.copy(re).multiplyScalar(z).floor(),R.copy(ue).multiplyScalar(z).floor(),C=le;if(Q!==0&&(j=zt),Y.bindFramebuffer(F.FRAMEBUFFER,j)&&te&&Y.drawBuffers(k,j),Y.viewport(E),Y.scissor(R),Y.setScissorTest(C),_e){let Ue=q.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,Q)}else if(Pe){let Ue=W;for(let Ze=0;Ze<k.textures.length;Ze++){let $e=q.get(k.textures[Ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,Q,Ue)}}else if(k!==null&&Q!==0){let Ue=q.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(k,W,Q,te,j,_e,Pe,ke=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){Y.bindFramebuffer(F.FRAMEBUFFER,Ue);try{let Ze=k.textures[ke],$e=Ze.format,qe=Ze.type;if(!V.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=k.width-te&&Q>=0&&Q<=k.height-j&&(k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke),F.readPixels(W,Q,te,j,Le.convert($e),Le.convert(qe),_e))}finally{let Ze=w!==null?q.get(w).__webglFramebuffer:null;Y.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(k,W,Q,te,j,_e,Pe,ke=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue)if(W>=0&&W<=k.width-te&&Q>=0&&Q<=k.height-j){Y.bindFramebuffer(F.FRAMEBUFFER,Ue);let Ze=k.textures[ke],$e=Ze.format,qe=Ze.type;if(!V.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke),F.readPixels(W,Q,te,j,Le.convert($e),Le.convert(qe),0);let Mt=w!==null?q.get(w).__webglFramebuffer:null;Y.bindFramebuffer(F.FRAMEBUFFER,Mt);let Xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ym(F,Xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.deleteBuffer(nt),F.deleteSync(Xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,W=null,Q=0){let te=Math.pow(2,-Q),j=Math.floor(k.image.width*te),_e=Math.floor(k.image.height*te),Pe=W!==null?W.x:0,ke=W!==null?W.y:0;ie.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Pe,ke,j,_e),Y.unbindTexture()};let rn=F.createFramebuffer(),yt=F.createFramebuffer();this.copyTextureToTexture=function(k,W,Q=null,te=null,j=0,_e=null){_e===null&&(j!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=j,j=0):_e=0);let Pe,ke,Ue,Ze,$e,qe,nt,Mt,Xt,Ut=k.isCompressedTexture?k.mipmaps[_e]:k.image;if(Q!==null)Pe=Q.max.x-Q.min.x,ke=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,$e=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{let Yn=Math.pow(2,-j);Pe=Math.floor(Ut.width*Yn),ke=Math.floor(Ut.height*Yn),k.isDataArrayTexture?Ue=Ut.depth:k.isData3DTexture?Ue=Math.floor(Ut.depth*Yn):Ue=1,Ze=0,$e=0,qe=0}te!==null?(nt=te.x,Mt=te.y,Xt=te.z):(nt=0,Mt=0,Xt=0);let It=Le.convert(W.format),Je=Le.convert(W.type),Bt;W.isData3DTexture?(ie.setTexture3D(W,0),Bt=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ie.setTexture2DArray(W,0),Bt=F.TEXTURE_2D_ARRAY):(ie.setTexture2D(W,0),Bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let _t=F.getParameter(F.UNPACK_ROW_LENGTH),On=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wr=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),Po=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,$e),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qe);let Vt=k.isDataArrayTexture||k.isData3DTexture,jn=W.isDataArrayTexture||W.isData3DTexture;if(k.isDepthTexture){let Yn=q.get(k),An=q.get(W),Un=q.get(Yn.__renderTarget),$h=q.get(An.__renderTarget);Y.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,$h.__webglFramebuffer);for(let Ps=0;Ps<Ue;Ps++)Vt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(k).__webglTexture,j,qe+Ps),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(W).__webglTexture,_e,Xt+Ps)),F.blitFramebuffer(Ze,$e,Pe,ke,nt,Mt,Pe,ke,F.DEPTH_BUFFER_BIT,F.NEAREST);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||k.isRenderTargetTexture||q.has(k)){let Yn=q.get(k),An=q.get(W);Y.bindFramebuffer(F.READ_FRAMEBUFFER,rn),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,yt);for(let Un=0;Un<Ue;Un++)Vt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,j,qe+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,j),jn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,An.__webglTexture,_e,Xt+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,An.__webglTexture,_e),j!==0?F.blitFramebuffer(Ze,$e,Pe,ke,nt,Mt,Pe,ke,F.COLOR_BUFFER_BIT,F.NEAREST):jn?F.copyTexSubImage3D(Bt,_e,nt,Mt,Xt+Un,Ze,$e,Pe,ke):F.copyTexSubImage2D(Bt,_e,nt,Mt,Ze,$e,Pe,ke);Y.bindFramebuffer(F.READ_FRAMEBUFFER,null),Y.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else jn?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Bt,_e,nt,Mt,Xt,Pe,ke,Ue,It,Je,Ut.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,_e,nt,Mt,Xt,Pe,ke,Ue,It,Ut.data):F.texSubImage3D(Bt,_e,nt,Mt,Xt,Pe,ke,Ue,It,Je,Ut):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,nt,Mt,Pe,ke,It,Je,Ut.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,nt,Mt,Ut.width,Ut.height,It,Ut.data):F.texSubImage2D(F.TEXTURE_2D,_e,nt,Mt,Pe,ke,It,Je,Ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,_t),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,On),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Po),_e===0&&W.generateMipmaps&&F.generateMipmap(Bt),Y.unbindTexture()},this.initRenderTarget=function(k){q.get(k).__webglFramebuffer===void 0&&ie.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ie.setTextureCube(k,0):k.isData3DTexture?ie.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ie.setTexture2DArray(k,0):ie.setTexture2D(k,0),Y.unbindTexture()},this.resetState=function(){T=0,A=0,w=null,Y.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function ng(s=document,e=nh){let t=s.querySelectorAll("script[data-bayside-asset]"),n=s.documentElement?.dataset?.publicRoot;if(n&&!t.length){let o=new URL(n,s.baseURI),a=s.documentElement.dataset.lightVersion;return e.setURLModifier(c=>{if(!c.startsWith("/assets/"))return c;let l=new URL(c.slice(1),o);return a&&/^\/assets\/(irradiance|air|trueno-light|city-light)\.bin$/.test(c)&&l.searchParams.set("v",a),l.href}),()=>e.setURLModifier(void 0)}if(!t.length)return;let i=new Map,r=new Map;for(let o of t)i.set("/assets/"+o.dataset.baysideAsset,o);return e.setURLModifier(o=>{if(r.has(o))return r.get(o);let a=i.get(o);if(!a)return o;let c=a.textContent,l=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(c):__(c),h=URL.createObjectURL(new Blob([l],{type:a.type}));return r.set(o,h),i.delete(o),a.remove(),h}),()=>{for(let o of r.values())URL.revokeObjectURL(o);e.setURLModifier(void 0),r.clear()}}function __(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function sg(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ig(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=ig(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function ig(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Df(s,e){if(e===af)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===uo||e===Ia){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===uo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var lh=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Yi.extractUrlBase(e);o=Yi.resolveURL(l,this.path)}else o=Yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===lg){try{o[mt.KHR_BINARY_GLTF]=new td(e)}catch(u){i&&i(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new zf;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new nd(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new id;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new sd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function M_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nf=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ge(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Js(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Zs(h),l.distance=u;break;case"spot":l=new Ks(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},zf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,n){let i=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},Of=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(a,a)}return Promise.all(r)}},Vf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Jf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},$f=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Qf=class{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},ed=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Ee,g=new U,p=new Rt,M=new U(1,1,1),_=new Nt(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(g,p,M));for(let y in c)if(y==="_COLOR_0"){let S=c[y];_.instanceColor=new xn(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Ct.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},lg="glTF",Da=12,rg={JSON:1313821514,BIN:5130562},td=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Da,r=new DataView(e,Da),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===rg.JSON){let l=new Uint8Array(e,Da+o,a);this.content=n.decode(l)}else if(c===rg.BIN){let l=Da+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=od[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=od[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=xo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,on,f)})})}},id=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sd=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},hh=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,M=1-g,_=p-f+u;for(let y=0;y!==a;y++){let S=o[x+y+a],T=o[x+y+c]*h,A=o[m+y+a],w=o[m+y]*h;r[y]=M*S+_*T+g*A+p*w}return r}},w_=new Rt,rd=class extends hh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return w_.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},og={9728:Jt,9729:ct,9984:vl,9985:ao,9986:tr,9987:Ft},ag={33071:Jn,33648:Gr,10497:dn},Ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},od={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S_={CUBICSPLINE:void 0,LINEAR:Os,STEP:zs},kf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function T_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Xe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function ar(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function E_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R_(s){let e,t=s.extensions&&s.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uf(t.attributes):e=s.indices+":"+Uf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Uf(s.targets[n]);return e}function Uf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ad(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var P_=new Ee,cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new js(this.options.manager):this.textureLoader=new Sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ar(r,a,i),Mi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Yi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ff[i.type],a=xo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ff[i.type],l=xo[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(M);_||(x=new l(a,p*d,i.count*d/h),_=new xs(x,d/h),t.cache.add(M,_)),g=new pi(_,c,f%d/h,m)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),g=new Dt(x,c,m);if(i.sparse!==void 0){let p=Ff.SCALAR,M=xo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new M(o[1],_,i.sparse.count*p),T=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,w=S.length;A<w;A++){let b=S[A];if(g.setX(b,T[A*c]),c>=2&&g.setY(b,T[A*c+1]),c>=3&&g.setZ(b,T[A*c+2]),c>=4&&g.setW(b,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=og[f.magFilter]||ct,h.minFilter=og[f.minFilter]||Ft,h.wrapS=ag[f.wrapS]||dn,h.wrapT=ag[f.wrapT]||dn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new an(x);g.needsUpdate=!0,f(g)}),t.load(Yi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Mi(u,o),u.userData.mimeType=o.mimeType||C_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new to,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new eo,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){let u=i[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xt);let h=r.alphaMode||kf.OPAQUE;if(h===kf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===kf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ft&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ft&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ft){let u=r.emissiveFactor;a.emissive=new ge().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==ft&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ar(i,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return cg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=R_(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=cg(new lt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?T_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,M=l[d];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new na(x,M):new Ge(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ei.TRIANGLE_STRIP?p.geometry=Df(p.geometry,Ia):g.mode===ei.TRIANGLE_FAN&&(p.geometry=Df(p.geometry,uo));else if(g.mode===ei.LINES)p=new sa(x,M);else if(g.mode===ei.LINE_STRIP)p=new Hs(x,M);else if(g.mode===ei.LINE_LOOP)p=new ra(x,M);else if(g.mode===ei.POINTS)p=new Gs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&E_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),g.extensions&&ar(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ar(i,u[0],r),u[0];let f=new at;r.extensions&&ar(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Ke.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ee;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ia(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let _=0,y=f.length;_<y;_++){let S=f[_],T=d[_],A=m[_],w=x[_],b=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let v=n._createAnimationTracks(S,T,A,w,b);if(v)for(let E=0;E<v.length;E++)p.push(v[E])}let M=new ya(r,void 0,p);return Mi(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,P_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new $r:l.length>1?h=new at:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&ar(n,h,r),r.matrix!==void 0){let u=new Ee;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new at;n.name&&(r.name=i.createUniqueName(n.name)),Mi(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Pn||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=gi;break;case vs.rotation:l=xi;break;case vs.translation:case vs.scale:l=bi;break;default:n.itemSize===1?l=gi:l=bi;break}let h=i.interpolation!==void 0?S_[i.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+vs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ad(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?rd:hh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I_(s,e,t){let n=e.attributes,i=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=ad(xo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=ad(xo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new $t;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function cg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=od[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Mi(s,e),I_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A_(s,e.targets,t):s})}var hg=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var M=new Uint8Array(p.length),_=0;_<p.length;++_){var y=p.charCodeAt(_);M[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<p.length;++_)M[S++]=M[_]<60?n[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,S)}function c(p,M,_,y,S,T,A){var w=p.exports.sbrk,b=y+3&-4,v=w(b*S),E=w(T.length),R=new Uint8Array(p.exports.memory.buffer);R.set(T,E);var C=M(v,y,S,E,T.length);if(C==0&&A&&A(v,b,S),_.set(R.subarray(v,v+y*S)),w(v-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var M={object:new Worker(p),pending:0,requests:{}};return M.object.onmessage=function(_){var y=_.data;M.pending-=y.count,M.requests[y.id][y.action](y.value),delete M.requests[y.id]},M}function m(p){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([M],{type:"text/javascript"}),y=URL.createObjectURL(_),S=u.length;S<p;++S)u[S]=d(y);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function x(p,M,_,y,S){for(var T=u[0],A=1;A<u.length;++A)u[A].pending<T.pending&&(T=u[A]);return new Promise(function(w,b){var v=new Uint8Array(_),E=++f;T.pending+=p,T.requests[E]={resolve:w,reject:b},T.object.postMessage({id:E,count:p,size:M,source:v,mode:y,filter:S},[v.buffer])})}function g(p){var M=p.data;if(!M.id)return self.close();self.ready.then(function(_){try{var y=new Uint8Array(M.count*M.size);c(_,_.exports[M.mode],y,M.count,M.size,M.source,_.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:M.id,count:M.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,M,_,y,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,M,_,y,r.exports[l[S]])},decodeIndexBuffer:function(p,M,_,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,M,_,y)},decodeIndexSequence:function(p,M,_,y){c(r,r.exports.meshopt_decodeIndexSequence,p,M,_,y)},decodeGltfBuffer:function(p,M,_,y,S,T){c(r,r.exports[h[S]],p,M,_,y,r.exports[l[T]])},decodeGltfBufferAsync:function(p,M,_,y,S){return u.length>0?x(p,M,_,h[y],l[S]):o.then(function(){var T=new Uint8Array(p*M);return c(r,r.exports[h[y]],T,p,M,_,r.exports[l[S]]),T})}}})();var uh=class extends _a{constructor(e){super(e),this.type=tn}parse(e){let o=function(w,b){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(b||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(b||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(b||""))}},u=function(w,b,v){b=b||1024;let R=w.pos,C=-1,L=0,I="",D=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));for(;0>(C=D.indexOf(`
`))&&L<b&&R<w.byteLength;)I+=D,L+=D.length,R+=128,D+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));return-1<C?(v!==!1&&(w.pos+=L+C+1),I+D.slice(0,C)):!1},f=function(w){let b=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},I,D;for((w.pos>=w.byteLength||!(I=u(w)))&&o(1,"no header found"),(D=I.match(b))||o(3,"bad initial token"),L.valid|=1,L.programtype=D[1],L.string+=I+`
`;I=u(w),I!==!1;){if(L.string+=I+`
`,I.charAt(0)==="#"){L.comments+=I+`
`;continue}if((D=I.match(v))&&(L.gamma=parseFloat(D[1])),(D=I.match(E))&&(L.exposure=parseFloat(D[1])),(D=I.match(R))&&(L.valid|=2,L.format=D[1]),(D=I.match(C))&&(L.valid|=4,L.height=parseInt(D[1],10),L.width=parseInt(D[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},d=function(w,b,v){let E=b;if(E<8||E>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);E!==(w[2]<<8|w[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*b*v);R.length||o(4,"unable to allocate buffer space");let C=0,L=0,I=4*E,D=new Uint8Array(4),O=new Uint8Array(I),z=v;for(;z>0&&L<w.byteLength;){L+4>w.byteLength&&o(1),D[0]=w[L++],D[1]=w[L++],D[2]=w[L++],D[3]=w[L++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=E)&&o(3,"bad rgbe scanline format");let ee=0,Z;for(;ee<I&&L<w.byteLength;){Z=w[L++];let ue=Z>128;if(ue&&(Z-=128),(Z===0||ee+Z>I)&&o(3,"bad scanline data"),ue){let le=w[L++];for(let ve=0;ve<Z;ve++)O[ee++]=le}else O.set(w.subarray(L,L+Z),ee),ee+=Z,L+=Z}let re=E;for(let ue=0;ue<re;ue++){let le=0;R[C]=O[ue+le],le+=E,R[C+1]=O[ue+le],le+=E,R[C+2]=O[ue+le],le+=E,R[C+3]=O[ue+le],C+=4}z--}return R},m=function(w,b,v,E){let R=w[b+3],C=Math.pow(2,R-128)/255;v[E+0]=w[b+0]*C,v[E+1]=w[b+1]*C,v[E+2]=w[b+2]*C,v[E+3]=1},x=function(w,b,v,E){let R=w[b+3],C=Math.pow(2,R-128)/255;v[E+0]=gs.toHalfFloat(Math.min(w[b+0]*C,65504)),v[E+1]=gs.toHalfFloat(Math.min(w[b+1]*C,65504)),v[E+2]=gs.toHalfFloat(Math.min(w[b+2]*C,65504)),v[E+3]=gs.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=f(g),M=p.width,_=p.height,y=d(g.subarray(g.pos),M,_),S,T,A;switch(this.type){case wn:A=y.length/4;let w=new Float32Array(A*4);for(let v=0;v<A;v++)m(y,v*4,w,v*4);S=w,T=wn;break;case tn:A=y.length/4;let b=new Uint16Array(A*4);for(let v=0;v<A;v++)x(y,v*4,b,v*4);S=b,T=tn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:_,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case wn:case tn:o.colorSpace=on,o.minFilter=ct,o.magFilter=ct,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var bo=(s,e,t)=>Math.max(e,Math.min(s,t)),ld=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function cr(s,e,t){let n=bo((t-s)/(e-s),0,1);return n*n*(3-2*n)}var hd=[0,15,24,34,45,56,70],ug=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost"],Fa=class{constructor(e){this.car=e,this.previous={},this.visible={},this.reset()}reset(){this.beforeStep(),this.at(1)}beforeStep(){for(let e of ug)this.previous[e]=this.car[e]}at(e){let{car:t,visible:n,previous:i}=this;for(let r of ug)n[r]=i[r]+(t[r]-i[r])*e;return n.gear=t.gear,n.boosting=t.boosting,n}},vo=class{constructor(){this.reset()}reset(e=0,t=0,n=0){this.x=e,this.z=t,this.heading=n,this.vx=this.vz=this.speed=0,this.steerAngle=this.yawRate=this.slip=this.drift=0,this.accel=this.lateralAccel=this.wheelSpin=0,this.gear=1,this.rpm=900,this.boost=1,this.boosting=this._empty=!1,this._steering=this._kick=this._swing=this._reverseDelay=0}step(e,{throttle:t=0,brake:n=0,steer:i=0,handbrake:r=0,boost:o=0},a=0){let c=bo(a,0,1),l=Math.sin(this.heading),h=Math.cos(this.heading),u=-l*this.vx-h*this.vz,f=-h*this.vx+l*this.vz,d=Math.hypot(this.vx,this.vz),m=u<0||d===0&&n>0&&!t&&!this._reverseDelay,x=m?-1:1,g=Math.atan2(-f*x,Math.max(.001,Math.abs(u)));this._reverseDelay=u>0?.23:Math.max(0,this._reverseDelay-e),this._steering=ld(this._steering,i,i?9:14,e);let p=Math.abs(this._steering),M=m?0:cr(5,13,d),_=t*cr(.48-.13*c,.96,p)*cr(9,17,d);this._kick=M?Math.max(r,this._kick-e*(.64-.1*c)):0;let y=Math.max((.48+.079*c)*_,.86*this._kick),S=this._steering*M*(.055+y),A=g*S>=0&&Math.abs(S)<Math.abs(g)?3.6-2*r:6.4,w=bo((S-g)*A,-2.1,2.1);this._swing=ld(this._swing,w,18,e);let b=M*cr(.11,.56,Math.abs(g)),v=.24*b,E=this._steering*(1-v)+bo(g/.5,-1,1)*v,R=(16+3.5*b+2*r)*(1-.125*c),C=x*E*Math.min(d/5.6,1.42,R/Math.max(1,d));this.lateralAccel=x*d*C,this.yawRate=C+this._swing*M,this.heading+=this.yawRate*e,o||(this._empty=!1),this.boosting=!!(o&&t&&!m&&!r&&!n&&!this._empty&&this.boost>0),this.boosting?(this.boost=Math.max(0,this.boost-e*.3),this.boost||(this._empty=!0)):this.boost=Math.min(1,this.boost+e*(.035*M+.24*b));let L=m?n:t,I=m?t:n,D=m?6.5*Math.max(0,1-d/13):10/(1+d*.026),O=.34+.0012*d*d+(1-L)*1.15,z=E*E*(1.1+.002*d*d)+Math.abs(g)*(.5+.012*d*d),ee=r*(12-8*b*t),Z=L*D+(this.boosting?8*o:0),re=bo(d+e*(Z-O-z-(15-2.6*c)*I-ee),0,73);this.accel=x*(re-d)/e,this.speed=re,this.slip=(g+this._swing*e)*cr(0,2,re),this.drift=m?0:cr(6,13,re)*cr(.13,.55,Math.abs(this.slip));let ue=this.heading-this.slip;this.vx=-x*re*Math.sin(ue),this.vz=-x*re*Math.cos(ue),this.x+=this.vx*e,this.z+=this.vz*e;let le=Math.atan(2.6*E/Math.max(5.6,d*d/R));if(this.steerAngle=bo(le-this.slip*.78,-.64,.64),this.wheelSpin=x*re/.335*(1+.23*this.drift*t)*(1-r),m)this.gear=-1;else{for(this.gear=Math.max(1,this.gear);this.gear<6&&re>hd[this.gear];)this.gear++;for(;this.gear>1&&re<hd[this.gear-1]*.84;)this.gear--}let ve=7350*re/(m?15:hd[this.gear]),Te=Math.max(900+1800*L,ve+1250*this.drift*t);this.rpm=ld(this.rpm,Math.min(7800,Te),13,e)}};var ci=10.4,lr=Object.freeze([111,459,562,787,1015,1308,1526,1760]),mn=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),ot=(s,e,t)=>Math.max(e,Math.min(t,s)),fh=class{constructor(){let e=[[0,186],[0,75],[0,-72],[0,-105],[-24,-191],[-121,-234],[-191,-216],[-218,-158],[-271,-119],[-360,-149],[-424,-104],[-413,-34],[-348,26],[-342,82],[-396,161],[-370,250],[-267,299],[-209,277],[-186,209],[-126,191],[-90,257],[-39,273],[0,233]],t=new bs(e.map(([n,i])=>new U(n,0,i)),!0);t.arcLengthDivisions=8192,this.length=t.getLength(),this.points=t.getSpacedPoints(Math.ceil(this.length/1.4)),this.points.pop(),this.step=this.length/this.points.length,this.points.forEach((n,i)=>{let r=this.points[(i+1)%this.points.length],o=this.points[(i+this.points.length-1)%this.points.length];n.heading=Math.atan2(o.x-r.x,o.z-r.z),n.dx=r.x-n.x,n.dz=r.z-n.z,n.invD2=1/(n.dx*n.dx+n.dz*n.dz)})}at(e,t=0){let n=(e%this.length+this.length)%this.length/this.step,i=Math.floor(n),r=n-i,o=this.points[i%this.points.length],a=this.points[(i+1)%this.points.length],c=o.heading+mn(a.heading,o.heading)*r;return{x:o.x+r*o.dx+Math.cos(c)*t,z:o.z+r*o.dz-Math.sin(c)*t,heading:c}}nearest(e,t){let n=1/0,i=0,r=0;for(let l=0;l<this.points.length;l++){let h=this.points[l],u=e-h.x,f=t-h.z;if(u*u+f*f>n+4)continue;let d=ot((h.dx*u+h.dz*f)*h.invD2,0,1),m=(u-h.dx*d)**2+(f-h.dz*d)**2;m<n&&(n=m,i=l,r=d)}let o=(i+r)*this.step,a=this.at(o),c=(e-a.x)*Math.cos(a.heading)-(t-a.z)*Math.sin(a.heading);return{...a,m:o,distance:Math.sqrt(n),lateral:c}}contain(e,t){let n=e.heading-t.heading,i=ci-(Math.abs(Math.cos(n))*.83+Math.abs(Math.sin(n))*2.07+.09);if(t.distance<=i)return 0;let r=Math.sign(t.lateral),o=r*Math.cos(t.heading),a=-r*Math.sin(t.heading);e.x=t.x+o*i,e.z=t.z+a*i;let c=Math.max(0,e.vx*o+e.vz*a),l=1-Math.min(.67,c*.031+.007);e.vx=(e.vx-1.18*c*o)*l,e.vz=(e.vz-1.18*c*a)*l;let h=t.heading+(Math.cos(n)<0?Math.PI:0);return e.heading+=mn(h,e.heading)*Math.min(.84,.05+c*.042),c}};function L_(s,e,t){let n=s-e;return n-t*Math.round(n/t)}function D_(s,e){let t=e.x-s.x,n=e.z-s.z;if(t*t+n*n>21)return 0;let i=Math.cos(s.heading),r=Math.sin(s.heading),o=Math.cos(e.heading),a=Math.sin(e.heading),c=Math.abs(i*o+r*a),l=Math.abs(r*o-i*a),h=.84*(1+c)+2.09*l,u=2.09*(1+c)+.84*l,f=1/0,d=0,m=0;function x(_,y,S){let T=_*t+y*n,A=S-Math.abs(T);if(A<=0)return!0;if(A<f){let w=T<0?-1:1;f=A,d=w*_,m=w*y}return!1}if(x(i,-r,h)||x(o,-a,h)||x(r,i,u)||x(a,o,u))return 0;let g=f*.5+.001;s.x-=g*d,s.z-=g*m,e.x+=g*d,e.z+=g*m;let p=Math.max(0,(s.vx-e.vx)*d+(s.vz-e.vz)*m);if(!p)return 0;let M=.585*p;return s.vx-=M*d,s.vz-=M*m,e.vx+=M*d,e.vz+=M*m,p}var dh=class{constructor(e,t=0){this.track=e,this.car=new vo,this.best=t,this.active=!1,this.input={},this.link=this.longest=this.grace=0,this.near=!1,this.distance=0}reset(e,t){this.link=this.longest=this.grace=0,this.near=!1,this.hold=this.cooldown=this.time=0;let n=this.track.at(t.m+13,-2.25);this.car.reset(n.x,n.z,n.heading);let i=this.car.speed=e.speed;this.car.vx=-Math.sin(n.heading)*i,this.car.vz=-Math.cos(n.heading)*i,this.distance=Math.hypot(e.x-n.x,e.z-n.z),this.input={throttle:0,brake:0,handbrake:0,steer:0,boost:0}}step(e,t,n,i){if(!this.active)return 0;let{car:r,track:o,input:a}=this,c=o.nearest(r.x,r.z),l=L_(c.m,t.m,o.length),h=Math.max(9,.615*r.speed),u=mn(o.at(c.m+32).heading,c.heading),f=-1.52+.66*Math.sin(c.m*.018)-ot(u*1.44,-1.52,1.52),d=Math.abs(l)<11?ot(f-.46*(t.lateral-f),-5,5):f,m=o.at(c.m+h,d),x=Math.atan2(r.x-m.x,r.z-m.z),g=mn(x,r.heading-r.slip),p=Math.max(Math.abs(u),Math.abs(mn(o.at(c.m+51).heading,o.at(c.m+22).heading))),M=ot(Math.sqrt(434/Math.max(p,.09)),19.8,46)*(1-.064*n),_=Math.max(0,e.speed+(12+.22*e.speed-l)*.62),y=Math.min(M,_);a.steer=ot(2.64*g,-1,1),a.throttle=ot(.26+(y-r.speed)*.75,0,1),a.brake=r.speed>.5?ot((r.speed-y-1.35)*.45,0,.84):0,a.boost=+(l<-22&&p<.17&&y>r.speed+2),this.hold=Math.max(0,this.hold-i),this.cooldown=Math.max(0,this.cooldown-i),!this.cooldown&&Math.abs(a.steer)>.57&&r.speed>14&&Math.abs(c.lateral)<5.8&&(this.hold=.115,this.cooldown=1.58),a.handbrake=+(this.hold>0),Math.abs(a.steer)>.64&&r.speed<y+1.3&&!a.brake&&(a.throttle=1),r.step(i,a,n);let S=D_(e,r);o.contain(r,o.nearest(r.x,r.z)),this.distance=Math.hypot(e.x-r.x,e.z-r.z);let T=e.slip*r.slip>0&&Math.abs(mn(e.heading,r.heading))<.99;return this.near=this.distance<24&&Math.min(e.drift,r.drift)>.12&&T,this.time+=i,S>2.6?this.breakLink():this.near?(this.grace=1.55,this.link+=i,this.longest=Math.max(this.link,this.longest),this.best=Math.max(this.longest,this.best)):this.grace>0&&(this.grace-=i,this.grace<=0&&this.breakLink()),S}breakLink(){this.grace=this.link=0,this.near=!1}};var ph=class{constructor(e){this.track=e,this.hold=this.cooldown=0,this.input={brake:0,throttle:0,boost:0,back:0,handbrake:0,steer:0}}plan(e,t,n,i){let{track:r,input:o}=this,a=e.speed,c=Math.max(9,.57*a),l=_=>r.at(_).heading,h=44;for(let _=0;_<=77;_+=7){let y=t.m+_+12,S=Math.abs(mn(l(y+12),l(y-12)))/24,T=Math.sqrt((14.94-n*1.8)/Math.max(1e-4,S)+Math.max(0,_-9)*24);h=Math.min(h,Math.max(18,T))}let u=mn(l(t.m+32),t.heading),f=ot(-u*3,-2.72,2.72)+.72*Math.sin(t.m*.031)*Math.min(1,t.m/280),d=r.at(t.m+c,f),m=Math.atan2(e.x-d.x,e.z-d.z),x=mn(m,e.heading-e.slip),g=2*a/Math.max(c,1)*x,p=Math.min(1.42,(16+3.3*e.drift)/Math.max(1,a))*(1-.115*n),M=ot(g/Math.max(.4,p),-1,1);return this.cooldown=Math.max(0,this.cooldown-i),this.hold=Math.max(0,this.hold-i),!this.cooldown&&Math.abs(M)>.68&&a>17.4&&Math.abs(t.lateral)<4.8&&(this.hold=.116,this.cooldown=1.49),o.handbrake=+(this.hold>0),o.steer=M,o.throttle=ot(.42+(h-a)*.84,0,1),o.brake=ot((a-h-.73)*.65,0,.97),Math.abs(M)>.69&&a<h+1.05&&o.brake<.16&&(o.throttle=1),o.boost=+(t.m>695&&t.m<737&&a<h-3.4&&Math.abs(M)<.21),o}};function fg(s){return!!(s.steer||s.handbrake||s.boost||s.throttle>.024||s.brake>.024)}function hr(s,e,t){let n=s.nearest(e.x,e.z);if(n.distance>9.64){let r=n.distance-9.64,o=Math.sign(n.lateral)*(9.64+.22*Math.tanh(r/.22));e.x=n.x+o*Math.cos(n.heading),e.z=n.z-o*Math.sin(n.heading);let a=(e.x-t.x)**2+(e.z-t.z)**2,c=.74+Math.sqrt(Math.max(0,4.08**2-a));e.y=Math.max(e.y+.82*ot(r,0,1),c)}let i=Math.abs(e.x)<14?1-Ke.smoothstep(Math.abs(e.z-186.35),1.83,5):0;e.y=ot(e.y,.23,5.68-.82*i)}var mh=class{constructor(e,t,n){this.camera=e,this.track=n,this.mode=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.reset(),t.addEventListener("pointerdown",i=>{i.button!==0||this.mode>=2||this.blocked||(t.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),t.addEventListener("pointermove",i=>{this.drag?.id!==i.pointerId||this.blocked||(this.orbit+=(this.drag.x-i.clientX)*.007,this.height=ot(this.height+(i.clientY-this.drag.y)*.016,-.76,3.5),this.drag.x=i.clientX,this.drag.y=i.clientY)}),t.addEventListener("lostpointercapture",()=>{this.drag=null})}reset(){this.yaw=this.orbit=this.height=this.shake=this.nitro=0,this.preview=1}change(){return this.mode=(this.mode+1)%4,this.height=this.orbit=this.preview=0,["\u041F\u043E\u0433\u043E\u043D\u044F","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043A\u0430\u043C\u0435\u0440\u0430","\u041A\u0430\u043F\u043E\u0442","\u0418\u0437 \u0441\u0430\u043B\u043E\u043D\u0430"][this.mode]}update(e,t,n,i,r,o,a=0){let c=this.camera,l=c.aspect,h=this.mode===2&&!r,u=this.mode===1,f=1-Math.exp(-t*7),d=e.heading-e.slip*.84;this.yaw+=mn(d,this.yaw)*f,i&&(this.preview*=Math.exp(-t*3.5),this.drag||(this.orbit*=1-f,this.height*=1-f)),this.shake*=Math.exp(-t*9),this.nitro=Ke.damp(this.nitro,e.boosting?1:0,7,t);let m=this.preview,x=this.reduced?0:this.shake,g=this.orbit-m*(.412+(this.reduced?0:.061*Math.sin(n*.21))),p=ot(e.speed/54,0,1),M=r?e.heading+Math.PI:this.yaw+g,_=x*Math.sin(102*n),y=ot((1.48-l)*20,0,18),S=this.reduced?0:p*7+this.nitro*9;if(this.inside=this.mode===3&&!r&&!!o,c.near=this.inside?.055:h?.155:.42,this.inside){let T=this.reduced?0:ot(e.lateralAccel*66e-5,-.013,.013);c.position.set(.3668+T,1.07+_*.021,.275+ot(e.accel*.0014,-.03,.018)).applyMatrix4(o),c.quaternion.setFromRotationMatrix(o),c.rotateY(-e.slip*.38),c.rotateX(-.091+_*.014),c.fov=67.5+y*.85+S*.47}else if(h){let T=Math.sin(e.heading),A=Math.cos(e.heading);c.position.set(e.x-T*.77,1.116+_*.033,e.z-A*.77),c.lookAt(e.x-T*14,.52,e.z-A*14),c.fov=67+y+S}else{let T=ot(1/l-.85,0,2),A=(u?8:5.76)+.57*p+T*(2.67-m*.36)-m*.46,w=(u?3.56:2.01)+this.height+p*.27-m*.82,b=c.position;b.set(e.x+Math.sin(M)*A,w+_*.11,e.z+Math.cos(M)*A),hr(this.track,b,e);let v=r?-1:1,E=(1-m)*v*(u?2:1.27),R=-m*Math.sin(g)*.78,C=r?0:a*(1-m)*(1-Ke.smoothstep(Math.abs(g),.25,1.2));c.lookAt(e.x-E*Math.sin(d)+R*Math.cos(M),.87+.13*m+C*(u?1.26:.72),e.z-E*Math.cos(d)-R*Math.sin(M)),c.fov=(u?56:49)-m*7+y+S+4.1*C}this.reduced||c.rotateZ(ot(-e.lateralAccel*.00145,-.037,.037)+_*.018),c.updateProjectionMatrix()}};var ud=[{at:0,name:"depot",from:[-1.01,5.28,.65,36.5,.12,.77,-.05,0],to:[-.45,5.04,1.06,38,.2,.89,0,0],iris:.0045,focus:-1.08},{at:18,name:"bonnet",from:[2.48,5.12,.78,34,-.07,.74,-.05,.01],to:[2.98,4.76,.51,37,-.25,.64,-.11,-.012],iris:.0034,focus:-1.58},{at:64,name:"daylight",from:[.55,5.13,1.22,43,.67,.99,.12,.022],to:[.01,6.17,2.13,52,1.08,1.23,-.24,0]},{at:172,name:"suspension",from:[.12,6.04,1.84,53,1.15,1.33,-.56,0],to:[-.035,5.52,1.16,49,1.26,1.59,-.78,-.011]},{at:300,name:"landfall",from:[.04,6.78,1.17,45,1.32,1.55,-.7,-.017],to:[-.69,5.13,.64,50,.6,1.34,-.17,-.037]},{at:411,name:"quay",from:[-2.87,5.65,.67,34,.16,.79,-.14,.016],to:[-1.79,5.98,1.12,36,.13,.78,0,-.018],iris:.0026,focus:-1.08},{at:540,name:"crane",from:[-.79,7.1,2.01,44,.85,.82,.19,-.018],to:[.22,8.82,5.02,54,2.29,1.06,0,.022]},{at:653,name:"switchback",fixed:[693,-7.95,1.31,18.3]},{at:732,name:"shops",from:[.22,6.26,2.3,53,1.29,1.21,-.28,-.015],to:[-.21,6.51,1.34,46,1.04,1.13,-.14,.012]},{at:881,name:"market",from:[1.72,6.1,.88,35,-.08,.83,.11,-.021],to:[2.76,5.08,.62,39,-.16,.7,.05,-.009],iris:.0025,focus:-1.23},{at:1002,name:"promenade",from:[.95,5.38,.61,39,.11,.9,.15,.021],to:[.061,5.8,1.91,46,.94,1.12,0,.006]},{at:1132,name:"bay",from:[-2.93,6.81,3.23,40,-.21,.67,.32,0],to:[-2.29,5.09,.71,37,-.08,.73,.04,-.024],iris:.002,focus:-.89},{at:1241,name:"arches",from:[-.43,6.71,1.81,52,1.11,1.18,0,.016],to:[.32,5.75,.96,47,.82,1.29,.23,-.011]},{at:1426,name:"flyby",fixed:[1460,8.17,1.85,18.7]},{at:1493,name:"marina",from:[-1.63,5.81,.71,37,0,.72,.13,-.013],to:[-2.84,4.93,1.07,37,-.23,.77,0,.01],iris:.0032,focus:-.97},{at:1604,name:"hairpin",from:[.14,8,4.96,48,1.38,.6,.16,.019],to:[.86,6.15,1.61,42,.56,.83,.32,-.006]},{at:1720,name:"home",from:[-.42,6.42,2.14,51,1.48,1.03,.15,-.024],to:[0,5.47,1.12,44,.83,.92,0,0]}],{lerp:F_,smoothstep:k_,degToRad:dg,radToDeg:pg}=Ke,gh=class{constructor(e){this.track=e,this.glass=new ce,this.aim=new U,this.bokeh=null}place(e,t,n,i,r){let{track:o,aim:a}=this,c=n.m,l=e.position,h=ud.findLastIndex(S=>c>=S.at),u=ud[h],f=ud[h+1]?.at??o.length,d=ot((c-u.at)/(f-u.at),0,1),m=h===0?(Math.sqrt(d+.02)-Math.sqrt(.02))/(Math.sqrt(1.02)-Math.sqrt(.02)):d,x=.46*m+.54*k_(m,0,1),g=ot(1.66/e.aspect,1,5),p=Math.min(1.49,Math.sqrt(g)),M=g**.98;this.fixed=!!u.fixed;let _,y=0;if(this.fixed){let[S,T,A,w]=u.fixed,b=o.at(S,T);l.set(b.x,A,b.z),a.set(t.x,.74,t.z),_=pg(2*Math.atan(Math.tan(dg(w*.5))*M))}else{let S=o.at(c-12),T=o.at(c+12),A=Math.atan2(S.x-T.x,S.z-T.z),w=A+.35*mn(t.heading-t.slip,A),b=L=>F_(u.from[L],u.to[L],x),v=w+b(0),E=b(1)*p,R=b(4),C=b(6);l.set(t.x+Math.sin(v)*E,b(2),t.z+Math.cos(v)*E),a.set(t.x-R*Math.sin(w)+C*Math.cos(w),b(5),t.z-R*Math.cos(w)-C*Math.sin(w)),_=pg(2*Math.atan(Math.tan(dg(.5*b(3)))*M/p)),y=b(7)-51e-5*t.lateralAccel}if(hr(o,l,t),e.lookAt(a),e.rotateZ(y),e.near=.29,e.fov=_,e.updateProjectionMatrix(),this.bokeh=null,r&&u.iris){let S=Math.hypot(l.x-t.x,l.y-.72,l.z-t.z);this.bokeh=this.glass.set(S+u.focus,u.iris/p)}return this.shutter=i>0?Math.min(.54,.0086/i):0,u.name}};var ys=s=>Math.max(0,Math.min(1,s)),ur=()=>2*Math.random()-1,U_=2*Math.PI;function N_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(e*1.38),e);for(let n=0;n<2;n++){let i=t.getChannelData(n);for(let[o,a]of[[6.12,.33],[12,.23],[18.4,.19],[22.1,-.28],[27.2,.38],[41.1,-.15],[55.7,.13]]){let c=Math.round((o+n*(.07+o*.011))/343*e);i[c]+=a,i[c+1]+=a*.27}let r=0;for(let o=Math.floor(e*.033);o<i.length;o++){let a=o/e;r+=(ur()-r)*(.42-.19*a),i[o]+=r*.025*Math.exp(-4.73*a)*Math.sqrt(48e3/e)}}return t}function z_(s,e){let t=Math.round(s.sampleRate*32/30),n=s.createBuffer(1,t,s.sampleRate),i=s.createBuffer(1,t,s.sampleRate),r=n.getChannelData(0),o=i.getChannelData(0),a=t/(32*e),c=Array.from({length:e},()=>1+.07*ur());for(let l=0;l<32*e;l++){let h=Math.round((l+.02*ur())*a)+t,u=c[l%e]*(1+.08*ur()),f=l%2?.6:1;for(let d=0;d<3*a;d++){let m=d/a,x=(h+d)%t,g=U_*m,p=u*(1-Math.exp(-50*m));r[x]+=p*Math.exp(-2.7*m)*(Math.sin(g)+.6*Math.sin(2.15*g)+.42*Math.sin(4.1*g)+.35*ur()),o[x]+=f*p*Math.exp(-1.6*m)*(Math.sin(.51*g)+.47*Math.sin(1.52*g)+.26*Math.sin(3.2*g))}}for(let l of[r,o]){let h=l.reduce((u,f)=>u+f,0)/t;for(let u=0;u<t;u++)l[u]=Math.tanh((l[u]-h)*1.85)}return[n,i]}var xh=class{constructor(e=4){this.cylinders=e,this.muted=this.paused=!1,this.spool=this.throttle=this.cut=this.nextHit=0}unlock(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!e||this.disabled))try{this.ctx||this.setup(new e),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch(t){this.ctx?.close?.()?.catch(()=>{}),this.ctx=null,this.disabled=!0,console.warn("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",t)}}setMuted(e){this.muted=e,this.volume()}setPaused(e){this.paused=e,this.volume()}volume(){this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.paused?0:.61,this.ctx.currentTime,.015)}setup(e){this.ctx=e,this.bus=e.createGain(),this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=Math.min(17400,e.sampleRate*.45),this.cabin.Q.value=-.65,this.bus.connect(t).connect(this.cabin).connect(this.master).connect(e.destination);let n=e.createConvolver();n.normalize=!1,n.buffer=N_(e),this.room=e.createGain(),this.room.gain.value=0,this.bus.connect(n).connect(this.room).connect(t);let i=e.createChannelMerger(2),r=e.createGain();r.gain.value=.15,this.bus.connect(r);for(let l=0;l<2;l++){let h=e.createDelay(.1);h.delayTime.value=l?.049:.031,r.connect(h).connect(i,0,l)}i.connect(t),this.noise=e.createBuffer(1,3*e.sampleRate,e.sampleRate);let o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=ur();let[a,c]=z_(e,this.cylinders);this.ownPan=e.createStereoPanner(),this.ownGain=e.createGain(),this.ownPan.connect(this.ownGain).connect(this.bus),this.engine=this.layer("lowpass",.72,a,this.ownPan),this.partnerPan=e.createStereoPanner(),this.partnerPan.connect(this.bus),this.secondEngine=this.layer("lowpass",.67,a,this.partnerPan),this.intake=this.layer("lowpass",1.2,c,this.ownPan),this.combustion=this.layer("bandpass",.85,this.noise,this.ownPan),this.turbo=this.layer("bandpass",4,this.noise,this.ownPan),this.road=this.layer("lowpass",.55),this.rain=this.layer("bandpass",.52),this.spray=this.layer("highpass",.51),this.trainPan=e.createStereoPanner(),this.trainPan.connect(this.bus),this.flange=this.layer("bandpass",7.2,this.noise,this.trainPan),this.rail=this.layer("lowpass",.71,this.noise,this.trainPan),this.rubber=this.layer("bandpass",10,this.noise,this.ownPan),this.squeal=this.layer("bandpass",19,this.noise,this.ownPan),this.whistle=e.createOscillator(),this.whistleGain=e.createGain(),this.whistleGain.gain.value=0,this.whistle.connect(this.whistleGain).connect(this.ownPan),this.whistle.start(),this.volume()}layer(e,t,n=this.noise,i=this.bus){let r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;let o=this.ctx.createBiquadFilter();o.type=e,o.Q.value=t;let a=this.ctx.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(i),r.start(0,n===this.noise?Math.random()*n.duration:0),(c,l,h,u)=>{u&&r.playbackRate.setTargetAtTime(u,c,.023),o.frequency.setTargetAtTime(l,c,.035),a.gain.setTargetAtTime(h,c,.02)}}burst(e,t,n,i,r,o=!1){let a=this.ctx,c=o?a.createOscillator():a.createBufferSource(),l=a.createGain(),h=c;o||(c.buffer=this.noise,h=a.createBiquadFilter(),h.type="bandpass",h.Q.value=.9,c.connect(h)),h.frequency.setValueAtTime(t,e),h.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(l).connect(this.bus),c.start(e),c.stop(e+i)}crash(e){if(!this.ctx||this.paused||this.muted||e<1)return;let t=this.ctx.currentTime;if(t<this.nextHit)return;this.nextHit=t+.15;let n=ys(e/14);this.burst(t,170,38,.27,.52*n,!0),this.burst(t,1900,140,.64,1.8*n),this.burst(t+.04,3800,850,.4,.57*n)}bellow(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;for(let[n,i,r]of[[0,89,.16],[.062,102,.105],[.18,156,.059]])this.burst(t+n,i,i*.48,2.61,.76*r*e,!0),this.burst(t+n,i*4.1,i*1.27,2.39,1.82*e)}collapse(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;this.burst(t,101,29,1.97,.49*e,!0),this.burst(t,1230,72,2.41,3.18*e),this.burst(t+.18,161,54,2.84,4.61*e);for(let n=0;n<8;n++){let i=n/8;this.burst(t+.04+i*i*1.78,2160-980*i,213+70*i,.81,.5*(1-i*.46)*e)}}update(e,{throttle:t=0,brake:n=0,handbrake:i=0},r,o,a,c,l,h){if(!this.ctx||this.paused||this.muted||this.ctx.state!=="running")return;let u=this.ctx.currentTime,f=o?.shelter||0,d=o?.rain||0;this.room.gain.setTargetAtTime(.42*f,u,.108),this.cabin.frequency.setTargetAtTime(a?3550:Math.min(17400,this.ctx.sampleRate*.45),u,.055);let m=Math.max(650,e.rpm),x=ys(m/8e3),g=ys(e.speed/65),p=e.boosting?1:0,M=e.gear>this.gear&&this.gear>0,_=this.throttle>.65&&t<.35;if(M&&(this.cut=u+.095),(M||_)&&this.spool>.32){this.burst(u,5200,1200,.5,.74*this.spool);for(let L=0;L<(M?1:3);L++){let I=u+.045+L*(.085+.022*ur()),D=this.spool/(L+1);this.burst(I,175,44,.12,.3*D,!0),this.burst(I,2900,280,.15,1.15*D)}this.spool*=.52}this.gear=e.gear,this.throttle=t;let y=u<this.cut?0:e.gear===-1?n:t;this.spool+=(y*ys((x-.18)*1.7)-this.spool)*(1-Math.exp(-r*5));let S=h?.position||e,T=h?.heading??e.heading,A=Math.sqrt(h?.rate??1),w=(L,I,D)=>Math.max(-1,Math.min(1,(L*Math.cos(T)-I*Math.sin(T))/D)),b=1,v=1,E=0;if(h){let L=e.x-S.x,I=e.z-S.z,D=Math.max(1,Math.hypot(L,I));if(v=ys(7/D)**.83,E=w(L,I,D),h.fixed){let O=(e.vx*L+e.vz*I)/D;b=343/(343+Math.min(85,Math.max(-85,O)))}}this.ownPan.pan.setTargetAtTime(E,u,.055),this.ownGain.gain.setTargetAtTime(v,u,.055);let R=m/3600*(1+(.015-.012*x)*Math.sin(17*u))*b*A;if(this.engine(u,340+1680*x+550*y,.2+.19*y+.07*x,R),this.intake(u,230+640*x,.08+.23*y,R),this.combustion(u,440+1170*x,.05+.34*x*y+.25*p),this.turbo(u,1500+2300*this.spool,.14*this.spool+.46*p),this.whistle.frequency.setTargetAtTime(920+2070*this.spool,u,.09),this.whistleGain.gain.setTargetAtTime(.012*this.spool,u,.08),this.road(u,370+g*1100,.43*g+.22*p),this.rain(u,a?1870:3520,(.096-.065*f)*d),this.spray(u,2800+910*g,(.066+.122*d)*g*(1-.56*f)),l?.active){let L=l.car,I=L.x-S.x,D=L.z-S.z,O=Math.max(1,Math.hypot(I,D)),z=ys(7/O)*(.17+.095*l.input.throttle),ee=(((h?.fixed?0:e.vx)-L.vx)*I+((h?.fixed?0:e.vz)-L.vz)*D)/O,Z=343/(343-Math.min(86,Math.max(-86,ee)));this.partnerPan.pan.setTargetAtTime(w(I,D,O),u,.046),this.secondEngine(u,342+L.rpm*.219,z,L.rpm/3600*Z*A)}else this.secondEngine(u,380,0);if(c){let L=c.x-S.x,I=c.z-S.z,D=Math.hypot(L,I,c.y),O=(this.lastTrain-D)/Math.max(.01,r),z=this.lastTrain?343/(343-Math.max(-65,Math.min(65,O))):1;this.lastTrain=D;let ee=ys((103-D)/91)**2;this.trainPan.pan.setTargetAtTime(w(L,I,D),u,.057),this.flange(u,1623*z,.125*ee,z),this.rail(u,367*z,.76*ee*(.77+.23*Math.cos(49*u)),z)}let C=Math.max(e.drift,i*.68*ys(e.speed/10));this.rubber(u,850+260*C+83*Math.sin(u*13),1.35*C),this.squeal(u,1880-270*C+110*Math.sin(u*21),.87*C)}};var qt=Math.random,ka=s=>Math.max(0,Math.min(1,s));function O_(){let e=new Uint8Array(16384),t=Float32Array.from({length:4096},qt),n=(o,a)=>t[(a&63)*64+(o&63)];function i(o,a){let c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,f=h*h*(3-2*h),d=u*u*(3-2*u),m=(1-f)*n(c,l)+f*n(c+1,l),x=(1-f)*n(c,l+1)+f*n(c+1,l+1);return m+(x-m)*d}for(let o=0;o<e.length;o++){let a=(o%128+.5)*2/128-1,c=(Math.floor(o/128)+.5)*2/128-1,l=2.7*a+i(4*a,4*c),h=2.7*c+i(4*a+9,4*c),u=0;for(let d=1;d<=16;d*=2)u+=(i(d*l,d*h)-.5)/d;let f=ka(1-a*a-c*c);e[o]=255*ka(f*(f+u*1.2))}let r=new pn(e,128,128,Qn);return r.generateMipmaps=!0,r.minFilter=Ft,r.magFilter=ct,r.needsUpdate=!0,r}var Ua=class{constructor(e,t,n,i,r,o,a){this.capacity=n,this.clock=t,this.track=o===1,this.limit=this.track?24:2.5,this.logSize=this.track?12288:o===2?3072:4608,this.log=new Float32Array(this.logSize*12),this.selected=new Uint16Array(n);let c=new $s,l=new Tt;c.index=l.index,c.setAttribute("position",l.attributes.position),this.buffer=new Ta(new Float32Array(n*12),12),this.buffer.setUsage(Ln);for(let[u,f]of["a","b","c"].entries())c.setAttribute(f,new pi(this.buffer,4,u*4));let h=new pt({uniforms:{clock:t,cloud:{value:a},ambientMist:{value:new U(1,1,1)}},transparent:!0,depthWrite:!1,side:xt,blending:o===3?In:Oi,vertexShader:`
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
        }`});h.forceSinglePass=!0,this.mesh=new Ge(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=o,e.add(this.mesh),this.reset()}reset(){this.logIndex=this.count=0,this.snapshot=null,this.head=this.mesh.geometry.instanceCount=0,this.until=0,this.mesh.visible=!1,this.buffer.clearUpdateRanges()}emit(e,t,n,i,r,o,a,c,l,h,u,f){let d=this.buffer.array,m=this.head*12;d[m]=t,d[m+1]=n,d[m+2]=i,d[m+3]=r,d[m+4]=o,d[m+5]=a,d[m+6]=c,d[m+7]=l,d[m+8]=h,d[m+9]=u,d[m+10]=f,d[m+11]=this.clock.value;for(let g=0;g<12;g++)this.log[this.logIndex*12+g]=d[m+g];this.logIndex=(this.logIndex+1)%this.logSize,this.count=Math.min(this.logSize,this.count+1),this.buffer.addUpdateRange(m,12),this.buffer.needsUpdate=!0,this.head=(this.head+1)%this.capacity;let x=this.mesh.geometry;x.instanceCount=Math.min(x.instanceCount+1,this.capacity),this.until=Math.max(this.until,this.clock.value+e),this.mesh.visible=!0}seek(){let{buffer:e,mesh:t,selected:n,log:i,logSize:r,clock:o}=this;this.snapshot??(this.snapshot={data:e.array.slice(),count:t.geometry.instanceCount,visible:t.visible});let a=0;for(let c=0;c<this.count&&a<this.capacity;c++){let l=(this.logIndex+r-1-c)%r,h=l*12,u=o.value-i[h+11];if(u>this.limit)break;u>=-1e-4&&(this.track||u<i[h+7])&&(n[a++]=l)}for(let c=0;c<a;c++){let l=n[a-1-c]*12;for(let h=0;h<12;h++)e.array[c*12+h]=i[l+h]}t.geometry.instanceCount=a,t.visible=a>0,e.clearUpdateRanges(),a&&e.addUpdateRange(0,12*a),e.needsUpdate=!0}resume(){this.snapshot&&(this.buffer.array.set(this.snapshot.data),this.buffer.clearUpdateRanges(),this.buffer.needsUpdate=!0,this.mesh.geometry.instanceCount=this.snapshot.count,this.mesh.visible=this.snapshot.visible,this.snapshot=null)}},B_=`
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
`,V_=`
  float density = texture2D(cloud, coord).r;
  gl_FragColor = vec4(tint.rgb * (0.83 + density * 0.27), tint.a * density);
`,H_=`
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
`,G_=`
  float falloff = 1.0 - abs(2.0 * coord.y - 1.0);
  gl_FragColor = vec4(tint.rgb, tint.a * falloff * smoothstep(0.,0.9,coord.x));
`,W_=`
  if (age >= 24.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 edge = mix(a, b, coord.y);
  vec2 p = edge.xy + edge.zw * position.x * 2.0;
  vec4 eye = modelViewMatrix * vec4(p.x, 0.012, p.y, 1.);
  gl_Position = projectionMatrix * eye;
  coord.y = mix(c.x, c.y, coord.y);
  float fade = (1.0 - smoothstep(15.0, 24.0, age)) * (1.0 - smoothstep(25., 72., -eye.z));
  tint = vec4(0.005,0.008,0.012,c.z * fade);
`,X_=`
  float x = coord.x;
  float outer = smoothstep(0.,0.09,min(x, 1.0-x));
  float grooves = smoothstep(0.06,0.17,abs(fract(x*4.0 + 0.5) - 0.5));
  float rubber = 0.8 + 0.1*sin(93.0*x) + 0.1*sin(68.0*coord.y + abs(x-0.5)*12.0);
  gl_FragColor = vec4(tint.rgb, tint.a * outer * rubber * (0.52 + 0.48*grooves));
`,Na=class{constructor(e){this.clock={value:0},this.tracks=new Ua(e,this.clock,3072,W_,X_,1),this.clouds=new Ua(e,this.clock,320,B_,V_,2,O_()),this.streaks=new Ua(e,this.clock,256,H_,G_,3),this.wheels=[{side:-1},{side:1}],this.reset()}reset(){this.liveTime=null,this.clock.value=0,this.tracks.reset(),this.clouds.reset(),this.streaks.reset();for(let e of this.wheels)e.mark=!1,e.smoke=e.drops=e.mist=e.length=0}rewind(e){this.liveTime??(this.liveTime=this.clock.value),this.clock.value=this.liveTime-e;for(let t of[this.tracks,this.clouds,this.streaks])t.seek()}resume(){if(this.liveTime!=null){this.clock.value=this.liveTime,this.liveTime=null;for(let e of[this.tracks,this.clouds,this.streaks])e.resume()}}impact(e,t,n,i,r){let o=ka(r/18);for(let a=0;a<70*o;a++){let c=qt()*Math.PI*2,l=1+qt()*(3+8*o),h=.12+qt()*.44,u=.15+qt()*.53;this.streaks.emit(u,e,.13+qt()*.26,t,.018+qt()*.032,n*h+Math.cos(c)*l,qt()*4.8,i*h+Math.sin(c)*l,u,1,.009+qt()*.026,qt())}}update(e,t,n,i){if(this.clock.value+=n,i){let g=i.day*(1-.71*i.shelter);this.clouds.mesh.material.uniforms.ambientMist.value.set(.058+g*1.05,.09+g*.96,.134+g*.85)}for(let g of[this.clouds,this.streaks,this.tracks])this.clock.value>=g.until&&(g.mesh.visible=!1);let r=Math.sin(e.heading),o=Math.cos(e.heading),a=e.heading-e.slip,c=ka((e.speed-3)/24),l=c*(i?(i.wetness+.47*i.rain)*(1-.58*i.shelter):1),h=Math.max(e.drift,(t.handbrake||0)*c*.74),u=.098+.046*h,f=u*Math.cos(a),d=-u*Math.sin(a),m=t.brake||t.handbrake?1:.28,x=Math.min(n,.08);for(let g of this.wheels){let p=g.side,M=e.x+r*1.164+o*p*.71,_=e.z+o*1.164-r*p*.71,y=g.mark?Math.hypot(M-g.x,_-g.z):0;h<.09?g.mark=!1:(!g.mark||y>.32)&&(g.mark&&y<5&&(this.tracks.emit(24,g.x,g.z,g.nx,g.nz,M,_,f,d,g.length,g.length+y,.72*h),g.length=(g.length+y)%1e3),Object.assign(g,{mark:!0,x:M,z:_,nx:f,nz:d}));let S=Math.abs(e.wheelSpin*.335-e.speed),T=h*(.72+.28*ka(S/5))*(1-.39*l);for(g.smoke+=x*T*Math.min(57,20+e.speed),g.mist+=x*22*l,g.drops+=x*105*l;g.smoke>=1||g.mist>=1||g.drops>=1;){let A=qt()*x,w=M-e.vx*A,b=_-e.vz*A,v=g.drops>=1,E=!v&&g.mist>=1,R=p*(qt()+.2)*(v?2.4:1.35),C=v?.28+qt()*.53:.12+qt()*.22,L=e.vx*C+o*R,I=e.vz*C-r*R;if(v){g.drops--;let D=.12+qt()*.25;this.streaks.emit(D,w,.09,b,-.014,L,qt()*2.1,I,D,l*.44,.006+qt()*.009,0)}else{E?g.mist--:g.smoke--;let D=E?.25+qt()*.24:1.6+qt()*.85,O=(E?-.82:.64)*(.84+qt()*.62),z=E?.18*l:.38*T;this.clouds.emit(D,w,E?.12:.24,b,O,L,qt(),I,D,z,qt()*6.28,m)}}}}};var bh=class{constructor(e=!1){let t=this.n=e?64:96,n=this.h=e?12:18;this.scale=t/32,this.bytes=new Uint8Array(t*n*t),this.texture=new oi(this.bytes,t,n,t),this.texture.format=Qn,this.texture.magFilter=this.texture.minFilter=ct,this.texture.needsUpdate=!0,this.anchor=new U,this.active=!1,this.uniforms={wheelMist:{value:this.texture},mistOrigin:{value:this.anchor},mistActive:{value:!1},secondMotor:{value:new He},rearPower:{value:new ce}}}update(e,t,n,i){let{scale:r,anchor:o,uniforms:a}=this,c=t.clouds.mesh.visible||!!n?.clouds.mesh.visible;this.active=a.mistActive.value=c;let l=u=>.32+.68*Math.min(1,Math.max(0,-u.accel)*.135);if(a.rearPower.value.set(l(e),n?l(i):0),n&&a.secondMotor.value.set(i.x,i.z,Math.cos(i.heading),Math.sin(i.heading)),!c)return;let h=u=>Math.floor(u*r)/r-16;o.set(h(e.x),0,h(e.z)),this.bytes.fill(0),t.clouds.mesh.visible&&this.add(t),n?.clouds.mesh.visible&&this.add(n),this.texture.needsUpdate=!0}add(e){let t=e.clouds.buffer.array,n=e.clock.value,i=e.clouds.mesh.geometry.instanceCount,{scale:r,anchor:o}=this;for(let a=0;a<12*i;a+=12){let c=n-t[a+11],l=t[a+7];if(c>=l||c<-1e-4)continue;let h=(1-Math.exp(-1.9*c))/1.9,u=t[a+9]+c*Math.sin(5.7*t[a+9]),f=t[a+3]<0,d=t[a]+t[a+4]*h+Math.sin(u)*c*.3-o.x,m=t[a+2]+t[a+6]*h+Math.cos(u)*c*.3-o.z;if(d<0||d>32||m<0||m>32)continue;let x=t[a+1]+t[a+5]*h+(f?.04:.32)*c,g=Math.min(1,Math.max(0,c/l)),p=.54*Math.abs(t[a+3])*(1+(f?1.35:3.5)*Math.sqrt(g)),M=p*(f?.43:.88),_=Math.min(1,d*.46,m*.46,(32-d)*.46,(32-m)*.46),y=.76*t[a+8]*(1-g)*_/p;this.deposit(d*r-.5,x*r-.5,m*r-.5,Math.max(.92,p*r),Math.max(.87,M*r),y)}}deposit(e,t,n,i,r,o){let{n:a,h:c,bytes:l}=this,h=Math.max(0,Math.ceil(e-i)),u=Math.min(a-1,Math.floor(e+i)),f=Math.max(0,Math.ceil(t-r)),d=Math.min(c-1,Math.floor(t+r)),m=Math.max(0,Math.ceil(n-i)),x=Math.min(a-1,Math.floor(n+i)),g=1/(i*i),p=1/(r*r);for(let M=m;M<=x;M++)for(let _=f;_<=d;_++){let y=a*(c*M+_),S=1-(M-n)**2*g-(_-t)**2*p;if(!(S<=0))for(let T=h;T<=u;T++){let A=S-(T-e)**2*g;A>0&&(l[y+T]=Math.min(255,l[y+T]+Math.round(63.75*o*A*A)))}}}};var vh=class{constructor(e,t=0,n=0){this.length=e,this.record=t,this.bestLap=n,this.reset()}reset(){this.outlap=!1,this.total=this.lapTime=this.progress=this.last=0,this.lap=1,this.cancel()}join(e){this.reset(),this.progress=this.last=e,this.outlap=e>0}cancel(){this.streak=this.grace=this.chain=0,this.multiplier=1}bank(){let e=Math.round(this.chain);return this.total+=e,this.record=Math.max(this.record,this.total),this.cancel(),e}update(e,t,n,i){let r=t-this.last;r>this.length/2&&(r-=this.length),r<-this.length/2&&(r+=this.length),this.last=t,this.progress+=r,this.lapTime+=n;let o={};return i>3.3?(this.chain>3&&(o.lost=!0),this.cancel()):e.drift>.1&&e.speed>7?(this.streak+=n*e.drift,this.multiplier=ot(1+Math.floor(this.streak/1.04),1,5),this.grace=1.55,this.chain+=n*e.speed*e.drift*this.multiplier*12):this.grace>0&&(this.grace-=n,this.grace<=0&&(o.points=this.bank())),this.progress>=this.length-.005&&(this.progress-=this.length,this.outlap?this.outlap=!1:(this.lap++,o.lapTime=this.lapTime,this.bestLap=this.bestLap?Math.min(this.lapTime,this.bestLap):this.lapTime),this.lapTime=0,o.points=this.bank()),o}};var za=class s extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,i=t.color!==void 0?new ge(t.color):new ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Zn,u=new U,f=new U,d=new U,m=new Ee,x=new U(0,0,-1),g=new He,p=new U,M=new U,_=new He,y=new Ee,S=this.camera,T=new Gt(r,o,{samples:l,type:tn}),A=new pt({name:c.name!==void 0?c.name:"unspecified",uniforms:th.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(w,b,v){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),m.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),M.subVectors(f,x),M.reflect(u).negate(),M.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(M),S.far=v.far,S.updateMatrixWorld(),S.projectionMatrix.copy(v.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=S.projectionMatrix;_.x=(Math.sign(g.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(g.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],g.multiplyScalar(2/g.dot(_)),R.elements[2]=g.x,R.elements[6]=g.y,R.elements[10]=g.z+1-a,R.elements[14]=g.w,n.visible=!1;let C=w.getRenderTarget(),L=w.xr.enabled,I=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(T),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(b,S),w.xr.enabled=L,w.shadowMap.autoUpdate=I,w.setRenderTarget(C);let D=v.viewport;D!==void 0&&w.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};za.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Pt=Object.freeze({rows:4096,road:56,width:128,curb:4,probeCols:12,probeRows:1024,probeHeights:[.58,2.55],lateral:10.4,probeSpan:9.75,sun:[.53,.18,-1],hall:{lo:102,hi:206,side:13.6,bay:8}}),mg=[[0,[-13.57,0,206],[0,0,-104],[0,14,0],[1,0,0]],[512,[13.57,0,102],[0,0,104],[0,14,0],[-1,0,0]],[1024,[-13.6,11.8,206],[0,0,-104],[13.6,4.7,0],[.327,-.945,0]],[1536,[13.6,11.8,102],[0,0,104],[-13.6,4.7,0],[-.327,-.945,0]],[2048,[-13.6,.04,206],[0,0,-104],[4,0,0],[0,1,0]],[2560,[13.6,.04,102],[0,0,104],[-4,0,0],[0,1,0]]],gg=512,fr=Object.freeze({shape:[256,12,256],base:[-464,0,-296],span:[512,18,640]});function nn(s,e,t,n,i,r=[0,-1,0]){var a;((a=s.userData).sources??(a.sources=[])).push([...e,...t.map(c=>c*n),i,...r])}var xg=new Qt(1,1,1),q_=new mi(.5,.5,1,10),j_=new U(0,1,0),Y_=new Rt,ye=(s,e,t)=>new U(s,e,t),gn=(s,e,t)=>new Rt().setFromEuler(new Cn(s,e,t,"YXZ"));function wt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function li(s,e){let t=new Map,n=new ge,i=new Ee,r=new U,o=new U,a=new Rt,c=new U;function l(m,x,g,p,M,_,y){let S=[m.id,x.id,y].join("/");t.has(S)||t.set(S,{geometry:m,material:x,casts:y,matrices:[],colors:[]});let T=t.get(S),A=Array.isArray(g)?n.fromArray(g):n.set(g);T.colors.push(A.r,A.g,A.b),i.compose(p,_,M).toArray(T.matrices,T.matrices.length)}function h(m,x,g,p,M,_,y,S,T=Y_,A=!0){l(xg,m,x,o.set(g,p,M),c.set(_,y,S),T,A)}function u(m,x,g,p,M,_=0,y=!1){r.subVectors(p,g);let S=r.length();S<.001||l(_?xg:q_,m,x,o.lerpVectors(g,p,.5),c.set(M,S,_||M),a.setFromUnitVectors(j_,r.normalize()),y)}function f(m,x,g,p,M=!1){for(let _=1;_<g.length;_++)u(m,x,g[_-1],g[_],p,0,M)}function d(){for(let m of t.values()){let x=new Nt(m.geometry,m.material,m.colors.length/3);x.instanceMatrix.array.set(m.matrices),x.instanceColor=new xn(new Float32Array(m.colors),3),x.castShadow=m.casts&&!m.material.transparent&&!m.material.isMeshBasicMaterial,x.receiveShadow=!!m.material.isMeshStandardMaterial,x.name=e+" / "+m.material.name,m.material.isMeshBasicMaterial&&(x.userData.lightSource=!0),s.add(x)}}return{block:h,strut:u,run:f,commit:d}}function wi(s,e,t,n=.4){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Yt(i);return r.colorSpace=dt,r.anisotropy=8,new Xe({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.44})}function bg(s,e,{block:t,strut:n,run:i},r,o){let a=wt(8960),c=new Xe({name:"Tyre stock",roughness:.91,metalness:.02}),l=new Xe({name:"Tool steel",roughness:.52,metalness:.39}),h=new Xe({name:"Wooden pallets",roughness:.82});for(let C of[c,l,h])C.userData.lightChart="props";let u=1646628,f=11019804,d=10591630,m=12369068,x=13089175,g=[f,1790283,3426665,8536618],p=[[.201,-.078],[.203,-.097],[.213,-.103],[.228,-.098],[.267,-.109],[.289,-.104],[.309,-.084],[.315,-.058],[.306,-.053],[.315,-.048],[.315,-.006],[.306,-.001],[.315,.004],[.315,.049],[.306,.054],[.315,.059],[.309,.084],[.289,.104],[.267,.109],[.228,.098],[.213,.103],[.203,.097],[.201,.078],[.291,.065],[.291,-.065],[.201,-.078]],M=new xa(p.map(([C,L])=>new ce(C,L)),24),_=[],y=new ge;function S(C,L,I,D,O=!1){let z=gn(O?Math.PI/2:0,D,0),ee=new Ee().compose(ye(C,L,I),z,ye(1,1,1));_.push([ee,.012+a()*.013])}let T=[[-1,106,1],[-1,122,2],[-1,146,3],[-1,162,0],[-1,178,2],[-1,194,1],[1,114,2],[1,130,0],[1,138,3],[1,154,1],[1,170,2],[1,186,0]];for(let[C,L,I]of T){let D=g[I],O=(le,ve,Te)=>ye(C*(12.22-le),ve,L+C*Te),z=(le,ve,Te,$,ae,ne,Me,Se,Ne=!1,Ye=0)=>{let F=O(Te,$,ae);t(le,ve,F.x,F.y,F.z,ne,Me,Se,Ye?gn(0,Ye,0):void 0,Ne)},ee=(...le)=>z(l,...le),Z=(le,ve,Te,$=u)=>n(l,$,O(...le),O(...ve),Te);if(I===0||I===2){ee(D,0,.676,-.81,.75,1.1,1.67,!0),ee(u,.38,.693,-.81,.02,1.02,1.53),ee(d,0,1.245,-.81,.86,.074,1.736);for(let ve=0;ve<7;ve++){let Te=a()<.17?.05+.23*a():0,$=1.093-ve*.138;ee(D,.334+Te,$,-.81,.15,.124,1.483),ee(m,.422+Te,$+.048,-.81,.026,.022,1.42)}for(let ve of[-1,1])for(let Te of[-1,1])z(c,u,.29*ve,.06,-.81+.63*Te,.11,.142,.099);for(let ve=0;ve<4;ve++){let Te=-1.406+ve*.156;Z([.19,1.28,Te],[.19,1.53,Te],.096,[x,f,3363681,d][ve]),Z([.19,1.52,Te],[.19,1.57,Te],.049,ve%2?u:f)}ee(8859686,.18,1.371,-.32,.33,.207,.243),Z([.32,1.367,-.32],[.522,1.367,-.32],.053,d),Z([.52,1.214,-.14],[.52,1.491,-.451],.023,m);let le=I===0?[1,.47,.224]:[.461,.89,1];Z([-.286,1.28,-1.44],[-.44,1.97,-1.44],.036),Z([-.44,1.97,-1.44],[.22,2.11,-1.05],.036),ee(u,.212,2.087,-1.046,.24,.153,.566,!0),z(o,le.map(ve=>ve*5.72),.212,2.004,-1.046,.211,.029,.519),nn(s,O(.212,1.95,-1.046).toArray(),le,11.2,.37,[-C*.54,-1,.03])}else{for(let le of[.248,.947,1.642,2.332])ee(5267555,-.15,le,-.77,.89,.066,1.91,!0);for(let le of[.264,-.559])for(let ve of[-1.68,.145])ee(5923419,le,1.212,ve,.055,2.39,.056,!0);Z([-.565,.22,-1.61],[-.565,2.315,.136],.031),Z([-.565,.22,.136],[-.565,2.315,-1.61],.031);for(let le=0;le<3;le++)for(let ve=0;ve<3;ve++){if(a()<.19)continue;let Te=.219+a()*.313,$=.291+.693*le+Te*.5,ae=-1.354+.592*ve,ne=a()*.114;z(h,a()<.52?9201479:11766104,-.174+ne,$,ae,.598,Te,.537,!0),z(h,x,.129+ne,$,ae,.013,Te,.053),ee(x,.133+ne,$+.037,ae+.116,.012,.081,.129)}}for(let le=0;le<3;le++)z(h,6900015,-.083,.034,.73+le*.824,1.03,.122,.132);for(let le=0;le<6;le++)z(h,le%2?9136967:7623990,-.084,.126,.673+le*.331,1.03,.073,.282);if(I===1)for(let le=0;le<6;le++){let ve=O(-.097,.485,.936+.216*le);S(ve.x,ve.y,ve.z,0,!0)}else for(let le of[1.043,1.806]){let ve=3+Math.floor(a()*5);for(let Te=0;Te<ve;Te++){let $=O(-.06+.069*a(),.271+Te*.216,le+.056*a());S($.x,$.y,$.z,a()*.25)}}let re=O(-.04,2.32,-2.174),ue=[];for(let le=0;le<=72;le++){let ve=le*Math.PI/12;ue.push(ye(re.x+C*.0022*le,re.y-.47+.475*Math.cos(ve),re.z+.288*Math.sin(ve)))}ue.push(O(.189,1.16,-1.89),O(.31,.67,-1.78),O(.34,.21,-1.62)),i(r,I%2?9516571:2238249,ue,.029),Z([-.91,2.336,-2.174],[.26,2.336,-2.174],.067,d)}let A=new Nt(M,c,_.length);A.name="Service / spare tyres",_.forEach(([C,L],I)=>{A.setMatrixAt(I,C),A.setColorAt(I,y.setScalar(L))}),A.castShadow=A.receiveShadow=!0;let w=[],b=[0,2,4,7,15,18,20,22,24,25],v=p.length;for(let C=0;C<24;C+=2)for(let L=1;L<b.length;L++){let I=C*v+b[L-1],D=I+2*v,O=(C+2)*v+b[L],z=O-2*v;w.push(I,D,z,O,z,D)}let E=M.index,R=new Vi(w,1);A.onBeforeRender=(C,L,I)=>{let D=I.position;M.index=Math.abs(D.x)>48||D.z<59||D.z>249||D.y<0||I.parent?.isCubeCamera?R:E},A.onBeforeShadow=()=>{M.index=R},A.onAfterRender=A.onAfterShadow=()=>{M.index=E},e.add(A)}function vg(s){let e=new Xe({name:"Salt-etched panes",roughness:.27,metalness:.22,transparent:!0,opacity:.233,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{etched:{value:s.concrete},worn:{value:s.cracks}}),t.vertexShader=`varying vec4 pane;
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
      `)},e}var{lo:Oa,hi:Mh,side:wh,bay:yh}=Pt.hall,dr=2172201,_s=3753803,_h=8665129,yg=3762018,_g=12091456;var Mg=9737094,fd=15242793,wg=[4.75,5.8,6],K_=[8.7,2.75,.47],Sg=[7.8,.075,.012];function $i(s,e){let t=Ke.smoothstep;return t(e,Oa-8,Oa+7)*(1-t(e,Mh-7,Mh+8))*(1-t(Math.abs(s),wh-1,wh+4))}function Z_(){return wi(1536,208,(s,e,t)=>{s.fillStyle="#152e33",s.fillRect(0,0,e,t),s.strokeStyle="#bcc3ae",s.lineWidth=4,s.strokeRect(9,9,e-18,t-18),s.fillStyle="#f8ab47",s.fillRect(16,16,202,176),s.fillStyle="#132630",s.font="900 161px Arial",s.fillText("07",26,161),s.fillStyle="#ecebdd",s.font="700 93px sans-serif",s.fillText("\u6771\u6E7E\u57E0\u982D  \u8377\u5F79\u4E0A\u5C4B",290,106),s.font="bold 47px Arial",s.fillText("E A S T   P I E R     /     T R A N S I T   S H E D",298,170),s.fillStyle="#f8ab47",s.fillRect(1216,29,4,151),s.textAlign="center",s.font="900 93px Arial",s.fillText("\u2191  \u2191",1375,145)},.32)}function J_(){return wi(512,768,(s,e,t)=>{s.fillStyle="#e1dfbf",s.fillRect(0,0,e,t),s.fillStyle="#c1331c",s.fillRect(12,12,e-24,144),s.fillStyle="#fff",s.font="900 90px sans-serif",s.textAlign="center",s.fillText("\u706B\u6C17\u53B3\u7981",256,114),s.strokeStyle="#ac301c",s.lineWidth=30,s.beginPath(),s.arc(256,383,169,0,Math.PI*2),s.stroke(),s.fillStyle="#25282e",s.beginPath(),s.moveTo(252,234),s.bezierCurveTo(385,347,211,340,349,346),s.bezierCurveTo(375,583,100,539,171,364),s.bezierCurveTo(175,433,247,339,252,234),s.fill(),s.beginPath(),s.moveTo(130,261),s.lineTo(381,498),s.stroke(),s.font="bold 37px Arial",s.fillText("NO OPEN FLAMES",256,644),s.font="bold 39px sans-serif",s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916\u7ACB\u5165\u7981\u6B62",256,712);let n=wt(127);for(let i=0;i<6500;i++)s.fillStyle=i%5?"#3e30211f":"#ddd7c24b",s.fillRect(e*n(),t*n(),n()*6,n()*5)},.08)}function Tg(s,e){let t=new at;t.name="East Pier \u2022 Transit Shed 07";let n=li(t,"Transit shed"),{block:i,strut:r,run:o,commit:a}=n,c=wt(1248),l=(p,M,_)=>new Xe({name:p,roughness:M,metalness:_}),h=l("Oxidized metal",.59,.48),u=l("Painted concrete",.85,.01),f=vg(e),d=new ft({name:"Luminous tubes"}),m=Z_(),x=J_(),g=wi(512,192,(p,M,_)=>{p.fillStyle="#1c191a",p.fillRect(0,0,M,_),p.strokeStyle="#eda23d",p.lineWidth=6,p.strokeRect(12,12,M-24,_-24),p.fillStyle="#efa538",p.font="bold 117px Arial",p.textAlign="center",p.fillText("12.5 t",256,134)},.13);h.userData.wear="paint",u.userData.wear="masonry",h.userData.lightChart=u.userData.lightChart="hall";for(let p of[-1,1]){let M=wh*p,_=gn(0,-p*Math.PI/2,0),y=(A,w,b,v=0,E=!1,R=_s)=>r(h,R,A,w,b,v,E),S=(A,w,b,v,E,R,C,L,I=!1)=>i(h,A,w,b,v,E,R,C,L,I);i(u,6843494,p*12.13,-.55,154,3.38,1.04,104),i(u,7432536,M+p*.21,1.04,154,.42,2.08,104),i(u,11906454,M+p*.21,11.33,154,.42,1.66,104),i(u,3165777,M-p*.03,.93,154,.045,1.51,104),S(fd,M-p*.062,1.78,154,.024,.073,104),S(dr,M-p*.045,2.12,154,.33,.115,104);let T=gn(0,0,-p*Math.atan2(4.7,13.6));for(let A=0;A<10;A++){let w=(A+.5)/10;i(h,A%3?5329743:5656131,p*(1-w)*13.6,11.967+4.7*w,154,1.466,.15,104,T),S(_s,p*(1-w)*13.6,11.74+4.7*w,154,.19,.19,104,T,!0)}i(h,dr,M-p*.08,10.49,154,.42,.26,104),i(h,yg,M-p*.41,8.58,154,.74,.32,104),S(_g,M-p*.91,8.53,154,.34,.055,104);for(let A=Oa;A<=Mh;A+=yh){let w=M-p*.53;i(h,_s,w,5.94,A,1.04,11.88,.16);for(let C of[-.52,.52])i(h,yg,w+C,5.83,A,.097,11.66,.58),S(5662043,w+C-p*.055,5.67,A,.05,11.24,.05);i(u,9012596,w,.448,A,1.58,.895,1.34),S(_h,w,.927,A,1.38,.134,.98);for(let C of[1.3,5.36,8.49,11.17]){S(4608589,w-p*.615,C,A,.11,.62,.59);for(let L of[-.196,.196])for(let I of[-.176,.176])S(Mg,w-p*.691,C+I,A+L,.07,.058,.058)}let b=ye(M-p*.83,8.9,A);y(b,ye(p*8.98,11.68,A),.31,.31,!0),y(ye(M,11.68,A),ye(0,16.38,A),.35,.38,!0),y(ye(M,11.56,A),ye(0,11.56,A),.23,.22,!0);for(let C=0;C<9;C++){let L=I=>ye(p*(wh-I*1.51),I%2?11.5+.517*I:11.58,A);y(L(C),L(C+1),.13,.14,!0),C%2&&y(L(C),ye(L(C).x,11.64,A),.068,.074,!0)}if(A===Mh)break;let v=A+4,E=p<0&&[118,134,166,182].includes(A),R=E?6.62:2.18;for(let C=1;C<7;C++)i(h,_s,M,(10.48+R)/2,A+C*yh/7,.14,10.48-R,.069);for(let C=1;C<=5;C++)2.18+1.385*C>=R&&i(h,_s,M,2.18+1.385*C,v,.14,.064,8);if(E){i(h,8549730,M+p*.09,4.35,v,.22,4.51,7.86);for(let C=0;C<25;C++)S(4275768,M-p*.043,2.24+.175*C,v,.058,.043,7.72);S(_h,M-p*.07,6.6,v,.42,.43,7.84)}for(let C=0;C<7;C++)for(let L=0;L<6;L++){let I=2.873+1.385*L;if(I<R||c()<.26)continue;let D=c();i(f,D<.25?9678246:D<.7?7901842:12963243,M+p*.075,I,A+(C+.5)*yh/7,.022,1.318,1.08,void 0,!1)}A%24===6&&(y(ye(M-p*.1,2.18,A),ye(M-p*.1,10.43,A+8),.096,.09,!0),y(ye(M-p*.1,2.18,A+8),ye(M-p*.1,10.43,A),.096,.09,!0)),(A-Oa)%16===0&&(i(x,16777215,w-p*.73,3.6,A,.644,.967,.027,_,!1),S(_s,w-p*.94,5.66,A,.57,.16,1.38),i(d,K_,w-p*1.176,5.54,A,.195,.124,1.174,void 0,!1),nn(s,[w-p*1.198,5.39,A],[1,.414,.108],31,.61,[-p*.65,-1,0]));for(let C=0;C<3;C++){let L=2.53+.313*C;y(ye(M-p*1.23,L,A),ye(M-p*1.23,L,A+yh),.153-.03*C,0,!0,[_h,dr,Mg][C]);for(let I of[.42,4,7.38])y(ye(M-p*1.23,L,A+I),ye(M-p*1.23,L,A+I+.083),.218-.03*C,0,!1,_g)}if(c()<.42){let C=M-p*1.34;o(h,_h,[ye(C,2.52,A+.6),ye(C,2.79,A+.3),ye(C,6.36,A+.3),ye(C,6.65,A+1),ye(C,6.65,A+6.76),ye(C,6.27,A+7.15),ye(C,2.55,A+7.15)],.118),S(dr,C,4.65,A+.3,.45,.77,.62),i(d,Sg,C-p*.233,4.82,A+.3,.018,.032,.273,void 0,!1)}for(let C=0;C<2;C++){let L=[],I=.33+c()*.8;for(let D=0;D<=8;D++)L.push(ye(M-p*(1.46+C*.11),7.74-I*Math.sin(D/8*Math.PI),A+D));o(h,dr,L,.048)}for(let C of[-2,2]){let L=p*6.88,I=v+C,D=c()<.13;y(ye(L,11.59,I),ye(L,9.39,I),.049),S(_s,L,9.39,I,.44,.17,2.77,void 0,!0),i(d,D?5725276:wg,L,9.276,I,.33,.077,2.56,void 0,!1),D||nn(s,[L,9.125,I],[.56,.787,1],26,1.24)}S(_s,p*11.97,7.145,v,2.11,.119,8,void 0,!0),S(10374692,p*10.93,7.23,v,.074,.173,8);for(let C of[7.77,8.3])y(ye(10.91*p,C,A),ye(10.91*p,C,A+8),.058,0,!1,fd);for(let C=0;C<4;C++)S(12415797,p*10.91,7.78,A+C*2,.063,1.12,.067)}for(let A=0;A<8;A++){let w=Oa+4+A*13;i(u,6708826,p*12,-4.4,w,2.12,8.65,2.22)}}for(let p of[126,178]){for(let _ of[-1.27,1.27]){i(h,11751201,0,9.34,p+_,25.73,1.174,.47);for(let y of[8.74,9.93])i(h,14383401,0,y,p+_,25.97,.131,.74);for(let y=-12;y<=12;y++)i(h,8861460,y,9.34,p+_,.072,1.06,.69,void 0,!1)}let M=p===126?-7.64:9.06;i(h,5257257,M,10.19,p,3.76,.92,3.56),i(h,14980402,M,8.426,p,2.45,.56,2.66);for(let _ of[-1,1])r(h,dr,ye(M+_*.33,8.3,p),ye(M+_*.21,6.81,p),.056),i(d,Sg,M+_*.98,8.11,p+1.22,.143,.113,.143,void 0,!1);i(h,fd,M,6.71,p,.79,.6,.55),i(g,16777215,M,9.38,p+1.67,2.41,.92,.043,void 0,!1)}i(m,16777215,-.32,8.1,180,11.78,1.589,.115);for(let p of[-5,0,5])i(h,dr,p,8.41,179.68,.113,1.94,.077),i(d,wg,p,8.964,180.106,1.2,.055,.095,void 0,!1);return bg(s,t,n,h,d),a(),s.add(t),t}function dd(){let s=[],e=[],t=[],n=new ge;function i(o,a,c,l=20,h=12){let u=new bs(a.map(([x,g,p])=>ye(x,g,p))),f=s.length/3,d=ye(...c),m=new U;for(let x=0;x<=l;x++){let g=x/l,p=u.getPoint(g),M=u.getTangent(g);d.addScaledVector(M,-M.dot(d)).normalize(),m.crossVectors(M,d).normalize();let _=g*(a.length-1),y=Math.min(a.length-2,Math.floor(_)),S=T=>Ke.lerp(a[y][T],a[y+1][T],_-y);n.set(o);for(let T=0;T<h;T++){let A=2*Math.PI*T/h,w=p.clone().addScaledVector(d,S(3)*Math.cos(A)).addScaledVector(m,S(4)*Math.sin(A));s.push(...w.toArray());let b=1-.062*Math.cos(8*A)-.12*Math.sin(g*Math.PI)**8;if(e.push(n.r*b,n.g*b,n.b*b),x>0){let v=f+x*h+T,E=f+x*h+(T+1)%h;t.push(v-h,E-h,v,E-h,E,v)}}}}function r(){let o=new lt;return o.setAttribute("position",new Be(s,3)),o.setAttribute("color",new Be(e,3)),o.setIndex(t),o.computeVertexNormals(),o}return{piece:i,build:r}}var Ba=2106152,Va=1118742,Ag=4145992,$_=12894388,Eg=12924954;function Q_(){let{piece:s,build:e}=dd(),t=[0,1,0];s(Ba,[[.199,-.053,.103,.026,.023],[.18,-.028,.067,.037,.027],[.164,-.006,.035,.047,.023],[.165,.002,.021,.045,.016],[.183,.003,.013,.039,.012],[.186,.004,.009,.03,.004]],t),s(Ag,[[.2,-.05,.103,.019,.015],[.191,-.027,.073,.032,.022],[.181,-.003,.043,.038,.013],[.187,.005,.027,.031,.006],[.19,.005,.021,.014,.001]],t);for(let n=0;n<4;n++){let i=.033-.021*n,r=.158-i*i*2.7,o=[.0108,.0111,.0101,.0091][n];s(n===0?Ag:Ba,[[r+.005,i-.009,.036,o,o],[r+.022,i,.022,o,o*1.1],[r+.025,i,0,o,o],[r+.014,i+.001,-.019,o,o],[r-.004,i+.002,-.023,o,o*.92],[r-.016,i+.003,-.014,o*.78,o*.81],[r-.016,i+.003,-.01,.003,.002]],t,21),s(Va,[[r+.02,i,.025,o*.68,o*.57],[r+.028,i,.019,o*.92,o*.77],[r+.031,i,.01,o*.78,o*.48],[r+.031,i,.005,o*.32,.001]],t,8)}s(Ba,[[.169,-.016,.055,.023,.02],[.146,-.004,.03,.019,.016],[.142,.014,.016,.014,.015],[.141,.037,.006,.013,.012],[.141,.053,-.003,.011,.011],[.141,.057,-.003,.004,.002]],[1,0,0]);for(let n=0;n<2;n++){let i=n?1:-1;s(n?Eg:$_,[[.207,-.043+i*.021,.094,.002,.002],[.207,-.022+i*.028,.065,.0028,.0028],[.19,.002+i*.034,.043,.0022,.0022],[.19,.009+i*.033,.025,.001,.001]],t,14,6)}for(let[n,i]of[Ba,Va,Eg,Va].entries()){let r=.091+n*.0095;s(i,[[.2,-.05,r,.036,.032],[.201,-.054,r+.004,.038,.035],[.203,-.056,r+.011,.037,.033]],[1,0,0],4)}return e()}function eM(){let{piece:s,build:e}=dd(),t=[];for(let n=0;n<=22;n++){let i=n/22,r=.036+.031*i+.005*Math.sin(i*54)+.002*Math.cos(i*103);t.push([0,i,0,r,r*.9])}return s(1579553,t,[1,0,0],55,18),e()}function Rg(s,e){let t=Q_(),n=eM(),i=new Xe({name:"Stitched driving gloves",vertexColors:!0,roughness:.83,metalness:.022,emissive:526344,side:xt}),r=ye(0,1,0),o=[];for(let c of[-1,1]){let l=new Ge(t,i);l.scale.x=c;let h=c*.195;l.rotation.z=h,s.add(l);let u=ye(.204,-.056,.12),f=new Ge(n,i);e.add(f),o.push({glove:l,forearm:f,wrist:u,elbow:ye(.367+c*.232,.523,.136)})}let a=new U;return c=>{s.updateMatrix();for(let{glove:l,forearm:h,wrist:u,elbow:f}of o)l.visible=h.visible=c,c&&(l.updateMatrix(),h.position.copy(u).applyMatrix4(l.matrix).applyMatrix4(s.matrix),a.subVectors(f,h.position),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(r,a.normalize()))}}function tM(){let{piece:s,build:e}=dd(),t=[1,0,0];s(Ba,[[0,.357,.15,.071,.055],[0,.418,.147,.143,.099],[0,.582,.168,.149,.119],[0,.767,.231,.179,.129],[0,.816,.259,.193,.112],[0,.86,.26,.125,.089],[0,.882,.26,.031,.044]],t,26,18);for(let n of[-1,1]){let i=n*.161,r=n*.092;s(Va,[[i*.71,.84,.247,.054,.053],[i,.802,.231,.082,.082],[n*.195,.714,.192,.069,.064],[n*.216,.602,.147,.062,.068],[n*.232,.523,.136,.064,.056],[n*.235,.493,.132,.022,.025]],t,18,13),s(8726551,[[r,.463,.088,.022,.011],[r*.81,.619,.051,.025,.012],[r,.764,.105,.026,.011],[r,.854,.169,.026,.013],[r,.87,.26,.025,.012],[r,.842,.362,.022,.014]],t,18,9),s(11248263,[[i,.831,.18,.011,.008],[n*.217,.819,.213,.012,.01],[n*.24,.724,.146,.011,.009],[n*.26,.61,.117,.008,.008]],[0,0,1],12,8)}return s(Va,[[0,.817,.258,.074,.067],[0,.849,.252,.084,.079],[0,.945,.237,.073,.071]],t),e()}function nM(){let s=[],e=[],t=[],n=[],i=[[-.143,.064,.114,.04],[-.137,.089,.152,.08],[-.128,.106,.165,.102],[-.119,.113,.17,.116],[-.092,.126,.174,.125],[-.061,.131,.166,.137],[-.044,.132,.159,.145],[-.033,.132,.157,.148],[.006,.133,.153,.152],[.048,.13,.141,.143],[.059,.126,.136,.14],[.065,.123,.127,.139],[.088,.112,.111,.13],[.115,.093,.086,.101],[.138,.068,.061,.072],[.149,.046,.036,.045],[.155,.012,.01,.017],[.156,2e-4,2e-4,2e-4]],r=72,o=new ge;for(let f=0;f<i.length-1;f++)for(let d=0;d<r;d++){let m=(d+.5-r/2)*2*Math.PI/r,x=Math.abs(m)<1.44,g=f>=6&&f<=9&&x,p=x&&(f===6||f===9||Math.abs(m)>1.306&&g),M=f===2||f===10,_=f===4&&Math.abs(m)<.4||f===11&&Math.abs(Math.abs(m)-.61)<.095,y=Math.abs(m)>.61&&Math.abs(m)<.887&&f>10,S=p||_||f===0?1053463:g?1515818:M?12990489:y?3159610:15392714,T=s.length/3;for(let[A,w]of[[d,f],[d+1,f],[d+1,f+1],[d,f+1]]){let[b,v,E,R]=i[w],C=(A-r/2)*2*Math.PI/r,L=Math.cos(C),I=g?1.022:1;s.push(v*Math.sin(C)*I,b,-L*(L>0?E:R)*I),o.set(S),e.push(o.r,o.g,o.b),n.push(g?1:0)}t.push(T,T+2,T+1,T,T+3,T+2)}let a=new lt;a.setAttribute("position",new Be(s,3)),a.setAttribute("color",new Be(e,3)),a.setAttribute("visor",new Be(n,1)),a.setIndex(t),a.computeVertexNormals();let c=a.attributes.position,l=a.attributes.normal,h=new Map,u=[];for(let f=0;f<c.count;f++){let d=[c.getX(f),c.getY(f),c.getZ(f)].map(m=>Math.round(m*1e4)).join();u.push(d),h.has(d)||h.set(d,new U),h.get(d).add(new U().fromBufferAttribute(l,f))}for(let f of h.values())f.normalize();for(let f=0;f<u.length;f++){let d=h.get(u[f]);l.setXYZ(f,d.x,d.y,d.z)}return a}function Cg(s){let e=new at;e.name="Pilot",e.position.x=.3668;let t=new Xe({name:"Harness and suit",vertexColors:!0,side:xt,roughness:.87}),n=new Xe({name:"Enamel and visor",vertexColors:!0,roughness:.24,metalness:.14,envMapIntensity:.41});n.onBeforeCompile=o=>{o.vertexShader=`attribute float visor;varying float reflective;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
reflective=visor;`),o.fragmentShader=`varying float reflective;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.29,.123,reflective);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.117,.79,reflective);")};let i=new Ge(nM(),n);i.name="Full-face helmet";let r=new Ge(tM(),t);return r.receiveShadow=i.receiveShadow=!0,e.add(r,i),s.add(e),(o,a)=>{e.visible=!a;let c=Ke.clamp(o.lateralAccel/18,-1,1),l=Ke.clamp(o.accel/15,-1,1);i.position.set(c*.014,1.043,.247+.008*l),i.rotation.set(.046+l*.035,.16*c-.68*o.slip,-.088*c,"YXZ")}}function iM(s){let e=document.createElement("canvas");e.width=896,e.height=224;let t=e.getContext("2d"),n=new Yt(e);n.colorSpace=dt,n.anisotropy=4;let i=new Ge(new Tt(.278,.0695),new ft({name:"Fluorescent digital cluster",map:n,color:new ge(1.34,1.43,1.46)}));i.position.set(.3668,.795,-.534),i.rotation.x=-.19,s.add(i);let r="#60ffdf",o="#0f2725",a="#ff612c",c=[63,6,91,79,102,109,125,7,127,111];function l(u,f,d){let m=c[d]||0;t.save(),t.translate(u,f),t.transform(1,0,-.079,1,0,0);for(let[x,[g,p,M]]of[[4,0,0],[63,4,1],[63,72,1],[4,135,0],[0,72,1],[0,4,1],[4,67,0]].entries())t.save(),t.translate(g,p),M&&t.rotate(Math.PI/2),t.fillStyle=m&1<<x?r:o,t.beginPath(),t.moveTo(0,0),t.lineTo(7,-7),t.lineTo(50,-7),t.lineTo(57,0),t.lineTo(50,7),t.lineTo(7,7),t.closePath(),t.fill(),t.restore();t.restore()}let h="";return(u,f)=>{if(i.visible=f,!f)return;let d=Math.round(u.speed*3.6),m=Math.round(u.rpm/200),x=[d,m,u.gear,Math.round(u.boost*12)].join("/");if(h!==x){h=x,t.fillStyle="#060c0c",t.fillRect(0,0,896,224),t.textAlign="left",t.fillStyle=r,t.font="bold 22px Arial",t.fillText("\xD71000 r/min",24,38);for(let g=0;g<=40;g++){let p=28+g*6.6,M=14+75*Math.pow(g/40,1.7);t.fillStyle=g<=m?g<33?r:a:o,t.fillRect(p,157-M,5,M),g%5===0&&(t.fillStyle=g<33?r:a,t.fillText(g/5,p-4,188),t.fillRect(p,145-M,6,7))}l(337,39,d>=100?Math.floor(d/100):-1),l(420,39,d>=10?Math.floor(d/10)%10:-1),l(503,39,d%10),t.fillStyle=r,t.font="bold 22px Arial",t.fillText("km/h",494,205),t.fillStyle=m>34?a:"#e0eee3",t.font="bold 87px monospace",t.fillText(u.gear<0?"R":u.gear,632,128),t.font="bold 19px Arial",t.fillText("N\u2082O",638,196);for(let g=0;g<12;g++)t.fillStyle=g/12<u.boost?r:o,t.fillRect(638+g*17,146,14,20);n.needsUpdate=!0}}}var Qi={low:.069,range:1.505,rate:5.62,axes:[-.059,.538]};function sM(s){let e=new at;e.name="Windshield linkage";let t=new Xe({name:"Wiper blade",color:1382688,roughness:.56,metalness:.27}),n=new Qt(1,1,1),i=[];for(let h of Qi.axes)for(let[u,f,d,m]of[[0,.363,.011,.017],[.12,.37,.008,.007],[.37,.632,.008,.007]]){let x=new Ge(n,t);e.add(x),i.push({pivot:h,from:u,to:f,width:d,offset:m,blade:x})}s.add(e);let r=ye(0,0,0),o=ye(0,0,0),a=ye(0,0,0),c=ye(1,0,0);function l(h,u,f,d,m){let x=u-Math.cos(d)*f,g=f*Math.sin(d);return h.set(x,.865+g*.5+m,-.778+g*.866+.193*x*x-m*.45)}return(h,u)=>{if(e.visible=u,!u)return;let f=Qi.low+.5*Qi.range*(1-Math.cos(h));for(let{pivot:d,from:m,to:x,width:g,offset:p,blade:M}of i)l(r,d,m,f,p),l(o,d,x,f,p),a.subVectors(o,r),M.position.lerpVectors(r,o,.5),M.scale.set(a.length()+.005,g,g),M.quaternion.setFromUnitVectors(c,a.normalize())}}function Pg(s,e,t){let n=e.getObjectByName("SteeringWheel"),i=new at;i.name="Steering hub",n.getWorldPosition(i.position),n.getWorldQuaternion(i.quaternion),s.add(i),i.attach(n);let r=i.quaternion.clone(),o=Rg(i,s),a=Cg(s),c=iM(s),l=sM(s),h=new Ge(new Qt(.016,.029,.027),new Xe({name:"Centre marker",color:16296244,roughness:.69,emissive:4334596}));h.position.set(0,.158,-.003),i.add(h);let u=ye(0,0,1),f=new Rt,d=0;return(m,x,g,p)=>{d=Ke.damp(d,1.16*Math.tanh(m.steerAngle*3.8),19,x),i.quaternion.copy(r).multiply(f.setFromAxisAngle(u,d)),t.visible=!g,o(!0),a(m,g),c(m,g),l(p.wipePhase,p.rain>.025)}}var Ig=`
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
    float fraction=(angle-${Qi.low})/${Qi.range};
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
    float density=windshield.x*min(residual(p,${Qi.axes[0]}),residual(p,${Qi.axes[1]}));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`;var Ha=["\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0430\u0441","\u041D\u043E\u0447\u043D\u043E\u0439 \u043B\u0438\u0432\u0435\u043D\u044C","\u0421\u0438\u043D\u0438\u0435 \u0441\u0443\u043C\u0435\u0440\u043A\u0438"],Si=class{constructor(e=0){this.index=e%Ha.length,this.rain=+(this.index===1),this.night=this.index===1?1:this.index===2?.8:0,this.day=this.index===1?.046:this.index===2?.22:1,this.sun=this.index===0?1:0,this.electric=this.index===1?1.23:this.index===2?1:.32,this.shelter=0,this.wetness=.81,this.uniform={value:new He},this.change=0,this.wipePhase=0,this.glassWet=0,this.update({x:0,z:186},0)}get name(){return Ha[this.index]}next(){this.index=(this.index+1)%Ha.length,this.change=2.5}update(e,t){let n=this.index,i=this.change?1-Math.exp(-t*3.35):1,r=(o,a)=>o+(a-o)*i;this.night=r(this.night,n===1?1:n===2?.8:0),this.rain=r(this.rain,n===1?1:0),this.sun=r(this.sun,n===0?1:0),this.electric=r(this.electric,n===1?1.23:n===2?1:.32),this.day=r(this.day,n===1?.046:n===2?.22:1),this.wetness=r(this.wetness,n===1?1:n===2?.64:.81),this.shelter=$i(e.x,e.z),this.glassWet=Ke.damp(this.glassWet,this.rain*(1-this.shelter),1.3,t),this.rain>.025?this.wipePhase=(this.wipePhase+t*Qi.rate)%(2*Math.PI):this.wipePhase=0,this.change=Math.max(0,this.change-t),this.uniform.value.set(this.night,this.rain,this.wetness,this.sun)}};var rM=lr.slice(1).reduce((s,e,t)=>s+"+"+(e-lr[t]).toFixed(1)+"*step("+((e+lr[t])*.5-22).toFixed(1)+",v)",(lr[0]-22).toFixed(1));function oM(s){let e=[],t=[],n=[];for(let r=0;r<=s.points.length;r++){let o=r*s.step;for(let c of[-1,1]){let l=c*(ci+.08),h=s.at(o,l);e.push(h.x,-h.z,0),t.push(l,o)}let a=2*r;r&&n.push(a-2,a-1,a,a,a-1,a+1)}let i=new lt;return i.setAttribute("position",new Be(e,3)),i.setAttribute("uv",new Be(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function Lg(s,e,t,n=new Si){let i=new za(oM(e),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.001});i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i.renderOrder=-1;let r=i.onBeforeRender,o={value:1};i.onBeforeRender=function(x,g,p){let M=p.projectionMatrix.elements;o.value=.5*Math.abs(M[5]);let _=M[8],y=M[9];M[8]=M[9]=0;try{r.call(this,x,g,p)}finally{M[8]=_,M[9]=y}};let a=i.getRenderTarget();a.texture.generateMipmaps=!0,a.texture.minFilter=Ft;let{textureMatrix:c,tDiffuse:l}=i.material.uniforms,h=new He,u=new He,f=new ce,d={value:0},m={value:0};i.material=new Xe({map:t.asphalt,normalMap:t.normal,normalScale:new ce(.37,.37),roughnessMap:t.roughness,roughness:.62,envMapIntensity:.12});for(let x of[t.asphalt,t.roughness,t.normal])x.repeat.setScalar(1/5.1);return i.material.onBeforeCompile=x=>{Object.assign(x.uniforms,{textureMatrix:c,mirrorTex:l,oldTar:{value:t.cracks},pose:{value:h},brake:d,clock:m,focalScale:o,climate:n.uniform,partnerPose:{value:u},partnerState:{value:f}}),x.vertexShader=`
      uniform mat4 textureMatrix;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
    `+x.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projMirror = textureMatrix * vec4(position,1.);
      lane = uv;
      roadXZ = vec2(position.x,-position.y);
    `),x.fragmentShader=`
      uniform sampler2D mirrorTex;
      uniform sampler2D oldTar;
      uniform vec4 pose;
      uniform vec4 partnerPose;
      uniform vec2 partnerState;
      uniform float brake,clock,focalScale;
      uniform vec4 climate;
      varying vec4 projMirror;
      varying vec2 lane;
      varying vec2 roadXZ;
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
        float along=v-(${rM});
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
    `+x.fragmentShader.replace("#include <map_fragment>",`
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
      float shed=(1.-smoothstep(${Pt.hall.side-1},${Pt.hall.side},abs(roadXZ.x)))*
        smoothstep(${Pt.hall.lo}.,${Pt.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${Pt.hall.hi-3}.,${Pt.hall.hi}.,roadXZ.y));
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
    `)},s.add(i),{road:i,mirror:a,update(x,g,p=0,M){if(m.value=p,h.set(x.x,x.z,Math.cos(x.heading),-Math.sin(x.heading)),d.value=Math.max(g.handbrake,g.brake),f.x=M?.active?1:0,M?.active){let _=M.car;u.set(_.x,_.z,Math.cos(_.heading),-Math.sin(_.heading)),f.y=Math.max(M.input.handbrake,M.input.brake)}}}}var vn=new U(...Pt.sun).normalize(),pd=.687-Math.atan2(vn.z,vn.x),Fg=pd,Dg=`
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
`;function kg(s,e,t,n,i=new Si){e.mapping=oo,s.environment=e,s.environmentIntensity=.22,s.environmentRotation.y=pd,s.fog=new ea(11049378,.0028);let r={panorama:{value:e},sun:{value:vn},rotation:{value:pd},ripples:{value:t},time:{value:0},conditions:i.uniform},o=new Ge(new qs(1,36,18),new pt({side:en,uniforms:r,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:Dg+`
      varying vec3 ray;
      void main(){ gl_FragColor=vec4(sky(normalize(ray)),1.); }`}));o.frustumCulled=!1,o.renderOrder=-10,s.add(o);let a=new Ge(new Tt(2600,2600),new pt({uniforms:r,vertexShader:`
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:Dg+`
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
      }`}));a.rotation.x=-Math.PI/2,a.position.y=-7.5,s.add(a);let c=new Js(new ge(1,4.48/8.6,1.85/8.6),8.6);c.castShadow=!0,c.shadow.autoUpdate=!1;let l=n?27:39;Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.5,far:250}),c.shadow.camera.updateProjectionMatrix(),c.shadow.mapSize.setScalar(n?1024:2048),c.shadow.bias=-58e-6,c.shadow.normalBias=.019,c.shadow.radius=2;let h=new Ma(11323647,8217704,.51),u=new ge(12560801),f=new ge(2372939),d=Array.from({length:n?2:4},()=>new Zs(16777215,0,24,2));s.add(c,c.target,h,...d);let m=[],x=new U(1/0,1/0,1/0),g=new U(-vn.z,0,vn.x).normalize(),p=new U().crossVectors(vn,g),M=2*l/c.shadow.mapSize.x,_=(y,S,T=!1)=>{r.time.value=S,s.environmentIntensity=.16*i.day,s.fog.color.copy(u).lerp(f,i.night),s.fog.density=.00237+92e-5*i.rain,h.intensity=.43*i.day+.037,c.intensity=8.6*i.sun;let A=Math.hypot(y.x-x.x,y.z-x.z)>.011||Math.abs(y.heading-x.y)>.006;c.shadow.needsUpdate=!c.shadow.map||(A||T)&&i.sun>1e-4,c.shadow.needsUpdate&&x.set(y.x,y.heading,y.z),c.target.position.set(y.x,0,y.z);for(let v of[g,p]){let E=c.target.position.dot(v);c.target.position.addScaledVector(v,Math.round(E/M)*M-E)}c.position.copy(c.target.position).addScaledVector(vn,140);let w=s.userData.sources||[];if(m.length!==w.length){m.length=0;for(let v of w)m.push({point:v,brightness:Math.max(v[3],v[4],v[5])})}for(let v of m){let E=v.point,R=(E[0]-y.x)**2+(E[2]-y.z)**2+(E[1]-1.2)**2;v.score=v.brightness*Math.max(0,1-R/729)/(R+1)}m.sort((v,E)=>E.score-v.score);let b=m[d.length]?.score||0;for(let v=0;v<d.length;v++){let E=d[v],R=m[v];if(!R||R.score<.001){E.intensity=0;continue}let C=R.point;E.position.fromArray(C),E.color.fromArray(C,3),E.intensity=i.electric*Ke.smoothstep(R.score,b,b*1.76+.037)}};return _.sunLight=c,_}function Ug(s,e,t,n,i,r,o){let a=Array.from({length:3},()=>({target:new Kr(n?128:256,{generateMipmaps:!0,minFilter:Ft,type:i}),center:new U})),c=new md(a),l=new Yr(.37,1100,a[0].target),h={localSky:{value:a[0].target.texture},probeCenter:{value:a[0].center},oldSky:{value:a[0].target.texture},oldCenter:{value:a[0].center},skyMix:{value:1}};function u(){let{previous:g,current:p}=c;h.localSky.value=p.target.texture,h.probeCenter.value=p.center,h.oldSky.value=g.target.texture,h.oldCenter.value=g.center,h.skyMix.value=c.mix}let f=new Ge(t.geometry,new pt({name:"Road in secondary cameras",uniforms:{...r.uniforms,paving:{value:t.material.map},weather:o.uniform,fogColor:{value:e.fog.color}},vertexShader:`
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
      }`}));f.rotation.copy(t.rotation),f.visible=!1,e.add(f);let d=new U;function m(g,p){let M=s.getRenderTarget(),_=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,g.visible=t.visible=!1,f.visible=!0;try{p()}finally{g.visible=t.visible=!0,f.visible=!1,s.setRenderTarget(M),s.shadowMap.autoUpdate=_}}function x(g,p,M){m(g,()=>{s.setRenderTarget(M),s.render(e,p)})}return{uniforms:h,behind:x,refresh(g,p,M,_,y,S){if(d.set(g.position.x,1.07,g.position.z),p||!c.current){c.reset(d),l.position.copy(d),l.renderTarget=c.current.target,l.renderTarget.texture.generateMipmaps=!0,m(g,()=>l.update(s,e)),u();return}if(y===0)return;let T=S?1:_.speed>18?2:1,A=Math.min(.18,4.3*y/T);d.x+=A*_.vx,d.z+=A*_.vz,c.advance(d,T,M,(b,v)=>{l.position.copy(b.center),l.updateMatrixWorld(),b.target.texture.generateMipmaps=v===5,m(g,()=>{s.setRenderTarget(b.target,v),s.render(e,l.children[v])})})&&u()}}}var md=class{constructor(e){this.maps=e}reset(e){this.current=this.previous=this.maps[0],this.staging=this.maps[1],this.current.center.copy(e),this.face=0,this.mix=1,this.unsettled=!1}advance(e,t,n,i){let r=this.mix;if(this.mix=Math.min(1,r+t/6),n&&(this.unsettled=!0),!this.face){if(!this.unsettled&&this.current.center.distanceToSquared(e)<.35*.35)return this.mix!==r;this.unsettled=n,this.staging.center.copy(e)}for(let o=0;o<t;o++)if(i(this.staging,this.face),++this.face===6){this.previous=this.current,this.current=this.staging,this.staging=this.maps.find(a=>a!==this.current&&a!==this.previous),this.mix=0,this.face=0;break}return!0}};function Ng(s,e,t,n){let i=t?68:128,r=new Gt(Math.round(i*3.53),i,{type:n}),o=new Ge(new Tt(.182,.0505),new pt({name:"Rear view",uniforms:{rearImage:{value:r.texture}},vertexShader:`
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
      }`}));o.position.set(0,1.127,-.154),o.rotation.set(.168,.192,0,"YXZ"),o.layers.set(1),s.suspension.add(o);let a=new Ot(21.5,3.53,.12,830),c=!1;return(l,h,u,f,d)=>{o.visible=h,h&&(!c||d||u%(f?4:2)===0)&&(a.position.set(l.x+1.89*Math.sin(l.heading),1.071,l.z+1.89*Math.cos(l.heading)),a.rotation.set(-.037,l.heading+Math.PI,0,"YXZ"),e.behind(s.rig,a,r)),c=h}}var aM=`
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
`,cM=`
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
`;function gd(s){let e={value:new He(0,0,1,1)};return s.name="Road light \u2022 area filter",s.transparent=!0,s.depthWrite=!1,s.customProgramCacheKey=()=>"road-led-area-v1",s.onBeforeRender=t=>t.getCurrentViewport(e.value),s.onBeforeCompile=t=>{t.uniforms.lampViewport=e,t.vertexShader=aM+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
diffuser(mvPosition,gl_Position);`),t.fragmentShader=cM+t.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=lampCoverage();
#include <opaque_fragment>`)},s}function zg(s,e){let t=new lt,n=[],i=[],r=[],o=[];for(let h=0;h<s.length;h+=3){let u=n.length/3;for(let[f,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(s[h],s[h+1],s[h+2]),i.push(e[h],e[h+1],e[h+2]),r.push(f,d);o.push(u,u+1,u+2,u,u+2,u+3)}t.setAttribute("position",new Be(n,3)),t.setAttribute("color",new Be(i,3)),t.setAttribute("uv",new Be(r,2)),t.setIndex(o);let a={value:new He},c=new pt({name:"Aviation and harbour lights",vertexColors:!0,transparent:!0,blending:In,depthWrite:!1,uniforms:{lampViewport:a},vertexShader:`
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
      }`});c.onBeforeRender=h=>h.getCurrentViewport(a.value);let l=new Ge(t,c);return l.name="Rooftop signals",l.renderOrder=-3,l}function Og(s){let e=[];s.traverse(a=>{!a.isInstancedMesh||a.geometry.type!=="BoxGeometry"||(a.userData.lightSource||a.name.endsWith(" lighting"))&&a.material.isMeshBasicMaterial&&!a.material.map&&!a.material.transparent&&e.push(a)});let t=new Ee,n=new U,i=new ge,r=new Tt(1,1),o=0;for(let a of e){let c=[],l=[];for(let f=0;f<a.count;f++){a.getMatrixAt(f,t);let[,d,m]=n.setFromMatrixScale(t).toArray().sort((g,p)=>g-p);(d<=.46&&m<=7?c:l).push(f)}if(!c.length)continue;let h=new Nt(r,gd(a.material.clone()),c.length);h.renderOrder=-4,h.name=a.name+" / diffusers",h.userData.lightSource=!0,h.position.copy(a.position),h.quaternion.copy(a.quaternion),h.scale.copy(a.scale);let u=(f,d)=>{for(let[m,x]of d.entries())a.getMatrixAt(x,t),f.setMatrixAt(m,t),a.instanceColor&&(a.getColorAt(x,i),f.setColorAt(m,i));f.count=d.length,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere()};u(h,c),a.parent.add(h),l.length?u(a,l):a.removeFromParent(),o+=c.length}return o}var Bg=`
  vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);
  vec3 rX=cross(sY,normal),rY=cross(normal,sX);
  float detS=dot(sX,rX);
  vec3 slope=sign(detS)*(dFdx(heightS)*rX+dFdy(heightS)*rY);
  normal=normalize(normal-clamp(slope/max(abs(detS),.000001),vec3(-.21),vec3(.21)));
`,lM=`
  vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 size=vec2(abs(normal.x)>.55?sizes.z:sizes.x,abs(normal.y)>.55?sizes.z:sizes.y);
  vec2 pitch=vec2(4.,1.)*panelScale;
  vec2 sheet=size*uv/pitch;
  float saltSeed=fract(dot(instanceMatrix[3].xyz,vec3(.355,.177,.268)));
  saltSurface=vec4(sheet+vec2(saltSeed,0.),saltSeed,uv.y);
`,hM=`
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
`;function hi(s,e,t){if(s.userData.structural=!0,!e)return s;let[n,i,r]=[[.75,1.6,[2.18,2.33,2.59]],[.25,.94,[9.7,4.45,3.89]],[0,.72,[2.04,11.5,21.5]]][t];return s.customProgramCacheKey=()=>"viaduct-cladding-v1",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{saltSheet:{value:e},bandStart:{value:n},panelScale:{value:i},recovery:{value:r}}),o.vertexShader=`varying vec4 saltSurface; uniform float panelScale;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+lM),o.fragmentShader=`varying vec4 saltSurface; uniform sampler2D saltSheet; uniform vec3 recovery; uniform float bandStart;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+hM).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+saltMask*(.13*rust-.058*grain.g),.37,.95);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Bg)},s}function Vg(s,e,t,n){if(!e)return s;let i=t/n;return s.customProgramCacheKey=()=>"jersey-wall-v1",s.onBeforeCompile=r=>{r.uniforms.saltSheet={value:e},r.uniforms.panelPitch={value:i},r.vertexShader=`varying vec2 concreteMeters;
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
`+Bg).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor-.31*darkToe-.17*drip,.33,.9);`)},s}function Hg(s){return wi(384,768,(e,t,n)=>{e.fillStyle="#1d3036",e.fillRect(0,0,t,n),e.strokeStyle="#bcbeb0",e.lineWidth=7,e.strokeRect(12,12,t-24,n-24),e.textAlign="center",e.fillStyle="#dece9c",e.font="900 57px sans-serif",e.fillText("\u6771\u6E7E\u5927\u6A4B",192,97),e.fillRect(44,135,296,7),e.fillStyle="#e9e3cc",e.font="900 230px Arial",e.fillText("P"+s,192,392,321),e.fillStyle="#ec6e32",e.fillRect(19,456,346,103),e.fillStyle="#27272a",e.font="900 58px Arial",e.fillText("12.0 m",192,530),e.fillStyle="#becccc",e.font="bold 34px Arial",e.fillText("EAST BAY   /   03",192,634);for(let i=0;i<12;i++)e.fillRect(49+i*24,680,12,i%5?30:48);for(let i of[28,t-28])for(let r of[28,n-28])e.fillStyle="#687570",e.beginPath(),e.arc(i,r,9,0,2*Math.PI),e.fill()},.09)}function Gg(s,e,{steel:t,dark:n,rust:i,warm:r}){let{box:o,beam:a}=s,c=hi(new Xe({name:"Marine enamel",color:4815489,roughness:.58,metalness:.32}),e.bridge,1),l=new Xe({name:"Rubber bellows",color:2106150,roughness:.76}),h=new Xe({name:"Weathered safety yellow",color:12023852,roughness:.64,metalness:.23}),u=[Hg(1),Hg(2)],f=(x,g)=>{let p=x*11.65;o(c,ye(p,-.31,g),1.54,.71,107,0,!0);for(let M of[-.593,.028])o(t,ye(p,M,g),1.71,.094,107);for(let M of[1,-1]){let _=p+x*(.71+M*.072);a(M===1?i:n,ye(_,.19,g-53.5),ye(_,.19,g+53.5),.122)}for(let M=-15;M<15;M++){let _=g+(M+.5)*107/30;a(n,ye(x*10.83,-1.51,_),ye(x*12.38,-.23,_),.28,!1,.21),o(n,ye(p+.725*x,.13,_),.49,.34,.134)}};function d(x,g){for(let p of[1,-1]){let M=x+p*1.98,_=(y,S,T=0)=>ye(y,S,M+T*p);for(let y of[12.55,13.49])o(c,_(0,y),24.38,.175,.529,0,!0),o(t,_(0,y-.087),24.48,.05,.613);for(let y=-6;y<=6;y++){let S=y*1.98;o(n,_(S,13.02),.148,1.18,.24),o(c,_(S,12.596,.225),.366,.343,.168),y<6&&a(c,_(S,12.58),_(S+1.98,13.47),.117,!0,.121)}o(n,_(0,13.59,.51),24.06,.095,1.44);for(let y of[14.08,14.62])a(y<14.5?t:h,_(-12,y,1.14),_(12,y,1.14),.066);for(let y=-12;y<=12;y+=1.5)o(t,_(y,14.1,1.14),.061,1.11,.061);for(let y=-9;y<=9;y+=6)o(n,_(y,12.429,.12),1.43,.153,.321),o(r,_(y,12.329,.174),1.19,.065,.219),o(t,_(y,12.41,-.23),.122,.21,.675)}for(let p=-5;p<=5;p++)o(n,ye(p*1.98,13.311,x),.16,.457,3.94,0,!0);for(let p of[-1,1]){let M=(_,y,S=0)=>ye(_*p,y,x+S);f(p,x),o(n,M(13,.275),2.68,.55,4.114,0,!0),o(c,M(13,.799),2.535,.502,4.003);for(let _ of[1.074,5.86,11.61])o(t,M(13,_),2.42,.143,3.88),o(n,M(13,_+.094),2.371,.066,3.836);for(let _ of[-1,1]){let y=_*1.948;o(c,M(12.19,7.24,y),.31,12.56,.241,0,!0),o(i,M(13.88,7.24,y),.194,12.55,.211);for(let S=0;S<5;S++)o(i,M(12.18,1.57+S*.79,y+.14*_),.325,.34,.068);for(let S=0;S<8;S++)o(t,M(12.19,1.49+1.51*S,y+_*.134),.38,.13,.094);o(n,M(13.023,6.52,_*1.949),1.396,2.633,.163),o(u[g],M(13.023,6.52,_*2.048),1.317,2.551,.062,_===1?0:Math.PI)}for(let _ of[-.315,.315])a(t,M(11.648,.46,_),M(11.648,14.27,_),.082),a(n,M(11.743,1.12,_+1.124),M(11.743,12.56,_+1.124),.17);for(let _=0;_<38;_++)a(t,M(11.651,1.01+_*.34,-.312),M(11.651,1.01+_*.34,.312),.045);for(let _=0;_<6;_++){let y=1.327+_*2.12;for(let S of[-.314,.314])o(n,M(11.764,y,S),.339,.13,.13);o(c,M(11.754,y,1.1),.32,.149,1.18)}o(c,M(11.36,10.668),1.3,.228,3.09,0,!0);for(let _ of[-1,1]){a(c,M(11.84,9.31,_*1.37),M(10.87,10.57,_*1.37),.144,!0,.12),o(h,M(10.831,11.16,_*1.402),.091,1.12,.091);for(let y of[11.25,11.69])a(h,M(10.83,y,_*1.402),M(11.96,y,_*1.402),.071)}for(let _ of[11.25,11.69])a(h,M(10.83,_,-1.402),M(10.83,_,1.402),.071);for(let _=0;_<5;_++){let y=19.17+7.1*_,S=13-(y-13)*10.9/41;o(c,M(S,y),2.58,.42,3.99,0,!0),o(t,M(S,y+.26),2.44,.113,3.895)}o(n,M(2.1,55.78),2.57,.206,3.87),a(t,M(1.36,55.75),M(1.36,59.73),.144)}}function m(x,g,p){let M=g.clone().sub(x),_=M.length(),y=T=>x.clone().addScaledVector(M,T),S=(T,A,w,b)=>a(T,y(A-b/(2*_)),y(A+b/(2*_)),w);o(c,ye(x.x,.23,x.z),.962,.31,1.029,0,!0),o(n,ye(x.x,.407,x.z),.847,.089,.912),S(l,.019,.585,.84),S(t,.027,.669,.16),S(c,.038,.471,.444),S(n,.045,.516,.108),S(i,.053,.327,.29),S(l,.077,.323,.17),S(t,.085,.344,.132),p&&S(n,.091,.198,.307);for(let T of[-1,1])for(let A of[-1,1])o(t,ye(x.x+T*.352,.491,x.z+.37*A),.102,.093,.106)}return{portal:d,anchor:m}}var sn=(s,e,t)=>new U(s,e,t),zn=(s,e,t=0,n=0)=>sn(s.x+Math.cos(s.heading)*t-Math.sin(s.heading)*n,e,s.z-Math.sin(s.heading)*t-Math.cos(s.heading)*n),uM=sn(0,1,0),fM=sn(0,1,0),dM=s=>new Rt().setFromAxisAngle(fM,s),Ga=(s,e=.44,t=.52)=>new Xe({color:s,roughness:e,metalness:t}),Wa=(s,e)=>new ft({color:new ge(s).multiplyScalar(e)});function pM(s,e){let t=new Qt,n=new mi(.5,.5,1,8),i=new Tt(1,1),r=new Map;function o(a,c,l,h,u,f){let d=a.id+"-"+c.id+"-"+f;r.has(d)||r.set(d,{shape:a,mat:c,shadow:f,matrices:[]}),r.get(d).matrices.push(new Ee().compose(l,u,h))}return{box:(a,c,l,h,u,f=0,d=!1)=>o(t,a,c,sn(l,h,u),dM(f),d),beam:(a,c,l,h,u=!1,f=0)=>{let d=l.clone().sub(c),m=sn(h,d.length(),f||h),x=new Rt().setFromUnitVectors(uM,d.normalize());o(f?t:n,a,c.clone().lerp(l,.5),m,x,u)},commit(){for(let{mat:a,shape:c,matrices:l,shadow:h}of r.values()){let u=!e&&c===t&&a.isMeshBasicMaterial,f=new Nt(u?i:c,u?gd(a.clone()):a,l.length);u&&(f.renderOrder=-4),l.forEach((d,m)=>f.setMatrixAt(m,d)),f.castShadow=h,f.receiveShadow=!a.isMeshBasicMaterial,s.add(f)}}}}function Th(s,e,t,n=.18){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Yt(i);return r.colorSpace=dt,r.anisotropy=8,new Xe({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.53})}function Sh(s,e,t){return Th(1024,352,(n,i,r)=>{n.fillStyle="#006050",n.fillRect(0,0,i,r),n.lineWidth=6,n.strokeStyle="#fff",n.strokeRect(11,11,i-22,r-22),n.fillStyle="white",n.font="bold 125px sans-serif",n.fillText(s,220,169),n.font="600 65px Arial",n.fillText(e,229,272),n.lineWidth=8,n.beginPath(),n.arc(893,110,69,0,Math.PI*2),n.stroke(),n.font="bold 74px Arial",n.textAlign="center",n.fillText(t,893,137),n.beginPath(),n.moveTo(114,287),n.lineTo(114,70),n.moveTo(46,151),n.lineTo(114,60),n.lineTo(182,151),n.lineWidth=27,n.stroke(),n.fillStyle="#d9e3bb",n.font="700 39px Arial",n.fillText("C1",896,277)},.46)}function Wg(s){return Th(256,192,(e,t,n)=>{e.fillStyle="#221b17",e.fillRect(0,0,t,n),e.fillStyle="#ffb41b",s<0&&(e.translate(256,0),e.scale(-1,1));for(let i=0;i<2;i++){let r=6+114*i;e.beginPath(),e.moveTo(r,7),e.lineTo(r+63,7),e.lineTo(r+133,96),e.lineTo(r+63,185),e.lineTo(r,185),e.lineTo(r+70,96),e.closePath(),e.fill()}},1.6)}function mM(s,e,t){let n=[],i=[],r=[],o=[],a=[],c=[[0,-.18,.21],[0,.19,.36],[.24,.55,.62],[.29,.78,.76],[.61,.78,1],[.61,-.35,.38]];for(let f of[-1,1])for(let d=0;d<=e.points.length;d++){let m=d*e.step,x=e.at(m);for(let[g,[p,M,_]]of c.entries()){let y=zn(x,M,(ci+p)*f),S=n.length/3,T=c.length;n.push(...y.toArray()),i.push(m/3,(M+p)/2),a.push((f<0?56:60)+Ke.clamp(M/.78*4,.5,3.5),m/e.length),o.push(_*.84,_*.92,_),d&&g&&r.push(S-T-1,S-1,S,S-T-1,S,S-T)}}let l=new lt;l.setAttribute("position",new Be(n,3)),l.setAttribute("uv",new Be(i,2)),l.setAttribute("bakeUV",new Be(a,2)),l.setAttribute("color",new Be(o,3)),l.setIndex(r),l.computeVertexNormals();let h=new Xe({map:t.concrete,normalMap:t.concreteNormal,vertexColors:!0,normalScale:new ce(.42,.42),side:xt,roughness:.8});h.userData.lightChart="barrier",Vg(h,t.bridge,e.length,Math.ceil(e.length/3.7));let u=new Ge(l,h);u.castShadow=u.receiveShadow=!0,s.add(u)}function Xg(s,e,t,{bake:n=!1}={}){let{box:i,beam:r,commit:o}=pM(s,n),a=Ga(7964294,.55,.48),c=Ga(3423039,.68,.35),l=hi(Ga(11946026,.62,.37),t.bridge,2),h=hi(Ga(11578531,.81,.03),t.bridge,0),u=Ga(8817549,.67,.22),f=Wa(16760436,9),d=Wa(10347519,6),m=Wa(16722195,5),x=Wa(16741390,2.7),g=Gg({box:i,beam:r},t,{steel:a,dark:c,rust:l,warm:f}),p=[Sh("\u6E7E \u5CB8 \u7DDA","Bayshore","B"),Sh("\u65B0   \u6E2F","Shinko","K5"),Sh("\u5927 \u9ED2 \u753A","Daikoku","K1"),Sh("\u6A2A    \u6D5C","Yokohama","K3")],M=[Wg(-1),Wg(1)];mM(s,e,t);let _=[50,100,150].map(b=>Th(256,192,(v,E,R)=>{v.fillStyle="#f1e9dc",v.fillRect(0,0,E,R),v.fillStyle="#101820",v.textAlign="center",v.font="bold 114px Arial",v.fillText(b,128,139),v.fillStyle="#f13d12",v.fillRect(0,161,E,31)},.34));for(let b of[359,562,803,1050,1380,1590]){let v=Math.sign(mn(e.at(b+19).heading,e.at(b-18).heading));for(let[E,R]of _.entries()){let C=e.at(b-50*(E+1),v*10.54);i(a,zn(C,1.13),.09,1.4,.09,C.heading),i(R,zn(C,1.73),1.04,.78,.041,C.heading-v*.18)}}let y=Th(1536,162,(b,v,E)=>{b.fillStyle="#11171e",b.fillRect(0,0,v,E),b.fillStyle="#eee",b.textAlign="center",b.font="italic 900 112px Arial",b.fillText("BAYSIDE   86",768,123);for(let R of[38,1183])for(let C=0;C<10;C++)b.fillStyle=C%3===0?"#b32914":"#ff5730",b.beginPath(),b.moveTo(R+C*27,138),b.lineTo(R+19+C*27,138),b.lineTo(R+67+C*27,24),b.lineTo(R+48+C*27,24),b.closePath(),b.fill()},.68),S=e.at(-.35);for(let b of[-1,1])i(c,zn(S,3.36,11.05*b),.49,6.84,.66,S.heading,!0),i(x,zn(S,3.34,10.78*b),.062,5.18,.068,S.heading);i(c,zn(S,6),22.6,1.93,.57,S.heading,!0),i(y,zn(S,6,0,-.31),17.61,1.86,.04,S.heading);let T=Wa(15201279,3.34),A=(b,v,E,R,C,L,I)=>i(b,zn(S,E,v,-R),C,L,I,S.heading);for(let b of[5.072,6.932])A(a,0,b,.353,22.18,.071,.14);for(let b=-2;b<=2;b++){let v=b*3.86;A(c,v,5.025,.45,2.22,.182,.224),A(T,v,5.012,.573,2.07,.06,.03),A(a,v,4.941,.505,2.27,.037,.348);for(let E of[-1,1])A(a,v+E*.884,5.096,.41,.08,.198,.217),A(c,v+E*.52,5.006,.599,.038,.083,.039)}for(let b of[5.28,6.81])A(a,0,b,-.341,21.58,.079,.116);for(let b=-6;b<=6;b++){let v=b*1.66;A(a,v,6,-.353,.082,1.83,.123),A(c,v+.224,5.66,-.39,.339,.52,.193),A(x,v+.226,5.781,-.49,.132,.045,.013);for(let E of[5.44,6.57])A(c,v,E,-.437,.169,.16,.074)}for(let b of[-1,1]){let v=b*9.78;for(let E of[5.53,6,6.47]){A(a,v,E,.378,1.08,.338,.152),A(c,v,E,.47,.982,.282,.12);for(let R=-2;R<=2;R++)A(m,v+R*.18,E,.54,.122,.138,.032)}}for(let b of[-1,1]){let v=(R,C,L=.45)=>zn(e.at(R),C,(ci+L)*b),E=Math.ceil(e.length/3.7);for(let R=0;R<E;R++){let C=e.length*R/E,L=C+e.length/E,I=e.at(C),O=mn(e.at(C+14).heading,e.at(C-14).heading)*b>.34;if(i(a,v(C,.95),.113,.49,.11,I.heading),r(a,v(C,1.13),v(L,1.13),.101),i(c,v(C,.37,.11),.046,.77,.033,I.heading),R%2===0&&(i(c,v(C,.67,.244),.086,.152,.362,I.heading),i(b>0?x:d,v(C,.67,.184),.055,.096,.27,I.heading)),O&&R%2===0&&(i(c,v(C,1.49),.084,1.52,.081,I.heading),i(M[b>0?0:1],v(C,1.97,.39),1.93,1.36,.068,I.heading-b*.83)),C>480&&C<656||C>970&&C<1120||C>1330&&C<1480){i(a,v(C,1.83),.105,2.48,.072,I.heading);for(let z=0;z<6;z++)r(u,v(C,1.41+z*.32),v(L,1.41+z*.32),.032)}}for(let R=7;R<e.length;R+=32){if(R<85||R>e.length-22)continue;let C=e.at(R),L=(I,D,O=0)=>zn(C,I,b*D,O);i(c,L(1.32,10.91),.32,1.29,.32,C.heading),i(a,L(.83,10.91),.446,.087,.579,C.heading),i(a,L(1.28,10.74),.034,.55,.238,C.heading),i(c,L(1.382,10.716),.03,.08,.124,C.heading);for(let I of[-1,1])i(a,L(.92,10.797,I*.224),.088,.114,.081,C.heading);for(let I of[1.95,4.36,7.931])r(c,L(I-.073,10.91),L(I+.073,10.91),I<2?.36:.237);r(a,L(.72,10.91),L(8.1,10.91),.164,!0),r(a,L(8.07,10.91),L(9.18,10.08),.137,!0),r(a,L(9.16,10.1),L(9.52,8.27),.13),i(c,L(9.52,8.04),1.88,.145,.53,C.heading),i(a,L(9.641,8.18),1.47,.126,.427,C.heading),i(c,L(9.75,8.493),.68,.097,.326,C.heading);for(let I of[-1,1])i(a,L(9.472,8.037,I*.249),1.91,.077,.042,C.heading);i(f,L(9.438,8.02),1.61,.044,.434,C.heading),nn(s,L(9.32,8.02).toArray(),[1,.486,.186],88,.87,[-b*.22*Math.cos(C.heading),-1,b*.22*Math.sin(C.heading)]),i(l,L(1.77,10.912),.203,.42,.199,C.heading)}}for(let b=0;b<e.length;b+=6){let v=e.at(b+3);i(c,zn(v,-1.11),22.1,2.09,9.25,v.heading),b%36===0&&(i(h,zn(v,-5.68),5.8,7.2,3.6,v.heading),i(h,zn(v,-2.78),17,1.48,3.6,v.heading))}lr.forEach((b,v)=>{let E=e.at(b),R=E.heading,C=(L,I,D=0)=>zn(E,I,L,D);for(let L of[-1,1]){r(a,C(L*11.11,-.1),C(L*11.11,9),.39,!0);for(let D of[6.1,8.8])r(a,C(L*11.11,D),C(0,D),.27,!0);for(let D=0;D<7;D++)r(a,C(D*1.58*L,D%2?8.8:6.1),C((D+1)*1.58*L,D%2?6.1:8.8),.098);let I=L*4.47;i(c,C(I,7.54,-.29),8.24,2.95,.16,R,!0),i(p[(v+(L===1?1:0))%4],C(I,7.54,-.397),8.12,2.82,.054,R);for(let D of[-2.42,2.42])i(a,C(I+D,9.05,-.76),.105,.085,1.16,R),i(d,C(I+D,9.018,-1.27),1.19,.082,.29,R),nn(s,C(I+D,8.909,-1.27).toArray(),[.49,.81,1],13,.53);i(m,C(L*11.11,9.11),.2,.22,.2,R)}});for(let[b,v]of[37,-70].entries()){g.portal(v,b);for(let E of[-1,1]){let R=(C,L,I=0)=>sn(E*C,L,v+I);r(h,R(13,-9),R(13,14),2.25,!0,3.7),r(h,R(13,13),R(2.1,54),2.22,!0,3.62),r(a,R(11.95,13,1.84),R(1.15,53,1.84),.26);for(let C of[-1,1]){let L=I=>R(12.9-10.35*I,14+39*I,C*1.873);for(let I=0;I<16;I++)r(d,L(I/16),L((I+.973)/16),.099,!1,.059)}i(l,R(2.1,54.8),2.26,1.9,3.63),i(m,R(2.1,55.91),.37,.56,.38);for(let C of[-1,1])for(let L=0;L<13;L++){let I=26+L*2.17,D=R(13-(I-13)*10.9/41,I,C*1.71),O=R(11.59,.1,C*(9+L*3.63));r(u,D,O,.114),r(a,O,O.clone().lerp(D,.087),.28),g.anchor(O,D,L%3===0),L%3===0&&i(f,O.clone().lerp(D,.092),.23,.15,.22)}}i(h,sn(0,53,v),5.45,2,3.65),i(h,sn(0,14.2,v),26.58,1.28,3.66,0,!0);for(let E of[-1,1])i(c,sn(0,13.59,v+E*3.222),24.05,.106,.095),i(d,sn(0,13.59,v+E*3.301),24,.037,.036)}let w=-39;for(let b=-575;b<w;b+=13){i(h,sn(b,11.15,5),13.03,1.6,8.36,0,!0);for(let v of[-1,1])i(a,sn(b,12.42,5+v*4.06),13.01,1.16,.19),i(c,sn(b,10.31,5+v*3.2),13.03,.37,.46),i(x,sn(b,12.39,5+v*4.16),.3,.14,.06),r(c,sn(b,12.5,5+v*3.88),sn(b,17.88,5+v*3.88),.104);i(c,sn(b,17.84,5),.129,.14,8),i(c,sn(b,17.35,5),13.12,.055,.045),e.nearest(b,5).distance>17&&b%26===-3&&(i(h,sn(b,.95,5),2.39,19.18,4.4),i(h,sn(b,9.69,5),3.49,1.27,7.6))}o()}var Wt=(s,e=1)=>new ge(s).multiplyScalar(e),Qe=Wt(3422275),hn=Wt(2107185),pr=Wt(16756307,2.4),yo=Wt(12444415,1.72),_o=Wt(16722449,3.9),Ah=null,mr={kind:-2},Eh=s=>({kind:8+s}),ui=(s,e,t=3.62)=>({kind:s,seed:e,floorHeight:t}),gM=[["\u6681\u904B\u8F38","AKATSUKI     /     TRANSIT","#0a4950","#f5eecf"],["\u6771\u6E7E\u88FD\u9244","TOH-WAN    STEEL","#8d2414","#ffdb9b"],["\u73C8\u7432  \u5F25\u751F","KISSA    YAYOI","#1a1919","#fc854c"],["\u6D5C\u98A8\u30DB\u30C6\u30EB","HAMAKAZE    HOTEL","#1b2f47","#fedba2"],["\u6771\u6D0B\u96FB\u6A5F","TOYO     ELECTRIC","#092139","#7caad0"],["\u9752\u8449\u5009\u5EAB","A O B A      /      F R E I G H T","#153126","#bed7ac"],["\u30E2\u30FC\u30BF\u30FC\u5546\u4F1A","KAI    MOTOR    WORKS","#391b19","#ed5722"],["\u6F6E\u898B\u6E2F","S H I O M I     B A Y","#092936","#99e5de"]];function xM(){let s=document.createElement("canvas");s.width=1024,s.height=2048;let e=s.getContext("2d");for(let[n,[i,r,o,a]]of gM.entries()){let c=n*256;e.fillStyle=o,e.fillRect(0,c,1024,256),e.strokeStyle=a,e.lineWidth=6,e.strokeRect(18,c+17,988,222),e.lineWidth=2,e.strokeRect(29,c+28,966,200),e.fillStyle=a,e.font='900 136px "Hiragino Sans", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,512,c+107,908),e.font="bold 31px Arial",e.fillText(r,512,c+198,904),e.fillStyle="#02060b5c";for(let l=0;l<32;l++)e.fillRect(0,c+8*l,1024,2);for(let l=0;l<8;l++)e.fillRect(l*128,c,2,256)}let t=new Yt(s);return t.colorSpace=dt,t.anisotropy=4,t}function qg(s,e,t){let n=new ft({vertexColors:!0,fog:!1,name:"Bayside elevations"});n.userData.bakeTint=new ge(.095,.112,.134);let i=xM();return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{offices:{value:s.office},homes:{value:s.homes},windowSky:{value:s.hdr},skyAngle:{value:Fg},cityAtlas:s.cityAtlas,cityEnergy:s.energy||{value:new ce(1,.32)},sunBake:s.useBake||{value:0},flashA:{value:t?.[0].flash??new He(0,0,0,0)},flashB:{value:t?.[1].flash??new He(0,0,0,0)},stone:{value:s.concrete},lettering:{value:i},citySky:e?.uniform??{value:new He},solar:{value:vn}}),r.vertexShader=`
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
    `},n}var bM=[18.8,22,21,19,16.5,15.1,17.6,18],vM=[5,6,5,5,5,3,5,5];function gr(){let s=[],e=[],t=[],n=[],i=[];function r(c,l,h,u,f,d=Ah,m=1,x=1){let g=s.length/3;s.push(...c,...l,...h,...u);for(let _ of[x,x,1,1])e.push(f.r*_*m,f.g*_*m,f.b*_*m),n.push(d?.kind??-1,d?.seed||0);let p=1,M=1;if(d?.kind>=0&&d.kind<8){let _=Math.hypot(l[0]-c[0],l[2]-c[2]);p=Math.max(.25,Math.round(_/bM[d.kind]*2)*.5),M=Math.max(.2,Math.abs(u[1]-c[1])/(d.floorHeight*vM[d.kind]))}else d?.kind===-2&&(p=Math.hypot(l[0]-c[0],l[2]-c[2])*.13,M=(u[1]-c[1])*.13);t.push(0,0,p,0,p,M,0,M),i.push(g,g+1,g+2,g,g+2,g+3)}function o(c,l,h,u,f,d,m,x=Ah,g=m,p=0){let M=u*.5,_=d*.5,y=Math.min(M*.74,_*.74,p),S=y?[[y-M,_],[M-y,_],[M,_-y],[M,y-_],[M-y,-_],[y-M,-_],[-M,y-_],[-M,_-y]]:[[-M,_],[M,_],[M,-_],[-M,-_]],T=S.map(([b,v])=>[c+b,l,h+v]),A=S.map(([b,v])=>[c+b,l+f,h+v]),w=S.length;for(let b=0;b<w;b++){let v=(b+1)%w,E=x?.kind>=0&&x.kind<8,R=y&&b%2===1&&y<2.2;r(T[b],T[v],A[v],A[b],R?Qe:m,R?null:x,E?.88+.12*Math.cos(b*6.283/w):.79+.21*Math.cos(b*6.283/w),E?.77:.91)}for(let[b,v]of[[A,!0],[T.slice().reverse(),!1]]){let E=s.length/3;for(let R of b){s.push(...R),n.push(-1,0),t.push(0,0);let C=v?1:.48;e.push(g.r*C,g.g*C,g.b*C)}for(let R=1;R<w-1;R++)i.push(E,E+R,E+R+1)}}function a(c){let l=new lt;return l.setAttribute("position",new Be(s,3)),l.setAttribute("color",new Be(e,3)),l.setAttribute("uv",new Be(t,2)),l.setAttribute("faceStyle",new Be(n,2)),l.setAttribute("facadePixel",new Vi(new Uint16Array(s.length/3*2),2)),l.setIndex(i),l.computeVertexNormals(),new Ge(l,c)}return{block:o,quad:r,mesh:a}}var Ms=1024,yM=1.6,_M=943080258;function MM(s,e){let t=[],n=new U,i=new U,r=new U;s.updateWorldMatrix(!0,!0),s.traverse(u=>{if(!u.isMesh||u.isInstancedMesh)return;let f=u.geometry,{position:d,faceStyle:m}=f.attributes;if(!m)return;let x=(g,p)=>1+Math.ceil(Math.round(g.distanceTo(p)*1e3)/(yM*1e3));for(let g=0;g<d.count;g+=4){let p=m.getX(g);p>=0&&p<8&&(n.fromBufferAttribute(d,g),i.fromBufferAttribute(d,g+1),r.fromBufferAttribute(d,g+3),t.push({o:u,i:g,w:x(n,i),h:x(n,r)}))}}),t.sort((u,f)=>f.h-u.h||f.w-u.w);let o=0,a=1,c=0,l=0,h=17;for(let{o:u,i:f,w:d,h:m}of t){if(o+d>Ms&&(a+=c,o=0,c=0),d<2||m<2||d>Ms||a+m>Ms)throw Error("\u041F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");c=Math.max(c,m);let{position:x,facadePixel:g}=u.geometry.attributes;n.fromBufferAttribute(x,f).applyMatrix4(u.matrixWorld),i.fromBufferAttribute(x,f+1).applyMatrix4(u.matrixWorld).sub(n),r.fromBufferAttribute(x,f+3).applyMatrix4(u.matrixWorld).sub(n);for(let p of[o,a,d,m,n.x,n.y,n.z,i.x,i.z,r.y])h=Math.imul(h^Math.round(p*1e3),16777619)>>>0;e?e(o,a,d,m,n,i,r):(g.setXY(f,o,a),g.setXY(f+1,o+d-1,a),g.setXY(f+2,o+d-1,a+m-1),g.setXY(f+3,o,a+m-1)),l+=d*m,o+=d}return[_M,Ms,t.length,l,h]}function jg(s,e){if(e.byteLength!==24+Ms*Ms*4)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");let t=new Uint32Array(e,0,6);if(!t[5]||!MM(s).every((i,r)=>i===t[r]))throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0433\u043E\u0440\u043E\u0434\u0443");let n=new pn(new Uint8Array(e,24),Ms,Ms);return n.minFilter=n.magFilter=ct,n.needsUpdate=!0,n}function wM({block:s},e){s(337,10.25,-95,18,1.65,58,Qe),s(337,19.9,-95,19,1,58,hn),s(337,20.9,-95,14,.6,54,Qe),s(337,-4.7,-119,18,24.6,10,Wt(16773855),ui(2,e()),Qe);for(let t of[-1,1]){s(337+t*6.65,11.9,-95,4.7,.63,58,Qe),s(337+t*4.65,12.53,-95,.31,.06,58,pr),s(337+t*6,19.55,-95,.55,.35,58,yo),s(337+t*8.75,12.53,-95,.5,1.3,58,Qe);for(let n=0;n<6;n++){let i=-68-10*n;s(337+t*6,-4.7,i,1.55,15,1.55,Qe),s(337+t*8.75,12.4,i,.5,7.5,.56,Qe),s(337+t*8.75,16.6,i-4.75,.5,.3,9.5,Qe)}}s(337,19.8,-65.93,19.2,.27,.36,pr)}function SM(s,e){let{block:t,quad:n}=s,i=Wt(16738332,1.36),r=Wt(11678738,.89),o=Wt(16771278,2);t(0,-4.7,0,68,6,68,Qe),t(0,1.3,0,44,10,42,hn),t(0,9.4,0,44.8,.55,42.8,pr);function c(h,u,f,d){let m=new U().subVectors(u,h).normalize(),x=Math.abs(m.y)>.9?new U(1,0,0):new U(0,1,0);x.cross(m).normalize();let g=new U().crossVectors(m,x),p=y=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([S,T])=>y.clone().addScaledVector(x,S*f/2).addScaledVector(g,T*f/2).toArray()),M=p(h),_=p(u);for(let y=0;y<4;y++){let S=(y+1)%4;n(M[y],M[S],_[S],_[y],d,Ah,y%2?.55:1)}}let l=[[1.3,30],[13,24],[24,19],[33,15.4],[42,12.5],[50,10.5],[58,9],[65,8],[72,7],[79,6.6],[87,6],[94,5.6],[101,5],[108,4.4],[115,3.8],[122,3.2],[128,2.7],[135,2.1],[142,1.65]].map(([h,u])=>[[u,u],[-u,u],[-u,-u],[u,-u]].map(([f,d])=>new U(f,h,d)));for(let h=1;h<l.length;h++){let u=l[h-1],f=l[h],d=h<6?.9:h<14?.55:.37;for(let m=0;m<4;m++){let x=(m+1)%4;if(c(u[m],f[m],2.1*d,i),c(f[m],f[x],d,i),h>2)c(u[m],f[x],d,r),c(u[x],f[m],d,r);else{let g=new U().subVectors(u[x],u[m]).normalize();for(let p of[m,x]){let M=p===m?1:-1,_=u[p].clone().addScaledVector(g,M*(h===1?5:9)),y=f[p].clone().addScaledVector(g,M*(h===1?9:19));c(_,y,1.4,i),c(_,f[p],d,r)}}}}for(let[h,u,f]of[[71,22,8],[121,11,5]]){t(0,h,0,u,f,u,r),t(0,h+1.4,0,u+.4,f*.48,u+.4,hn);for(let d=0;d<2;d++)t(0,h+1.6+d*f*.3,0,u+.6,.86,u+.6,o);t(0,h+f,0,u+1.4,.94,u+1.4,i);for(let d of[-u/2,u/2])e(d,h+f+1.2,u/2,_o)}for(let h=0;h<9;h++){let u=3.3-.32*h;t(0,142+h*4,0,u,4,u,h%2?o:r)}t(0,178,0,.72,1.55,.72,r),e(0,180,0,_o),e(0,142,1.8,o)}var Rh=[11984122,10798302,15852240,8623531,15067638,15320228],Ch=Wt(9274752),Kg=Wt(2236973),TM=Wt(13616296),AM=Wt(16034129,1.9),xd=Wt(6314323),Dn=-4.7,Yg=[0,1,2,3,4,6,7];function Zg(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=1.5+o()*4,u=e+(o()-.5)*n*.29;if(l(u,r,t,n*.39,h,i*.42,Qe),l(u,r+h,t,n*.42,.32,i*.46,hn),!c){let f=2+Math.floor(o()*3);for(let d=0;d<f;d++){let m=e+(d-(f-1)/2)*2.36;l(m,r,t-i*.34,1.85,1.3,2.16,xd),l(m,r+1.3,t-i*.34,1.62,.19,1.78,hn)}if(o()<.45){let d=e-n*.31,m=t+i*.26;for(let x of[-1,1])l(d+x*1.16,r,m,.29,2.15,2.8,hn);l(d,r+2.15,m,3.6,3.42,3.6,Ch,null,Qe,1.04),l(d,r+5.57,m,3.9,.38,3.9,Qe,null,Qe,1.12)}}if(c||o()<.23){let f=r+h+.32,d=(c?7:2)+o()*12;if(l(u,f,t,.65,d*.39,.65,Qe),l(u,f+d*.39,t,.32,d*.61,.32,xd),a(u,f+d+.29,t,_o),c)for(let m of[-1,1])l(u+1.05*m,f+d*.27,t,1.69,.23,.27,hn),l(u+1.816*m,f+d*.218,t,.36,2.35,.59,Ch)}}function EM(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=Math.floor(o()*5),u=h===3?Math.min(n,i)*.24:.72+o()*.92,f=[3,0,2,0,7][h],d=Wt(Rh[Math.floor(o()*Rh.length)],.64+.61*o()),m=c<3,x=h===0?3:h===2?1:2,g=h%2===0?AM:yo,p=Dn,M=3.16+o()*.68,_=ui(f,o(),M),y=Math.max(6,r*(.09+o()*.12));l(e,p,t,n,y,i,d,ui(1,o(),3.7),hn,.64),p+=y;for(let S=0;S<=x;S++){let T=S===0,A=T?(r-y)*(.68+.13*o()):(r+Dn-p)/(x-S+1);if(l(e,p,t,n+.34,.86,i+.34,Kg,null,Qe,u),T?(n*=.91,i*=.92):(n*=h===0?.76:.88,i*=.82),l(e,p+.86,t,n,A-.86,i,d,_,hn,u),m&&h===0)for(let w of[-1,1]){let b=e+w*(n*.5-u-1.13);l(b,p+.86,t+i*.5+.18,1.23,A-.86,.64,Qe)}p+=A}if(h===0||h===4){l(e,p,t,n+.78,.59,i+.78,hn,null,Qe,u),p+=.59;let S=Math.max(5,Math.floor(n/1.44)),T=h===0?5.8:2.6;l(e,p,t,n*.93,T,i*.93,g,null,Qe,u);for(let A=0;A<S;A++)l(e+((A+.5)/S-.5)*(n*.89-u),p,t+i*.465+.21,.57,T+.77,.66,Qe);p+=T,l(e,p,t,n+.56,.64,i+.56,hn,null,Qe,u),p+=.64}else l(e,p,t,n+.78,1.76,i+.78,g,{kind:-3,seed:.53/1.76},Qe,u),p+=1.76;Zg(s,e,t,n,i,p,o,a,!0)}function RM(s,e,t,n,i,r,o,a,c,l){let{block:h,quad:u}=s,f=Yg[Math.floor(Yg.length*o())],d=Wt(Rh[Math.floor(o()*Rh.length)],.61+.58*o()),m=4.62+o()*.7;h(e,Dn,t,n,m,i,d,ui(3,o(),4.5),hn);let x=Dn+m;h(e,x,t,n+.71,.63,i+.81,Qe);let g=r-m-.63,p=ui(f,o(),3.05+o()*.59),M=f===0||f===3?1.51:0,_=x+.63+g,y=c<2&&o()<.58,S=y?n-5.15:n,T=y?e-2.575:e;if(h(T,x+.63,t,S,g,i,d,p,hn,M),y){let A=e+n*.5-2.575;h(A,x+.63,t-1.27,5.15,g+2.7,i-2.54,d,ui(5,o(),4.25),Kg),h(A,_+2.7,t-1.27,5.43,.31,i-2.21,Qe)}if(h(T,_,t,S+.27,.6,i+.36,hn,null,Qe,M),c<2){let A=t+i*.5;if(f===4||f===7){let w=Math.round(g/(p.floorHeight*1.03));for(let b=1;b<w;b++){let v=_-g+g*b/w;h(T,v,A+.35,S+.12,.27,.83,b%2?Ch:Qe)}}if(o()<.44){let w=1.25+o()*.955;for(let b of[-1,1])h(T+b*(S*.5-1.48),x+.64,A+.38,.46,g,.93,Qe);h(T,x+.34,A+.74,S-1.51,.74,w,o()<.5?pr:yo,{kind:-3,seed:.14/.74},Qe)}}if(c<3&&Zg(s,T,t,S,i,_+.6,o,a,!1),c<2&&S>13&&o()<.34){let A=Math.floor(o()*8),w=Math.min(19,S*.69),b=w/4,v=T+(o()-.5)*S*.18,E=_+1.48,R=t+i*.5+1.08;for(let C of[-1,1])h(v+C*w*.34,_+.6,R-1.54,.32,b+1.61,.38,Qe);h(v,E-.24,R-1.18,w+.48,b+.48,1.18,hn),u([v-w*.5,E,R],[v+w*.5,E,R],[v+w*.5,E+b,R],[v-w*.5,E+b,R],Wt(16777215,.65+.18*o()),Eh(A))}}function Jg(s,e,t={},n){let i=wt(43901),r={value:null},o=qg({...t,cityAtlas:r},e,n),a=[],c=[],l=new at;l.name="Harbour skyline";let h={towers:0,blocks:0};s.add(l);let u=gr(),f=wt(3435);for(let m=0;m<5;m++){let x=-116+m*18.6,g=9+f()*4,p=9+f()*8,M=-301-g*.5;u.block(x,Dn,M,17.18,p,g,Wt(14081760),ui(m%2?6:5,f(),3.3),Qe,.41),u.block(x,Dn+p,M,17.53,.48,g+.43,Qe),u.block(x+2,Dn+p+.48,M-1,6.3,2.58,4.7,Ch,mr,Qe);for(let _ of[-1,1])u.block(x+5.1*_,Dn+p+.48,M+1,.71,f()*6+2.5,.76,Qe),u.block(x+5.13*_,Dn+.13,-296.7,.182,6.27,.21,Qe),u.block(x+5.13*_,Dn+6.4,-296.4,.27,.23,1.22,pr)}let d=u.mesh(o);d.name="Quay buildings",l.add(d);for(let[m,x,g,p,M,_]of[["north",-900,-290,0,1400,260],["west",-475,342,Math.PI/2,587,205],["south",440,342,Math.PI,902,243],["tower",42,-330,0,0,0]]){let y=function(A,w,b,v){a.push(x+A*Math.cos(p)+b*Math.sin(p),w,g-A*Math.sin(p)+b*Math.cos(p)),c.push(v.r,v.g,v.b)},S=Math.max(1,Math.ceil(M/215)),T=M/S;for(let A=0;A<S;A++){let w=gr(),{block:b}=w,v=A*T,E=v+T;if(m==="tower")SM(w,y);else{m==="west"&&v<=337&&E>337&&wM(w,i),b((v+E)*.5,-10,-_/2,T,5.3,_,TM,mr,Qe),b((v+E)*.5,Dn,-.77,T,.66,1.54,xd);for(let I=v+9;I<E;I+=32)b(I,Dn-1.95,.29,.59,2.42,.62,Qe),b(I,Dn,-2.12,.22,5.5,.22,Qe),b(I,Dn+5.5,-1.86,.7,.2,.96,Qe),y(I,Dn+5.72,-1.3,pr);let C=Math.floor(_/46),L=(_-7)/C;for(let I=0;I<C;I++)for(let D=v+4;D<E-18;){let O=Math.min(E-D-3,18+i()*29),z=18+i()*(L-24),ee=D+O/2,Z=-7-L*(I+.5)+i()*2-.96,re=ee+x;if(D+=O+4.6+i()*9,m==="north"&&Math.abs(re-42)<39+O/2&&Z>-111||m==="north"&&re+O/2>-178&&re-O/2<9&&Z>-135||m==="west"&&Math.abs(ee-337)<12+O/2&&I<3)continue;let ue=m==="north"&&re>94&&re<273-.35*Z,ve=!ue&&I>0&&i()<(I===1?.24:.44)?68+i()*92:14+i()*(I?41:23);ue&&(ve=10+i()*13),m==="north"&&Z<-155&&Math.abs(re-(186-g-Z)*.53)<O*.5+11&&(ve=Math.min(ve,(186-g-Z)*.18-27)),m==="north"&&re>-156&&re<106&&(ve=Math.min(ve,42+i()*22)),ve>62?(EM(w,ee,Z,O,z,ve,i,y,I),h.towers++):(RM(w,ee,Z,O,z,ve,i,y,I,m),h.blocks++)}}let R=w.mesh(o);R.name="Skyline / "+m+" / "+A,R.position.set(x,0,g),R.rotation.y=p,l.add(R)}}return l.add(zg(a,c)),l.userData=h,t.cityLight&&(r.value=jg(l,t.cityLight)),l}var fi=(s,e,t)=>new U(s,e,t),ws=2639695,es=3161669,Mo=1054753,ts=5465447,Ss=9668473,bd=16746549,vd=5892821;function Ts(s,e,t,n=8){let i=wt(n),r=[],o=[],a=[],c=[],l=[];function h(m,x,g=16,p=0,M=.03){let _=new ge(x),y=r.length/3,S=fi(0,1,0),T=fi(1,0,0),A=null,w=null,b=0,v=m.map(([I,D,O])=>fi(I,D,O)),E=v[1].clone().sub(v[0]).normalize(),R=Math.abs(E.x)<.93?T:S,C=m.reduce((I,D)=>Math.max(I,D[3]),0),L=Array.from({length:g},()=>1+(i()-.5)*M);for(let I=0;I<m.length;I++){let D=v[I],O=v[Math.min(I+1,v.length-1)].clone().sub(v[Math.max(I-1,0)]).normalize();w?(w.applyQuaternion(new Rt().setFromUnitVectors(A,O)),b+=v[I-1].distanceTo(D)):w=R.clone().addScaledVector(O,-R.dot(O)).normalize();let z=new U().crossVectors(O,w).normalize();A=O;let[,,,ee,Z=ee,re=1]=m[I];for(let ue=0;ue<g;ue++){let le=2*Math.PI*ue/g,ve=L[ue]*(1+M*(Math.sin(5*le+.17*I)+.6*Math.cos(9*le-.51*I))),Te=D.clone().addScaledVector(w,Math.cos(le)*ee*ve).addScaledVector(z,Math.sin(le)*Z*ve);r.push(...Te.toArray());let $=re*(.91+i()*.18);if(a.push(_.r*$,_.g*$,_.b*$),c.push(p),l.push(C*6.28*ue/(g*14),b/14),I){let ae=y+I*g,ne=(ue+1)%g;o.push(ae+ue-g,ae+ne-g,ae+ue,ae+ne-g,ae+ne,ae+ue)}}}}function u(m,x,g,p,M,_,y,S=0,T=14){let A=[];for(let w=0;w<=8;w++){let b=(w/8-.5)*Math.PI;A.push([m,x+Math.sin(b)*M,g,Math.cos(b)*p,Math.cos(b)*_,.68+.31*w/8])}h(A,y,T,S,S?0:.036)}function f(m,x,g,p,M,_=0,y=.043){let S=[];for(let T=0;T<=7;T++){let A=T/7,w=1-A,b=m.map((E,R)=>w*w*E+2*w*A*x[R]+A*A*g[R]),v=p*(.017+Math.pow(w,.79));S.push([...b,v,v*.86,.68+.41*A])}h(S,M,p<1?6:10,_,y)}function d(){let m=new lt;for(let[g,p,M]of[["position",r,3],["color",a,3],["glow",c,1],["uv",l,2]])m.setAttribute(g,new Be(p,M));m.setIndex(o),m.computeVertexNormals();let x=new Ge(m,e);return x.name=t,x.userData.skipBake=!0,s.add(x),x}return{loft:h,bulb:u,spine:f,finish:d}}function $g(s,e,t){return new pt({name:"Salt and chitin",vertexColors:!0,side:xt,uniforms:{skin:{value:e},sky:s.uniform,solar:{value:vn},tide:{value:0},strikeA:{value:t[0].flash},strikeB:{value:t[1].flash}},vertexShader:`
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
      }`})}var CM=fi(0,1,0),Qg=(s,e,t)=>Ke.smoothstep(s,e,t);function e0(s,e,t,n,i,r){let o=e.clone().sub(s),a=Math.max(1e-4,o.length());o.multiplyScalar(1/a);let c=Ke.clamp((n*n-i*i+a*a)/(2*a),0,a),l=Math.sqrt(Math.max(.001,n*n-c*c)),h=t.clone().addScaledVector(o,-t.dot(o)).normalize();return r.copy(s).addScaledVector(o,c).addScaledVector(h,l)}function Ph(s,e,t,n){let i=t.clone().sub(e);s.position.copy(e),s.scale.y=i.length()/n,s.quaternion.setFromUnitVectors(CM,i.normalize())}function Ih(s,e,t,n,i,r){let o=Ts(s,e,t,r),a=t.includes("tibia"),c=i,l=n;o.loft([[0,-1.4,0,c*.37],[0,.6,0,c*.86],[0,l*.18,.1,c],[0,l*.34,.4,c*.86],[0,l*.63,.28,c*.62],[0,l*.86,0,c*.48],[0,l,0,a?.24:c*.68],[0,l+.91,0,.11]],es,15,0,.095),a||o.bulb(0,n,0,c*.72,c*.79,c*.74,Mo,0,10);for(let h=0;h<4;h++){let u=l*(.06+.174*h),f=c*(1-.136*h);o.loft([[0,u,0,f*.84],[0,u+.14*l,0,f*1.12],[0,u+.151*l,0,f*.82]],h%2?ws:ts,12,0,.071),o.spine([.1,u,f*.78],[.32,u+.11*l,f*1.29],[.56,u+.21*l,f*1.59],f*.23,Ss)}return o.finish()}function PM(s,e,t){let n=Ts(s,e,"Sickle palm",17+t);n.bulb(0,0,0,8.1,8.6,8,es),n.loft([[0,2,0,8.6,7.8],[5*t,-6,3,8.9,8.5],[8*t,-12,4,6,5],[9*t,-18,5,3.5,3],[6*t,-24,6,1.95,1.5],[t,-27,7,.09]],ws,17,0,.066);for(let a=0;a<5;a++){let c=a*.82;n.spine([8*t,-4-2.1*a,c],[13*t,-8-2*a,c],[t*(17-1.04*a),-13-1.3*a,c],2-a*.14,ts),a<3&&n.spine([t*6.6,-12-2*a,5],[t*3.2,-14-2*a,5],[t*.63,-15.4-2*a,5],1.15,Ss)}let i=n.finish(),r=Ts(i,e,"Articulated thumb",271+t);r.loft([[0,1,0,3.6],[-3.4*t,-5.3,.3,4.4],[-5.2*t,-10.4,.75,3.55],[-4.6*t,-14.1,1,2.59],[-3.5*t,-17,1,1.94],[0,-20.8,1,.09]],ts,13,0,.07);let o=r.finish();return o.position.set(-2*t,-4,3),{base:i,tip:o}}function IM(s,e){let t=Ts(s,e,"Carapace",112);t.loft([[0,-36,-8,2],[0,-26,-8,14],[0,-13,-5,17,15],[0,1,-3,25,18],[0,10,-2,28,19],[0,16,0,24,17],[0,22,0,13],[0,29,2,3]],ws,37,0,.054);for(let h=0;h<6;h++){let u=-24+h*6;t.bulb(0,u,u*.28+9,9+h*1.6,6,6.7,es);for(let f of[-1,1])t.spine([f*(5+h*2),u,12+u*.3],[f*(17+h),u+1,9],[f*(19+h*2.8),u+9,-6],3+h*.31,ts),t.spine([f*(10+h),u+2,13+u*.28],[f*18,u+4,8],[f*20,u+6,1],.52,vd,1.2)}for(let h of[-1,1]){t.bulb(20*h,10,0,14.1,13,15.3,es);for(let u=0;u<8;u++){let f=9-u*3.6;t.spine([h*20,12,f],[h*(34+u),20,f-3],[h*(39+4*Math.sin(u)),24+u*2.1,f-11],5.2-u*.15,ws),t.spine([h*(9+u*.92),16,f],[h*(13+u),23,f-2],[h*(21+u),25+u*2.7,f-3],4.2,es)}for(let u=0;u<4;u++)t.spine([h*18,3+u*3,14],[h*24,7+u*3,15],[h*29,10+u*3,8],.63,vd,1.87)}let n=t.finish(),i=Ts(n,e,"Crowned head",27);i.bulb(0,1,0,19.5,13,17,Mo,0,31),i.loft([[0,-4,16,5.8,3.4],[0,0,9,17,12],[0,4,4,21,16],[0,10,-1,19.3,16.7],[0,16,-5,14.8,11.4],[0,19,-9,8,7],[0,21,-13,2]],ts,28,0,.071);let r=wt(680);for(let h of[-1,1]){for(let u=0;u<6;u++){let f=1.46+h*.44+u*2.13,d=6.6+.4*u,m=20.6-.75*u,x=18.8-.52*u;i.loft([[h*f,d,x,.61,.69],[h*(f+1),d+3.74,x-1.95,1.93,1.15],[h*(f+1.64),m-2,7.8-.51*u,2.41,1.86],[h*(f+1.8),m,1.63-u,2.54,1.57],[h*(f+1.36),m+1.63,-7.78,1.68,1.17],[h*(f+.3),m+5.4-u*.51,-14.46,.04]],u%2?ws:es,12,0,.057),u%2===0&&i.spine([h*(f+1),m-1,7.64],[h*(f+2.7),m+3.4,-3.4],[h*(f+1.74),m+7,-11],1.24,ts)}i.loft([[h*9,4,3,8,8.5],[h*17,9,1,7.1,6.8],[h*23,14,-1,4.7,5.4],[h*28,20,-3,3.8,4.2],[h*30,28,-5,2.55,3.1],[h*28,35,-6,1.12],[h*25,39,-4,.07]],es,19,0,.047);for(let u=0;u<5;u++)i.spine([h*(16+u*2.4),9+u*3.9,0],[h*(21+u*2.5),17+u*3.6,-1],[h*(21+u*2.23),20+u*4.45,-3],2-u*.27,Ss),i.spine([h*(6+u*1.34),6,17.3-u*.44],[h*(15+u),9,14-u],[h*(18+u*1.8),13+u*2,7-u],2.82,ws);i.spine([h*5,2,18],[h*14,4,18],[h*20,10,11],3,Mo),i.bulb(h*10,1.83,17.43,3.54,1.52,2.06,bd,5.9),i.bulb(h*10,1.77,19.44,.54,1.12,.49,Mo);for(let u=0;u<3;u++)i.bulb(h*(14+u*1.57),2.89+u*1.24,15.64-u*.91,.85,.67,.9,bd,3.7);i.spine([h*13,-3,9],[h*8,-4,24],[h*3,-14,24],4.44,ts);for(let u=0;u<6;u++){let f=11+2*u,d=12.8-.84*u;i.spine([h*d,-2.6,f],[h*(d+3.6),-7.7,f+1.3],[h*(d+1.97),-12.7-u*.47,f+3.39],2.54-.22*u,es)}for(let u=0;u<21;u++){let f=r(),d=.28+.67*r(),m=25.3+5.1*f+r()*.52;i.bulb(h*m,18.77+f*11,-.17-3.43*f,d,d*.84,d*1.11,u%4===0?Ss:ts,0,8)}for(let u=0;u<8;u++){let f=h*(1+u*1.3);i.spine([f,-2,17-u*.3],[f,-6,19-u*.3],[f*.82,-7-r()*2.9,18-u*.32],.87,Ss)}}let o=i.finish();o.position.set(0,21,13);let a=Ts(o,e,"Lower jaw",36);a.bulb(0,-1.06,6,12.3,4.9,8.2,Mo),a.bulb(0,1.22,8.2,9.6,2.5,5.2,6823959);let c=[];for(let h of[-1,1]){a.spine([h*10,0,5],[h*13,-1,12],[h*7,4.8,18],2.46,Ss);for(let u=0;u<6;u++){let f=h*(.88+u*1.67);a.spine([f,0,12.33-u*.18],[f,2.45,13.98-u*.19],[f*.85,3.13+r()*1.95,14-u*.29],.82,Ss)}}let l=a.finish();l.position.set(0,-7.11,7.9);for(let h of[-1,1])for(let u=0;u<3;u++){let f=Ts(o,e,"Sensory barbel",u+8),d=h*(2.1+u);f.spine([0,0,0],[d,-8,7],[-d,-21-u*3.3,12],u===2?1.2:.7,ws);let m=f.finish();m.position.set(h*(10.5+u*1.8),-3,11-u),c.push(m)}return{thorax:n,head:o,jaw:l,tendrils:c}}function ns(s,e,t,n,i){return Qg(s,e,t)*(1-Qg(s,n,i))}function t0(s,e,t,n){let i=$g(e,t.chitin,n),{thorax:r,head:o,jaw:a,tendrils:c}=IM(s,i),l=[],h=[],u=(m,x,g)=>fi(m,x,g).applyQuaternion(r.quaternion).add(r.position);for(let m of[-1,1]){for(let x=-1;x<=1;x++){let g=154+3*m+x;l.push({side:m,row:x,upper:Ih(s,i,"Walking leg",35,5.1,g),lower:Ih(s,i,"Walking tibia",52,4.51,g+8),foot:fi(-84+m*(x===0?72:55),-5,-359+x*37),pole:fi(m,1.29,.47*x)})}h.push({side:m,action:n.find(x=>x.side===m),upper:Ih(s,i,"Crusher humerus",41,9.49,23+m),lower:Ih(s,i,"Crusher forearm",46,7.5,29+m),pole:fi(m*.88,.52,-.87),...PM(s,i,m)})}let f=fi(0,0,0),d=fi(0,0,0);return function(x){i.uniforms.tide.value=x;let g=Math.sin(x*1.43),p=0,M=0,_=0,y=0,S=0;for(let T of n){let A=x-T.at,w=ns(A,-3,-1,.32,2.3),b=ns(A,-2.4,-.84,-.66,.16),v=ns(A,-.62,.16,.74,2.21);p+=T.side*(.34*w+.19*v),M+=T.side*(b-.85*v),_+=b,y+=v,S+=ns(A,-2.3,-1.3,-.43,.82)}r.position.set(-84+Math.sin(x*.61)*3+p*9.5,43+1.8*g+6*_-12*y,-357+4*y),r.rotation.set(.042*Math.sin(x*.71)+.28*y-.14*_,.14+.11*Math.sin(x*.42)+.53*p,.164*M+.022*g,"YXZ"),o.rotation.set(-.028-.24*S+.29*y+.066*g,.11*Math.sin(x*.88)+p*.72,-.107*M,"YXZ"),a.rotation.x=.18+.06*Math.sin(x*1.95)+.63*S;for(let T=0;T<c.length;T++){let A=T%3,w=Math.sin(x*(1+A*.153)+T*1.4);c[T].rotation.set(-.16+.13*w-.46*y,.12*Math.cos(x+T),w*.087+M*.27)}for(let{side:T,row:A,foot:w,pole:b,upper:v,lower:E}of l){let R=u(T*16,-10+A*2,10*A-5);e0(R,w,b,35,52,f),Ph(v,R,f,35),Ph(E,f,w,52)}for(let{side:T,action:A,upper:w,lower:b,base:v,tip:E,pole:R}of h){let C=x-A.at,L=ns(C,-2.58,-.78,-.64,.035),I=ns(C,-.08,.44,.69,2.39),D=ns(C,-2.13,-.17,1.1,3.02),O=ns(C,-1.86,-.94,-.67,.07),z=ns(C,.1,.66,1,2.8),ee=u(T*23,9.4,1),Z=Math.sin(x*.8+T*2),re=-84+T*(74+4*Z),ue=44+3*g+4*Z,le=-351+7*Math.sin(T+x*.74);d.set(Ke.lerp(re,A.x,D)+T*(7*L-3*z),Ke.lerp(ue,A.h+24,D)+L*26-I*17,Ke.lerp(le,A.z-6,D)+z*8),e0(ee,d,R,41,46,f),Ph(w,ee,f,41),Ph(b,f,d,46),v.position.copy(d),v.rotation.set(-.55-.08*Z+.54*D+.22*z,T*(.2+.1*Z),T*(-.33+.28*D+.77*O),"YXZ"),E.rotation.z=-T*(.21+.12*Z+.48*L-.18*I)}}}var yd=Wt(9077114),Lh=Wt(2631729),_d=Wt(16182753),Dh=15.7,Ti=Ke.smoothstep,LM=Ke.clamp;function DM(s,e,t,n){let i=e.side===1?15:18,r=6,o=9.22,a=(e.h-r)/i,c=11.84,l=gr(),h=gr(),u=gr();h.block(0,-4.7,0,31,10.1,26,_d,ui(6,.29,3.46),Qe,.43),h.block(0,5.4,0,31.6,.6,26.6,yd,mr),h.block(0,4.2,13.2,18,.21,.4,yo);for(let S of[-1,1])h.block(S*13.31,5.99,0,.9,11+n()*9,3.45,Qe);let f=h.mesh(t);s.add(f);let d=ui(e.side===1?0:2,.481,a);l.block(0,-a/2+.16,0,o-.07,a-.29,c-.07,_d,d,Lh,.21),l.block(0,-a/2,0,o-.011,.16,c-.011,yd,mr,Lh),l.block(0,a/2-.13,0,o-.01,.121,c-.01,Qe);for(let S of[-1,1])l.block(S*(o/2-.17),-a/2+.16,0,.22,a-.29,c-.013,Qe),l.block(S*o*.29,-a/2+.16,0,.12,a-.29,c-.014,hn);let m=6*i,x=new Nt(l.mesh(t).geometry,t,m),g=new xn(new Float32Array(m*3),3);x.geometry.setAttribute("damage",g),g.setUsage(Ln),x.name="Seismic joints",x.instanceMatrix.setUsage(Ln),x.boundingSphere=new $t(new U(0,26,0),99),s.add(x),u.block(0,0,0,28.21,.83,24.4,Qe),u.block(.75,.83,-1,18.6,4.76,11.5,yd,mr,hn,.28);for(let S=-1;S<=1;S++)u.block(6*S,5.59,-.33,5.02,1.34,5.3,Lh),u.block(6*S,6.93,-.33,4.74,.3,4.82,Qe);for(let S=-1;S<=1;S++)u.block(S*7,.83,9,.22,6.28,.18,Qe);u.block(0,2.25,9.3,19,5.6,.78,Lh),u.quad([-9.3,2.48,9.73],[9.3,2.48,9.73],[9.3,7.66,9.73],[-9.3,7.66,9.73],_d,Eh(e.side===1?1:7)),u.block(-11,.83,-7,.241,12.3,.24,Qe),u.block(-11,13.13,-7,.43,.33,.42,_o);let p=u.mesh(t);p.name="Escaping roof deck",s.add(p);let M=[];for(let S=0;S<i;S++)for(let T=-1;T<=1;T++)for(let A=0;A<=1;A++){let w=(S+1)/i,b=r+(S+.5)*a,v=(1-w)*1.21+n()*.24+(T*e.side>0?.1:0);M.push({x:T*o,y:b,z:(A-.5)*c,delay:v,vx:(T*5.5-e.side*3+(n()-.5)*6.2)*w,vy:-4.2-n()*7+Math.abs(T)*w*9,vz:((A-.5)*9+n()*4)*w,seed:n(),rx:(A-.5)*.84+n()*.87,ry:n()*.92-.46,rz:e.side*.41-T*.72+n()*.72,stop:3.5+n()*5+w*3.2})}let _=new Ct,y=-1;return function(T){let A=LM(T,0,5);if(y===A)return;y=A;for(let[b,v]of M.entries()){let E=Math.max(0,A-v.delay),R=(v.vy+Math.sqrt(v.vy*v.vy+2*Dh*Math.max(0,v.y-v.stop)))/Dh,C=Math.min(R,E),L=Math.max(0,E-R),I=L*Math.exp(-9*L)*7,D=C*(.75+.18*C)+I*.17;_.position.set(v.x+v.vx*C,v.y+v.vy*C-Dh*.5*C*C+I,v.z+v.vz*C),_.rotation.set(v.rx*D,v.ry*D,v.rz*D,"ZXY"),_.updateMatrix(),g.setXYZ(b,b%6*.5,Math.floor(b/6)*.2,Ti(C,0,.55)*(.2+.8*v.seed)),x.setMatrixAt(b,_.matrix)}g.needsUpdate=x.instanceMatrix.needsUpdate=!0;let w=Math.min(A,Math.sqrt((e.h-4)/9.4));p.position.set(-e.side*5.4*w,e.h-9.4*w*w,3.9*w),p.rotation.set(.34*w,.18*w,.79*w*e.side)}}function FM(){let e=wt(55984),t=new oi(Uint8Array.from({length:1024*32},()=>e()*255),32,32,32);return t.format=Qn,t.magFilter=t.minFilter=ct,t.wrapS=t.wrapT=t.wrapR=dn,t.needsUpdate=!0,t}function kM(s,e,t,n,i,r){let o=r?36:65,a=new Tt(2,2),c=new xn(new Float32Array(3*o),3).setUsage(Ln);a.setAttribute("plume",c);let l=new pt({name:"Concrete dust and fuel vapour",depthWrite:!1,transparent:!0,uniforms:{noiseField:{value:n},sky:t.uniform,t:{value:0},light:{value:e.flash}},vertexShader:`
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
      }`}),h=new Nt(a,l,o);h.instanceMatrix.setUsage(Ln),h.boundingSphere=new $t(new U(0,48,0),134),h.name="Rolling dust",h.renderOrder=2,s.add(h);let u=[];for(let d=0;d<o;d++){let m=i()*Math.PI*2,x=d>=o*.7,g=d%2===0&&!x,p=(g?7:x?2:4)+i()*8;u.push({fire:x,base:g,delay:g?.93+i()*.87:x?(d%4===0?1.54:0)+i()*.45:i()*1.45,life:(x?1.71:g?9.03:7.1)*(.76+i()*.64),x:Math.cos(m)*p,z:Math.sin(m)*p,seed:i()*4.25,r:(g?27:x?15:17)*(.64+.58*i()),y:g?6.22:e.h-(x?i()*12:i()*26),vy:g?i()*2.81:2.8+i()*5.29})}u.sort((d,m)=>d.z-m.z);let f=new Ee;return function(m){if(h.visible=m>0&&m<16,!h.visible)return;let x=0;l.uniforms.t.value=m;for(let g of u){let p=m-g.delay;if(p<=0||p>=g.life)continue;let M=p/g.life,_=1-Math.exp(-p*(g.fire?4.4:1.39)),y=1-Math.exp(-p*1.28),S=g.base?0:Math.min(25,g.delay*g.delay*16),T=g.vy*p*(.8+.3*M),A=(1-Ti(M,g.fire?.37:.42,1))*Ti(p,0,.118),w=g.r*_*(.86+.63*M);f.makeScale(w,w,w).setPosition(g.x*(.51+1.41*y)+p*3.72+Math.sin(g.seed+p*1.39)*p,g.y+T-S,g.z*(.66+y)+p*.86+2.8),h.setMatrixAt(x,f),c.setXYZ(x,(g.fire?1:.14)*(1-Ti(M,.11,.79)),A*(g.fire?.92:.72),g.seed),x++}h.count=x,h.instanceMatrix.needsUpdate=c.needsUpdate=!0}}function UM(s,e,t,n){let i=n?185:414,r=new ba(1,0),o=new ft({fog:!0}),a=new Nt(r,o,i);a.name="Facade fragments",a.instanceMatrix.setUsage(Ln),a.boundingSphere=new $t(new U(0,33,0),153),s.add(a);let c=[];for(let h=0;h<i;h++){let u=h%5===0,f=t()*Math.PI*2,d=7+t()*25,m=t()**2*1.67+.2,x=t()**2*1.68;c.push({delay:x,dx:Math.cos(f),dz:Math.sin(f),h:e.h-t()*10-x**2*12,speed:d,vy:t()*25-6,rate:1+t()*5,w:u?.29:m*.56,h2:u?1.23:m,d:m*.4,flame:u});let g=t();a.setColorAt(h,u?new ge(5.7,.98,.086):g<.78?new ge(.028,.023,.022):new ge(.45,.44,.49))}let l=new Ct;return function(u){if(a.visible=u>0&&u<7.4,!!a.visible){for(let[f,d]of c.entries()){let m=u-d.delay,x=d.h+d.vy*m-.5*Dh*m*m;if(m<=0||x<-3)l.position.setScalar(0),l.quaternion.identity(),l.scale.setScalar(0);else{let g=4.6+d.speed*m/(1+m*.25),p=1-Ti(m,d.flame?.74:2.8,d.flame?1.78:4.6);l.scale.set(d.w*p,d.h2*p,d.d*p),l.position.set(g*d.dx-e.side*2*m,x,g*d.dz),l.rotation.set(d.rate*m,m*4.71,d.rate*.71*m)}l.updateMatrix(),a.setMatrixAt(f,l.matrix)}a.instanceMatrix.needsUpdate=!0}}}function n0(s,e,t,n,i){let r=FM(),o=e.map(a=>{let c=wt(817+a.side),l=new at;l.name=a.side>0?"North Quay offices":"Shipyard elevator",l.position.set(a.x,0,a.z),s.add(l);let h=DM(l,a,t,c),u=kM(l,a,n,r,c,i),f=UM(l,a,c,i);return d=>{let m=d-a.at,x=a.h-4-31*Ti(m,.58,2.28),g=Ti(m,-.06,.19)*(1-Ti(m,.22,1.67))+.47*Ti(m,1.43,1.8)*(1-Ti(m,1.8,3.45));a.flash.set(a.x,x,a.z+6,g*3.51),h(m),u(m),f(m)}});return a=>{for(let c of o)c(a)}}var i0=[3.92,7.18];function s0(){return[{side:1,x:-15,z:-319,h:52,at:i0[0],flash:new He(0,0,0,0)},{side:-1,x:-145,z:-325,h:61,at:i0[1],flash:new He(0,0,0,0)}]}var Fh=class{constructor(e=!0){this.enabled=e,this.reset()}reset(){this.history=[{time:-1/0,start:null}]}toggle(e,t){this.enabled=!this.enabled,this.reset(),this.enabled&&e>=74&&e<=530&&this.history.push({time:t,start:t})}tick(e,t,n){if(!this.enabled||!n)return;let i=this.history.at(-1).start!==null,r=e>=74&&e<371,o=e>925&&e<1190;(i&&o||!i&&r)&&(this.history.push({time:t,start:r?t:null}),this.history.length>5&&this.history.shift())}at(e){if(!this.enabled)return-1/0;for(let t=this.history.length-1;t>=0;t--){let n=this.history[t];if(e>=n.time)return n.start===null?null:e-n.start}return null}};function r0(s,e,t,n,i,r){let o=n0(s,n,i,e,r),a=new at;a.name="Undertow",s.add(a);let c=t0(a,e,t,n),l=-1/0;return function(u,f,d,m,x){a.visible=u!==-1/0;let g=u??-1;if(a.visible){let p=-.11*Math.sin(f*.8)-.54;c(Ke.lerp(p,g,Ke.smoothstep(g,0,1.22)))}if(o(g),x>0&&g>l&&g-l<.16)for(let p of n){let M=Math.hypot(d.x-p.x,d.z-p.z),_=p.at+Math.min(1.8,M/343),y=_-2.02,S=Ke.clamp(219/Math.max(M,1),.14,1);l<y&&g>=y&&m.bellow(S),l<_&&g>=_&&m.collapse(S)}return l=g,g>=0&&g<17&&d.z<134&&d.x>-247}}function o0(s){return Ke.smoothstep(s,56,156)*(1-Ke.smoothstep(s,359,447))}var st=-4.5,bt=4147537,kh=2503227,xr=1515301,kt=8752785,Kt=14539986,un=12862502,As=14918191,Es=1848126,Ai=16756051,Uh=14349567,Xa=16721424,a0=new U(0,1,0);function NM(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function zM(s,e,t,n,i){let r=document.createElement("canvas");r.width=1024,r.height=512;let o=r.getContext("2d"),a=(h,u,f,d,m)=>{o.fillStyle=m,o.fillRect(h,u,f,d)},c=(h,u,f,d,m=n)=>{o.fillStyle=m,o.font=d,o.fillText(f,h,u)};a(0,0,1024,512,s),t&&(c(82,129,t,"italic 900 85px Arial, sans-serif"),a(65,140,246,6,n),a(61,151,180,4,n));for(let h of[0,218]){for(let f=19;f<1001;f+=23)a(f,h+9,9,198,"#0002"),a(f,h+9,3,198,"#0004"),a(f+10,h+9,2,198,"#ffffff47");for(let f=0;f<280;f++){let d=i()*1024,m=i()**4*165;a(d,h+9,1+i()*4,m,"#44251617"),a(d,h+208-m*.5,1.5,m*.5,"#1e181126")}let u=o.createLinearGradient(0,h,0,h+216);u.addColorStop(0,"#080505cc"),u.addColorStop(.15,"#0000"),u.addColorStop(.7,"#0000"),u.addColorStop(1,"#19110899"),a(0,h,1024,216,u),a(0,h,1024,3,"#f9f3e84d"),a(0,h+209,1024,4,"#ffffff2d");for(let f of[0,1006])a(f,h,18,216,"#14131057"),a(f+3,h+2,9,8,"#131818"),a(f+3,h+204,9,8,"#131818")}c(903,39,e+" 7812","bold 15px monospace"),c(906,57,"45G1","13px monospace"),a(900,157,40,29,"#ffd06f"),a(904,167,31,4,"#3f3931");for(let h=0;h<8;h++)a(25+h*137,201,22,5,"#ffd36e");a(805,218,219,218,s);for(let h=235;h<428;h+=42)a(813,h,199,13,"#0807063d"),a(813,h+13,199,3,"#ffffff45");a(911,218,5,215,"#161b1b");for(let h of[833,887,935,985])a(h-4,224,12,202,"#0006"),a(h,224,4,202,"#999a91"),a(h,224,1,202,"#d9d7c7"),a(h-7,383,20,6,"#ccc6b8");c(939,262,e,"bold 13px monospace"),c(940,274,"22G1","10px monospace");let l=new Yt(r);return l.colorSpace=dt,l.anisotropy=4,l}function OM(){let s=new Qt(1,1,1),e=s.attributes.uv;for(let t=0;t<e.count;t++){let n=Math.floor(t/4),i=n<2,r=n===2||n===3,o=i?808:2,a=i||r?220:2,c=i?211:r?797:1020;e.setXY(t,(o+e.getX(t)*c)/1024,1-(a+(1-e.getY(t))*212)/512)}return s}function BM(){let s=new Uint8Array(16384);for(let t=0;t<4096;t++){let n=(t%64-31.5)/32,i=(Math.floor(t/64)-31.5)/32,r=Math.max(0,1-n*n-i*i);s.set([255,255,255,Math.round(255*r**3)],t*4)}let e=new pn(s,64,64);return e.magFilter=ct,e.needsUpdate=!0,e}function c0(s,e,t){let n=new at;n.name="Port";let i=NM(971),r=[],o=new Qt(1,1,1),a=new mi(.5,.5,1,24),c=new Tt(1,1).rotateX(-Math.PI/2),l=new Xe({roughness:.64,metalness:.28}),h=new Xe({map:t,roughness:.7,metalness:.19});h.color.setRGB(3.15,3.15,3.15);let u=new ft,f=new ft({map:BM(),transparent:!0,depthWrite:!1,blending:In,opacity:.33}),d=new ft({transparent:!0,opacity:.44,depthWrite:!1,color:1514529});function m(F,B,H){let V={name:F,geometry:B,material:H,matrices:[],colors:[]};return r.push(V),V}function x(F,B,H,V,Y,K,q,ie,pe=g,de=1){F.matrices.push(new Ee().compose(M.set(H,V,Y),pe,_.set(K,q,ie))),F.colors.push(new ge(B).multiplyScalar(de))}let g=new Rt,p=new Rt().setFromAxisAngle(a0,Math.PI/2),M=new U,_=new U,y=new U,S=new Rt,T=m("Cladding",o,h),A=m("Floodlight spill",c,f),w=m("Contact shadows",c,d),b=(...F)=>x(D,...F),v=(...F)=>x(T,...F),E=(F,B,H,V,Y,K,q,ie=3)=>x(O,F,B,H,V,Y,K,q,g,ie),R=(F,B,H,V,Y,K)=>x(z,F,B,H,V,Y,K,Y),C=(F,B,H,V,Y=st)=>x(w,16777215,F,Y+.024,B,H,1,V),L=(F,B,H,V,Y=st)=>x(A,Ai,F,Y+.045,B,H,1,V);function I(F,B,H,V,Y,K,q,ie,pe=ie){y.set(Y-B,K-H,q-V);let de=y.length();S.setFromUnitVectors(a0,y.normalize()),b(F,(B+Y)*.5,(H+K)*.5,(V+q)*.5,ie,de,pe,S)}let D,O,z;function ee(F){D=m(F+" structures",o,l),O=m(F+" lighting",o,u),z=m(F+" vessels",a,l)}let Z=OM(),re=[["#943b28","TSYU","TOYO","#e9e7d8"],["#2f536f","HKTU","HOKUTO","#d7e3ec"],["#c4c2b6","JMLU","\u6D77\u904B","#263848"],["#17726f","KSCU","KAISEI","#eee3bd"],["#b3542f","HKEU","","#fff8d5"],["#414958","NCRU","NORTH","#f3cb5a"]].map(([F,B,H,V])=>m("Container "+B,Z,new Xe({map:zM(F,B,H,V,i),roughness:.76,metalness:.15})));function ue(F,B,H,V=!1,Y=st){H>0&&C(F,B,V?3.1:13,V?13:3.1,Y);for(let pe=0;pe<H;pe++){let de=re[Math.floor(i()*re.length)];x(de,16777215,F,Y+2.59*(pe+.5),B,12.19,2.59,2.44,V?p:g,(.7+i()*.36)*(pe+1===H?1:.78))}}function le(F,B,H,V){let Y=(F+B)*.5,K=(H+V)*.5,q=B-F,ie=V-H;b(5395544,Y,st-2.2,K,q,4.4,ie);for(let pe of[F,B]){b(kt,pe,st-.3,K,1.4,.6,ie);for(let de=H+4;de<V-2;de+=9)b(xr,pe,st-1.7,de,2.2,2.7,1.45),b(As,pe,st-.23,de,1.55,.48,2.6),b(bt,pe,st+.3,de,.48,.6,.58),b(As,pe,st+.68,de,.64,.17,.78)}for(let pe of[H,V]){b(kt,Y,st-.25,pe,q,.5,1.35);for(let de=F+4;de<B-2;de+=10)b(xr,de,st-1.7,pe,1.5,2.7,2.2),b(As,de,st-.23,pe,2.6,.48,1.55)}}function ve(F,B,H,V){let pe=B*Math.PI/180,de=P=>74-Math.cos(pe)*P,N=P=>31.5+Math.sin(pe)*P;for(let P of[-1,1]){let G=F+P*9,J=F+P*5;for(let oe of[74,104]){C(oe,G,5,13),b(bt,oe,st+1.05,G,2.7,1.7,11);for(let se=-2;se<=2;se++)b(xr,oe,st+.62,G+se*2,3,1.24,1.3);b(un,oe,st+2.4,G,2.95,1.35,9.2),I(un,oe,st+2.9,G,oe,31.5,J,1.9,2.1),I(Kt,oe,9.5,G-P*1.3,oe,15,G-P*1.95,2.06,2.24),b(un,oe,8.8,G,2.85,1.5,4.9),E(Ai,oe,7.94,G+P*1.7,1.1,.35,.55,5),L(oe,G,15,17)}b(un,89,9,G,30,1.7,1.65),I(un,74,9.5,G,89,31.5,J,.98),I(un,104,9.5,G,89,31.5,J,.98),I(un,74,31.5,J,83,57,J,1.32),I(un,102,31.5,J,83,57,J,1.32),I(Kt,79,45,J,83,57,J,1.4),I(Kt,92,45,J,83,57,J,1.4);for(let oe of[112,127])I(kh,83,57,J,oe,31.5+2.4,J,.17);for(let oe of[50*.5,50*.98])I(kh,83,57,J,de(oe),N(oe)+2.6,J,.16);for(let oe of[!1,!0]){let xe=fe=>oe?[de(50*fe/14),N(50*fe/14)]:[74+54*fe/14,31.5];for(let fe=0;fe<14;fe++){let[De,Fe]=xe(fe),[be,Ce]=xe(fe+1),je=oe&&Math.floor(fe/3)%2?Kt:un;for(let Le of[0,2.7])I(je,De,Fe+Le,J,be,Ce+Le,J,.52,.69);I(je,De,Fe+(fe%2?0:2.7),J,be,Ce+(fe%2?2.7:0),J,.29),P===1&&fe%2===0&&b(je,De,Fe,F,.54,.6,10)}}b(Kt,101,31.5+3,J,54,.21,.43),b(kt,101,31.5+4.1,J,54,.1,.12);for(let oe=0;oe<14;oe++)b(kt,74+oe*4,31.5+3.55,J,.11,1.16,.1);b(un,83,57,J,2.4,2.6,2.4),E(Xa,83,57+1.7,J,.47,.82,.47,8);for(let oe of[75,96,116])b(kh,oe,31.5-.53,J,2,.6,1.24),E(Uh,oe,31.5-.92,J,1.9,.25,1.2,5);E(Xa,de(50),N(50)+2.96,J,.5,.72,.5,7)}b(un,83,57-.85,F,1.6,1.9,10),b(Kt,83,57+1.15,F,3,.25,12.6),b(bt,83,57+3.5,F,.14,5,.14),b(un,de(50),N(50),F,1,.87,10.7),b(un,de(50),N(50)+2.6,F,.76,.76,10.7),b(un,128,31.5+1.2,F,1.2,3.3,11),v(Kt,110,31.5+5.65,F,17,5.8,8.9),b(bt,110,31.5+8.56,F,17.8,.48,9.8);for(let P of[-1,1]){b(Es,110,31.5+6.44,F+P*4.49,15.7,1.5,.12);for(let G=-3;G<=3;G++)b(kt,110+G*2.17,31.5+6.44,F+P*4.58,.12,1.57,.13);b(Kt,101.7,15,F+P*6.8,.15,33,.15),b(Kt,100.8,15,F+P*6.8,.15,33,.15);for(let G=0;G<44;G++)b(kt,101.25,-1+G*.74,F+P*6.8,.94,.13,.1)}b(bt,122,31.5-2.8,F,8,5.6,8.8),b(Kt,H,31.5-1.12,F,7.1,1.8,12.5),b(Kt,H,31.5-3.54,F+5.64,3.62,3.24,3.28),b(Es,H,31.5-3.45,F+5.64,3.76,2.12,3.39);for(let P of[-1,1])for(let G of[-1,1])I(xr,H+P*2.24,31.5-2,F+G*4.1,H+P*1.17,V,F+G*5.3,.09);b(As,H,V,F,2.9,1.25,12.6),b(kh,H,V+.79,F,1.7,.6,9.6);for(let P of[-5.3,5.3])E(Ai,H,V+.45,F+P,3.01,.24,.48);V>15&&ue(H,F,1,!0,V-3.22)}function Te(F,B,H,V){let Y=st+H;b(kt,F,Y-H/2,B,.4,H,.4),b(bt,F,Y,B,4.2,1.3,2.45),b(kt,F,Y+.73,B,4.45,.15,2.8);for(let K of[-1,1]){for(let q=-1;q<2;q++)E(V,F+1.35*q,Y,B+K*1.3,1.06,.85,.21,5);E(V,F+K*2.15,Y,B,.22,.84,1.95,5)}L(F,B,28,28)}function $(F,B,H,V,Y,K){let q=st+Y;C(F,B,H+3,V+3),v(10396835,F,st+Y/2,B,H,Y,V),b(bt,F,q,B,H+1.5,1,V+1.4),b(K,F,q-1.1,B,H+.24,.94,V+.24);for(let ie of[-1,1]){b(Es,F,q-3.2,B+ie*V/2,H-2,2.25,.25);for(let pe=-H/2+3;pe<H/2-1;pe+=4.2)b(kt,F+pe,q-3.2,B+ie*V/2,.2,2.36,.42);for(let pe=-V/2+4;pe<V/2-3;pe+=9){let de=F+ie*H/2;v(5397859,de,st+2.5,B+pe,.28,5,6.7),b(bt,de,st+5.5,B+pe,.68,.33,7.2),E(Ai,de,st+5.22,B+pe,.56,.21,2.6),Y>=10&&(b(Es,de,q-3.22,B+pe,.25,1.93,8.7),i()>.64&&E(Uh,de+ie*.17,q-3.22,B+pe,.16,1.75,2,.86)),b(kt,de,st+Y/2,B+pe-4,.66,Y,.42),ie===-1&&L(de-3,B+pe,9,11)}for(let pe=-V/2+5;pe<V/2;pe+=13)b(bt,F+ie*H*.28,q+1,B+pe,3.1,1.7,2.4),b(kt,F+ie*H*.28,q+2,B+pe,3.45,.35,2.7)}}function ae(){let H=new io;H.moveTo(-12,109),H.lineTo(-13.5,91),H.lineTo(-13.5,-51),H.quadraticCurveTo(-13.5,-76,0,-88),H.quadraticCurveTo(13.5,-76,13.5,-51),H.lineTo(13.5,91),H.lineTo(12,109),H.closePath();let V=new ga(H,{depth:7.4,bevelSegments:2,bevelThickness:.24,bevelSize:.34}).rotateX(-Math.PI/2),Y=new Ge(V,new Xe({color:2110017,roughness:.61,metalness:.32}));Y.name="Container ship",Y.position.set(43,-1.7-7.65,0),n.add(Y),b(Kt,43,-1.7+8.5,-87,17,17,14),b(Kt,43,-1.7+17.6,-85,25.2,3.7,10),b(bt,43,-1.7+19.58,-85,26.2,.56,10.8),b(Es,43,-1.7+17.78,-85,25.45,1.75,10.23);for(let K=-6;K<=6;K++)b(Kt,43+K*2,-1.7+17.78,-79.84,.14,1.78,.2),K%3===0&&E(Ai,43+K*2+1,-1.7+17.78,-79.86,1.68,1.57,.13,.7);for(let K=1;K<6;K++){b(kt,43,-1.7+K*3,-87,20,.3,16);for(let q=-3;q<=3;q++)b(Es,43+q*2.3,-1.7+K*3-1.1,-80,1.1,1,.17),b(Es,43,-1.7+K*3-1.1,-87+q*2,17.16,.82,.95)}b(kt,43,-1.7+25,-85,.42,11,.42);for(let K of[21,24,26])b(Kt,43,-1.7+K,-85,31-K,.26,.26);E(Xa,43,-1.7+30.5,-85,.44,.55,.44,6),b(un,45,-1.7+9.8,-99,6,19.6,5),b(xr,45,-1.7+19.8,-99,6.2,3.1,5.2);for(let K=0;K<3;K++)R(bt,43+.6+K*1.4,-1.7+22,-99,.9,2.4);for(let K of[-1,1]){b(un,43+K*13.86,-7,-20,.1,1.1,142),b(kt,43+K*13.62,-1.7+.07,-20,.38,.48,142);for(let q=-90;q<51;q+=4)b(Kt,43+K*13.5,-1.7+.62,q,.1,1.24,.1);b(Kt,43+K*13.5,-1.7+1.18,-20,.1,.1,142);for(let q=-66;q<=56;q+=24.8)b(bt,43+K*12,-1.7+2,q,.72,4,.72),E(Ai,43+K*12,-1.7+4,q,.77,.48,.77)}for(let K=0;K<10;K++){let q=2+Math.floor(i()*3);for(let ie=-4;ie<=4;ie++)ue(43+ie*2.51,-61+K*12.45,q-(i()<.28?1:0),!0,-1.7)}b(Kt,43,-1.7+5,79,.48,10,.48),E(Ai,43,-1.7+10,79,.7,.7,.7);for(let K of[-1,1])I(bt,43,-1.7+8,79,43+K*4,-1.7,74,.11),I(xr,51,-1.7,K*70,66,st+.74,K*89,.19)}function ne(F,B,H,V,Y){let K=H*.5,q=st+V;R(Y,F,q-V/2,B,H,V),R(bt,F,st+.56,B,H+.44,1.12),R(kt,F,q,B,H+.78,.42),R(bt,F,q+.42,B,H-3.2,.32),R(un,F,q-2,B,H+.13,.82);for(let ie=1;ie<5;ie++)R(kt,F,st+ie*V/5,B,H+.11,.13);for(let ie=0;ie<24;ie++){let pe=ie*Math.PI/12,de=(ie+1)*Math.PI/12,N=F+Math.sin(pe)*K,P=B+Math.cos(pe)*K;b(bt,N,q+.8,P,.12,1.5,.12),I(bt,N,q+1.5,P,F+Math.sin(de)*K,q+1.5,B+Math.cos(de)*K,.12)}for(let ie of[-.6,.6])b(bt,F+K+.45,q-V/2,B+ie,.14,V+3.2,.14);for(let ie=1;ie<V+2;ie+=.64)b(kt,F+K+.45,st+ie,B,.14,.13,1.32);R(bt,F-K*.62,q+1.3,B-1,1.4,2.3),E(Xa,F-K*.62,q+2.6,B-1,.33,.5,.33,5)}function Me(F,B,H){R(bt,F,st+6,B,7,12);for(let V=0;V<9;V++){let Y=(H-12)/9,K=st+12+(V+.5)*Y,q=5.9-V*.26;if(R(V%2?Kt:un,F,K,B,q,Y),R(kt,F,K+Y/2,B,q+.35,.28),V%3===2){R(bt,F,K+Y/2,B,q+2.3,.51);for(let ie of[-1,1])E(Xa,F+ie*(q/2+1),K+Y/2+.5,B,.45,.64,.45,7)}}R(xr,F,st+H,B,3.72,.82),I(bt,F-3.8,st,B,F-2.45,st+H,B,.44)}function Se(){ee("East quay"),le(66,438,-122,339);for(let F of[74,104])b(bt,F,st+.12,108.5,1.34,.22,461),b(kt,F,st+.25,108.5,.28,.14,461),b(As,F-2.8,st+.02,108.5,.22,.03,461);for(let F of[-116,-13,127,208,298])Te(113,F,24,Ai);for(let F of[-80,6,92,178,264]){$(238,F,68,67,12+i()*6,6190468),$(357,F,84,72,17+i()*9,un),Te(192,F,20,Uh);for(let B=0;B<4;B++)for(let H=0;H<17;H++)i()<.13||ue(125+B*16,F-24+H*2.86,2+Math.floor(i()*4))}for(let F of[-110,-42,-2,54,126,171,213,301,326])for(let B=0;B<7;B++){let H=1+Math.floor(i()*4);ue(81.5+2.53*B,F,H,!0)}ve(-76,0,61,14),ve(22,0,59,19),ve(86,49,91,12),ve(253,14,87,15),ae()}function Ne(){ee("West quay"),le(-254,-64,-68,148);for(let F of[-48,-17,36,74,112])ne(-85,F,F<0?26:30,12+i()*6,12236714),ne(-122,F,F<0?25:28,12+i()*6,9542813);for(let F of[-60,15,92,138])Te(-146,F,21,Ai);$(-207,-34,59,54,15,4610662),$(-207,67,59,72,15,4610662),Me(-198,126,72),Me(-220,126,57);for(let F=0;F<13;F++){let B=-48+F*14;if(B>-5&&B<15)continue;let H=15+i()*18;R(kt,-163,st+H/2,B,5.1,H);for(let V=5;V<H;V+=5)R(bt,-163,st+V,B,7.7,.47),E(Ai,-159.3,st+V+.45,B,.58,.58,2.8,2.2);for(let V=0;V<3;V++){let Y=-161+V*1.22,K=st+H-2.3*V;R(V===1?As:bt,Y,(st+K)/2,B+V-2,.65,K-st),b(kt,Y-2,K,B+V-2,4.5,.68,.68)}}for(let F of[-151,-103]){for(let B=0;B<4;B++)b(B===2?As:kt,F+B-1.5,st+5.7,38,.76,.76,195);for(let B=-58;B<138;B+=9){b(bt,F,st+5.14,B,5.68,.42,.6);for(let H of[-1,1])b(bt,F+H*2,st+2.5,B,.57,5,.57)}}}function Ye(){for(let q of[-1,1]){let ie=5+q*8.6;b(kt,-69,11.72,5+q*6.48,70,1.94,4.58),b(As,-69,12.73,5+q*4.88,70,.08,.47),b(bt,-69,12.78,ie,70,1.56,.32),b(bt,-69,16.95,ie,70,.66,.32);for(let pe=0;pe<15;pe++){let de=-104+pe*5;b(Kt,de,14.95,ie,.45,6.35,.42),I(kt,de,17.77,ie,de,20.4,5,.41),pe!==14&&(pe%5<2&&(b(Es,de+2.5,14.92,ie,4.72,3.41,.21),b(kt,de+2.5,14.92,ie,.13,3.41,.27)),E(Uh,de+2.5,17.32,ie-q*2,4.36,.2,.54,2.9),pe%3===0&&(b(bt,de+2,13.1,ie-q*1.25,3.2,.78,.74),b(bt,de+2,13.79,ie-q,3.2,.96,.2)))}I(6714754,-69,17.88,5+q*9.42,-69,20.69,5,71.8,.54),b(2648190,-69,17.72,5+q*9.48,71.8,.92,.52);for(let pe of[-94,-68,-42])b(kt,pe,1,5+q*6.5,1.32,20,1.52),I(bt,pe,5,5+q*6.5,pe,10.9,5+q*1.2,.95),b(bt,pe,10.39,5+q*5.5,2.11,.89,7.04)}v(Kt,-34.5,14.79,5,1.8,7.88,17.48),b(bt,-34.5,18.62,5,.5,1.2,12),b(bt,-34.5,19.68,5,.5,1.2,5.8),b(2648190,-34.5+.9,12.4,5,.34,1,17.6);let H=document.createElement("canvas");H.width=768,H.height=192;let V=H.getContext("2d");V.fillStyle="#102835",V.fillRect(0,0,768,192),V.fillStyle="#f4fcfc",V.textAlign="center",V.font='bold 99px "Hiragino Sans", "Yu Gothic", sans-serif',V.fillText("\u6E7E \u5CB8 \u3075 \u982D \u99C5",384,104),V.font="bold 49px Arial, sans-serif",V.fillText("Wangan-futo",384,168);let Y=new Yt(H);Y.colorSpace=dt;let K=new Ge(new Tt(12,3),new ft({map:Y,color:new ge(1.5,1.5,1.5)}));K.name="Station sign",K.rotation.y=Math.PI/2,K.position.set(-34.5+.95,15.75,5),n.add(K)}Se(),Ne(),Ye();for(let{name:F,geometry:B,material:H,matrices:V,colors:Y}of r){if(!V.length)continue;let K=new Nt(B,H,V.length);K.name=F;for(let q=0;q<V.length;q++)K.setMatrixAt(q,V[q]),K.setColorAt(q,Y[q]);K.computeBoundingSphere(),n.add(K)}return s.add(n),n}function l0(s,e,t,n){let i=[],r=[],o=[],a=[],c=wt(84374);function l(f,d,m,x,g,p=0,M=1){let _=o.length/3,y=d%2*.5+.006,S=(d<2?.5:0)+.006;for(let[T,A]of f.entries()){let w=T===1||T===2?1:0,b=T>=2?1:0;o.push(A.x,A.y,A.z),i.push(y+.488*(w*x+m),S+.488*(b?M:p));let v=b?.94:.54;r.push(v,g,d===3?1:0)}a.push(_,_+1,_+2,_,_+2,_+3)}function h({j:f,p:d,h:m,trim:x,tube:g,iron:p,grey:M,side:_,strut:y,metal:S}){let T=.57+c()*.55;for(let w=5;w<m-.1;w+=6){let b=Math.min(w+6,m);l([d(-4.52,w,.281),d(4.52,w,.281),d(4.52,b,.281),d(-4.52,b,.281)],(f+Math.floor(w/12))%2,0,1,T,0,(b-w)/6)}for(let w of[-1,1]){let b=w*4.667,v=(R,C)=>d(b,C,R);for(let R=.27,C=0;R<m-.12;R+=7.14,C++){let L=w===_&&(C===0&&f%4!==1||f%3===0&&C===1),I=Math.min(R+7.14,m),D=v(.199,R),O=v(-7.52,R),z=v(-7.52,I),ee=v(.199,I),Z=c()*.11,re=Math.min(1,(I-R)/7.14);if(l(w>0?[D,O,z,ee]:[O,D,ee,z],L?3:2,Z,.88,T,0,re),L){let ue=d(w*5.42,R+(I-R)*.51,-3.32),le=ue.clone().sub(d(w*4.42,R+(I-R)*.51,-3.32));nn(n,ue.toArray(),[1,.284,.11],33,2.1,le.toArray())}}let E=(R,C,L)=>d(w*R,C,L);for(let[R,C,L]of[[4.786,-.42,.145],[4.74,-.68,.047],[4.87,-6.98,.091]])y(S,p,E(R,.25,C),E(R,m-.31,C),L),y(S,M,E(R,m-.31,C),E(4.27,m+.13,C),L+.025);for(let R=1.24;R<m-.26;R+=2.92)x(M,4.74*w,R,-.42,.298,.091,.26);if(f%3!==2)for(let R=2.1;R<m-1.35;R+=4.53){let C=R<3?-5.43:-2.05-c()*.73,L=(4.93+c()*.08)*w;x(2696481,L,R-.514,C,.61,.09,1.62),x(c()<.5?9209987:6511703,L,R,C,.54,.928,1.48),x(2631206,L+.28*w,R,C,.04,.77,1.21);for(let I=0;I<6;I++)x(7367780,L+.303*w,R-.33+I*.132,C,.051,.052,1.21);y(S,M,d(L,R+.12,C+.72),d(b,R+.33,C+1.39),.058)}}for(let w of[-7.56,.42])x(4539200,0,m+.513,w,9.45,.331,.182);for(let w=0;w<5;w++)x(p,1.66,m+.54+w*.172,-.922,2.02,.081,.084);let A=-2.93+c()*1.16;if(f%4!==3){let w=1.9+c()*4.68;y(S,p,d(A,m+.36,-3),d(A,m+w,-3),.093);for(let b=0;b<3;b++){let v=m+w-.14-b*.37;x(M,A,v,-3,1.74-.31*b,.042,.071)}w>5&&g([3.1,.098,.015],A,m+w+.023,-3,.093,.137,.093)}for(let w=0;w<3;w++)x(p,-3.044+w*3.06,.288,4.57,.068,.024,.64)}function u(){let f=new lt;f.setAttribute("position",new Be(o,3)),f.setAttribute("uv",new Be(i,2)),f.setAttribute("color",new Be(r,3)),f.setIndex(a),f.computeVertexNormals();let d=new Xe({name:"West quay flats",map:e.quay,roughness:.69,metalness:.15,vertexColors:!0});d.userData.bakeTint=new ge(.11,.09,.08),d.onBeforeCompile=x=>{x.uniforms.illumination=t.uniform,x.fragmentShader=`uniform vec4 illumination;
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
      `)};let m=new Ge(f,d);m.name="Glazed shop houses and tiled end walls",m.receiveShadow=!0,s.add(m)}return{dress:h,commit:u}}var VM=[.74,.39,.15],Nh=[4.75,2.4,.71],h0=[.19,2.33,2.22],qa=7557177,br=2432540;function HM(s,e,t,n){let i=document.createElement("canvas");i.width=1536,i.height=512;let r=i.getContext("2d");r.fillStyle="#102728",r.fillRect(0,0,1536,512),r.textAlign="center",r.textBaseline="middle",r.font="900 234px sans-serif",r.fillStyle="#ffe2ad",r.shadowColor="#ffa031",r.shadowBlur=22,r.fillText("\u6C50 \u898B \u9280 \u5EA7",768,200,1260),r.font="bold 61px serif",r.fillText("S H I O M I       \u2022       G I N Z A",768,389,1024),r.shadowBlur=0;for(let[h,u]of[[21,7],[41,2]])r.lineWidth=u,r.strokeStyle="#de9c46",r.strokeRect(h,h,1536-2*h,512-2*h);for(let h of[87,1449])for(let u=0;u<5;u++)r.beginPath(),r.arc(h,117+u*69,9.6,0,Math.PI*2),r.fill();let o=wt(602);for(let h=0;h<8154;h++)r.fillStyle=o()<.5?"#bb835d28":"#0f0d174d",r.fillRect(o()*1536,o()*512,.5+2*o(),11*o());let a=new Yt(i);a.colorSpace=dt,a.anisotropy=8;let c=new ft({map:a,color:new ge(1.92,1.75,1.58),name:"Nameplate"});c.onBeforeCompile=h=>{h.uniforms.sky=e.uniform,h.fragmentShader=`uniform vec4 sky;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.48+sky.x*.71;`)};let l=new Ge(new Tt(7.16,2.36),c);l.userData.skipBake=!0,l.rotation.y=n,l.position.copy(t(0,10.76,.47)),s.add(l)}function u0(s,e,t,n,{block:i,strut:r},o,a){let c=t.at(874),l=c.heading,h=Math.cos(l),u=Math.sin(l),f=(S,T,A)=>ye(c.x+h*S+u*A,T,c.z+h*A-u*S),d=gn(0,l,0);function m(S,T,A,w,b,v,E,R,C=!1){let L=f(A,w,b);i(S,T,L.x,w,L.z,v,E,R,d,C)}let x=(S,T,A)=>f(S,T+7.45+2.27*(1-S*S/128.82),A);for(let S of[-1,1]){let T=S*11.35;m(o,qa,T,4.45,0,.74,9.4,1.41,!0),m(o,br,T,.8,0,1.59,1.7,1.93);for(let A of[2.6,6.15,8.96])m(o,qa,T,A,0,1.27,.37,1.71);for(let A of[-.726,.726])for(let w of[-1,1])m(a,Nh,T+w*.23,5.22,A,.075,6.11,.054);m(a,h0,T,9.7,0,.51,1.11,.51),m(o,br,T,10.34,0,.95,.21,.95);for(let A=0;A<4;A++){let w=A*1.78+3.9,b=x(w*S,.61,.56);nn(s,b.toArray(),[1,.46,.155],32,1.12)}}for(let S=0;S<36;S++){let T=22.7*S/36-11.35,A=T+22.7/36;for(let w of[-.41,.41]){for(let b of[0,1.23])r(o,qa,x(T,b,w),x(A,b,w),.2,.22,!0),r(a,b?Nh:h0,x(T,b,w+.134),x(A,b,w+.134),.067);r(o,br,x(T,S%2*1.23,w),x(A,(1-S%2)*1.23,w),.11,.07)}S%2===0&&r(o,qa,x(T,0,.41),x(T,1.2,-.41),.19,.135);for(let w=0;w<3;w++){let b=x(T+.21*w,.98,.63);i(a,Nh,b.x,b.y,b.z,.117,.138,.116,d,!1)}}m(o,br,0,10.76,.12,7.33,2.46,.62,!0),HM(e,n,f,l);for(let S=-2;S<=2;S++)m(a,VM,S*1.5,9.49,.22,1.23,.06,.12);nn(s,f(0,10.14,.78).toArray(),[1,.56,.239],167,2.73,[u,-.7,h]);let g=new qs(.25,12,8),p=[],M=wt(9783);for(let S of[1047,1060,1074,1087]){let T=t.at(S),A=new U(Math.cos(T.heading),0,-Math.sin(T.heading)),w=v=>ye(T.x,6.53+v*v*.016,T.z).addScaledVector(A,v);for(let v of[-1,1]){let E=w(v*12.1),R=E.clone();R.y=-2.72,r(o,qa,R,E,.151)}let b=w(-12.1);for(let v=-8;v<=9;v++){let E=w(v*12.1/9);if(r(o,br,b,E,.039),b=E,v===9)break;let R=E.clone();R.y-=.162+M()*.16,r(o,br,E,R,.048);let C=R.clone();C.y-=.31;let L=(v+8)%3===0;p.push([C,L?Nh:[3.14,.204,.048]]);for(let I of[-.32,.32]){let D=C.clone();D.y+=I,i(o,br,D.x,D.y,D.z,.267,.055,.265,d,!1)}v%2===0&&nn(s,C.toArray(),L?[1,.53,.22]:[1,.132,.035],17,.72)}}let _=new Nt(g,a,p.length),y=new Ee;p.forEach(([S,T],A)=>{_.setColorAt(A,new ge(...T)),_.setMatrixAt(A,y.makeScale(1,1.42,1).setPosition(S))}),_.name="Bon festival lanterns",_.userData.lightSource=!0,e.add(_)}var p0=[["\u6E2F\u30BF\u30A4\u30E4","BAY   \u2022   TIRE",6674684],["\u97F3\u76E4\u6A2A\u4E01","ANALOG   RECORDS",16147286],["\u6C50\u98A8\u3089\u30FC\u3081\u3093","SHIOKAZE",16743994],["\u307F\u306A\u3068\u5E02\u5834","MINATO   MARKET",6086352],["\u6DF1\u591C\u6574\u5099","MIDNIGHT    AUTO",9547775],["\u55AB\u8336\u307F\u305A\u304D","MIZUKI    JAZZ",15099286],["\u6771\u6E7E\u9152\u5834","EAST   BAY",16729638],["\u6F6E\u898B\u5546\u5E97","SHIOMI    24H",7655418]],ja=5725538,is=2304043,Md=1119776,GM=8663064,wd=13551791,f0=[7428934,6452599,12957851,4610148,12366494,7754832],vr=4604486,zh=[.46,1.37,2.42],Oh=[2.52,1.24,.38],WM=[3.28,.26,.064];function XM(){let s=document.createElement("canvas");s.width=s.height=2048;let e=s.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=wt(70832);for(let[i,[r,o,a]]of p0.entries()){let c="#"+a.toString(16).padStart(6,"0");for(let l of[!1,!0]){e.save();let h=l?1536+i%4*128:0,u=l?1024*Math.floor(i/4):i*256,f=l?128:1536,d=l?1024:256;e.translate(h,u);let m=!l&&(i===6||i===4||i===3);if(e.fillStyle=m?["#c3aa83","#cc955b","#d9c4a4"][i%3]:i===2||i===6?"#8c1e09":i===3?"#10515b":"#0e111a",e.fillRect(0,0,f,d),e.shadowColor=m?"#00000000":c,e.strokeStyle=m?"#59371b":c,e.shadowBlur=14,e.lineWidth=5,i%3!==1&&e.strokeRect(10,10,f-20,d-20),e.fillStyle=m?i===4?"#152140":"#661303":c,l){let x=Array.from(r);e.font="900 91px sans-serif";for(let[g,p]of x.entries())e.fillText(p,64,120+690*(g+.5)/x.length,105);e.fillStyle="#fff7de",e.font="900 50px Arial",e.fillText(i===3||i===7?"24H":"\u25C9",64,926,100),e.fillRect(28,80,72,9)}else if(i===1||i===5){e.font="italic 900 154px serif",e.fillText(o,752,123,1290),e.fillStyle="#f3ded3";for(let x of[64,1472])for(let g=40;g<230;g+=33)e.beginPath(),e.arc(x,g,7,0,2*Math.PI),e.fill()}else m?(e.font="900 198px serif",e.fillText(Array.from(r).join("  "),769,145,1334),e.lineWidth=10,e.strokeRect(36,24,f-72,d-48)):(e.font="900 152px sans-serif",e.fillText(r,524,133,948),e.fillStyle="#fff2d0",e.font="bold 49px Arial",e.fillText(o,1243,131,473),e.fillRect(1023,64,438,7),e.fillRect(1023,194,438,7));e.shadowBlur=0;for(let x=0;x<f*d/260;x++)e.fillStyle=t()<.61?"#09060645":"#ffebb226",e.fillRect(f*t(),d*t(),.5+2*t(),1+8*t());e.restore()}}let n=new Yt(s);return n.colorSpace=dt,n.anisotropy=8,n}function d0(s,e,t,n){let i=[],r=[],o=[];function a(l,h,u,f,d){let m=i.length/3;for(let g of l)i.push(...g.toArray());let x=.006;for(let[g,p]of[[0,0],[1,0],[1,1],[0,1]])r.push(h+x+g*(f-x*2),u+x+p*(d-x*2));o.push(m,m+1,m+2,m,m+2,m+3)}function c(){let l=new lt;l.setAttribute("position",new Be(i,3)),l.setAttribute("uv",new Be(r,2)),l.setIndex(o);let h=new ft({name:"Shop lights",map:e,side:xt,color:new ge().setScalar(t?3.3:1.83)});h.onBeforeCompile=f=>{f.uniforms.climate=n.uniform,f.fragmentShader=`uniform vec4 climate;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.47+.53*climate.x;`)};let u=new Ge(l,h);u.userData.skipBake=!0,s.add(u)}return{quad:a,commit:c}}function qM(){let s=new Xe({name:"Salt-stained cladding",metalness:.08,roughness:.73});return s.onBeforeCompile=function(e){e.uniforms.pitting={value:s.userData.surface},e.vertexShader=`varying vec3 facadePos;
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
      `)},s}function jM(s){let e=[];for(let[t,n]of[[830,958],[1034,1141]])for(let i of[1,-1]){let r;for(let o=t;o<=n;o+=.5){let a=s.at(o,i*16.3);if(r&&Math.hypot(a.x-r.x,a.z-r.z)<10.83)continue;let c=a.heading-i*Math.PI/2,l=Math.cos(c),h=Math.sin(c),u=(d,m,x)=>ye(a.x+d*l+x*h,m,a.z+x*l-d*h),f=!0;for(let d of[-4.8,4.8])for(let m of[-8,2.1]){let x=u(d,0,m);(Math.abs(x.z-5)<8.8||s.nearest(x.x,x.z).distance<12.9)&&(f=!1)}f&&(e.push({side:i,m:o,pos:a,local:u,heading:c}),r=a)}}return e}function m0(s,e,t,n){let i=new at;i.name="West quay / commercial district";let{block:r,strut:o,run:a,commit:c}=li(i,"West quay"),l=qM();l.userData.surface=t.concrete;let h=new Xe({name:"Shutters and ducts",roughness:.53,metalness:.46}),u=new Xe({name:"Storefront glass",color:9881821,metalness:.7,roughness:.18,transparent:!0,depthWrite:!1,opacity:.145}),f=new ft({name:"Western district tubes"}),d=d0(i,t.shops,!1,n),m=d0(i,XM(),!0,n),x=wt(232314),g=l0(i,t,n,s),p=new Map,M=jM(e);for(let[_,{m:y,local:S,side:T,heading:A}]of M.entries()){let w=gn(0,A,0),b=(ne,Me,Se,Ne,Ye,F,B,H,V=!1,Y=w)=>{let K=S(Se,Ne,Ye);r(ne,Me,K.x,K.y,K.z,F,B,H,Y,V)},v=(...ne)=>b(h,...ne),E=(...ne)=>b(f,...ne),R=(ne,Me,Se,Ne,Ye)=>[S(ne-Ne/2,Me-Ye/2,Se),S(ne+Ne/2,Me-Ye/2,Se),S(ne+Ne/2,Me+Ye/2,Se),S(ne-Ne/2,Me+Ye/2,Se)],C=1+Math.floor(x()**1.7*5.49),L=5+3*C,I=f0[Math.floor(x()*f0.length)],D=(_*3+Math.floor(_/4))%8,O=p0[D][2],z=new ge(O).multiplyScalar(3).toArray(),ee=[Math.sin(A),-.43,Math.cos(A)];b(l,6578524,0,-4.13,-2.22,11.77,8.54,14.42,!0),b(l,10657163,0,.14,4.93,11.7,.28,.2),b(l,I,0,L*.5,-4.38,9.26,L,6.4,!0),b(l,I,0,(L+3.4)/2,-.49,9.25,L-3.4,1.44,!0);for(let ne of[-1,1])b(l,I,ne*4.21,1.82,-.48,.84,3.29,1.45,!0),v(vr,ne*3.56,1.8,.08,.128,3.16,.24);b(l,12170664,0,L+.175,-3.6,9.56,.35,8.2,!0),b(l,ja,1.74,L+.87,-2.6,2.4,1.47,3.3,!0);let Z=D%4;if(d.quad(R(-1.16,1.898,-1.155,5.32,3.14),Z%2*.5,Math.floor(Z/2)*.5,.5,.5),v(is,2.67,1.79,-.28,2.67,3.22,.45),x()>.45){for(let ne=0;ne<23;ne++)v(ja,2.57,.36+.135*ne,-.044,2.13,.105,.076);v(wd,2.56,2.5,.05,.72,.29,.038)}else{E(Z===2?Oh:zh,2.54,1.74,-.038,1.88,2.72,.04);for(let ne of[1.61,2.54,3.47])v(is,ne,1.76,.01,.08,3,.08);for(let ne of[.42,1.07,2.69])v(is,2.54,ne,.019,2,.08,.113);v(wd,2.67,1.43,.14,.038,.71,.036)}for(let ne=0;ne<4;ne++)v(is,-3.74+1.74*ne,1.84,.05,.061,3.18,.092);for(let ne of[.39,2.82,3.31])v(is,-1.1,ne,.042,5.25,.065,.092);b(u,8559521,-1.111,1.86,-.027,5.21,3,.036),v(is,-1.1,3.23,-.38,5.25,.055,1.51),E(Z>=2?Oh:zh,-1.1,3.18,-.41,3.84,.048,.079);let ue=gn(.211,A,0);v(O,0,3.503,.91,8.12,.143,1.86,!0,ue);for(let ne=-4;ne<=4;ne++)v(13813416,ne*.92,3.584,.91,.179,.019,1.837,!1,ue);v(O,0,3.15,1.806,8.164,.31,.055);let le=[.12,0,-1.23,0,-.8,.42,0,-.22][D],ve=[7.87,8.8,5.82,8.65,6.73,6.46,7.1,8][D],Te=[1.12,1.4,1.16,1.25,1.03,1.82,1.47,1.19][D],$=3.75+.5*Te+(D===5?.38:0);if(v(is,le,$,.511,ve+.17,Te+.12,.372,!0),m.quad(R(le,$,.715,ve,Te),0,1-(D+1)*.125,.75,.125),D%2===1&&E(z,le,$-Te*.5-.085,.652,ve,.062,.069),D===5||D===1)for(let ne=0;ne<24;ne++)E(Oh,le+ve*((ne+.5)/24-.5),$+Te*.5+.06,.703,.066,.082,.071);if(nn(s,S(0,3.07,1.94).toArray(),new ge(O).toArray(),73,2.24,ee),x()>.18){let ne=4.13+D%3*.96+_%2*.45,Me=T*4.174,Se=Math.min(5.33+ne*.5+x()*1.55,L+.8),Ne=1.48;for(let Ye of[-.36*ne,.36*ne])v(ja,Me,Se+Ye,.7,.16,.16,1.73);v(is,Me,Se,Ne,.28,ne,1.033,!0);for(let Ye of[-1,1]){let F=Me+.151*Ye,B=.483*ne,H=[S(F,Se-B,Ne+.468*Ye),S(F,Se-B,Ne-.468*Ye),S(F,Se+B,Ne-.468*Ye),S(F,Se+B,Ne+.468*Ye)];m.quad(H,.75+.0625*(D%4),.5-.5*Math.floor(D/4),.0625,.5)}E(z,Me,Se,Ne+.523,.113,ne*.959,.053),nn(s,S(Me,Se,Ne+.64).toArray(),new ge(O).toArray(),63,1.65,ee)}g.dress({j:_,p:S,h:L,trim:v,tube:E,iron:vr,grey:ja,side:T,strut:o,metal:h});for(let ne=0;ne<C;ne++){let Me=6.54+3*ne,Se=ne%2===0;for(let Ne of[-4.337,4.193])v(is,Ne,Me,.293,.074,2.98,.074);if(v(vr,0,Me-1.173,.323,8.73,.117,.179),Se){b(l,8290680,0,Me-1.09,.73,9.27,.184,1.37);for(let Ne=-10;Ne<=10;Ne++)v(vr,.44*Ne,Me-.568,1.336,.042,1.03,.041);v(vr,0,Me-.113,1.336,9.12,.082,.078),v(12368044,2.79,Me-.66,.89,1.18,.73,.61);for(let Ne=0;Ne<7;Ne++)v(vr,2.79,Me-.4-.083*Ne,1.206,.89,.036,.03)}}o(h,ja,S(-4.3,.12,2.91),S(-4.3,10.54,2.91),.219,0,!0);for(let ne of[7.914,9.641])v(vr,-4.3,ne,2.91,.1,.16,2.428);let ae=p.get(T);if(ae&&y-ae.m<19)for(let ne=0;ne<4;ne++){let Me=2.023+ne%2*1.783,Se=ne<2?7.975:9.72,Ne=[];for(let Ye=0;Ye<=6;Ye++){let F=ae.p(-4.3,Se,Me).lerp(S(-4.3,Se,Me),Ye/6);F.y-=Math.sin(Ye*Math.PI/6)*(.45+ne*.091),Ne.push(F)}a(h,Md,Ne,.031)}if(p.set(T,{p:S,m:y}),_%3===1){v(x()>.42?GM:wd,3.25,1.14,1.08,1.26,1.86,.86),E([.4,.48,.53],3.25,1.51,1.529,1.12,.952,.025),v(Md,3.19,.49,1.519,.69,.186,.05);for(let ne=1.18;ne<1.96;ne+=.253){v(Md,3.25,ne-.105,1.558,1.13,.048,.05);for(let Me=2.77;Me<3.77;Me+=.14)E(x()<.45?Oh:x()<.53?WM:zh,Me,ne,1.555,.083,.146,.047),E(zh,Me,ne-.105,1.584,.064,.013,.012)}}}return u0(s,i,e,n,{block:r,strut:o},h,f),c(),d.commit(),m.commit(),g.commit(),i.userData.plots=M.length,s.add(i),i}var Bh={start:1324,bays:18,pitch:8},YM=Bh.start+Bh.bays*Bh.pitch,Ei=6386808,Ri=2699575,KM=10332835,ZM=14665379,Tn=4618107,ss=2707799,yr=13131052,g0=15248190,Ya=[-1,1],Ka=[[12.35,10.96],[11.76,12.6],[10.09,14.55],[7.58,16.19],[4.15,17.26],[0,17.69]];function JM(){return wi(1536,244,(s,e,t)=>{s.fillStyle="#1b3338",s.fillRect(0,0,e,t),s.strokeStyle="#a8b1a1",s.lineWidth=5,s.strokeRect(8,8,e-16,t-16),s.fillStyle="#e2e0c8",s.textAlign="center",s.font="bold 111px sans-serif",s.fillText("\u5357 \u6E2F \u9023 \u7D61 \u6A4B",773,133,896),s.font="600 42px sans-serif",s.fillStyle="#9cb7b2",s.fillText("S O U T H     H A R B O U R     B R I D G E",771,201,830);for(let n of[34,e-270])s.fillStyle="#bd4724",s.fillRect(n,32,236,181),s.font="bold 134px Arial",s.fillStyle="#fce6c0",s.fillText("03",n+118,177);for(let n=0;n<23;n++)for(let i of[15,t-15])s.fillStyle="#53554e",s.fillRect(24+67*n,i,7,6)},.18)}function x0(s,e,t){let n=new at;n.name="South harbour / arched span";let{block:i,strut:r,commit:o}=li(n,"South span"),a=hi(new Xe({name:"Salvaged steel",metalness:.32,roughness:.59}),t.bridge,1),c=hi(new Xe({name:"Oxide primer",metalness:.22,roughness:.67}),t.bridge,2),l=hi(new Xe({name:"Piers",roughness:.84}),t.bridge,0),h=new Xe({name:"Rolled strapping",roughness:.51,metalness:.49});h.userData.structural=!0;let u=new ft({name:"Bridge work lights"}),f=JM(),{start:d,pitch:m,bays:x}=Bh,g=(y,S,T)=>{let A=e.at(y,S);return ye(A.x,T,A.z)};function p(y,S,T,A,w,b,v,E,R=!1,C=0){let L=e.at(T,A);i(y,S,L.x,w,L.z,b,v,E,gn(0,L.heading,C),R)}function M(y,S,T,A,w,b,v,E=!1,R=0){let C=g(T,A,w),L=g(T+m,A,w),I=Math.atan2(C.x-L.x,C.z-L.z);i(y,S,(C.x+L.x)*.5,w,(C.z+L.z)*.5,b,v,C.distanceTo(L)+.021,gn(0,I,R),E)}function _(y,S){let T=e.at(y),A=(w,b,v,E,R,C,L=h,I=!1)=>p(L,C,y,w,b,v,E,R,I);for(let w of[-5.35,-3.9,0,3.9,5.35]){let b=Math.abs(w)>4?16.8:17.2;A(w,(b+12.37)*.5,.222,b-12.37,.32,Ei,a,!0)}A(0,12.69,11.78,1.984,.6,ss,a,!0);for(let w of[11.69,13.69])A(0,w,12,.161,.83,Ei);i(f,16777215,T.x+.332*S*Math.sin(T.heading),12.69,T.z+.332*S*Math.cos(T.heading),11.42,1.82,.067,gn(0,T.heading+(S<0?Math.PI:0),0),!1);for(let w of Ya){for(let v=0;v<4;v++){let E=g(y,w*(5.38+v*1.64),v%2?13.65:11.7),R=g(y,w*(7.02+v*1.64),v%2?11.7:13.65);r(a,Tn,E,R,.19,.207,!0)}A(w*9.1,11.72,6.39,.37,.681,ss,a,!0);for(let v of[6.68,8.92])A(v*w,11.38,1.78,.38,.97,Ri),A(v*w,11.153,1.51,.082,.759,[3.8,2.19,.82],u);let b=g(y,w*7.81,11.02);nn(s,b.toArray(),[1,.58,.238],78,1.57)}}for(let y=0;y<=x;y++){let S=d+y*m,T=y%6===0,A=T?1.11:.69,w=T?1.64:.69,b=T?ss:Tn;for(let v of Ya){let E=12.35*v,R=(D,O,z,ee,Z,re,ue=h,le=!1)=>p(ue,re,S,v*D,O,z,ee,Z,le);R(12.35,-2.55,2.09,6.51,w+1.21,10262407,l,!0),R(12.35,.812,1.82,.34,w+.64,Ri,h,!0),R(12.35,1.11,1.61,.284,w+.499,yr,c),R(12.35,6.181,A,9.983,w,b,a,!0);for(let D of Ya)R(12.35+D*A*.5,6.181,.124,10.052,w+.244,b,a,!0);for(let D of[1.55,2.46,7.71,10.67])R(12.35,D,A+.293,.15,w+.343,Ri),R(12.35,D+.104,A+.334,.083,w+.327,Ei);for(let D of Ya){for(let O=0;O<6;O++)p(h,Ei,S+D*w*.39,v*(12.35-A*.5-.1),1.382+.242*O,.109,.107,.123);T&&r(h,KM,g(S+.38*D,v*11.623,2.53),g(S+.38*D,v*11.623,9.82),.143)}T&&(R(11.625,4.01,.37,1.856,1.177,Ri),R(11.399,4.01,.13,1.65,1.089,10525052),R(11.312,4.117,.069,.418,.291,yr),R(11.319,4.548,.066,.12,.501,Ri));for(let D=0;D<Ka.length-1;D++){let[O,z]=Ka[D],[ee,Z]=Ka[D+1],re=v*Math.atan2(Z-z,ee-O),ue=v*(O+ee)/2,le=(z+Z)/2,ve=Math.hypot(ee-O,Z-z)+.108,Te=T?1.17:.728;p(a,b,S,ue,le,ve,Te,w*.61,!0,re);for(let $ of Ya){let ae=Te*.5*$;p(a,Tn,S,ue-Math.sin(re)*ae,le+Math.cos(re)*ae,ve+.105,.109,w,!1,re)}(T||D===2)&&R(O,z,.88,1.071,w+.14,T?yr:Tn,T?c:a)}if(y===x)continue;let C=(y%2===0?1:-1)*v,L=(D,O,z,ee=Ei,Z=!1,re=!1)=>r(re?a:h,ee,g(S+D[0],v*D[1],D[2]),g(S+O[0],v*O[1],O[2]),z,re?z*.79:0,Z),I=(D,O,z,ee,Z,re=a,ue=!1)=>M(re,Z,S,D*v,O,z,ee,ue);I(12.39,10.492,.832,1.57,ss,a,!0),I(12.39,9.721,1.02,.154,Tn,a,!0),I(12.38,1.018,.798,.47,Tn,a,!0),I(12.38,-.293,2.48,.57,ss,a,!0);for(let D of[2.235,8.17])I(12.46,D,.214,.298,Tn,a,!0);if((y%3!==1||v===1)&&(L([0,12.31,C>0?1.15:9.873],[m,12.31,C>0?9.873:1.15],.386,Tn,!0,!0),y%3===0&&L([0,12.397,C<0?1.15:9.873],[m,12.397,C<0?9.873:1.15],.273,ss,!0,!0)),v===1||y%6===1||y%6===4){I(12.837,5.316,.173,6.299,v===1?ss:Tn,a,!0);for(let D=1;D<8;D++)p(a,D===4?Tn:ss,S+D,v*12.718,5.31,.129,6.09,.104,!1);I(12.833,8.468,.53,.185,yr,c,!0)}if(v===1){for(let[D,O,z]of[[4.728,.335,Ri],[5.18,.39,yr],[5.7,.152,ZM],[7.414,.462,Ei]])L([0,11.758,D],[m,11.758,D],O,z),L([3.37,11.758,D],[3.557,11.758,D],O+.145,Ri);p(h,Ri,S+3.46,v*11.889,6.152,.57,3.94,.254),I(11.728,3.598,1.227,.244,Tn,a,!0),I(11.183,4.498,.094,.094,g0,h);for(let D=1;D<8;D+=2)p(h,g0,S+D,v*11.183,4.05,.081,.926,.081)}else{for(let D=1;D<4;D++){let O=S+D*2;p(a,Tn,O,E,8.935,.17,1.66,.16),y%3===0&&p(a,Tn,O,E,5.266,.222,6.13,.167,!0)}I(11.974,8.289,.286,.18,yr,c)}for(let D=0;D<3;D++){let[O,z]=Ka[D],[ee,Z]=Ka[D+1];M(a,ss,S,v*(O+ee)/2,(z+Z)/2+.556,Math.hypot(ee-O,Z-z)+.105,.141,!0,v*Math.atan2(Z-z,ee-O)),I(O,z+.39,.255,.286,Ei,h,!0)}if(I(7.57,16.38,.667,.787,Tn,a,!0),I(4.15,17.254,.473,.54,Tn,a,!0),L([0,7.68,16.092],[m,4.11,17.317],.166,Ei,!0,!0),y%3!==1&&L([0,4.147,17.35],[m,0,17.639],.194,Tn,!0,!0),y%2===0){let D=S+3.5,O=v*7.45;for(let z of[-1.26,1.26])r(h,Ri,g(D+z,O,14.92),g(D+z,O,16.221),.125);p(h,Ri,D,O,14.773,.881,.354,3.525),p(h,Ei,D,O,14.611,.967,.154,3.664),p(u,[2.63,3.79,4.431],D,O,14.487,.347,.112,3.27),nn(s,g(D,O,14.28).toArray(),[.53,.833,1],80,1.56)}}T&&(p(c,yr,S,0,17.67,1.92,1.38,w+.05,!0),p(h,Ei,S,0,18.53,2.262,.372,w+.39))}return _(d,1),_(YM,-1),o(),s.add(n),n}var wo=36,Qa=36,Sd=2*Math.PI/Qa,Ja=[1,-1],So=12138536,Fn=2567987,Mr=12830148,_r=3561315,$a=14603450,Vh=13591092,$M=7831433,Za=[3.67,1.16,.28],QM=[.33,1.77,2.74],Td=560,Ad={x:-346,z:-229,y:36,heading:1.08,radius:wo,count:Qa,cycle:Td};function e3(){let s=[];function e(n,i,r,o,a,c,l){let h=new Qt(a,c,l).translate(i,r,o),u=new Float32Array(h.attributes.position.count*3),f=new ge(n);for(let d=0;d<u.length;d+=3)f.toArray(u,d);h.setAttribute("color",new Dt(u,3)),s.push(h)}e(Fn,0,-.348,0,.194,.65,1.27),e(Vh,0,-.727,0,2.49,.33,2.62),e(Fn,0,-.942,0,2.657,.133,2.79),e(1982542,0,-1.658,0,2.312,1.345,2.343),e(So,0,-2.511,0,2.423,.425,2.51),e(Fn,0,-2.801,0,2.109,.22,2.118);for(let n of Ja){for(let i of[-1.177,0,1.177])e(Mr,i,-1.61,n*1.18,.108,1.404,.129);e($a,n*1.19,-1.616,0,.124,1.365,.11),e(Vh,0,-2.267,n*1.242,2.539,.118,.181),e(Vh,n*1.21,-2.267,0,.169,.118,2.53)}let t=sg(s);for(let n of s)n.dispose();return t}function t3(){return wi(1536,256,(s,e,t)=>{s.fillStyle="#18363b",s.fillRect(0,0,e,t),s.strokeStyle="#c3c4a7",s.lineWidth=6,s.strokeRect(13,13,e-26,t-26),s.textAlign="center",s.font="900 118px sans-serif",s.fillStyle="#f0d19f",s.fillText("\u6771 \u6E7E \u89B3 \u89A7 \u8ECA",768,140,980),s.font="bold 41px sans-serif",s.fillStyle="#c3d8c9",s.fillText("H  A  R  B  O  U  R     \u2022     W  H  E  E  L",768,209,1210);for(let n of[132,e-132]){s.beginPath(),s.arc(n,128,72,0,2*Math.PI),s.stroke();for(let i=0;i<12;i++)s.beginPath(),s.moveTo(n,128),s.lineTo(n+72*Math.cos(i*Math.PI/6),128+72*Math.sin(i*Math.PI/6)),s.stroke()}},.71)}function b0(s,e){let{x:t,y:n,z:i,heading:r}=Ad,o=new at;o.name="North quay / observation wheel",o.position.set(t,n,i),o.rotation.y=r;let a=new at;a.name="Driven rim",o.add(a);let c=li(o,"Passenger pier"),l=li(a,"Ferris wheel"),h=new Xe({name:"Powder coat",roughness:.51,metalness:.36}),u=hi(new Xe({name:"Station",roughness:.65,metalness:.25}),e.bridge,1),f=new ft({name:"Rim lamps"}),d=(T,A,w=0)=>ye(Math.sin(A)*T,-Math.cos(A)*T,w),m=-39.49,x=(T,A,w,b,v,E,R,C=h,L=!1)=>c.block(C,T,A,w,b,v,E,R,void 0,L),g=(T,A,w,b,v=!1)=>c.strut(h,T,A,w,b,0,v);x(_r,0,m-1.2,0,58.4,2.4,32.65,u,!0),x(_r,51.44,m-.755,-3,44.48,1.11,6.51,u,!0);for(let T of[-6.12,.12]){x(Fn,51.45,m+.843,T,44.5,.139,.132),x(Mr,51.45,m+.397,T,44.5,.095,.098);for(let A=0;A<13;A++){let w=29.2+A*3.69;x(Fn,w,m+.31,T,.127,1.24,.127),A%3===1&&(g(Fn,ye(w,m-5.31,T),ye(w,m-.766,T),1.1),x(_r,w,m+1.99,T,.22,4.38,.22),x(Za,w,m+4.27,T,.75,.343,.434,f))}}for(let T=-4;T<=4;T++)for(let A of Ja){let w=A*15.4;g(Fn,ye(T*6.9,m-5.32,w),ye(T*6.9,m+.88,w),1.98),x(Mr,T*6.9,m+1.2,w,.079,2.27,.091),T<4&&x(Za,T*6.9+3.45,m+.64,w,5.57,.136,.171,f)}for(let T of Ja){x(Fn,0,m+1.35,T*15.4,55.72,.081,.09),x(_r,0,m+1.53,T*8.7,24.8,3.06,5.23,u,!0),x(Fn,0,m+3.79,T*8.7,25.4,.381,6.09),x(So,0,m+4.113,T*8.7,25.71,.373,6.2),x(Za,0,m+3.522,T*11.43,4,.194,.207,f);for(let A=-4;A<=4;A++)x([1.24,.681,.33],A*2.65,m+1.755,T*11.36,2.382,1.89,.111,f),x(Mr,A*2.65+1.24,m+1.81,T*11.47,.174,3.72,.196);for(let A of Ja){let w=ye(18*A,m+1.45,T*8.07),b=ye(0,0,T*3.82);x(Fn,18*A,m+.87,T*8.07,5.88,1.74,4.12,h,!0),x(Vh,18*A,m+1.92,T*8.07,4.122,.531,3.16),g($a,w,b,1.456,!0),g(So,ye(23.2*A,m,T*8.07),b,.604);for(let v=0;v<6;v++){let E=v/6,R=(v+1)/6,C=w.clone().lerp(b,E),L=w.clone().lerp(b,R);g(Fn,C,C.clone().lerp(L,.065),1.741),g(Mr,C,ye(C.x+A*5.2*(1-R),L.y,L.z),.266)}}g(_r,ye(-11.4,-24,T*6.45),ye(11.4,-24,T*6.45),.861);for(let[A,w,b]of[[8.4,3.57,Fn],[7.34,4.52,$a],[6.44,4.86,So],[2.86,5.37,Fn]])g(b,ye(0,0,T*(w-.76)),ye(0,0,T*w),A)}c.block(t3(),16777215,0,m+5.86,10.76,18.7,3.12,.222,void 0,!1),g(Fn,ye(0,0,-4.53),ye(0,0,4.53),3.44),c.commit();for(let T=0;T<Qa;T++){let A=T*Sd;l.strut(h,Fn,d(wo,A,-2.14),d(wo,A,2.14),.355),l.strut(h,_r,d(32.21,A,-1.87),d(32.21,A,1.87),.263);for(let w of Ja){let b=(v,E,R=1.87)=>d(v,A+Sd*E,R*w);for(let v=0;v<2;v++){let E=v*.5;l.strut(h,Mr,b(36,E),b(36,E+.5),.451),l.strut(h,So,b(32.21,E),b(32.21,E+.5),.319),l.strut(h,$a,b(32.21,E),b(36,E+.5),.187,.207),l.strut(f,T%6<3?Za:QM,b(36,E,2.178),b(36,E+.471,2.178),.175,.177)}l.strut(h,_r,b(36,0),b(32.21,0),.293,.352),l.strut(h,$a,b(3.1,0,2.54),b(32.21,0),.183,.187),l.strut(h,$M,b(4.11,-2,2.54),b(32.21,0),.124,.127),l.strut(h,So,b(7.36,0),b(7.36,1),.41),l.strut(f,Za,b(7.36,0,2.14),b(7.36,.95,2.14),.241,.177),T%3===0&&l.strut(h,Mr,b(32.21,0),b(32.21,1,-1.87),.163)}}l.commit(),a.traverse(T=>{T.isInstancedMesh&&(T.userData.mobile=!0)});let p=new Xe({vertexColors:!0,roughness:.35,metalness:.3,name:"Cable cars"}),M=new Nt(e3(),p,Qa);M.name="Passenger gondolas",M.userData.mobile=!0,M.instanceMatrix.setUsage(Ln),M.boundingSphere=new $t(new U,wo+3.51),o.add(M),s.add(o);let _=new Ee,y=NaN;function S(T){if(T===y)return;y=T;let A=2*Math.PI*(T%Td)/Td;a.rotation.z=A;for(let w=0;w<Qa;w++){let b=A+Sd*w;M.setMatrixAt(w,_.makeTranslation(wo*Math.sin(b),-wo*Math.cos(b),0))}M.instanceMatrix.needsUpdate=!0}return S(0),{spin:S,base:o,wheel:a,cabins:M}}var v0=.357,n3=`
  float strength=fract(uv.y*2.);
  float beat=windTime*1.33+position.x*.65+position.z*.42;
  float gust=sin(beat)*.014+sin(beat*.51+position.y*1.83)*.009;
  transformed+=vec3(1.,.064,.51)*strength*strength*gust;
`;function i3(s,e,t){let n=new Xe({name:"Zelkova, ivy and wild grasses",map:s,side:xt,shadowSide:xt,alphaTest:v0,alphaToCoverage:!0,roughness:.83,vertexColors:!0});n.userData.bakeTint=new ge(.119,.177,.042);let i=new ro({depthPacking:eh,side:xt,map:s,alphaTest:v0});for(let r of[n,i])r.onBeforeCompile=o=>{o.uniforms.windTime=e,o.vertexShader=`uniform float windTime;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+n3),r!==i&&(o.uniforms.skyState=t?.uniform||{value:new He(0,0,.81,1)},o.uniforms.rimDir={value:vn},o.fragmentShader=`uniform vec4 skyState; uniform vec3 rimDir;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 worldV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
          float scatter=pow(max(0.,dot(rimDir,-worldV)),4.2);
          // Thin sunlit leaves transmit warm light towards the eye.
          float backlight=skyState.w*(.083+.91*scatter)*(.28+.72*diffuseColor.g);
          outgoingLight+=diffuseColor.rgb*vec3(1.24,.86,.31)*backlight;
          #include <opaque_fragment>
        `))};return{canopy:n,depth:i}}function Ed(s,e,{canopy:t,depth:n},i){let r=[],o=[],a=[],c=[],l=new U,h=new Rt;function u(d,m,x,g,p,M,_,y){let S=r.length/3;h.setFromEuler(new Cn(x,m,g,"YXZ"));let T=_%2,A=_<2?1:0,w=.87+.31*i(),b=.07+.115*i();for(let v=0;v<=2;v++)for(let E=0;E<=2;E++){let R=E*.5,C=v*.5;l.set((R-.5)*p,C*M,b*(C*C+.4*Math.abs(2*R-1))*p).applyQuaternion(h).add(d),r.push(l.x,l.y,l.z),o.push(.5*(T+.021+.958*R),.5*(A+.009+.973*C));let L=y*(.64+.36*C);if(c.push(L*w,L,L*.91),E&&v){let I=S+v*3+E;a.push(I-4,I-3,I,I-4,I,I-1)}}}function f(){if(!r.length)return;let d=new lt;d.setAttribute("position",new Be(r,3)),d.setAttribute("uv",new Be(o,2)),d.setAttribute("color",new Be(c,3)),d.setIndex(a),d.computeVertexNormals(),d.computeBoundingSphere(),d.boundingSphere.radius+=.061;let m=new Ge(d,t);m.name="Wind / "+e,m.castShadow=m.receiveShadow=!0,m.customDepthMaterial=n,m.userData.foliage=!0,s.add(m)}return{cluster:u,commit:f}}function y0(s,e,t,n){let i=new at;i.name="Seawall planting and climbing ivy";let r=wt(87423),o={value:0},a=i3(t.leaves,o,n),{strut:c,block:l,commit:h}=li(i,"Raised beds"),u=new Xe({name:"Planters and bark",roughness:.94}),f=8551274,d=3418654,m=Ed(i,"Depot",a,r);function x(_,y,S){let T=r()-.5,A=r()-.5,w=_.clone().add(ye(.38*T,y*.27,.38*A)),b=_.clone().add(ye(T,y*.46,A));c(u,4864304,_,w,y*.052,0,!0),c(u,5587511,w,b,y*.04,0,!0);let v=r()*Math.PI;for(let E=0;E<8;E++){let R=E*2.4+v,C=.53+r()*.47,L=ye(Math.cos(R),0,Math.sin(R)),I=b.clone().addScaledVector(L,S*C*.52);I.y+=y*(.08+r()*.17);let D=I.clone().addScaledVector(L,S*C*.344);D.y+=y*(.063+r()*.126),c(u,5324339,b,I,y*.018,0,!0),c(u,5850683,I,D,y*.009,0,!0);for(let O=0;O<3;O++){let z=R+1.981*O+r()*.41,ee=D.clone().add(ye(Math.sin(z)*S*.185,(.02+.08*r())*y,Math.cos(z)*S*.192));c(u,5257255,D,ee,y*.005);let Z=.32+r()*.91;for(let re=0;re<2;re++){let ue=S*(.479+.293*r());m.cluster(re?ee:D,z+re*1.63,Z*(re?.58:1),r()-.5,ue,ue*(.71+.298*r()),r()<.26?1:0,.64+.43*r())}}}}for(let _ of[-1,1]){let y=_*16.11;l(u,f,y,-.75,154,4.9,1.38,104,void 0,!0);for(let S=105;S<206;S+=16)c(u,4538941,ye(y,-9,S),ye(y,-1,S),1.48),l(u,f,y,-1.1,S,4.91,1.32,1.776);for(let S of _>0?[109.6,136.4,164.2,182.1,199.4]:[119,152.5,182.7]){l(u,f,y,.32,S,3.36,.811,5.034),l(u,d,y,.732,S,3.082,.097,4.74),x(ye(y+_*.42,.78,S),6.777+r()*3.73,1.81+r()*.52);for(let A=0;A<11;A++)m.cluster(ye(y+r()*2-1,.78,S+r()*4-2),r()*6.28,.073,r()*.18-.09,.63,.33+r()*.69,3,.68)}for(let S of[0,2,3,6,9,10,12]){let T=102+S*8+r()*3.4+1.1,A=1.82+r()*4.184;for(let w=0;w<4;w++){let b=ye(_*13.466,10.512,T+.281*w),v=3+Math.floor(A*(.47+r()*.89));for(let E=0;E<v;E++){let R=b.clone().add(ye(-_*(r()-.411)*.21,-.493,.091*(r()-.38)));c(u,3883297,b,R,.024),m.cluster(b,-_*1.57+r()-.5,r()*.39-.19,Math.PI+(r()-.5)*1.24,.49+.75*r(),.87+r()*.45,2,.41+.378*r()),b=R}}}for(let S=0;S<76;S++){let T=104+r()*100,A=e.nearest(11.19*_,T),w=Math.max(0,11.32-A.distance)/Math.cos(A.heading);m.cluster(ye(_*(11.19+w+r()*.46),.024,T),1.571+r()-.5,.032,0,.45+r()*.43,.27+r()*.86,3,.73)}}m.commit(),m=Ed(i,"Market",a,r);for(let[_,y]of[[845,-1],[886,1],[932,-1],[947,1],[1043,-1],[1071,1],[1101,-1],[1138,1]]){let S=e.at(_,y*13.39),T=gn(0,S.heading,0);l(u,5658197,S.x,-3.81,S.z,2.921,8.964,5.47,T,!0),l(u,f,S.x,.724,S.z,3.01,.307,5.62,T),l(u,d,S.x,.896,S.z,2.71,.16,5.411,T),x(ye(S.x,1,S.z),3.89+r()*1.082,1.326);for(let A=0;A<22;A++){let w=e.at(_+(r()-.5)*4.879,y*(12.34+r()*1.87));m.cluster(ye(w.x,.963,w.z),r()*6,.071,r()*.46-.23,.86,.42+r()*.89,3,.58+r()*.58)}}m.commit(),m=Ed(i,"North pier",a,r);let{heading:g,x:p,z:M}=Ad;for(let _=0;_<6;_++){let y=_<3?-26:26,S=-11.6+_%3*6.4,T=p+y*Math.cos(g)+S*Math.sin(g),A=M+S*Math.cos(g)-y*Math.sin(g);l(u,f,T,-3.21,A,3.379,.62,4.1,gn(0,g,0)),x(ye(T,-2.909,A),6.144+r()*1.72,1.67)}return m.commit(),h(),s.add(i),{group:i,wind(_){o.value=_}}}var _0=mg.length*gg,M0=Pt.road+2*Pt.curb,s3=Pt.width-M0;function w0(s,e){let t=new Uint16Array(Pt.rows-_0),n=new Map,i=new Ee,r=new U,o=new U,a=new U,c=0,l=0,h=0,u=new Uint16Array(16);return s.updateMatrixWorld(!0),s.traverse(f=>{if(!f.isInstancedMesh||f.geometry.type!=="BoxGeometry"||!f.material.userData.structural)return;let d=new Float32Array(f.count*4);l+=f.count;for(let m=0;m<f.count;m++){f.getMatrixAt(m,i),i.premultiply(f.matrixWorld),r.setFromMatrixScale(i);let x=r.x>r.y?r.x>r.z?0:2:r.y>r.z?1:2,g=r.getComponent(x),p=Math.min(15,Math.max(1,Math.ceil(g/1.57))),M=p*4+2,_=u[p];for(;_<t.length&&t[_]+M>s3;)_++;if(_===t.length)throw new Error("Structural irradiance atlas is full");u[p]=_;let y=M0+t[_],S=_0+_;if(d.set([y,S,x,p],m*4),h=Math.max(h,_+1),t[_]+=M,c+=M,!!e)for(let T=0;T<3;T++)for(let A=0;A<2;A++){let w=x===T,b=w?p*4+A:(2*(T-+(T>x))+A)*p,v=A*2-1;a.set(0,0,0).setComponent(T,v).transformDirection(i);for(let E=0;E<(w?1:p);E++){let R=p===1?0:(E/(p-1)-.5)*.935;o.set(0,0,0).setComponent(x,R).setComponent(T,v*.5),o.applyMatrix4(i).addScaledVector(a,.017),e(S*Pt.width+y+b+E,o,a)}}}if(!e){f.geometry=f.geometry.clone(),f.geometry.setAttribute("steelChart",new xn(d,4));let m=f.material;if(!n.has(m)){let x=m.clone();x.customProgramCacheKey=m.customProgramCacheKey,x.onBeforeCompile=m.onBeforeCompile,x.userData.lightChart="steel",n.set(m,x)}f.material=n.get(m)}}),{used:c,boxes:l,rows:h}}var S0=`
  int axis=int(steelChart.z);
  int face=abs(normal.x)>.51?0:(abs(normal.y)>.51?1:2);
  float side=step(0.,normal[face]);
  float columns=steelChart.w;
  float laneIndex=2.*float(face-(face>axis?1:0))+side;
  float tx=axis==face?4.*columns+side:columns*laneIndex+(position[axis]+.5)*(columns-1.);
  vSteelLight=(steelChart.xy+vec2(tx,0.)+.5)/vec2(${Pt.width}.,${Pt.rows}.);
`;function T0(s,e){if(e.byteLength<12)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let t=new DataView(e),n=t.getUint32(4,!0);if(t.getUint32(0)!==1447646001||n>e.byteLength-12||!t.getUint32(8,!0))throw Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,12,n))),r=new Map,o=12+n,a=new Map;s.traverse(c=>{c.isMesh&&!c.material.transparent&&a.set(c.name,c.geometry)});for(let[c,l,h]of i){let u=a.get(c);if(!u||u.attributes.position.count!==l||u.index.count!==h||o+l*4>e.byteLength)throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.delete(c);let f=new Uint8Array(e,o,l*4);r.set(u,new Dt(f,4,!0)),o+=4*l}if(a.size||!r.size||o!==e.byteLength)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");for(let[c,l]of r)c.setAttribute("visibilityCone",l)}var A0=`
  varying vec4 vCone;
  attribute vec4 visibilityCone;
`,E0=`
  vec3 openAxis=normalMatrix*(visibilityCone.xyz*2.-1.);
  vCone=vec4(inverseTransformDirection(openAxis,viewMatrix),visibilityCone.w);
`,R0=`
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
`,C0=`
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
`;var D0=5,To=2*D0,ec=.557;function Pd(s,e){return(1-Ke.smoothstep(e,.054-.042*s,.142-.042*s))*(.135+.865*Math.exp(-2.61*s*s-10.84*e*e))}function Id(s){return 242+151*s.night+46*s.shelter}function P0(s,e){let t=[],n=Math.tan(ec);for(let i=0;i<s;i++)for(let r=0;r<e;r++){let o=2*(i+.5)/s-1,a=1.19*(r+.5)/e-1,c=o*o+a*a;if(c>=1)continue;let l=1/Math.sqrt(1+n*n*c),h=Ke.smoothstep(l,Math.cos(ec),Math.cos(ec*.6)),u=l**3*n*n*2*1.19/(s*e),f=Pd(o,a)*h*u;f>1e-5&&t.push({u:o*n,v:a*n,flux:f})}return t}function Rd(s,e,t,n,i,r,o){return{x:s.x,z:s.z,dx:e.x-s.x,dz:e.z-s.z,normalX:t,normalZ:n,low:i,high:r,kind:o}}function r3(s,e){let t=s.x,n=s.z,i=Math.sin(s.heading),r=Math.cos(s.heading),o=(a,c)=>({x:t+r*a+i*c,z:n-i*a+r*c});for(let a of[-1,1])e.push(Rd(o(.838*a,-2.03),o(.838*a,2.03),r*a,-i*a,.15,.963,4)),e.push(Rd(o(-.838,2.03*a),o(.838,2.03*a),i*a,r*a,.15,.93,4))}var Cd=class{constructor(){this.reset()}reset(){this.flux=this.x=this.y=this.z=this.nx=this.ny=this.nz=this.squared=0}add(e,t,n,i,r,o,a){this.flux+=e,this.x+=t*e,this.y+=n*e,this.z+=i*e,this.nx+=r*e,this.ny+=o*e,this.nz+=a*e,this.squared+=e*(t*t+n*n+i*i)}store(e,t,n){if(this.flux<1e-8)return;let i=this.flux,r=this.x/i,o=this.y/i,a=this.z/i,c=Math.max(.265,this.squared/i-r*r-o*o-a*a),l=Math.max(1e-8,Math.hypot(this.nx,this.ny,this.nz)),h=t*12,u=n,f=i/(Math.PI*Math.PI);e[h]=r,e[h+1]=o,e[h+2]=a,e[h+3]=c,e[h+4]=this.nx/l,e[h+5]=this.ny/l,e[h+6]=this.nz/l,e[h+7]=i,e[h+8]=u.r*f,e[h+9]=.855*u.g*f,e[h+10]=.642*u.b*f}},I0=new ge(.074,.079,.092),L0=new ge(.184,.192,.21),o3=new ge(.35,.32,.31),Hh=class{constructor(e,t=!1){this.track=e,this.rays=t?P0(8,7):P0(15,12),this.patches=Array.from({length:To},()=>new Cd),this.lights=new Float32Array(To*12),this.edges=[],this.rails=[];for(let n=0;n<e.points.length;n++)for(let i of[-1,1]){let r=e.at(n*e.step,i*(ci+.145)),o=e.at((n+1)*e.step,i*(ci+.145)),a=Math.hypot(o.x-r.x,o.z-r.z);this.rails.push(Rd(r,o,i*(o.z-r.z)/a,-i*(o.x-r.x)/a,0,.78,i<0?2:3))}}cast(e,t,n,i,r,o){let{track:a,edges:c,rails:l,rays:h,patches:u,lights:f}=this;c.length=0;let d=Math.floor(t.m/a.step),m=Math.ceil(36/a.step);i&&Math.hypot(e.x-i.x,e.z-i.z)<31&&r3(i,c);for(let M=d-m;M<=d+m;M++){let _=(M*2+l.length)%l.length;for(let y=_;y<=_+1;y++){let S=l[y];(S.x-e.x)**2+(S.z-e.z)**2<32**2&&c.push(S)}}let x=Math.cos(e.heading),g=Math.sin(e.heading),p=Id({night:n.night,shelter:$i(e.x,e.z)});for(let M of[-1,1]){let _=e.x+.515*M*x-2.014*g,y=e.z-.515*M*g-2.014*x;for(let S of h){let T=S.u+M*.0318,A=-g+x*T,w=-x-g*T,b=S.v-.0598,v=b<-.001?-.697/b:30,E=null;v>30&&(v=30);for(let I=0;I<c.length;I++){let D=c[I],O=A*D.dz-w*D.dx;if(Math.abs(O)<1e-6)continue;let z=D.x-_,ee=D.z-y,Z=(z*D.dz-ee*D.dx)/O;if(Z<.015||Z>=v)continue;let re=(z*w-ee*A)/O;if(re<0||re>1)continue;let ue=.697+Z*b;ue<D.low||ue>D.high||A*D.normalX+w*D.normalZ>=0||(v=Z,E=D)}if(v>=30)continue;let R=v*Math.sqrt(1+T*T+b*b),C=S.flux*p*R**.23*(1-(R/54)**4)**2,L=.697+v*b;if(E)u[o+E.kind].add(C,_+v*A,L,y+v*w,E.normalX,0,E.normalZ);else{let I=Ke.smoothstep(R,5,9),D=C*(1-.32*n.wetness);u[o].add(D*(1-I),_+v*A,0,y+v*w,0,1,0),u[o+1].add(D*I,_+v*A,0,y+v*w,0,1,0)}}}u[o].store(f,o,I0),u[o+1].store(f,o+1,I0),u[o+2].store(f,o+2,L0),u[o+3].store(f,o+3,L0),u[o+4].store(f,o+4,r||o3)}update(e,t,n,i,r,o){this.lights.fill(0);for(let a of this.patches)a.reset();return this.cast(e,t,n,i,o,0),i&&this.cast(i,this.track.nearest(i.x,i.z),n,e,r,D0),this.lights}},F0=`
  uniform vec4 bounceLights[${To*3}];
  vec3 lampBounce(vec3 point,vec3 N){
    vec3 sum=vec3(0.);
    for(int k=0;k<${To};k++){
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
`;var{width:Ld,rows:Dd,probeCols:Ao,probeRows:Eo,probeHeights:Xh}=Pt,N0=Xh.length,Gh=Ld*Dd*4,Wh=54,a3=Ao*N0*Eo,k0=Ke.clamp;var c3=`
  uniform vec4 bodyFrame;
  uniform vec3 fieldSH[36];
  vec3 irradianceSH(vec3 n,int i){
    return fieldSH[i]+1.732051*(n.x*fieldSH[i+1]+n.y*fieldSH[i+2]+n.z*fieldSH[i+3])
      +3.872983*(n.x*n.y*fieldSH[i+4]+n.y*n.z*fieldSH[i+5]+n.z*n.x*fieldSH[i+7])
      +1.118034*(3.*n.y*n.y-1.)*fieldSH[i+6]+1.936492*(n.x*n.x-n.z*n.z)*fieldSH[i+8];
  }
`,l3=`
  uniform sampler2D solarMap;
  uniform sampler2D practicalMap;
  uniform vec2 energy;
`,h3={steel:"vec2 luxUV=vSteelLight;",road:"vec2 luxUV=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);",barrier:"vec2 luxUV=vec2(vBakeUV.x/128.,vBakeUV.y);",props:`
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
  `},U0=`varying vec3 hallPos, hallN, localCoord;
`,u3=`
  vec4 localHall=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localHall=instanceMatrix*localHall;
  #endif
  hallPos=(modelMatrix*localHall).xyz;
  hallN=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  localCoord=position;
`,f3=`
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
`,d3=`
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
`,p3=`
  // Perturb the shading normal by the measured screen-space albedo gradient.
  vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
  vec3 rx=cross(dpdy,normal),ry=cross(normal,dpdx);
  float det=dot(dpdx,rx);
  float heightMM=.0034*coat.g+.0015*grime;
  vec3 grad=sign(det)*(dFdx(heightMM)*rx+dFdy(heightMM)*ry);
  normal=normalize(max(abs(det),.000000001)*normal-grad);
`,tc=class{constructor(e,t,n={},i=null){if(e.byteLength!==32+Gh*2+Wh*a3*2)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");let r=new Uint32Array(e,0,8);if(![943081289,1,Ld,Dd,Ao,Eo,N0].every((a,c)=>r[c]===a))throw Error("\u0423\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");this.samples=r[7],this.length=t,this.data=new Int16Array(e,32+Gh*2),this.mix=new Float32Array(Wh),this.harmonics=new Float32Array(27),this.patches=new Float32Array(108),this.bodyFrame=new He,this.energy=new ce(1,.72);let o=a=>{let c=new pn(new Uint8Array(e,32+a,Gh),Ld,Dd);return c.minFilter=c.magFilter=ct,c.wrapT=dn,c.needsUpdate=!0,c};this.uniforms={solarMap:{value:o(0)},practicalMap:{value:o(Gh)},fieldSH:{value:this.patches},bodyFrame:{value:this.bodyFrame},energy:{value:this.energy},inverseLength:{value:1/t},useBake:{value:1},bounceLights:{value:i||new Float32Array(To*12)},weathering:{value:n.concrete},scaleMap:{value:n.cracks},patina:{value:n.shed}},this.applied=new Set}sample(e,t,n=.95){let i=k0((.5+.5*t/Pt.probeSpan)*(Ao-1),0,Ao-1),r=(e/this.length%1+1)*Eo-.5,o=k0((n-Xh[0])/(Xh[1]-Xh[0]),0,1),a=Math.min(Ao-2,Math.floor(i)),c=Math.floor(r),l=i-a,h=r-c,u=this.mix;u.fill(0);for(let f=0;f<2;f++)for(let d=0;d<2;d++)for(let m=0;m<2;m++){let x=((f*Eo+(c+d+Eo)%Eo)*Ao+(a+m))*Wh,g=(f?o:1-o)*(d?h:1-h)*(m?l:1-l)*(8/32767**2);for(let p=0;p<Wh;p++){let M=this.data[x+p];u[p]+=Math.abs(M)*M*g}}for(let f=0;f<9;f++)for(let d=0;d<3;d++)this.harmonics[f*3+d]=u[f*6+d]*this.energy.x+u[f*6+d+3]*this.energy.y;return this.harmonics}sampleBody(e,t){let n=e.heading-t.heading,i=Math.cos(n),r=Math.sin(n);this.bodyFrame.set(e.x,e.z,Math.cos(e.heading),-Math.sin(e.heading));for(let o=0;o<4;o++){let a=o%2?.72:-.72,c=o<2?-1.56:1.56,l=this.sample(t.m+i*c+r*a,t.lateral+i*a-r*c);this.patches.set(l,o*27)}return this.patches}apply(e,t){e.traverse(n=>{if(!n.isMesh||!n.material.isMeshStandardMaterial)return;let i=n.material,r=t||i.userData.lightChart;if(!r||this.applied.has(i))return;let o=r==="vehicle"&&n.geometry.hasAttribute("visibilityCone");this.applied.add(i);let a=i.onBeforeCompile,c=i.customProgramCacheKey();i.customProgramCacheKey=()=>c+"|diffuse-"+r+"|"+(i.userData.wear||"")+(o?"|cone":""),i.onBeforeCompile=(l,h)=>{a.call(i,l,h),this.shade(l,r,i,o)},i.needsUpdate=!0})}shade(e,t,n,i=!1){Object.assign(e.uniforms,this.uniforms);let r=e.vertexShader,o=e.fragmentShader,a=`uniform float useBake;
`+F0;i&&(r=A0+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+E0),a+=R0,o=o.replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+C0)),t==="steel"&&(a+=`varying vec2 vSteelLight;
`,r=`attribute vec4 steelChart; varying vec2 vSteelLight;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+S0)),t==="barrier"&&(a+=`varying vec2 vBakeUV;
`,r=`attribute vec2 bakeUV; varying vec2 vBakeUV;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
vBakeUV=bakeUV;`)),t==="hall"&&(a+=U0+f3,n.userData.wear==="paint"&&(a+=`#define STEEL_SURFACE
`),r=U0+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+u3),o=o.replace("#include <map_fragment>",`#include <map_fragment>
`+d3).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+p3).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.31*(age-.39),.14,1.);`)),t==="road"&&(a+=`uniform float inverseLength;
`);let c=t==="vehicle";a+=c?c3:l3;let l=c?`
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
      ${h3[t]}
      vec4 solar=texture2D(solarMap,luxUV);
      vec4 luminaire=texture2D(practicalMap,luxUV);
      float exposureSky=solar.a;
      vec3 fieldIrr=4.*(solar.rgb*solar.rgb*energy.x+luminaire.rgb*luminaire.rgb*energy.y);
      ${t==="steel"?"fieldIrr+=vec3(.006,.008,.012)*energy.x;":""}
    `,h="#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )",u=ht.lights_fragment_begin.replace(h,`reflectedLight.directDiffuse*=1.-useBake;
`+h);if(t==="road"){let f="getSpotLightInfo( spotLight, geometryPosition, directLight );";u=u.replace(f,f+`
if(directLight.visible)directLight.color*=beamVisibility(spotLight.position);`)}if((t==="road"||t==="barrier"||t==="steel")&&(u=u.replace("getDirectionalLightInfo( directionalLight, directLight );",`
        getDirectionalLightInfo( directionalLight, directLight );
        directLight.color *= mix(1.,luminaire.a,smoothstep(22.,43.,length(vViewPosition))*useBake);
      `)),i){let f="getDirectionalLightInfo( directionalLight, directLight );";u=u.replace(f,f+`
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
      `),e.vertexShader=r,e.fragmentShader=a+o}};var Fd=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function z0(s){let[e,t,n]=fr.shape;if(s.byteLength!==e*t*n*4)throw new Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0431\u044A\u0451\u043C\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430");let i=new oi(new Uint8Array(s),e,t,n);return i.magFilter=i.minFilter=ct,i.needsUpdate=!0,i}function m3(){let s=wt(7351),e=Uint8Array.from({length:32**3},()=>Math.floor(s()*256)),t=new oi(e,32,32,32);return t.format=Qn,t.magFilter=t.minFilter=ct,t.wrapS=t.wrapT=t.wrapR=dn,t.needsUpdate=!0,t}var O0=`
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
`,{lo:g3,hi:x3,side:b3}=Pt.hall,v3=`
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
      float inShed=step(abs(p.x),${b3})*step(${g3}.,p.z)*step(p.z,${x3}.)*step(p.y,15.);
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
`;function B0(s,e,t,n,i,r){let o=new Gt(2,2,{type:s,depthBuffer:!1,minFilter:Jt,magFilter:Jt}),a=new Hi,c={depthTex:{value:n},scatterVolume:{value:i},noiseTex:{value:m3()},sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},eye:{value:new U},sun:{value:vn},origin:{value:new U(...fr.base)},extent:{value:new U(...fr.span)},rayBasis:{value:new Ee},motor:{value:new He},electric:{value:1},conditions:e.uniform,time:{value:0},slices:{value:32},sampleShift:{value:0},...r.uniforms},l=new pt({name:"Sun shafts and local scattering",uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:Fd,fragmentShader:v3});a.add(new Ge(new Tt(2,2),l));let h=new ce;return{uniforms:{fogLight:{value:o.texture},volumeSize:{value:h}},resize(u,f,d){let m=d?Math.min(.42,Math.sqrt(272e3/(u*f))):.247;h.set(Math.ceil(u*m),Math.ceil(f*m)),o.setSize(h.x,h.y),c.slices.value=d?60:24},compute(u,f,d,m,x,g){c.time.value=x,c.sampleShift.value=g*.6180339887,c.electric.value=e.electric,c.motor.value.set(m.x,m.z,Math.cos(m.heading),Math.sin(m.heading)),c.sunDepth.value=t.shadow.map?.texture||null,c.eye.value.setFromMatrixPosition(f.matrixWorld),c.rayBasis.value.copy(f.matrixWorld).setPosition(0,0,0).multiply(f.projectionMatrixInverse),u.setRenderTarget(o),u.render(a,d)}}}var{side:y3,lo:qh,hi:kd}=Pt.hall,V0=`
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
`;function _3(s,e,t){let n=new Tt(1,1),i=new $s;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("sampleOffset",new xn(Float32Array.from({length:e*4},t),4)),i.instanceCount=e;let r=new pt({name:"World rain streaks",uniforms:s,depthWrite:!1,blending:In,transparent:!0,side:xt,vertexShader:V0+`
      attribute vec4 sampleOffset;
      varying vec2 loc;
      void main(){
        loc=position.xy;
        vec3 size=vec3(50.,16.,50.);
        vec3 fall=vec3(-1.72,-13.7-6.2*sampleOffset.w,.93);
        vec3 center=vec3(cameraPosition.x,6.,cameraPosition.z);
        vec3 p=mod(sampleOffset.xyz*size+fall*time-center+.5*size,size)-.5*size+center;
        float d=length(p-cameraPosition);
        bool covered=abs(p.x)<${y3} && p.z>${qh}. && p.z<${kd}. && p.y<14.;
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
      }`});return r.forceSinglePass=!0,new Ge(i,r)}function M3(s,e,t){let n=new lt,i=[];for(let o=0;o<e;o++)i.push((t()-.5)*26,.12+t()**1.45*11,qh+t()*(kd-qh));n.setAttribute("position",new Be(i,3));let r=new pt({name:"Airborne dust in light shafts",uniforms:s,blending:In,transparent:!0,depthWrite:!1,vertexShader:V0+`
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
      }`});return new Gs(n,r)}function H0(s,e,t,n,i){let r=wt(42995),o={time:{value:0},driver:{value:new He},velocity:{value:new U},grid:{value:n},base:{value:new U(...fr.base)},span:{value:new U(...fr.span)},shadows:{value:null},worldToSun:{value:i.shadow.matrix},sunlight:{value:1},rain:{value:0},night:{value:0},electric:{value:1}},a=_3(o,t?5300:14400,r),c=M3(o,t?3600:12900,r);e.layers.enable(1);for(let l of[c,a])l.frustumCulled=!1,l.layers.set(1),l.renderOrder=5,s.add(l);return c.onBeforeRender=()=>{o.shadows.value=i.shadow.map?.texture||null},(l,h,u)=>{o.time.value=h,o.driver.value.set(l.x,l.z,Math.cos(l.heading),Math.sin(l.heading)),o.velocity.value.set(l.vx,0,l.vz),o.rain.value=u.rain,o.night.value=u.night,o.sunlight.value=u.sun,o.electric.value=u.electric,a.visible=u.rain>.003,c.visible=Math.abs(l.x)<36&&l.z>qh-24&&l.z<kd+24}}function G0(s){let e=new at,t=new Qt,n=new Xe({color:12961740,roughness:.38,metalness:.57}),i=new Xe({color:1976883,roughness:.58}),r=new Xe({color:13386266}),o=new ft({color:new ge(1.54,1.28,.91)}),a=new Map;function c(l,h,u,f,d,m,x){a.has(l)||a.set(l,[]),a.get(l).push(new Ee().makeScale(d,m,x).setPosition(h,u,f))}for(let l=-1;l<=1;l++){let h=l*19.4;c(i,h,.46,0,19.46,.82,2.38),c(n,h,2,0,19,2.78,2.98),c(n,h,3.53,0,16.8,.23,2.54),c(i,h,2.32,0,19.02,1.18,3.03),c(r,h,1.48,0,19.03,.33,3.05);for(let u of[-1,1]){for(let f=0;f<12;f++){let d=(f-5.5)*1.47;c(o,h+d,2.34,u*1.524,1.27,.92,.032),c(i,h+d+.09,2.22,u*1.548,.046,.72,.025)}for(let f=-1;f<=1;f++)c(n,h+6.02*f,1.83,u*1.568,1.83,2.33,.04),c(i,h+6.02*f,2.31,u*1.6,1.38,.94,.04),c(o,h+6.02*f,2.31,u*1.63,1.14,.83,.04);c(o,h+9.52*u,1.3,0,.05,.22,1.8)}}for(let[l,h]of a){let u=new Nt(t,l,h.length);h.forEach((f,d)=>u.setMatrixAt(d,f)),e.add(u)}return s.add(e),l=>e.position.set(-312+243*Math.sin(l*.107),12,5)}var w3=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],S3=[[-2,-6],[6,-2],[-6,2],[2,6]];function ic(s,e,t,n,i=!0){let r=i?w3:S3,[o,a]=r[n%r.length],c=s.projectionMatrix;return c.elements[8]+=o/(8*e),c.elements[9]+=a/(8*t),s.projectionMatrixInverse.copy(c).invert(),n+1<r.length}function W0(s,e){return["\u0410\u0432\u0442\u043E",...s===tn?["TAA"]:[],...e?["MSAA"]:[],"FXAA","\u0412\u044B\u043A\u043B"]}function X0(s,e,t,n){return t?e&&n.includes("MSAA")?"MSAA":"\u0412\u044B\u043A\u043B":n.includes(s)&&s!=="\u0410\u0432\u0442\u043E"?s:e&&n.includes("MSAA")?"MSAA":"FXAA"}var nc=class{constructor(){this.frame=new He(0,0,0,0),this.project=new Ee,this.previous=new Ee,this.inverse=new Ee,this.valid=!1}update(e,t){if(!e){this.valid=!1,this.frame.set(0,0,0,0);return}let n=e.elements,i=1/Math.hypot(n[0],n[2]);this.frame.set(n[12],n[14],n[0]*i,n[2]*i),this.project.copy(t),this.valid&&this.project.multiply(this.previous).multiply(this.inverse.copy(e).invert()),this.previous.copy(e),this.valid=!0}},Ud=`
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
`,T3=`
  varying vec2 st;
  uniform sampler2D rawColor,lastColor,depthTex;
  uniform bool validHistory;
  uniform vec2 clip;
  ${Ud}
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
`;function q0(s,e,t){let n={rawColor:{value:t},lastColor:{value:null},validHistory:{value:!1}};for(let a of["viewToWorld","previousVP","bodyHistory","partnerHistory","motor","companion","depthTex","clip"])n[a]=e[a];let i=s("Temporal resolve",n,T3),r=[],o=0;return{resize(a,c,l){if(l)if(r.length)for(let h of r)h.setSize(a,c);else for(let h=0;h<2;h++)r.push(new Gt(a,c,{type:tn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ft}));else{for(let h of r)h.dispose();r.length=0}n.lastColor.value=null,o=0},apply(a,c,l){if(!r.length)return t;let h=r[o];return n.validHistory.value=l,n.lastColor.value=l?r[1-o].texture:null,a.setRenderTarget(h),a.render(i,c),o=1-o,h.texture}}}var j0=`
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
`;var Nd=[1.2,2,2.8,4,5.6,8,16],jh=class{constructor(e,t,n){this.track=t,this.active=!1,this.stop=2,this.lens=44,this.bokeh=new ce,e.addEventListener("pointerdown",i=>{!this.active||i.button!==0||(e.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),e.addEventListener("pointermove",i=>{!this.active||this.drag?.id!==i.pointerId||(this.orbit+=(this.drag.x-i.clientX)*.0085,this.pitch=ot(this.pitch+(i.clientY-this.drag.y)*.005,-.075,1.27),this.drag.x=i.clientX,this.drag.y=i.clientY,n())}),e.addEventListener("lostpointercapture",()=>{this.drag=null}),e.addEventListener("wheel",i=>{this.active&&(i.preventDefault(),this.lens=ot(this.lens*Math.exp(-.0013*i.deltaY),23,105),n())},{passive:!1})}begin(e,t){this.drag=null,this.active=!0;let n=t.position.x-e.x,i=t.position.z-e.z,r=Math.hypot(n,i);this.orbit=r>2.5?Math.atan2(n,i):e.heading-.61,this.pitch=r>2.5?ot(Math.atan2(t.position.y-.68,r),-.075,1.27):.095}update(e,t){let n=35.9/Math.min(1,t.aspect),i=6.83/Math.min(1,Math.max(.69,t.aspect)),r=i*Math.cos(this.pitch),o=Math.sin(this.orbit),a=Math.cos(this.orbit),c=t.position;c.set(e.x+o*r,.68+Math.sin(this.pitch)*i,e.z+a*r),hr(this.track,c,e),t.lookAt(e.x,.68,e.z),t.near=.29,t.filmGauge=n,t.setFocalLength(this.lens);let l=Math.max(.28,Math.hypot(c.x-e.x,c.z-e.z,c.y-.68)-.73),h=this.lens*.001;this.bokeh.set(l,.5*h*h/(Nd[this.stop]*(l-h)*t.getFilmHeight()*.001)),ze("focal").textContent=Math.round(this.lens)+" \u043C\u043C",ze("aperture").textContent="\u0192/"+Nd[this.stop]}aperture(){this.stop=(this.stop+1)%Nd.length}zoom(){this.lens=this.lens>=77?25:this.lens+13}},Y0=`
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
`;var Yh=class{constructor(){this.clear()}clear(){this.frames=this.total=this.slow=0,this.elapsed=this.fast=0,this.detailed=!0,this.lastUpgrade=-1/0,this.recovery=9}adapt(e,t){if(t<=0||t>.8)return e;this.frames++,this.total+=t,t>1/25&&this.slow++;let n=this.frames>=14&&this.slow>=this.frames*.8;if(!n&&this.frames<72)return e;let i=this.total,r=this.frames/i;this.frames=this.total=this.slow=0,this.elapsed+=i;let o=n?Math.max(.65,e-.2):r<41?Math.max(.65,e-.12):r>58?Math.min(1,e+.04):e;return this.detailed&&o<=.71?(this.detailed=!1,this.fast=0,this.recovery=this.elapsed-this.lastUpgrade<11?Math.min(90,this.recovery*5):9):this.detailed||(r>58?this.fast+=i:r<50&&(this.fast=0),o>=.87&&r>58&&this.fast>=this.recovery&&(this.detailed=!0,this.lastUpgrade=this.elapsed)),o}};function K0(s,e){let t=s.getContext();if(!t.getInternalformatParameter)return 0;let n=c=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,c,t.SAMPLES)||[]),i=n(e===tn?t.RGBA16F:t.RGBA8),r=n(t.DEPTH_COMPONENT24),o=c=>c.filter(l=>l>=2).sort((l,h)=>l-h)[0],a=o(i);return a&&a===o(r)?2:0}function Z0(s,e,t,n,i,r){let o=i&&!n&&r==="MSAA"?2:0,a=o?Math.min(.66,Math.sqrt(136e4/(s*e))):t===2?.41:n?.49:.66;return{w:Math.max(1,Math.ceil(s*a)),h:Math.max(1,Math.ceil(e*a)),samples:o}}var sc={halfTrack:.7095,height:.31114,front:-1.22539,rear:1.1637,radius:.311};function zd(s){return s.speed/sc.radius*Math.sign(s.gear)}function Od(s,e,t){if(!e||t<=0)return s.set(1,0,0,0);let n=Math.PI/4,i=r=>Math.min(n,Math.max(-n,r*t));return s.set(Math.cos(e.steerAngle),Math.sin(e.steerAngle),i(zd(e)),i(e.wheelSpin))}var J0=`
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
    vec2 hub=vx*side*${sc.halfTrack}+vz*(front?${sc.front}:${sc.rear});
    vec2 longitudinal=front?vz*roll.x+vx*roll.y:vz;
    vec2 wheel=offset-hub;
    vec2 axleDir=vec2(longitudinal.y,-longitudinal.x);
    float lateral=dot(wheel,axleDir);
    vec2 radial=vec2(p.y-${sc.height},dot(wheel,longitudinal));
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
`;function rc(s,e,t){let n=new Hi,i=new pt({name:s,uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:Fd,fragmentShader:t});return n.add(new Ge(new Tt(2,2),i)),n}function A3(s,{frameTex:e,depthTex:t,sunScreen:n}){let i=new Gt(1,1,{type:s,depthBuffer:!1}),r=i.clone(),o={frameTex:e,depthTex:t,sunScreen:n,disk:{value:new ce},previous:{value:null},delta:{value:0},first:{value:!0}},a=rc("Eye adaptation",o,`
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
  `);return function(l,h,u,f,d){f&&(o.first.value=!0);let m=d.projectionMatrix.elements;o.disk.value.set(.00435*m[0],.00435*m[5]),o.previous.value=i.texture,o.delta.value=u,l.setRenderTarget(r),l.render(a,h),o.first.value=!1;let x=i;return i=r,r=x,i.texture}}function E3(s,e){if(s===bn)return{resize(){},apply(){return e.value}};let t=new Gt(1,1,{type:s,depthBuffer:!1,generateMipmaps:!0,minFilter:Ft}),n=rc("Glare prefilter",{frameTex:e},`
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
  `);return{resize(i,r){t.setSize(Math.ceil(i/2),Math.ceil(r/2))},apply(i,r){return i.setRenderTarget(t),i.render(n,r),t.texture}}}var R3=`
  ${Ud}
  ${J0}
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
`,$0=`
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
`;function Q0(s,e,t,n,i,r,o){let a=K0(s,t),c=W0(t,a),l=new nc,h=new nc,u="\u0412\u044B\u043A\u043B",f=0,d=new Ws(1,1,yi),m=new Gt(1,1,{type:t,generateMipmaps:!0,minFilter:Ft,samples:e?0:a,depthTexture:d}),x=new ji(-1,1,1,-1,0,1),g=B0(t,n,i,d,r,o),p={frameTex:{value:m.texture},time:{value:0},speed:{value:0},boost:{value:0},previousPhoto:{value:null},portion:{value:0},bladeRotation:{value:0},depthTex:{value:d},sunScreen:{value:new U},clip:{value:new ce},glareMap:{value:null},glareShift:{value:t===bn?0:1},screen:{value:new ce},fine:{value:!e},meter:{value:null},bokeh:{value:new ce},clipToCabin:{value:new Ee},driverEye:{value:new U},windshield:{value:new ce},shutterAngle:{value:0},viewToWorld:{value:new Ee},previousVP:{value:new Ee},currentVP:{value:new Ee},opticOrigin:{value:new U},rollMain:{value:new He},rollOther:{value:new He},bodyHistory:{value:l.project},motor:{value:l.frame},partnerHistory:{value:h.project},companion:{value:h.frame},spatial:{value:0},...g.uniforms},M=q0(rc,p,m.texture),_=A3(t,p),y=E3(t,p.frameTex),S=rc("Photo resolve",{previousPhoto:p.previousPhoto,time:p.time},`
    uniform sampler2D previousPhoto;
    uniform float time;
    varying vec2 st;
    void main(){
      vec3 c=texture2D(previousPhoto,st).rgb;
      ${$0}
    }`),T=rc("Optics",p,`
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
    ${j0}
    ${O0}
    ${R3}
    ${Ig}
    ${Y0}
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
      ${$0}
    }
  `),A=new Ee,w=p.currentVP.value,b=!1,v=!1,E=0,R=[];function C(L,I){if(!I){p.portion.value=0,L.setRenderTarget(null),L.render(T,x);return}if(!R.length)for(let O=0;O<2;O++)R.push(new Gt(m.width,m.height,{type:t,depthBuffer:!1}));let D=R[E%2];p.portion.value=1/(E+1),p.previousPhoto.value=E?R[1-E%2].texture:null,L.setRenderTarget(D),L.render(T,x),p.previousPhoto.value=D.texture,L.setRenderTarget(null),L.render(S,x),E++}return{options:c,cut(){b=!1,f=0},invalidate(){E=0},meterCut(){v=!0,b=!1},quality(L,I,D){p.fine.value=L,u=X0(I,L,D,c),p.spatial.value=u==="TAA"?2:u==="FXAA"?1:0;let O=u==="MSAA"?a:0,z=u!=="TAA";return(m.samples!==O||m.texture.generateMipmaps!==z)&&(m.dispose(),m.samples=O,m.texture.generateMipmaps=z,m.texture.minFilter=z?Ft:ct),u},resize(L,I){b=!1,E=0,f=0,p.frameTex.value=m.texture,M.resize(L,I,u==="TAA");for(let D of R)D.dispose();R.length=0,p.previousPhoto.value=null,s.setSize(L,I,!1),m.setSize(L,I),y.resize(L,I),g.resize(L,I,p.fine.value)},render(L,I,D,O,z,ee,Z,re,ue,le=null){let ve=re.cockpit?re.main:null,Te=ue&&ic(I,m.width,m.height,E,p.fine.value);p.bladeRotation.value=E*2.399963,ue||le?.bokeh?p.bokeh.value.copy((ue||le).bokeh):p.bokeh.value.set(0,0),p.time.value=D,p.speed.value=O,p.boost.value=z,p.clip.value.set(I.near,I.far),p.screen.value.set(I.aspect,1),I.updateMatrixWorld();let $=p.sunScreen.value.copy(vn).transformDirection(I.matrixWorldInverse);$.z<0?($.applyMatrix4(I.projectionMatrix).multiplyScalar(.5).addScalar(.5),$.z=n.sun*Ke.smoothstep(Math.min($.x,$.y,1-$.x,1-$.y),0,.071)):$.z=0,l.update(re.main,p.previousVP.value),h.update(re.partner,p.previousVP.value);let ae=le?.shutter??Math.min(.62,.0086/Math.max(1e-4,Z))*Math.min(1,O*2.1+z);p.shutterAngle.value=b&&Z>0?ae:0;let ne=b&&!re.still&&!ue&&Z>0?le?.shutter!=null?Z*le.shutter:Math.min(.0086,Z*.62):0;Od(p.rollMain.value,ee,ne),Od(p.rollOther.value,re.otherCar,ne),p.opticOrigin.value.copy(I.position),w.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),p.viewToWorld.value.copy(w).invert(),p.windshield.value.set(ve?n.glassWet:0,n.wipePhase),ve&&(p.clipToCabin.value.copy(ve).invert(),p.driverEye.value.copy(I.position).applyMatrix4(p.clipToCabin.value),p.clipToCabin.value.multiply(p.viewToWorld.value));let Me=u==="TAA"&&Z>0;return Me&&(A.copy(I.projectionMatrix),ic(I,m.width,m.height,f++)),s.setRenderTarget(m),s.render(L,I),g.compute(s,I,x,ee,D,E),Me&&(I.projectionMatrix.copy(A),I.projectionMatrixInverse.copy(A).invert()),p.frameTex.value=M.apply(s,x,Me&&b),p.glareMap.value=y.apply(s,x),p.meter.value=_(s,x,Z,v,I),v=!1,C(s,ue),p.previousVP.value.copy(w),b=Z>0,Te}}}function C3(s){let e=s.attributes.position,t=s.attributes.normal,n=s.index.array,i=Array.from({length:e.count},(u,f)=>new U().fromBufferAttribute(e,f)),r=i.map(()=>[]),o=i.map(()=>new Set),a=new U,c=new U;for(let u=0;u<n.length;u+=3){let f=n[u],d=n[u+1],m=n[u+2],x=new U().crossVectors(a.subVectors(i[d],i[f]),c.subVectors(i[m],i[f])),g=x.length();if(g){x.multiplyScalar(1/g);for(let p=0;p<3;p++){let M=n[u+p],_=n[u+(p+1)%3],y=n[u+(p+2)%3];a.subVectors(i[_],i[M]),c.subVectors(i[y],i[M]);let S=Math.atan2(g,a.dot(c));r[M].push({face:x,weight:Math.sqrt(g)*S}),o[M].add(_),o[M].add(y)}}}let l=r.map((u,f)=>{if(!u.length)return new U().fromBufferAttribute(t,f).normalize();let d=u.reduce((x,g)=>g.weight>x.weight?g:x),m=new U;for(let{face:x,weight:g}of u){let p=d.face.dot(x);p>.87&&m.addScaledVector(x,g*Ke.smoothstep(p,.87,.99))}return m.normalize()}),h=new Be(new Float32Array(l.length*3),3);for(let u=0;u<l.length;u++){let f=l[u],d=f.clone();for(let m of o[u]){let x=Ke.smoothstep(f.dot(l[m]),.977,.9999);d.addScaledVector(l[m],x*.51)}d.normalize(),h.setXYZ(u,d.x,d.y,d.z)}s.setAttribute("normal",h)}function P3(s){let t=Array.from({length:6},()=>new Float64Array(7));for(let[c,l,h]of s){let u=[1,c,l,c*c,c*l,l*l,h];for(let f=0;f<6;f++)for(let d=0;d<=6;d++)t[f][d]+=u[f]*u[d]}for(let c=0;c<6;c++){t[c][c]+=1e-8;let l=t[c][c];for(let h=c;h<=6;h++)t[c][h]/=l;for(let h=0;h<6;h++)if(h!==c){let u=t[h][c];for(let f=c;f<=6;f++)t[h][f]-=u*t[c][f]}}let[,n,i,r,o,a]=t.map(c=>c[6]);return(c,l)=>[n+2*r*c+o*l,i+o*c+2*a*l]}function I3(s,e){let t=s.attributes.position,n=s.index.array,i=new Uint32Array(t.count).map((g,p)=>p),r=g=>i[g]===g?g:i[g]=r(i[g]),o=Array.from(i,(g,p)=>new U().fromBufferAttribute(t,p).applyMatrix4(e));for(let g=0;g<n.length;g+=3){let p=r(n[g]);i[r(n[g+1])]=p,i[r(n[g+2])]=p}let a=new Map;for(let g=0;g<t.count;g++){let p=r(g);a.has(p)||a.set(p,[]),a.get(p).push(g)}let c=s.attributes.normal,l=new Be(new Float32Array(t.count*3),3),h=new Be(new Float32Array(t.count),1),u=new rt().getNormalMatrix(e),f=u.clone().invert(),d=new U,m=new U,x=0;for(let g of a.values()){let p=new Rn().setFromPoints(g.map(b=>o[b])),M=p.getCenter(new U),_=p.getSize(new U);if(_.y<.16||_.z<.32){for(let b of g)m.fromBufferAttribute(c,b),l.setXYZ(b,m.x,m.y,m.z);continue}let y=_.x<.5,S=Math.sign(M.x),T=b=>{let{x:v,y:E,z:R}=o[b];return y?[E-M.y,R-M.z,S*v]:[v,R-M.z,E]},A=P3(g.map(T));d.setScalar(0);for(let b of g)d.add(m.fromBufferAttribute(c,b).applyMatrix3(u));let w=y?d.x*S>0:d.y>0;w&&x++;for(let b of g){let[v,E]=A(...T(b));y?m.set(S,-v,-E):m.set(-v,1,-E),m.applyMatrix3(f).normalize().multiplyScalar(w?1:-1),l.setXYZ(b,m.x,m.y,m.z),h.setX(b,w?1:0)}}s.setAttribute("normal",l),s.setAttribute("outerPane",h),s.userData.exteriorPanes=x}function e1(s){s.updateWorldMatrix(!0,!0),s.traverse(e=>{if(!e.isMesh||!["Primary","Secondary","Windows"].includes(e.material.name))return;let t=e.geometry;t.userData.normalsRestored||(e.material.name==="Windows"?I3(t,e.matrixWorld):C3(t),t.userData.normalsRestored=!0)})}function L3(){let e=wt(186927),t=new Uint8Array(512*512*4);for(let i=0;i<t.length;i+=4)t[i]=t[i+1]=128,t[i+2]=Math.floor(e()*256);for(let i=0;i<2150;i++){let r=512*e(),o=512*e(),a=1.3+5.3*e()**3;for(let c=Math.floor(r-a);c<r+a;c++)for(let l=Math.floor(o-a);l<o+a;l++){let h=(c-r)/a,u=(l-o)/a,f=h*h+u*u;if(f>=1)continue;let d=4*((l+512)%512*512+(c+512)%512);t[d]=128+Math.round(124*h),t[d+1]=128+Math.round(124*u),t[d+3]=Math.floor(255*(1-f*f))}}let n=new pn(t,512,512);return n.wrapS=n.wrapT=dn,n.generateMipmaps=!0,n.minFilter=Ft,n.magFilter=ct,n.anisotropy=4,n.needsUpdate=!0,n}var{lo:D3,hi:F3,side:t1}=Pt.hall,Bd=`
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
    vec3 farBox=vec3(${t1},13.,${F3}.);
    vec3 nearBox=vec3(-${t1},0.,${D3}.);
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
`,k3=`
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
`,U3=`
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
`;function n1(s,e){let t=new ce,n=new Ee,i={...s.uniforms||{localSky:{value:s},oldSky:{value:s},skyMix:{value:1},probeCenter:{value:new U},oldCenter:{value:new U}},droplets:{value:L3()},bodyToLocal:{value:n},filmWater:{value:t},coatTravel:{value:new U}},r=new pt({name:"Laminated glass",transparent:!0,side:xt,depthWrite:!1,forceSinglePass:!1,uniforms:{...i},vertexShader:`
      attribute float outerPane;
      varying float exterior;
      varying vec3 lacquerPoint,glassNormal;
      void main(){
        exterior=outerPane;
        glassNormal=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        vec4 p=modelMatrix*vec4(position,1.);
        lacquerPoint=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:Bd+`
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
      }`});function o(c,l,h,u){let f=new Mn({color:c,metalness:u,roughness:h,clearcoat:.94,clearcoatRoughness:.143,envMapIntensity:.21,side:xt});return f.onBeforeCompile=d=>{Object.assign(d.uniforms,i,{polish:{value:l}}),d.vertexShader=`varying vec3 lacquerPoint;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=Bd+d.fragmentShader.replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
`+k3).replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          vec3 coatX=dFdx(clearcoatNormal),coatY=dFdy(clearcoatNormal);
          float variance=dot(coatX,coatX)+dot(coatY,coatY);
          material.clearcoatRoughness=sqrt(sqrt(min(1.,pow4(material.clearcoatRoughness)+min(.009,.073*variance))));
          material.clearcoat*=1.-clamp(.96*hem+grime,0.,1.);
        `).replace("#include <opaque_fragment>",U3+`
#include <opaque_fragment>`)},f}function a(c,l){c.metalness=l?0:.76,c.roughness=l?.82:.91,l&&(c.color.setScalar(.72),c.metalnessMap=null),c.customProgramCacheKey=()=>l?"wheel-rubber":"wheel-gunmetal",c.onBeforeCompile=h=>{Object.assign(h.uniforms,i),h.fragmentShader=Bd.replace("varying vec3 lacquerPoint;","")+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        `)}}return{paint:o(15461608,.91,.218,.25),skirt:o(1382172,.54,.354,.18),glass:r,wheel:a,bodyToLocal:i.bodyToLocal,update(c,l,h){n.copy(c).invert();let u=Math.min(.018,.64*l);i.coatTravel.value.set((h?.vx||0)*u,0,(h?.vz||0)*u),t.x=Ke.damp(t.x,.035*e.wetness+.965*e.glassWet,.76,l),t.y=e.shelter}}}function N3(s){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eaeadd",t.fillRect(0,0,1024,512),t.fillStyle=t.strokeStyle="#123b30",t.lineWidth=13,t.strokeRect(18,18,988,476),t.textAlign="center",t.font="bold 134px sans-serif",t.fillText("\u6A2A\u6D5C  330",512,155),t.font="bold 115px sans-serif",t.fillText("\u305B",112,390),t.font="bold 328px Arial",t.fillText(s?"86-21":"86-07",562,445,771);for(let i of[143,881])t.beginPath(),t.arc(i,86,17,0,2*Math.PI),t.fill();let n=new Yt(e);return n.colorSpace=dt,n}function z3(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,i]of[[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Yt(s)}function Vd(s,e,t,n=new Si,i=!1){let r=new at,o=new at;s.add(r),r.add(o),o.add(e),e.scale.setScalar(.01),e.rotation.y=Math.PI,e.position.y=-.006,e1(e);let a=n1(t,n),{paint:c,skirt:l,glass:h}=a;i&&c.color.setHex(12982027),c.shadowSide=l.shadowSide=en;let u={value:0},f={value:0};e.traverse(w=>{if(!w.isMesh)return;w.receiveShadow=!0,w.castShadow=!/Interior|SteeringWheel|Caliper|Brake Disc|RimMaterial|LampCovers|Reflector|LicensePlate/.test(w.name);let b=w.material;if(b.map&&(b.map.anisotropy=4),b.name==="Primary"&&(w.material=c),b.name==="Secondary"&&(w.material=l),b.name==="Windows"&&(w.material=h,w.castShadow=!1),/^(Interior|Seatbelt|SteeringWheel)/.test(b.name)&&(b.metalness=Math.min(b.metalness,.19),b.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=max(.42,roughnessFactor);`).replace("#include <lights_fragment_end>",`
            #include <lights_fragment_end>
            reflectedLight.directDiffuse*=.77;
            reflectedLight.directSpecular*=.57;
          `)}),b.name==="LicensePlate"&&(b.map=N3(i),b.normalMap=null,b.emissiveMap=b.map,b.emissive.setScalar(.17)),w.castShadow&&w.material.side===xt&&(w.material.shadowSide=en),(b.name==="TireMaterial"||b.name==="RimMaterial")&&a.wheel(b,b.name==="TireMaterial"),w.name==="Headlights_Reflector_0"&&(w.material=new pt({name:"Prismatic headlamps",side:xt,uniforms:{bodyToLocal:a.bodyToLocal},vertexShader:`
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
          }`})),w.name==="CarBody_LampCovers_0"){let v=b.clone();w.material=v,v.metalness=.12,v.roughness=.24,v.opacity=.89,v.side=Gn,v.onBeforeCompile=E=>{Object.assign(E.uniforms,{braking:u,reverseGear:f,bodyToLocal:a.bodyToLocal}),E.vertexShader=`uniform mat4 bodyToLocal;varying vec3 lensPosition;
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
          `)}}});let d=["FL","FR","RL","RR"].map(w=>{let b=e.getObjectByName(w+"_Wheel"),v=e.getObjectByName(w+"_Caliper"),E=new at;E.position.copy(b.getWorldPosition(new U)),r.add(E),E.attach(b),E.attach(v);let R=new at;return E.add(R),R.attach(b),{pivot:E,axle:R}}),m=z3();function x(w,b,v,E,R,C){let L=new Jr({map:m,color:w,blending:In,depthWrite:!1,transparent:!0,fog:!1}),I=new ta(L);return I.position.set(b,v,E),I.scale.set(R,C,1),o.add(I),I}let g=[];for(let w of[-1,1])g.push(x(16714244,w*.37,.68,2.073,.72,.56),x(16715778,w*.573,.68,2.065,.67,.54)),x(16770224,w*.515,.698,-1.995,.88,.72).material.opacity=.71,x(16766637,w*.515,.698,-1.995,1.34,.077).material.opacity=.47;let p=O3(),M=[-1,1].map(w=>{let b=new Ks(16773075,345,54,ec,.4,1.77);return b.position.set(.515*w,.697,-2.014),b.target.position.set(.96*w,-.14,-16),b.map=p,o.add(b,b.target),b}),_=Pg(o,e,h),y=x(2670591,-.469,.246,2.12,.43,.39),S=new Ge(new aa(.046,.42,8),new ft({color:new ge(1,2.2,7),blending:In,transparent:!0,depthWrite:!1}));S.rotation.x=Math.PI/2,S.position.set(-.469,.246,2.248),o.add(S);let T=0,A=1;return{rig:r,paint:c,suspension:o,cabinPose:o.matrixWorld,record(w){w.pitch=o.rotation.x,w.roll=o.rotation.z,w.frontRotation=d[0].axle.rotation.x,w.rearRotation=d[2].axle.rotation.x,w.flare=S.visible},update(w,b,v,E=!1){r.position.set(w.x,0,w.z),r.rotation.y=w.heading;let R=w.frontRotation!==void 0;o.rotation.z=w.roll??Ke.damp(o.rotation.z,ot(-w.lateralAccel*.0018,-.044,.044),10,v),o.rotation.x=w.pitch??Ke.damp(o.rotation.x,ot(w.accel*.00145,-.022,.014),12,v),o.updateWorldMatrix(!0,!1),_?.(w,v,E,n),a.update(o.matrixWorld,v,w);let C=Id({night:n.night,shelter:$i(w.x,w.z)});for(let L of M)L.intensity=C;for(let L=0;L<4;L++){let{axle:I,pivot:D}=d[L];L<2&&(D.rotation.y=w.steerAngle),R?I.rotation.x=L>1?w.rearRotation:w.frontRotation:I.rotation.x-=v*(L>1?w.wheelSpin:zd(w))}u.value=Math.max(b.handbrake,b.brake*(w.gear>0?1:0)),f.value=w.gear<0?1:0;for(let L of g)L.material.opacity=.34+u.value*.65;R||(A<w.gear&&A>0&&w.rpm>5e3&&(T=.09),A=w.gear,T=Math.max(T-v,0)),y.visible=S.visible=R?w.flare:w.boosting||T>0,y.visible&&v>0&&(y.material.color.set(w.boosting?3718143:16743203),S.material.color.copy(y.material.color).multiplyScalar(5),S.scale.y=.62+Math.random()*.47,y.scale.setScalar(.26+Math.random()*.58))}}}function O3(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=(i+.5)/128*2-1,o=(n+.5)/128*2-1,a=Math.round(255*Pd(r,o));e.set([a,a,a,255],(n*128+i)*4)}let t=new pn(e,128,128);return t.minFilter=t.magFilter=ct,t.needsUpdate=!0,t}function Hd(s,e,t){let n=new Uint32Array(e,0,2);if(n[0]!==943082564)throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n[1]))),r=8+n[1]+n[1]%2,o=!1,a=new Set;for(let[c,l,h,u]of i){let f=s.getObjectByName(c),d=f?.geometry;if(!d||d.attributes.position.count!==l||d.index.count!==h||a.has(f))throw Error("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.add(f);let m=new Uint16Array(e,r,u);for(let p of m)if(p>=l)throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438");let x=d.index,g=new Dt(m,1);r+=2*u,f.onBeforeRender=(p,M,_)=>{d.index=_===t&&!o?x:g},f.onBeforeShadow=()=>{d.index=g},f.onAfterRender=f.onAfterShadow=()=>{d.index=x}}if(r!==e.byteLength)throw Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0434\u043B\u0438\u043D\u044B \u0444\u0430\u0439\u043B\u0430 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");return c=>{o=c}}function i1(s){let e=[],t=new U,n=new Ee;s.updateMatrixWorld(!0),s.traverse(a=>{if(!a.isInstancedMesh||a.count<24||a.material.isMeshBasicMaterial||a.userData.mobile)return;let c=a.instanceMatrix.array.slice(),l=a.instanceColor?.array.slice(),h=a.geometry.attributes.steelChart,u=h?.array.slice(),f=a.count,d=new Float32Array(f),m=1/0;for(let g=0;g<f;g++){let p=16*g,M=S=>Math.hypot(c[p+S],c[p+S+1],c[p+S+2]),_=[M(0),M(4),M(8)].sort((S,T)=>S-T),y=_[1]+Math.min(.16,.011*_[2]);d[g]=y,m=Math.min(m,y)}if(m>1.1)return;a.computeBoundingSphere(),a.instanceMatrix.setUsage(Ln),a.instanceColor?.setUsage(Ln),h?.setUsage(Ln);let x=(a.geometry.index?.count||a.geometry.attributes.position.count)/3;e.push({o:a,max:f,spans:d,original:c,colors:l,chart:h,lighting:u,retained:new Uint8Array(f).fill(1),cost:x})});let i=new U(1/0,0,1/0),r=-1,o=0;return function(c,l){if(r===l&&Math.hypot(i.x-c.x,i.z-c.z)<7)return o;let h=[1730,2790,970][l]||1730;r=l,i.set(c.x,1.38,c.z),o=0;for(let{o:u,original:f,max:d,spans:m,retained:x,colors:g,chart:p,lighting:M,cost:_}of e){t.copy(i).applyMatrix4(n.copy(u.matrixWorld).invert());let y=0,S=!1;for(let T=0;T<d;T++){let A=16*T,w=(t.x-f[A+12])**2+(t.z-f[A+14])**2,b=Math.max(78,h*m[T])+(x[T]?10:0),v=+(w<b*b);if(x[T]!==v&&(S=!0,x[T]=v),!!v){if(S){for(let E=0;E<16;E++)u.instanceMatrix.array[16*y+E]=f[A+E];if(g)for(let E=0;E<3;E++)u.instanceColor.array[3*y+E]=g[3*T+E];if(M)for(let E=0;E<4;E++)p.array[4*y+E]=M[4*T+E]}y++}}S&&(u.count=y,u.visible=!!y,u.instanceMatrix.needsUpdate=!0,g&&(u.instanceColor.needsUpdate=!0),p&&(p.needsUpdate=!0)),o+=(d-y)*_}return o}}var Kh=class{constructor(e,t){this.renderer=e,this.element=t,this.on=!1,this.samples=[],this.gpu=null,this.pending=[]}toggle(){if(this.on=!this.on,this.element.hidden=!this.on,!this.renderer.info)return;this.renderer.info.autoReset=!this.on;let e=this.renderer.getContext();if(!this.on){for(let t of this.pending)e.deleteQuery(t);this.pending=[];return}this.timer=e.getExtension?.("EXT_disjoint_timer_query_webgl2"),this.samples=[],this.gpu=null,this.element.textContent="\u0417\u0430\u043C\u0435\u0440 \u0447\u0430\u0441\u0442\u043E\u0442\u044B \u043A\u0430\u0434\u0440\u043E\u0432\u2026"}begin(){if(!this.on||!this.renderer.info||(this.renderer.info.reset(),!this.timer))return;let e=this.renderer.getContext(),t=this.timer,n=e.getParameter(t.GPU_DISJOINT_EXT);for(;this.pending.length;){let i=this.pending[0];if(!n&&!e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE))break;if(!n){let r=e.getQueryParameter(i,e.QUERY_RESULT)*1e-6;this.gpu=this.gpu===null?r:.84*this.gpu+.16*r}e.deleteQuery(i),this.pending.shift()}n&&(this.gpu=null),this.pending.length<5&&!e.getQuery(t.TIME_ELAPSED_EXT,e.CURRENT_QUERY)&&(this.current=e.createQuery(),this.current&&e.beginQuery(t.TIME_ELAPSED_EXT,this.current))}end(e,t){if(!this.on||!this.renderer.info)return;if(this.current&&(this.renderer.getContext().endQuery(this.timer.TIME_ELAPSED_EXT),this.pending.push(this.current),this.current=null),e<=0||e>.8){this.samples=[];return}this.samples.push(e);let n=this.samples.reduce((o,a)=>o+a,0);if(n<.66)return;let i=this.renderer.info.render,r=this.gpu===null?"":"  \xB7  GPU "+this.gpu.toFixed(1)+" \u043C\u0441";this.element.textContent=Math.round(this.samples.length/n)+" FPS"+r+"  \xB7  "+t.width+" \xD7 "+t.height+"  \xB7  "+i.calls+" \u0432\u044B\u0437\u043E\u0432\u043E\u0432  \xB7  "+Math.round(i.triangles/1e3)+" \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433.",this.samples=[]}};var s1=12,oc=4096,l1=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost","frontRotation","rearRotation","pitch","roll"],h1=["gear","boosting","flare"],u1=["throttle","brake","steer","handbrake","boost"],r1=[.5,.25,1],o1=["\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u043D\u043E\u0432","\u0423 \u0442\u0440\u0430\u0441\u0441\u044B","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","\u041F\u0435\u0440\u0435\u0434 \u043C\u0430\u0448\u0438\u043D\u043E\u0439"],Gd=()=>({car:{},input:{},tandem:{active:!1,car:{},input:{}},time:0});function a1(s,e,t,n,i){for(let r of l1)n[r]=s[r]||0;for(let r of h1)n[r]=s[r];for(let r of u1)i[r]=e[r]||0;t?.record(n)}function c1(s,e,t,n,i){for(let r of l1)n[r]=s.car[r]+(e.car[r]-s.car[r])*t;for(let r of h1)n[r]=(t<.5?s:e).car[r];for(let r of u1)i[r]=s.input[r]+(e.input[r]-s.input[r])*t}var Zh=class{constructor(){this.buffer=new Array(oc),this.current=Gd(),this.ahead=Gd(),this.speed=0,this.mode=0,this.reset()}reset(){this.active=this.hold=!1,this.count=this.index=this.clock=this.end=this.begin=0}get length(){return this.end-this.begin}get available(){return this.length>=1}get rate(){return r1[this.speed]}get viewLabel(){return o1[this.mode]}get shot(){let e=Math.floor((this.clock-this.begin)/3);return this.mode||[1,2,3,1][Math.min(e,3)]}get cut(){return this.shot+" / "+Math.floor((this.clock-this.begin)/3)}at(e){return this.buffer[(this.index+oc-this.count+e)%oc]}record(e,t,n,i,r,o){var c,l;if(this.active||e<=this.end&&this.count)return;this.count&&i.active!==this.at(this.count-1).tandem.active&&this.reset();let a=(c=this.buffer)[l=this.index]??(c[l]=Gd());for(a.time=e,a1(t,n,r,a.car,a.input),a.tandem.active=i.active,i.active&&a1(i.car,i.input,o,a.tandem.car,a.tandem.input),this.index=(this.index+1)%oc,this.count=Math.min(oc,this.count+1);this.count>2&&this.at(1).time<e-s1;)this.count--;this.end=e,this.begin=Math.max(this.at(0).time,this.end-s1)}sample(e,t=this.current){if(!this.count)return null;let n=ot(e,this.begin,this.end),i=0,r=this.count-1;for(;r-i>1;){let l=i+r>>1;this.at(l).time<=n?i=l:r=l}let o=this.at(i),a=this.at(r),c=r===i?0:(n-o.time)/(a.time-o.time);return t.time=n,c1(o,a,c,t.car,t.input),t.tandem.active=o.tandem.active,o.tandem.active&&c1(o.tandem,a.tandem,c,t.tandem.car,t.tandem.input),t}start(){return this.available?(this.active=!0,this.hold=!1,this.clock=this.begin,this.sample(this.clock),!0):!1}toggle(){this.clock>=this.end?(this.clock=this.begin,this.hold=!1):this.hold=!this.hold}seek(e){return this.clock=this.begin+ot(e,0,1)*this.length,this.hold=!0,this.sample(this.clock)}advance(e){return this.hold||(this.clock=Math.min(this.end,this.clock+e*this.rate),this.clock>=this.end&&(this.hold=!0)),this.sample(this.clock)}angle(){this.mode=(this.mode+1)%o1.length}changeSpeed(){this.speed=(this.speed+1)%r1.length}direct(e,t){let n=this.current.car,i=e.position,r=this.clock-this.begin,o=Math.min(3,Math.floor(r/3)),a=n.heading-n.slip,c;if(this.shot===1){let h=this.begin+3*o+1.64,u=this.sample(h,this.ahead).car,f=t.nearest(u.x,u.z),d=f.lateral>.16?-1:f.lateral<-.16||o%2?1:-1,m=t.at(f.m,d*9.19);i.set(m.x,o%2?1.68:.81,m.z);let x=Math.hypot(n.x-m.x,n.z-m.z);i.y+=3.93*(1-ot((x-1)/3,0,1)),c=ot(7.1+.112*x,7.1,14)}else{let h=this.shot===2,u=Math.sin(r*.73),f=h?a-.795+u*.24:a+Math.PI+.36*u,d=h?5.66:6.14;i.set(n.x+d*Math.sin(f),h?.764+.23*u:1.19,n.z+d*Math.cos(f)),c=h?6.74:6.24}hr(t,i,n);let l=Math.hypot(i.x-n.x,i.y-.695,i.z-n.z);e.near=.29,e.fov=ot(Math.atan(c/(Math.min(e.aspect,2.15)*2*l))*360/Math.PI,8,91),e.lookAt(n.x,.695,n.z),e.updateProjectionMatrix()}};var B3=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyB"];function V3(s=0){let e=Math.max(0,Math.min(1,(Math.abs(s)-.115)/.885));return-Math.sign(s)*e*(.56+.44*e)||0}function f1(s,e){let t=new Set,n=new Map,i,r=0,o=!1,a=d=>i?.buttons?.[d]?.value||0;function c(){if(o||!globalThis.navigator?.getGamepads)return;if(document.hidden||document.hasFocus?.()===!1){i=null;return}try{i=Array.from(navigator.getGamepads()).find(x=>x?.connected&&x.mapping==="standard")}catch{o=!0,i=null;return}let d=(a(9)>.5?1:0)|(a(3)>.5?2:0)|(a(12)>.5?4:0),m=d&~r;r=d,m&1&&s.pause(),m&2&&s.camera(),m&4&&s.climate()}function l(){t.clear();for(let d of n.values())d.classList.remove("down");n.clear()}let h={KeyM:s.mute,KeyC:s.camera,KeyH:s.hide,KeyI:s.telemetry,KeyK:s.harbour,KeyR:s.restart,KeyV:s.replay,Escape:s.pause,KeyP:s.pause,KeyN:s.climate,KeyG:s.lighting,KeyF:s.photo,KeyE:s.aperture,KeyQ:s.focal,KeyT:s.tandem};window.addEventListener("keydown",d=>{d.ctrlKey||d.metaKey||d.altKey||!h[d.code]&&!B3.includes(d.code)||d.code==="Space"&&d.target.tagName==="BUTTON"||(d.preventDefault(),!d.repeat&&(e.unlock(),!(d.code==="Space"&&s.playClip())&&(h[d.code]?h[d.code]():t.add(d.code))))}),window.addEventListener("keyup",d=>t.delete(d.code));for(let d of document.querySelectorAll("[data-key]"))d.addEventListener("pointerdown",m=>{m.preventDefault(),d.setPointerCapture(m.pointerId),n.set(m.pointerId,d),d.classList.add("down"),e.unlock()}),d.addEventListener("lostpointercapture",m=>{n.delete(m.pointerId),d.classList.remove("down")});for(let[d,m]of Object.entries({pause:s.pause,resume:s.pause,restart:s.restart,camera:s.camera,sound:s.mute,paint:s.paint,quality:s.quality,alias:s.alias,climate:s.climate,lighting:s.lighting,tandem:s.tandem,harbour:s.harbour,photo:s.photo,exitPhoto:s.photo,aperture:s.aperture,focal:s.focal,studioGI:s.lighting,studioWeather:s.climate,replay:s.replay,exitReplay:s.replay,clipRate:s.focal,clipAngle:s.camera,clipPhoto:s.photo,playClip:s.playClip}))ze(d).addEventListener("click",x=>{x.currentTarget.blur(),e.unlock(),m()});ze("timeline").addEventListener("input",d=>s.seek(Number(d.currentTarget.value)*.001));function u(){l(),s.suspend()}window.addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()});let f=(d,m)=>{if(t.has(d)||t.has(m))return 1;for(let x of n.values())if(x.dataset.key===d)return 1;return 0};return{clear:l,poll:c,read:()=>({throttle:f("KeyW","ArrowUp")||a(7),brake:f("KeyS","ArrowDown")||a(6),steer:f("KeyA","ArrowLeft")-f("KeyD","ArrowRight")||V3(i?.axes?.[0]),handbrake:f("Space")||a(0),boost:f("ShiftLeft","ShiftRight")||a(2),back:f("KeyB")||a(1)})}}var Jh=[["\u0416\u0435\u043C\u0447\u0443\u0433",15461608],["\u041A\u0430\u0440\u043C\u0438\u043D",12062741],["\u0421\u0438\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",1465533],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D",16738332],["\u0413\u0440\u0430\u0444\u0438\u0442",2698808]],Wd=["\u0410\u0432\u0442\u043E","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F"],rs=1/120,d1=()=>new Promise(s=>requestAnimationFrame(s));function H3(){try{let s=JSON.parse(localStorage.getItem("bayside-86-v1"))||{},e=(n,i)=>Number.isInteger(n)&&n>=0&&n<i?n:0,t=n=>Number.isFinite(n)&&n>0?n:0;return{quality:e(s.quality,Wd.length),paint:e(s.paint,Jh.length),aa:typeof s.aa=="string"?s.aa:"\u0410\u0432\u0442\u043E",climate:e(s.climate,Ha.length),muted:s.muted===!0,leviathan:s.leviathan!==!1,record:t(s.record),lap:t(s.lap),pairBest:t(s.pairBest)}}catch{return{}}}function G3(s){try{localStorage.setItem("bayside-86-v1",JSON.stringify(s))}catch{}}async function W3(s){let e=new js().setPath("/assets/"),t={asphalt:"asphalt_04_diff_2k",normal:"asphalt_04_nor_gl_2k",roughness:"asphalt_04_rough_2k",cracks:"asphalt_02_diff_1k",concrete:"cracked_concrete_wall_diff_1k",concreteNormal:"cracked_concrete_wall_nor_gl_1k",shutter:"painted_metal_shutter_diff_1k",shed:"shed-diff.png",shops:"shops-diff.png",office:"office-diff.png",homes:"homes-diff.png",quay:"quay-diff.png",chitin:"chitin-diff.png",bridge:"salt-diff.png",leaves:"quay-leaves-diff.png"},n=0;function i(m){return ze("progress").style.transform="scaleX("+ ++n/(Object.keys(t).length+8)+")",m}let r=m=>new qi().setResponseType("arraybuffer").loadAsync("/assets/"+m+".bin").then(i),[o,a,c,l,h,u,f,...d]=await Promise.all([new lh().setMeshoptDecoder(hg).loadAsync("/assets/trueno.glb").then(i),new uh().loadAsync("/assets/belfast.hdr").then(i),r("irradiance"),r("air"),r("trueno-lod"),r("trueno-light"),r("city-light"),...Object.entries(t).map(async([m,x])=>{let g=await e.loadAsync(x.includes(".")?x:x+".jpg");return x.includes("diff")&&(g.colorSpace=dt),g.wrapS=g.wrapT=dn,g.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i([m,g])})]);return T0(o.scene,u),{model:o.scene,hdr:a,irradiance:c,volume:z0(l),lod:h,cityLight:f,maps:Object.fromEntries(d)}}async function p1(s,e=n=>new ah(n),t=null){let n=H3(),i=matchMedia("(pointer: coarse)").matches,r=new Hi,o=new Ot(45,1,.065,1220),a=ze("world"),c=e({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1}),l=new Kh(c,ze("telemetry"));c.toneMapping=xl,c.toneMappingExposure=.97,c.shadowMap.enabled=!0,c.shadowMap.type=ll;let h=c.extensions.has("EXT_color_buffer_float")||c.extensions.has("EXT_color_buffer_half_float")?tn:bn,{model:u,hdr:f,irradiance:d,volume:m,lod:x,cityLight:g,maps:p}=await W3(c);ze("stage").textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F",await d1();let M=new fh,_=new vo,y=new dh(M,n.pairBest||0),S=new Fa(_),T=new Fa(y.car),A=Object.create(y);A.car=T.visible;let w=new xh;a.addEventListener("pointerdown",()=>w.unlock());let b=new vh(M.length,n.record,n.lap),v=new Zh,E=Xd(M),R=new mh(o,a,M),C=t?null:new URLSearchParams(globalThis.location?.search).get("demo"),L=C==="lap"||C==="cinema",I=n.climate||0,D=null,O=null,z=new Si(C==="lap"?2:C==="cinema"?0:I),ee=new Hh(M,i),Z=new tc(d,M.length,p,ee.lights),re=kg(r,f,p.normal,i,z);h===bn&&(r.environment=null);let ue=Lg(r,M,p,z);ue.mirror.texture.type=h;let le=Ug(c,r,ue.road,i,h,Z,z);Xg(r,M,p);let ve=s0(),Te=new Fh(n.leviathan),$=Jg(r,z,{...p,hdr:f,cityLight:g,energy:Z.uniforms.energy,useBake:Z.uniforms.useBake},ve);c0(r,M,p.shutter),Tg(r,p),m0(r,M,p,z),x0(r,M,p);let ae=b0(r,p),ne=y0(r,M,p,z);w0(r),Og(r);let Me=i1(r),Se=r0(r,z,p,ve,$.children[0].material,i),Ne=G0(r),Ye=u.clone(!0);Ye.traverse(We=>{We.isMesh&&(We.material=We.material.clone())});let F=Hd(u,x,o),B=Vd(r,u,le,z),H=Ng(B,le,i,h);Z.apply(r),Z.apply(ue.road,"road"),Z.apply(B.rig,"vehicle");let V=new Na(r),Y=H0(r,o,i,m,re.sunLight),K=new bh(i),q=Q0(c,i,h,z,re.sunLight,m,K),ie=M.at(0),pe=!1,de=!1,N=!1,P=!0,G=!0,J=!1,oe="",se={},xe=new jh(a,M,()=>{G=!0}),fe=M.nearest(ie.x,ie.z),De=0,Fe=0,be=0,Ce=-1,je=0,Le=n.quality||0,Re=n.paint||0,et=1,X=!0,we=q.options.includes(n.aa)?n.aa:"\u0410\u0432\u0442\u043E",Ae={main:B.cabinPose,partner:null,cockpit:!1},Oe=new Yh,me=null,he=null,Ve=null,tt=!1;function St(){O&&(O=null,ze("hud").classList.remove("tour"),R.preview=0,q.cut())}function vt(){D&&(St(),D=null,ze("run").hidden=!1,b.join(fe.m),E.say("\u0422\u044B \u0437\u0430 \u0440\u0443\u043B\u0451\u043C"))}function qn(We){vt(),v.reset(),q.cut(),We&&!me&&(Hd(Ye,x,o)(!0),me=Vd(r,Ye,le,z,!0),he=new tc(d,M.length,p,ee.lights),he.uniforms.useBake=Z.uniforms.useBake,he.apply(me.rig,"vehicle"),Ve=new Na(r)),y.active=We,y.reset(_,fe),T.reset(),me&&(me.rig.visible=We),Ve?.reset(),tt=!0,E.pair(y),G=!0,Ro()}function jt(){G3({quality:Le,aa:we,paint:Re,muted:w.muted,record:b.record,lap:b.bestLap,climate:I,pairBest:y.best,leviathan:Te.enabled})}function Ci(){let We=innerWidth||1,zt=innerHeight||1,rn=t?.fullSize?We*zt:Le===1?4e6:Le===2?76e4:i?105e4:244e4,yt=xe.active?1:et,k=Math.min(devicePixelRatio,2,Math.sqrt(rn/(We*zt)))*yt,W=Math.max(1,Math.floor(We*k)),Q=Math.max(1,Math.floor(zt*k));o.aspect=We/zt,X=Le===1||!i&&Le===0&&(xe.active||Oe.detailed),F(!xe.active&&!X);let te=q.quality(X,we,xe.active);ze("aliasLabel").textContent=we==="\u0410\u0432\u0442\u043E"?"\u0410\u0432\u0442\u043E \xB7 "+te:we,q.resize(W,Q);let j=Z0(W,Q,Le,i,X,te);ue.mirror.samples!==j.samples&&(ue.mirror.dispose(),ue.mirror.samples=j.samples),ue.mirror.setSize(j.w,j.h),ze("qualityLabel").textContent=Wd[Le],G=!0}function kn(){B.paint.color.setHex(Jh[Re][1]),ze("finish").textContent=Jh[Re][0],ze("weather").textContent=z.name,ze("harbourLabel").textContent=Te.enabled?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",ze("giLabel").textContent=Z.uniforms.useBake.value?"\u0412\u043A\u043B\u044E\u0447\u0451\u043D":"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D",ze("sound").classList.toggle("muted",w.muted),ze("sound").setAttribute("aria-pressed",String(!w.muted)),G=!0}function os(){if(xe.active){Rs();return}if(v.active){as();return}de=!de,cs.clear(),w.setPaused(de),ze("menu").hidden=!de,ze("hud").hidden=de||N,E.records(b),E.pair(y),Ro(),de&&y.active&&jt(),de||(be=0)}function Rs(){de&&os(),xe.active?xe.active=!1:xe.begin(v.active?v.current.car:S.visible,o),R.drag=null,R.blocked=xe.active||v.active,cs.clear(),w.setPaused(xe.active||v.active&&v.hold),ze("studio").hidden=!xe.active,ze("hud").hidden=xe.active||N||v.active,ze("playback").hidden=xe.active||!v.active,P=!0,be=0,Ci()}function Ro(){ze("replay").disabled=!v.available,ze("replayLength").textContent=v.available?v.length.toFixed(1)+" \u0441 \xB7 V":"\u041D\u0443\u0436\u043D\u0430 1 \u0441 \u0437\u0430\u0435\u0437\u0434\u0430"}function as(){if(xe.active&&Rs(),v.active){let We=v.sample(v.end);B.update(We.car,We.input,0),y.active&&me.update(We.tandem.car,We.tandem.input,0),V.resume(),Ve?.resume(),v.active=!1}else{if(!v.start()){de||E.say("\u0414\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0435\u0434\u044C \u0435\u0449\u0451 \u0441\u0435\u043A\u0443\u043D\u0434\u0443");return}de&&(de=!1,ze("menu").hidden=!0)}cs.clear(),R.drag=null,R.blocked=v.active,ze("playback").hidden=!v.active,ze("hud").hidden=v.active||N,w.setPaused(!1),P=G=!0,be=0,q.cut()}function ac(){ze("clipTime").textContent=(v.clock-v.begin).toFixed(2)+" / "+v.length.toFixed(2)+" \u0441",ze("timeline").value=String(Math.round((v.clock-v.begin)/v.length*1e3)),ze("playClip").textContent=v.clock>=v.end?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":v.hold?"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",ze("clipAngle").textContent=v.viewLabel,ze("clipRate").textContent=String(v.rate).replace(".",",")+"\xD7",w.paused!==(v.hold||xe.active)&&w.setPaused(v.hold||xe.active)}function Cs(We=!1){xe.active&&Rs(),v.active&&as(),de&&os(),v.reset(),St(),b.reset(),V.reset(),R.reset(),Te.reset(),D=We?new ph(M):null,We&&C==="cinema"&&!R.reduced&&(O=new gh(M),ze("hud").classList.add("tour")),ze("run").hidden=We,_.reset(ie.x,ie.z,We?ie.heading:0),S.reset(),fe=M.nearest(_.x,_.z),y.active&&qn(!0),pe=We,P=!0,Fe=0,Ce=-1,q.cut(),ze("notice").classList.remove("show"),R.mode!==0&&(R.preview=0)}let cs=f1({pause:os,restart:Cs,photo:Rs,replay:as,playClip(){return!v.active||xe.active?!1:(v.clock>=v.end&&(P=!0,q.cut()),v.toggle(),G=!0,be=0,!0)},seek(We){!v.active||xe.active||(v.seek(We),P=G=!0,q.cut())},telemetry(){l.toggle()},tandem(){xe.active||v.active||(qn(!y.active),jt(),de||E.say(y.active?"\u0422\u0430\u043D\u0434\u0435\u043C \xB7 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430\u043D\u043E\u0441 \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 24 \u043C":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u0435\u0437\u0434"))},aperture(){xe.active&&(xe.aperture(),G=!0)},focal(){xe.active?xe.zoom():v.active&&v.changeSpeed(),G=!0},suspend(){v.active?(v.hold=!0,G=!0,w.setPaused(!0)):pe&&!de&&!xe.active&&os()},mute(){w.setMuted(!w.muted),kn(),jt()},camera(){xe.active||de||(v.active?(v.angle(),q.cut(),G=!0):O?(St(),E.say("\u041F\u043E\u0433\u043E\u043D\u044F")):E.say(R.change()))},hide(){xe.active?ze("studio").hidden=!ze("studio").hidden:v.active?ze("playback").hidden=!ze("playback").hidden:de||(N=!N,ze("hud").hidden=N)},paint(){Re=(Re+1)%Jh.length,kn(),jt()},harbour(){v.active||xe.active||(Te.toggle(fe.m,De),P=!0,q.cut(),kn(),jt(),de||E.say(Te.enabled?"\u041B\u0435\u0432\u0438\u0430\u0444\u0430\u043D \u0432 \u043F\u043E\u0440\u0442\u0443":"\u041F\u043E\u0440\u0442 \u0441\u043F\u043E\u043A\u043E\u0435\u043D"))},climate(){z.next(),I=z.index,de||xe.active||v.active?(z.change=0,P=!0,q.meterCut()):E.say(z.name),kn(),jt()},lighting(){let We=Z.uniforms.useBake;We.value=1-We.value,q.cut(),de||E.say(We.value?"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"),P=!0,kn()},alias(){we=q.options[(q.options.indexOf(we)+1)%q.options.length],Ci(),jt()},quality(){Le=(Le+1)%Wd.length,et=1,Oe.clear(),Ci(),jt()}},w);w.setMuted(!!n.muted),kn(),Ci(),Cs(L),window.addEventListener("resize",Ci),a.addEventListener("webglcontextlost",We=>{We.preventDefault(),s(new Error("\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0432\u0438\u0434\u0435\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C")),de=!0,w.setPaused(!0)});function cc(We){D&&D.plan(_,fe,z.rain,rs),_.step(rs,We,z.rain*(1-.72*$i(_.x,_.z))),fe=M.nearest(_.x,_.z);let zt=y.link>0,rn=y.car,yt=y.step(_,fe,z.rain*(1-.72*$i(rn.x,rn.z)),rs);y.active&&(fe=M.nearest(_.x,_.z)),zt&&!y.link&&jt();let k=Math.max(yt,M.contain(_,fe));if(k>1&&De-Ce>.17){let Q=yt>1?{x:(_.x+y.car.x)*.5,z:(_.z+y.car.z)*.5}:M.at(fe.m,(ci-.18)*Math.sign(fe.lateral));V.impact(Q.x,Q.z,_.vx,_.vz,k),w.crash(k),R.shake=ot(k/14,0,1),Ce=De}if(D)return;let W=b.update(_,fe.m,rs,k);k>3.3&&y.breakLink(),W.lapTime?E.say("\u041A\u0440\u0443\u0433 \u0437\u0430 "+hc(W.lapTime)):W.points?E.say("+"+W.points.toLocaleString("ru-RU")+" \u043E\u0447\u043A\u043E\u0432"):W.lost&&E.say("\u0421\u0432\u044F\u0437\u043A\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430"),(W.points||W.lapTime)&&jt()}function lc(We){if(t){let{cut:j,time:_e,dt:Pe,input:ke,inside:Ue}=t.frame({track:M,car:_,weather:z,scene:r,toyota:B,camera:o});j&&(V.reset(),q.cut(),q.meterCut(),P=G=!0),R.mode=Ue?3:0,pe=!0,fe=M.nearest(_.x,_.z),Co(_,fe,ke,y,_e,Pe,Pe,!1);return}cs.poll();let zt=de||xe.active||v.active&&v.hold;if(zt&&!G&&!J)return;G&&q.invalidate();let rn=be?(We-be)*.001:1/60,yt=zt?0:Math.min(.09,rn);if(be=We,v.active){let j=v.advance(yt);ac();let _e=M.nearest(j.car.x,j.car.z);Co(j.car,_e,j.input,j.tandem,j.time,yt*v.rate,rn,zt);return}let k=zt?se:cs.read();D&&!zt&&fg(k)&&vt();let W=D?D.input:k;if(D&&!zt&&(W.back=k.back),se=W,!zt&&(W.throttle||W.brake)&&(pe=!0),De+=yt,pe)for(Fe+=yt;Fe>=rs;)Fe<2*rs&&(S.beforeStep(),y.active&&T.beforeStep()),cc(W),Fe-=rs;let Q=S.at(Fe/rs);y.active&&T.at(Fe/rs);let te=M.nearest(Q.x,Q.z);zt||Te.tick(te.m,De,pe&&Q.speed>.1),Co(Q,te,W,A,De,yt,rn,zt),pe&&!zt&&v.record(De,Q,W,A,B,me)}function Co(We,zt,rn,yt,k,W,Q,te){let j=z.change>0;z.update(We,W);let _e=t?.eventTime??Te.at(k),Pe=Se(_e,k,We,w,W);if(Z.energy.set(z.day,z.electric),Z.sampleBody(We,zt),Z.uniforms.useBake.value&&(!te||G)&&ee.update(We,zt,z,yt.active?yt.car:null,B.paint.color,me?.paint.color),B.update(We,rn,W,!xe.active&&!v.active&&R.mode===3&&!rn.back),yt.active){let nt=yt.car;he.energy.copy(Z.energy),he.sampleBody(nt,M.nearest(nt.x,nt.z)),me.update(nt,yt.input,W),v.active||(Ve.update(nt,yt.input,W,z),E.pair(yt))}v.active?(!te||G)&&(V.rewind(v.end-k),yt.active&&Ve.rewind(v.end-k)):V.update(We,rn,W,z),(!te||G)&&K.update(We,V,yt.active?Ve:null,yt.car),Y(We,k,z),ue.update(We,rn,k,yt);let ke=O&&!xe.active&&!v.active&&!rn.back?O:null,Ue=xe.active?"still":v.active?v.cut:rn.back?"rear":R.mode;xe.active?(xe.update(We,o),R.inside=!1,ze("studioGI").textContent=Z.uniforms.useBake.value?"GI \u0432\u043A\u043B":"GI \u0432\u044B\u043A\u043B",ze("studioWeather").textContent=z.name):v.active?(v.direct(o,M),R.inside=!1):R.update(We,W,k,pe,rn.back,B.cabinPose,Te.enabled?o0(zt.m):0),ke&&(Ue=ke.place(o,We,zt,W,X)),Ue!==oe&&q.cut(),oe=Ue,t&&t.scripted!==!1&&!R.inside&&t.place(o,We,M),ze("meter").hidden=R.inside;let Ze=Ne(k);ae.spin(k),ne.wind(k);let $e=v.active||ke?{position:o.position,heading:Math.atan2(o.position.x-We.x,o.position.z-We.z),fixed:ke?ke.fixed:v.shot===1,rate:ke?1:v.rate}:null;if(w.update(We,rn,W,z,R.inside,Ze,yt,$e),re(We,k,tt||yt.active&&yt.car.speed>.08),tt=!1,Me(We,xe.active?1:Le||(X?0:2)),l.begin(),P||!te){let nt=P&&re.sunLight.shadow.needsUpdate;nt&&(c.shadowMap.needsUpdate=!0),me&&(me.rig.visible=!1),le.refresh(B.rig,P,j||Pe,We,W,Le===2||i),me&&(me.rig.visible=yt.active),nt&&(re.sunLight.shadow.needsUpdate=!0)}H(We,R.inside&&o.aspect>1.03,je,i||Le===2,P),P=G=!1;let qe=R.reduced||xe.active||te;if(Ae.cockpit=R.inside,Ae.still=qe,Ae.otherCar=yt.active?yt.car:null,Ae.partner=yt.active?me.cabinPose:null,J=q.render(r,o,k,qe?0:ot((We.speed-25)/46,0,1),qe||v.active?0:R.nitro,We,W,Ae,xe.active?xe:null,ke||t),l.end(te?0:Q,a),!N&&!xe.active&&!v.active&&E.update(We,b,pe,yt),je++,!Le&&je>16&&W){let nt=Oe.detailed,Mt=Oe.adapt(et,Q);(Mt!==et||!i&&nt!==Oe.detailed)&&(et=Mt,Ci())}}ze("progress").style.transform="scaleX(.95)",await d1(),lc(performance.now()),ze("hud").hidden=!1,ze("loading").hidden=!0,L&&E.say(i?"\u0414\u0435\u043C\u043E \xB7 \u043A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0435\u0434\u0430\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C":"\u0414\u0435\u043C\u043E \xB7 WASD, \u0447\u0442\u043E\u0431\u044B \u0441\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C"),be=0,c.setAnimationLoop(lc)}function m1(s){console.error(s),ze("loading").hidden=!1,ze("stage").textContent=/WebGL/.test(s.message)?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443. "+s.message,ze("retry").hidden=!1,ze("retry").onclick=()=>location.reload()}var X3=ng();p1(m1).catch(m1).finally(X3);})();
