(()=>{var Oe=s=>document.getElementById(s),$h=s=>Math.round(s).toLocaleString("ru-RU"),Qh=s=>String(s).padStart(2,"0"),hc=s=>Math.floor(s/60)+":"+Qh(Math.floor(s%60))+"."+Qh(Math.floor(100*s)%100);function f1(){let s=(r,o)=>[120+Math.sin(r*Math.PI/180)*o,120-Math.cos(r*Math.PI/180)*o],e=(r,o,a)=>"M"+s(r,a)+" A"+a+" "+a+" 0 "+(o-r>180?1:0)+" 1 "+s(o,a),t=(r,o,a,c="")=>'<path d="'+r+'" fill="none" stroke="'+o+'" stroke-width="'+a+'" '+c+"/>",n=t(e(-129,129,109),"#ffffff60",2)+t(e(-129,129,100),"#22283399",10)+t(e(77,129,100),"#ff4e30a6",10)+t(e(-129,129,100),"#fff",8,'id="rpm" pathLength="1"');for(let r=0;r<=40;r++){let o=-129+r*258/40,a=r%5===0,c=r>=32?"#ff6541":"white";if(n+=t("M"+s(o,94)+" L"+s(o,a?82:89),c,a?2.2:1),a){let[l,h]=s(o,73);n+='<text x="'+l+'" y="'+(h+4)+'" fill="'+c+'" font-size="12" font-weight="bold" text-anchor="middle">'+r/5+"</text>"}}let i=e(138,222,99);n+=t(i,"#143849",7)+t(i,"#65efff",5,'id="fuel" pathLength="1"'),Oe("dial").innerHTML=n}function d1(s){let e=document.createElement("canvas"),t=Oe("map"),n=t.getContext("2d");e.width=t.width,e.height=t.height;let i=e.getContext("2d"),r=c=>c*.744+363,o=c=>c*.744+207;i.lineJoin="round",i.lineCap="round",i.beginPath();for(let c of s.points)i.lineTo(r(c.x),o(c.z));i.closePath(),i.strokeStyle="#151e2cc9",i.lineWidth=19,i.stroke(),i.strokeStyle="#fcfcfccc",i.lineWidth=9,i.stroke(),i.fillStyle="#151e2c",i.fillRect(r(0)-15,o(186)-5,30,10),i.fillStyle="white";for(let c=0;c<6;c++)i.fillRect(r(0)-15+c*5,o(186)-5+c%2*5,5,5);function a(c,l,h){n.save(),n.translate(r(c.x),o(c.z)),n.rotate(-c.heading),n.scale(h,h),n.lineJoin="round",n.fillStyle=l,n.strokeStyle="#fff",n.lineWidth=3.4,n.beginPath(),n.moveTo(0,-25),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.fill(),n.stroke(),n.restore()}return(c,l)=>{n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0),l?.active&&(n.beginPath(),n.arc(r(l.car.x),o(l.car.z),l.near?23:16,0,2*Math.PI),n.fillStyle="#15355e",n.fill(),n.strokeStyle="#65efff",n.lineWidth=5,n.stroke(),a(l.car,"#65efff",.56)),a(c,"#ff562a",1)}}function Gd(s){f1();let e=d1(s),t;function n(r){clearTimeout(t),Oe("notice").textContent=r,Oe("notice").classList.add("show"),t=setTimeout(()=>Oe("notice").classList.remove("show"),1580)}let i=(r,o)=>{let a=Oe(r);a.textContent!==String(o)&&(a.textContent=o)};return{say:n,pair(r){Oe("linkInfo").hidden=!r.active,Oe("pairGuide").hidden=!r.active,i("pairLabel",r.active?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),i("pairBest",r.best.toFixed(2)+" \u0441"),r.active&&(i("separation",Math.round(r.distance)+" \u043C"),i("linkTime",r.link.toFixed(2)+" \u0441"),Oe("linkInfo").classList.toggle("matched",r.near))},records(r){i("best",$h(r.record)),i("lapbest",r.bestLap?hc(r.bestLap):"\u2014")},update(r,o,a,c){e(r,c),i("score",$h(o.total)),i("lap",o.outlap?"\u2014":Qh(o.lap)),i("time",o.outlap?"\u0434\u043E \u0441\u0442\u0430\u0440\u0442\u0430":hc(o.lapTime)),i("speed",Math.round(r.speed*3.6)),i("gear",r.gear===-1?"R":r.gear),Oe("rpm").setAttribute("stroke-dasharray",r.rpm/8e3+" 1"),Oe("rpm").setAttribute("stroke",r.rpm>=6400?"#ff512a":"white"),Oe("fuel").setAttribute("stroke-dasharray",r.boost+" 1"),Oe("combo").hidden=o.chain<1,o.chain>=1&&(i("chain","+"+$h(o.chain)),i("multi","\xD7"+o.multiplier),Oe("grace").style.transform="scaleX("+o.grace/1.55+")"),Oe("keys").style.opacity=a?"0":"1"}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lp=0,qu=1,Dp=2;var ju=1,ll=2,wi=3,jn=0,tn=1,bt=2,$i=0,Hi=1,Fn=2,Yu=3,Ku=4,Fp=5,xs=100,kp=101,Up=102,Np=103,zp=104,Op=200,Bp=201,Vp=202,Hp=203,Hc=204,Gc=205,Gp=206,Wp=207,Xp=208,qp=209,jp=210,Yp=211,Kp=212,Zp=213,Jp=214,hl=0,ul=1,fl=2,Ns=3,dl=4,pl=5,ml=6,gl=7,Zu=0,$p=1,Qp=2,Qi=0,em=1,tm=2,nm=3,xl=4,im=5,sm=6,rm=7,Iu="attached",om="detached",Ju=300,Qs=301,er=302,oo=303,bl=304,Ra=306,pn=1e3,ei=1001,Gr=1002,$t=1003,vl=1004;var tr=1005;var ot=1006,ao=1007;var Ut=1008;var bn=1009,$u=1010,Qu=1011,co=1012,yl=1013,Si=1014,Sn=1015,nn=1016,_l=1017,Ml=1018,lo=1020,ef=35902,tf=35899,nf=1021,sf=1022,Kn=1023,Wr=1026,ho=1027,ni=1028,wl=1029,rf=1030,Sl=1031;var Tl=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37808,Fl=37809,kl=37810,Ul=37811,Nl=37812,zl=37813,Ol=37814,Bl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,jl=36492,Yl=36494,Kl=36495,Zl=36283,Jl=36284,$l=36285,Ql=36286;var zs=2300,Os=2301,Vc=2302,Lu=2400,Du=2401,Fu=2402,am=2500;var of=0,Da=1,uo=2,cm=3200,eh=3201;var af=0,lm=1,es="",ft="srgb",on="srgb-linear",Ko="linear",Et="srgb";var ks=7680;var ku=519,hm=512,um=513,fm=514,cf=515,dm=516,pm=517,mm=518,gm=519,Wc=35044,kn=35048;var lf="300 es",li=2e3,Zo=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,Xo=Math.PI/180,Bs=180/Math.PI;function ti(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function hf(s,e){return(s%e+e)%e}function p1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function m1(s,e,t){return s!==e?(t-s)/(e-s):0}function qo(s,e,t){return(1-t)*s+t*e}function g1(s,e,t,n){return qo(s,e,1-Math.exp(-t*n))}function x1(s,e=1){return e-Math.abs(hf(s,e*2)-e)}function b1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function v1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function y1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _1(s,e){return s+Math.random()*(e-s)}function M1(s){return s*(.5-Math.random())}function w1(s){s!==void 0&&(Wd=s);let e=Wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S1(s){return s*Xo}function T1(s){return s*Bs}function A1(s){return(s&s-1)===0&&s!==0}function E1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function R1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function C1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function At(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:Xo,RAD2DEG:Bs,generateUUID:ti,clamp:lt,euclideanModulo:hf,mapLinear:p1,inverseLerp:m1,lerp:qo,damp:g1,pingpong:x1,smoothstep:b1,smootherstep:v1,randInt:y1,randFloat:_1,randFloatSpread:M1,seededRandom:w1,degToRad:S1,radToDeg:T1,isPowerOfTwo:A1,ceilPowerOfTwo:E1,floorPowerOfTwo:R1,setQuaternionFromProperEuler:C1,normalize:At,denormalize:ci},le=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,p*M);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let y=a*M;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new U,Xd=new Rt,st=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],_=i[4],y=i[7],S=i[2],T=i[5],A=i[8];return r[0]=o*x+a*M+c*S,r[3]=o*g+a*_+c*T,r[6]=o*p+a*y+c*A,r[1]=l*x+h*M+u*S,r[4]=l*g+h*_+u*T,r[7]=l*p+h*y+u*A,r[2]=f*x+d*M+m*S,r[5]=f*g+d*_+m*T,r[8]=f*p+d*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tu.makeScale(e,t)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new st;function uf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xm(){let s=Xr("canvas");return s.style.display="block",s}var qd={};function qr(s){s in qd||(qd[s]=!0,console.warn(s))}function bm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P1(){let s={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[on]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:jd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:jd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),s}var xt=P1();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sr,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Xr("canvas")),Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I1=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(nu(i[o].image)):r.push(nu(i[o]))}else r=nu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function nu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var L1=0,iu=new U,an=class s extends Gi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=ot,o=Ut,a=Kn,c=bn,l=s.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ti(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ju;an.DEFAULT_ANISOTROPY=1;var Ve=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,S=(p+1)/2,T=(h+f)/4,A=(u+x)/4,w=(m+g)/4;return _>y&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=A/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=w/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new an(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends qc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jo=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hi=class extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),fc.subVectors(this.max,Do),Tr.subVectors(e.a,Do),Ar.subVectors(e.b,Do),Er.subVectors(e.c,Do),us.subVectors(Ar,Tr),fs.subVectors(Er,Ar),Is.subVectors(Tr,Er);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Is.z,Is.y,us.z,0,-us.x,fs.z,0,-fs.x,Is.z,0,-Is.x,-us.y,us.x,0,-fs.y,fs.x,0,-Is.y,Is.x,0];return!su(t,Tr,Ar,Er,fc)||(t=[1,0,0,0,1,0,0,0,1],!su(t,Tr,Ar,Er,fc))?!1:(dc.crossVectors(us,fs),t=[dc.x,dc.y,dc.z],su(t,Tr,Ar,Er,fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,uc=new In,Tr=new U,Ar=new U,Er=new U,us=new U,fs=new U,Is=new U,Do=new U,fc=new U,dc=new U,Ls=new U;function su(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var D1=new In,Fo=new U,ru=new U,Qt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):D1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let t=Fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Fo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(ru)),this.expandByPoint(Fo.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new U,ou=new U,pc=new U,ds=new U,au=new U,mc=new U,cu=new U,Vs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ou.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=ds.dot(this.direction),c=-ds.dot(pc),l=ds.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ou).addScaledVector(pc,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,r){au.subVectors(t,e),mc.subVectors(n,e),cu.crossVectors(au,mc);let o=this.direction.dot(cu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let c=a*this.direction.dot(mc.crossVectors(ds,mc));if(c<0)return null;let l=a*this.direction.dot(au.cross(ds));if(l<0||c+l>o)return null;let h=-a*ds.dot(cu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F1,e,k1)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ps.crossVectors(n,Xn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ps.crossVectors(n,Xn)),ps.normalize(),gc.crossVectors(Xn,ps),i[0]=ps.x,i[4]=gc.x,i[8]=Xn.x,i[1]=ps.y,i[5]=gc.y,i[9]=Xn.y,i[2]=ps.z,i[6]=gc.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],_=n[7],y=n[11],S=n[15],T=i[0],A=i[4],w=i[8],v=i[12],b=i[1],E=i[5],R=i[9],C=i[13],I=i[2],P=i[6],L=i[10],O=i[14],z=i[3],ee=i[7],$=i[11],oe=i[15];return r[0]=o*T+a*b+c*I+l*z,r[4]=o*A+a*E+c*P+l*ee,r[8]=o*w+a*R+c*L+l*$,r[12]=o*v+a*C+c*O+l*oe,r[1]=h*T+u*b+f*I+d*z,r[5]=h*A+u*E+f*P+d*ee,r[9]=h*w+u*R+f*L+d*$,r[13]=h*v+u*C+f*O+d*oe,r[2]=m*T+x*b+g*I+p*z,r[6]=m*A+x*E+g*P+p*ee,r[10]=m*w+x*R+g*L+p*$,r[14]=m*v+x*C+g*O+p*oe,r[3]=M*T+_*b+y*I+S*z,r[7]=M*A+_*E+y*P+S*ee,r[11]=M*w+_*R+y*L+S*$,r[15]=M*v+_*C+y*O+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,T=t*M+n*_+i*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=M*A,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*A,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*A,e[4]=_*A,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*A,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*A,e[8]=y*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=S*A,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,_=c*h,y=c*u,S=n.x,T=n.y,A=n.z;return i[0]=(1-(x+p))*S,i[1]=(d+y)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+_)*A,i[9]=(g-M)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Rr.set(i[0],i[1],i[2]).length(),o=Rr.set(i[4],i[5],i[6]).length(),a=Rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=li,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===li)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===li)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new U,oi=new Ae,F1=new U(0,0,0),k1=new U(1,1,1),ps=new U,gc=new U,Xn=new U,Kd=new Ae,Zd=new Rt,Ln=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U1=0,Jd=new U,Cr=new Rt,ki=new Ae,xc=new U,ko=new U,N1=new U,z1=new Rt,$d=new U(1,0,0),Qd=new U(0,1,0),ep=new U(0,0,1),tp={type:"added"},O1={type:"removed"},Pr={type:"childadded",child:null},lu={type:"childremoved",child:null},It=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Ln,n=new Rt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new st}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xc.copy(e):xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ko,xc,this.up):ki.lookAt(xc,ko,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(ki),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O1),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,N1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,z1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new U,Ui=new U,hu=new U,Ni=new U,Ir=new U,Lr=new U,np=new U,uu=new U,fu=new U,du=new U,pu=new Ve,mu=new Ve,gu=new Ve,Oi=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ai.subVectors(i,t),Ui.subVectors(n,t),hu.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ui),c=ai.dot(hu),l=Ui.dot(Ui),h=Ui.dot(hu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),Ui.subVectors(e,t),ai.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ir.subVectors(i,n),Lr.subVectors(r,n),uu.subVectors(e,n);let c=Ir.dot(uu),l=Lr.dot(uu);if(c<=0&&l<=0)return t.copy(n);fu.subVectors(e,i);let h=Ir.dot(fu),u=Lr.dot(fu);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ir,o);du.subVectors(e,r);let d=Ir.dot(du),m=Lr.dot(du);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Lr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return np.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(np,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ir,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},bc={h:0,s:0,l:0};function xu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=hf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xu(o,r,e+1/3),this.g=xu(o,r,e),this.b=xu(o,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return xt.workingToColorSpace(Mn.copy(this),e),Math.round(lt(Mn.r*255,0,255))*65536+Math.round(lt(Mn.g*255,0,255))*256+Math.round(lt(Mn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ft){xt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(bc);let n=qo(ms.h,bc.h,t),i=qo(ms.s,bc.s,t),r=qo(ms.l,bc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new me;me.NAMES=vm;var B1=0,Dn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Hi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bi=V1();function V1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function H1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=lt(s,-65504,65504),Bi.floatView[0]=s;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function G1(s){let e=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(s&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var bs=class{static toHalfFloat(e){return H1(e)}static fromHalfFloat(e){return G1(e)}},Jt=new U,vc=new le,W1=0,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var Wi=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qo=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},X1=0,$n=new Ae,bu=new It,Dr=new U,qn=new In,Uo=new In,dn=new U,at=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uf(e)?Qo:Wi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(qn.min,Uo.min),qn.expandByPoint(dn),dn.addVectors(qn.max,Uo.max),qn.expandByPoint(dn)):(qn.expandByPoint(Uo.min),qn.expandByPoint(Uo.max))}qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),dn.add(Dr)),i=Math.max(i,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new U,c[w]=new U;let l=new U,h=new U,u=new U,f=new le,d=new le,m=new le,x=new U,g=new U;function p(w,v,b){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(E),a[w].add(x),a[v].add(x),a[b].add(x),c[w].add(g),c[v].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,v=M.length;w<v;++w){let b=M[w],E=b.start,R=b.count;for(let C=E,I=E+R;C<I;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new U,y=new U,S=new U,T=new U;function A(w){S.fromBufferAttribute(i,w),T.copy(S);let v=a[w];_.copy(v),_.sub(S.multiplyScalar(S.dot(v))).normalize(),y.crossVectors(T,v);let E=y.dot(c[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,E)}for(let w=0,v=M.length;w<v;++w){let b=M[w],E=b.start,R=b.count;for(let C=E,I=E+R;C<I;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Ae,Ds=new Vs,yc=new Qt,sp=new U,_c=new U,Mc=new U,wc=new U,vu=new U,Sc=new U,rp=new U,Tc=new U,We=class extends It{constructor(e=new at,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Sc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(vu.fromBufferAttribute(u,e),o?Sc.addScaledVector(vu,h):Sc.addScaledVector(vu.sub(t),h))}t.add(Sc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(yc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(yc,sp)===null||Ds.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(ip),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,S=_;y<S;y+=3){let T=a.getX(y),A=a.getX(y+1),w=a.getX(y+2);i=Ac(this,p,e,n,l,h,u,T,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Ac(this,o,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,S=_;y<S;y+=3){let T=y,A=y+1,w=y+2;i=Ac(this,p,e,n,l,h,u,T,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=g,_=g+1,y=g+2;i=Ac(this,o,e,n,l,h,u,M,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function q1(s,e,t,n,i,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===jn,a),c===null)return null;Tc.copy(a),Tc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Tc);return l<t.near||l>t.far?null:{distance:l,point:Tc.clone(),object:s}}function Ac(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,_c),s.getVertexPosition(c,Mc),s.getVertexPosition(l,wc);let h=q1(s,e,t,n,_c,Mc,wc,rp);if(h){let u=new U;Oi.getBarycoord(rp,_c,Mc,wc,u),i&&(h.uv=Oi.getInterpolatedAttribute(i,a,c,l,u,new le)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Oi.getNormal(_c,Mc,wc,f.normal),h.face=f,h.barycoord=u}return h}var en=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function m(x,g,p,M,_,y,S,T,A,w,v){let b=y/A,E=S/w,R=y/2,C=S/2,I=T/2,P=A+1,L=w+1,O=0,z=0,ee=new U;for(let $=0;$<L;$++){let oe=$*E-C;for(let ue=0;ue<P;ue++){let ce=ue*b-R;ee[x]=ce*M,ee[g]=oe*_,ee[p]=I,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(ue/A),u.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let oe=0;oe<A;oe++){let ue=f+oe+P*$,ce=f+oe+P*($+1),xe=f+(oe+1)+P*($+1),Re=f+(oe+1)+P*$;c.push(ue,ce,Re),c.push(ce,xe,Re),z+=6}a.addGroup(d,z,v),d+=z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Tn(s){let e={};for(let t=0;t<s.length;t++){let n=nr(s[t]);for(let i in n)e[i]=n[i]}return e}function j1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ff(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var th={clone:nr,merge:Tn},Y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y1,this.fragmentShader=K1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=j1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ea=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new U,op=new le,ap=new le,Vt=class extends ea{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,kr=1,Yr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Fr,kr,e,t);i.layers=this.layers,this.add(i);let r=new Vt(Fr,kr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Fr,kr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Fr,kr,e,t);a.layers=this.layers,this.add(a);let c=new Vt(Fr,kr,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Fr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ta=class extends an{constructor(e=[],t=Qs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ta(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:$i});r.uniforms.tEquirect.value=t;let o=new We(i,r),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=ot),new Yr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},rt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z1={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},na=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new U,bi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),n=At(n,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,No=new U,Nr=new U,zr=new U,Or=new le,zo=new le,ym=new Ae,Ec=new U,Oo=new U,Rc=new U,cp=new le,yu=new le,lp=new le,ia=class extends It{constructor(e=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vs(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new bi(n,3,0,!1)),Ur.setAttribute("uv",new bi(n,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),ym.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Cc(Ec.set(-.5,-.5,0),zr,o,Nr,i,r),Cc(Oo.set(.5,-.5,0),zr,o,Nr,i,r),Cc(Rc.set(.5,.5,0),zr,o,Nr,i,r),cp.set(0,0),yu.set(1,0),lp.set(1,1);let a=e.ray.intersectTriangle(Ec,Oo,Rc,!1,No);if(a===null&&(Cc(Oo.set(-.5,.5,0),zr,o,Nr,i,r),yu.set(0,1),a=e.ray.intersectTriangle(Ec,Rc,Oo,!1,No),a===null))return;let c=e.ray.origin.distanceTo(No);c<e.near||c>e.far||t.push({distance:c,point:No.clone(),uv:Oi.getInterpolation(No,Ec,Oo,Rc,cp,yu,lp,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cc(s,e,t,n,i,r){Or.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(zo.x=r*Or.x-i*Or.y,zo.y=i*Or.x+r*Or.y):zo.copy(Or),s.copy(e),s.x+=zo.x,s.y+=zo.y,s.applyMatrix4(ym)}var hp=new U,up=new Ve,fp=new Ve,J1=new U,dp=new Ae,Pc=new U,_u=new Qt,pp=new Ae,Mu=new Vs,sa=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingBox.expandByPoint(Pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pc),this.boundingSphere.expandByPoint(Pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(i),e.ray.intersectsSphere(_u)!==!1&&(pp.copy(i).invert(),Mu.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===om?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;up.fromBufferAttribute(i.attributes.skinIndex,e),fp.fromBufferAttribute(i.attributes.skinWeight,e),hp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=fp.getComponent(r);if(o!==0){let a=up.getComponent(r);dp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(J1.copy(hp).applyMatrix4(dp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends an{constructor(e=null,t=1,n=1,i,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ae,$1=new Ae,ra=class s{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$1;mp.multiplyMatrices(a,t[r]),mp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mn(t,e,e,Kn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $r),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},xn=class extends kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Ae,gp=new Ae,Ic=[],xp=new In,Q1=new Ae,Bo=new We,Vo=new Qt,Ot=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Q1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),xp.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Vo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Br),gp.multiplyMatrices(n,Br),Bo.matrixWorld=gp,Bo.raycast(e,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,t.push(c)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,ni,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wu=new U,ex=new U,tx=new st,Qn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wu.subVectors(n,t).cross(ex.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tx.getNormalMatrix(e),i=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Qt,nx=new le(.5,.5),Lc=new U,Qr=class{constructor(e=new Qn,t=new Qn,n=new Qn,i=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],_=r[13],y=r[14],S=r[15];if(i[0].setComponents(l-o,d-h,p-m,S-M).normalize(),i[1].setComponents(l+o,d+h,p+m,S+M).normalize(),i[2].setComponents(l+a,d+u,p+x,S+_).normalize(),i[3].setComponents(l-a,d-u,p-x,S-_).normalize(),n)i[4].setComponents(c,f,g,y).normalize(),i[5].setComponents(l-c,d-f,p-g,S-y).normalize();else if(i[4].setComponents(l-c,d-f,p-g,S-y).normalize(),t===li)i[5].setComponents(l+c,d+f,p+g,S+y).normalize();else if(t===Zo)i[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=nx.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Lc.x=i.normal.x>0?e.max.x:e.min.x,Lc.y=i.normal.y>0?e.max.y:e.min.y,Lc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jc=new U,Yc=new U,bp=new Ae,Ho=new Vs,Dc=new Qt,Su=new U,vp=new U,Hs=class extends It{constructor(e=new at,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jc.fromBufferAttribute(t,i-1),Yc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jc.distanceTo(Yc);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(i),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;bp.copy(i).invert(),Ho.copy(e.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),M=h.getX(x+1),_=Fc(this,e,Ho,c,p,M,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Fc(this,e,Ho,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Fc(this,e,Ho,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Fc(this,e,Ho,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(jc.fromBufferAttribute(a,i),Yc.fromBufferAttribute(a,r),t.distanceSqToSegment(jc,Yc,Su,vp)>n)return;Su.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Su);if(!(l<e.near||l>e.far))return{distance:l,point:vp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var yp=new U,_p=new U,oa=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)yp.fromBufferAttribute(t,i),_p.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yp.distanceTo(_p);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},aa=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mp=new Ae,Uu=new Vs,kc=new Qt,Uc=new U,Gs=class extends It{constructor(e=new at,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(i),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;Mp.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(Mp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Uc.fromBufferAttribute(u,g),wp(Uc,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Uc.fromBufferAttribute(u,m),wp(Uc,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wp(s,e,t,n,i,r,o){let a=Uu.distanceSqToPoint(s);if(a<t){let c=new U;Uu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kt=class extends an{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends an{constructor(e,t,n=Si,i,r,o,a=$t,c=$t,l,h=Wr,u=1){if(h!==Wr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ca=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vi=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function M(){let y=new U,S=new U,T=0,A=(t-e)/n;for(let w=0;w<=r;w++){let v=[],b=w/r,E=b*(t-e)+e;for(let R=0;R<=i;R++){let C=R/i,I=C*c+a,P=Math.sin(I),L=Math.cos(I);S.x=E*P,S.y=-b*n+g,S.z=E*L,u.push(S.x,S.y,S.z),y.set(P,A,L).normalize(),f.push(y.x,y.y,y.z),d.push(C,1-b),v.push(m++)}x.push(v)}for(let w=0;w<i;w++)for(let v=0;v<r;v++){let b=x[v][w],E=x[v+1][w],R=x[v+1][w+1],C=x[v][w+1];(e>0||v!==0)&&(h.push(b,E,C),T+=3),(t>0||v!==r-1)&&(h.push(E,R,C),T+=3)}l.addGroup(p,T,0),p+=T}function _(y){let S=m,T=new le,A=new U,w=0,v=y===!0?e:t,b=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let E=m;for(let R=0;R<=i;R++){let I=R/i*c+a,P=Math.cos(I),L=Math.sin(I);A.x=v*L,A.y=g*b,A.z=v*P,u.push(A.x,A.y,A.z),f.push(0,b,0),T.x=P*.5+.5,T.y=L*.5*b+.5,d.push(T.x,T.y),m++}for(let R=0;R<i;R++){let C=S+R,I=E+R;y===!0?h.push(I,I+1,C):h.push(I+1,I,C),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class s extends vi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kc=class s extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new U,y=new U,S=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],y),d(t[T+2],S),c(_,y,S,M)}function c(M,_,y,S){let T=S+1,A=[];for(let w=0;w<=T;w++){A[w]=[];let v=M.clone().lerp(y,w/T),b=_.clone().lerp(y,w/T),E=T-w;for(let R=0;R<=E;R++)R===0&&w===T?A[w][R]=v:A[w][R]=v.clone().lerp(b,R/E)}for(let w=0;w<T;w++)for(let v=0;v<2*(T-w)-1;v++){let b=Math.floor(v/2);v%2===0?(f(A[w][b+1]),f(A[w+1][b]),f(A[w][b])):(f(A[w][b+1]),f(A[w+1][b+1]),f(A[w+1][b]))}}function l(M){let _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(M),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let M=new U;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let y=g(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(y,1-S)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],y=o[M+2],S=o[M+4],T=Math.max(_,y,S),A=Math.min(_,y,S);T>.9&&A<.1&&(_<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){let y=M*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let M=new U,_=new U,y=new U,S=new U,T=new le,A=new le,w=new le;for(let v=0,b=0;v<r.length;v+=9,b+=6){M.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),T.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),S.copy(M).add(_).add(y).divideScalar(3);let E=g(S);x(T,b+0,M,E),x(A,b+2,_,E),x(w,b+4,y,E)}}function x(M,_,y,S){S<0&&M.x===1&&(o[_]=M.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new le:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,c=new Ae;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(lt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},no=class extends Yn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends no{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Nc=new U,Tu=new df,Au=new df,Eu=new df,ys=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Nc.subVectors(i[0],i[1]).add(i[0]),l=Nc);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Nc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Tu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Au.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Eu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Au.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Eu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Tu.calc(c),Au.calc(c),Eu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function ix(s,e){let t=1-s;return t*t*e}function sx(s,e){return 2*(1-s)*s*e}function rx(s,e){return s*s*e}function jo(s,e,t,n){return ix(s,e)+sx(s,t)+rx(s,n)}function ox(s,e){let t=1-s;return t*t*t*e}function ax(s,e){let t=1-s;return 3*t*t*s*e}function cx(s,e){return 3*(1-s)*s*s*e}function lx(s,e){return s*s*s*e}function Yo(s,e,t,n,i){return ox(s,e)+ax(s,t)+cx(s,n)+lx(s,i)}var ha=class extends Yn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,i.x,r.x,o.x,a.x),Yo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Yn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,i.x,r.x,o.x,a.x),Yo(e,i.y,r.y,o.y,a.y),Yo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Yn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Yn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Yn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(jo(e,i.x,r.x,o.x),jo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Yn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(jo(e,i.x,r.x,o.x),jo(e,i.y,r.y,o.y),jo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Sp(a,c.x,l.x,h.x,u.x),Sp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:ys,CubicBezierCurve:ha,CubicBezierCurve3:Jc,EllipseCurve:no,LineCurve:ua,LineCurve3:$c,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Qc,SplineCurve:da}),el=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Nu[i.type]().fromJSON(i))}return this}},pa=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new fa(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ha(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new no(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends pa{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new pa().fromJSON(i))}return this}};function hx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=_m(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=mx(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ma(r,o,t,a,c,l,0),o}function _m(s,e,t,n,i){let r;if(i===Ax(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Tp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Tp(o/n|0,s[o],s[o+1],r);return r&&so(r,r.next)&&(xa(r),r=r.next),r}function Xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(so(t,t.next)||Wt(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(s,e,t,n,i,r,o){if(!s)return;!o&&r&&yx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?fx(s,n,i,r):ux(s)){e.push(c.i,s.i,l.i),xa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=dx(Xs(s),e),ma(s,e,t,n,i,r,2)):o===2&&px(s,e,t,n,i,r):ma(Xs(s),e,t,n,i,r,1);break}}}function ux(s){let e=s.prev,t=s,n=s.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Wo(i,a,r,c,o,l,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Wt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=zu(d,m,e,t,n),M=zu(x,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Wo(a,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(a,h,c,u,l,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Wo(a,h,c,u,l,f,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(a,h,c,u,l,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!so(n,i)&&wm(n,t,t.next,i)&&ga(n,i)&&ga(i,n)&&(e.push(n.i,t.i,i.i),xa(t),xa(t.next),t=s=i),t=t.next}while(t!==s);return Xs(t)}function px(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wx(o,a)){let c=Sm(o,a);o=Xs(o,o.next),c=Xs(c,c.next),ma(o,e,t,n,i,r,0),ma(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function mx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=_m(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Mx(l))}i.sort(gx);for(let r=0;r<i.length;r++)t=xx(i[r],t);return t}function gx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function xx(s,e){let t=bx(s,e);if(!t)return e;let n=Sm(t,s);return Xs(n,n.next),Xs(t,t.next)}function bx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(so(s,t))return t;do{if(so(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Mm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ga(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&vx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function vx(s,e){return Wt(s.prev,s,e.prev)<0&&Wt(e.next,s,s.next)<0}function yx(s,e,t,n){let i=s;do i.z===0&&(i.z=zu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_x(i)}function _x(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function zu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Mx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Mm(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Wo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Mm(s,e,t,n,i,r,o,a)}function wx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Sx(s,e)&&(ga(s,e)&&ga(e,s)&&Tx(s,e)&&(Wt(s.prev,s,e.prev)||Wt(s,e.prev,e))||so(s,e)&&Wt(s.prev,s,s.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function so(s,e){return s.x===e.x&&s.y===e.y}function wm(s,e,t,n){let i=Oc(Wt(s,e,t)),r=Oc(Wt(s,e,n)),o=Oc(Wt(t,n,s)),a=Oc(Wt(t,n,e));return!!(i!==r&&o!==a||i===0&&zc(s,t,e)||r===0&&zc(s,n,e)||o===0&&zc(t,s,n)||a===0&&zc(t,e,n))}function zc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oc(s){return s>0?1:s<0?-1:0}function Sx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&wm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ga(s,e){return Wt(s.prev,s,s.next)<0?Wt(s,e,s.next)>=0&&Wt(s,s.prev,e)>=0:Wt(s,e,s.prev)<0||Wt(s,s.next,e)<0}function Tx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Sm(s,e){let t=Ou(s.i,s.x,s.y),n=Ou(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tp(s,e,t,n){let i=Ou(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ou(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ax(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Bu=class{static triangulate(e,t,n=2){return hx(e,t,n)}},Us=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ap(e),Ep(n,e);let o=e.length;t.forEach(Ap);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ep(n,t[c]);let a=Bu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ap(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ep(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ba=class s extends at{constructor(e=new io([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ue(i,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ex,_,y=!1,S,T,A,w;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,S=p.computeFrenetFrames(h,!1),T=new U,A=new U,w=new U),f||(g=0,d=0,m=0,x=0);let v=a.extractPoints(l),b=v.shape,E=v.holes;if(!Us.isClockWise(b)){b=b.reverse();for(let B=0,H=E.length;B<H;B++){let V=E[B];Us.isClockWise(V)&&(E[B]=V.reverse())}}function C(B){let V=10000000000000001e-36,X=B[0];for(let K=1;K<=B.length;K++){let j=K%B.length,te=B[j],fe=te.x-X.x,pe=te.y-X.y,N=fe*fe+pe*pe,D=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(X.x),Math.abs(X.y)),W=V*D*D;if(N<=W){B.splice(j,1),K--;continue}X=te}}C(b),E.forEach(C);let I=E.length,P=b;for(let B=0;B<I;B++){let H=E[B];b=b.concat(H)}function L(B,H,V){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,V)}let O=b.length;function z(B,H,V){let X,K,j,te=B.x-H.x,fe=B.y-H.y,pe=V.x-B.x,N=V.y-B.y,D=te*te+fe*fe,W=te*N-fe*pe;if(Math.abs(W)>Number.EPSILON){let J=Math.sqrt(D),Z=Math.sqrt(pe*pe+N*N),ne=H.x-fe/J,Fe=H.y+te/J,de=V.x-N/Z,Ie=V.y+pe/Z,Ne=((de-ne)*N-(Ie-Fe)*pe)/(te*N-fe*pe);X=ne+te*Ne-B.x,K=Fe+fe*Ne-B.y;let ve=X*X+K*K;if(ve<=2)return new le(X,K);j=Math.sqrt(ve/2)}else{let J=!1;te>Number.EPSILON?pe>Number.EPSILON&&(J=!0):te<-Number.EPSILON?pe<-Number.EPSILON&&(J=!0):Math.sign(fe)===Math.sign(N)&&(J=!0),J?(X=-fe,K=te,j=Math.sqrt(D)):(X=te,K=fe,j=Math.sqrt(D/2))}return new le(X/j,K/j)}let ee=[];for(let B=0,H=P.length,V=H-1,X=B+1;B<H;B++,V++,X++)V===H&&(V=0),X===H&&(X=0),ee[B]=z(P[B],P[V],P[X]);let $=[],oe,ue=ee.concat();for(let B=0,H=I;B<H;B++){let V=E[B];oe=[];for(let X=0,K=V.length,j=K-1,te=X+1;X<K;X++,j++,te++)j===K&&(j=0),te===K&&(te=0),oe[X]=z(V[X],V[j],V[te]);$.push(oe),ue=ue.concat(oe)}let ce;if(g===0)ce=Us.triangulateShape(P,E);else{let B=[],H=[];for(let V=0;V<g;V++){let X=V/g,K=d*Math.cos(X*Math.PI/2),j=m*Math.sin(X*Math.PI/2)+x;for(let te=0,fe=P.length;te<fe;te++){let pe=L(P[te],ee[te],j);ye(pe.x,pe.y,-K),X===0&&B.push(pe)}for(let te=0,fe=I;te<fe;te++){let pe=E[te];oe=$[te];let N=[];for(let D=0,W=pe.length;D<W;D++){let J=L(pe[D],oe[D],j);ye(J.x,J.y,-K),X===0&&N.push(J)}X===0&&H.push(N)}}ce=Us.triangulateShape(B,H)}let xe=ce.length,Re=m+x;for(let B=0;B<O;B++){let H=f?L(b[B],ue[B],Re):b[B];y?(A.copy(S.normals[0]).multiplyScalar(H.x),T.copy(S.binormals[0]).multiplyScalar(H.y),w.copy(_[0]).add(A).add(T),ye(w.x,w.y,w.z)):ye(H.x,H.y,0)}for(let B=1;B<=h;B++)for(let H=0;H<O;H++){let V=f?L(b[H],ue[H],Re):b[H];y?(A.copy(S.normals[B]).multiplyScalar(V.x),T.copy(S.binormals[B]).multiplyScalar(V.y),w.copy(_[B]).add(A).add(T),ye(w.x,w.y,w.z)):ye(V.x,V.y,u/h*B)}for(let B=g-1;B>=0;B--){let H=B/g,V=d*Math.cos(H*Math.PI/2),X=m*Math.sin(H*Math.PI/2)+x;for(let K=0,j=P.length;K<j;K++){let te=L(P[K],ee[K],X);ye(te.x,te.y,u+V)}for(let K=0,j=E.length;K<j;K++){let te=E[K];oe=$[K];for(let fe=0,pe=te.length;fe<pe;fe++){let N=L(te[fe],oe[fe],X);y?ye(N.x,N.y+_[h-1].y,_[h-1].x+V):ye(N.x,N.y,u+V)}}}Q(),ae();function Q(){let B=i.length/3;if(f){let H=0,V=O*H;for(let X=0;X<xe;X++){let K=ce[X];Se(K[2]+V,K[1]+V,K[0]+V)}H=h+g*2,V=O*H;for(let X=0;X<xe;X++){let K=ce[X];Se(K[0]+V,K[1]+V,K[2]+V)}}else{for(let H=0;H<xe;H++){let V=ce[H];Se(V[2],V[1],V[0])}for(let H=0;H<xe;H++){let V=ce[H];Se(V[0]+O*h,V[1]+O*h,V[2]+O*h)}}n.addGroup(B,i.length/3-B,0)}function ae(){let B=i.length/3,H=0;se(P,H),H+=P.length;for(let V=0,X=E.length;V<X;V++){let K=E[V];se(K,H),H+=K.length}n.addGroup(B,i.length/3-B,1)}function se(B,H){let V=B.length;for(;--V>=0;){let X=V,K=V-1;K<0&&(K=B.length-1);for(let j=0,te=h+g*2;j<te;j++){let fe=O*j,pe=O*(j+1),N=H+X+fe,D=H+K+fe,W=H+K+pe,J=H+X+pe;De(N,D,W,J)}}}function ye(B,H,V){c.push(B),c.push(H),c.push(V)}function Se(B,H,V){He(B),He(H),He(V);let X=i.length/3,K=M.generateTopUV(n,i,X-3,X-2,X-1);F(K[0]),F(K[1]),F(K[2])}function De(B,H,V,X){He(B),He(H),He(X),He(H),He(V),He(X);let K=i.length/3,j=M.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);F(j[0]),F(j[1]),F(j[3]),F(j[1]),F(j[2]),F(j[3])}function He(B){i.push(c[B*3+0]),i.push(c[B*3+1]),i.push(c[B*3+2])}function F(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nu[i.type]().fromJSON(i)),new s(n,e.options)}},Ex={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new le(r,o),new le(a,c),new le(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new le(o,1-c),new le(l,1-u),new le(f,1-m),new le(x,1-p)]:[new le(a,1-c),new le(h,1-u),new le(d,1-m),new le(g,1-p)]}};function Rx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var va=class s extends at{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=lt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new le,d=new U,m=new U,x=new U,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=t;M++){let _=n+M*h*i,y=Math.sin(_),S=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*S,o.push(u.x,u.y,u.z),f.x=M/t,f.y=T/(e.length-1),a.push(f.x,f.y);let A=c[3*T+0]*y,w=c[3*T+1],v=c[3*T+0]*S;l.push(A,w,v)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let y=_+M*e.length,S=y,T=y+e.length,A=y+e.length+1,w=y+1;r.push(S,T,w),r.push(A,w,T)}this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(a,2)),this.setAttribute("normal",new Ue(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ya=class s extends Kc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tt=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-M,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,y=M+l*(p+1),S=M+1+l*(p+1),T=M+1+l*p;d.push(_,y,T),d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let T=S/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=h[p][M+1],y=h[p][M],S=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(_,y,T),(p!==n-1||c<Math.PI)&&d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qe=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ro=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Px(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Tm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Du:r=e,a=2*t-n;break;case Fu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Du:o=e,c=2*n-t;break;case Fu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[l+S]+_*o[c+S]+y*o[u+S];return r}},il=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},sl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bc(t,this.TimeBufferType),this.values=Bc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bc(e.times,Array),values:Bc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Cx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Os;var ji=class extends Vn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=zs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};_a.prototype.ValueTypeName="color";var yi=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="number";var rl=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Rt.slerpFlat(r,0,o,l-a,o,l,c);return r}},_i=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Vn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};Mi.prototype.ValueTypeName="vector";var Ma=class{constructor(e="",t=-1,n=[],i=am){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Px(c);c=Rp(c,1,h),l=Rp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new yi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Tm(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new yi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Mi,d+".position",f,"pos",i),n(_i,d+".quaternion",f,"rot",i),n(Mi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ix(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return _a;case"quaternion":return _i;case"bool":case"boolean":return ji;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ix(s.type);if(s.times===void 0){let t=[],n=[];Tm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var xi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ol=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nh=new ol,ui=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},Ki=class extends ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,A=h.length;T<A;T++){let w=h[T];w.onProgress&&w.onProgress(S)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{xi.add(`file:${e}`,l);let h=zi[e];delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,al=class extends ui{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Xr("img");function c(){h(),t&&t(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),xi.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var wa=class extends ui{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new mn,a=new Ki(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ei,o.wrapT=l.wrapT!==void 0?l.wrapT:ei,o.magFilter=l.magFilter!==void 0?l.magFilter:ot,o.minFilter=l.minFilter!==void 0?l.minFilter:ot,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ut),l.mipmapCount===1&&(o.minFilter=ot),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},js=class extends ui{constructor(e){super(e)}load(e,t,n,i){let r=new an,o=new al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ys=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ru=new Ae,Cp=new U,Pp=new U,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pp),t.updateMatrixWorld(),Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hu=class extends Ta{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ks=class extends Ys{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ip=new Ae,Go=new U,Cu=new U,Gu=class extends Ta{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),n.position.copy(Go),Cu.copy(n.position),Cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cu),n.updateMatrixWorld(),i.makeTranslation(-Go.x,-Go.y,-Go.z),Ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ip,n.coordinateSystem,n.reversedDepth)}},Zs=class extends Ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zi=class extends ea{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wu=class extends Ta{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$s=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pu=new WeakMap,Aa=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Pu.has(o)===!0)i&&i(Pu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Pu.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pf="\\[\\]\\.:\\/",Dx=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",Fx="[^"+pf.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",mf),Ux=/(WCOD+)?/.source.replace("WCOD",Fx),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),Ox=new RegExp("^"+kx+Ux+Nx+zx+"$"),Bx=["material","materials","bones","map"],Xu=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(e){let t=Ox.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Xu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G3=new Float32Array(1);var Ea=class extends vs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function gf(s,e,t,n){let i=Vx(n);switch(t){case nf:return s*e;case ni:return s*e/i.components*i.byteLength;case wl:return s*e/i.components*i.byteLength;case rf:return s*e*2/i.components*i.byteLength;case Sl:return s*e*2/i.components*i.byteLength;case sf:return s*e*3/i.components*i.byteLength;case Kn:return s*e*4/i.components*i.byteLength;case Tl:return s*e*4/i.components*i.byteLength;case Ca:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jl:case Yl:case Kl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vx(s){switch(s){case bn:case $u:return{byteLength:1,components:1};case co:case Qu:case nn:return{byteLength:2,components:1};case _l:case Ml:return{byteLength:2,components:4};case Si:case yl:case Sn:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Km(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gx(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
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
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ib=`#ifdef USE_IRIDESCENCE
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
#endif`,sb=`#ifdef USE_BUMPMAP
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
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,db=`#define PI 3.141592653589793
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
} // validated`,pb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mb=`vec3 transformedNormal = objectNormal;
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
#endif`,gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",_b=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ab=`#ifdef USE_ENVMAP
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
#endif`,Eb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ib=`#ifdef USE_GRADIENTMAP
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
}`,Lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kb=`uniform bool receiveShadow;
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
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vb=`PhysicalMaterial material;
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
#endif`,Hb=`struct PhysicalMaterial {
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
}`,Gb=`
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
#endif`,Wb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qb=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`#ifdef USE_MORPHTARGETS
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
#endif`,ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rv=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wv=`uniform sampler2D t2D;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,Jv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,ly=`#define NORMAL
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
}`,hy=`#define NORMAL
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
}`,uy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Wx,alphahash_pars_fragment:Xx,alphamap_fragment:qx,alphamap_pars_fragment:jx,alphatest_fragment:Yx,alphatest_pars_fragment:Kx,aomap_fragment:Zx,aomap_pars_fragment:Jx,batching_pars_vertex:$x,batching_vertex:Qx,begin_vertex:eb,beginnormal_vertex:tb,bsdfs:nb,iridescence_fragment:ib,bumpmap_pars_fragment:sb,clipping_planes_fragment:rb,clipping_planes_pars_fragment:ob,clipping_planes_pars_vertex:ab,clipping_planes_vertex:cb,color_fragment:lb,color_pars_fragment:hb,color_pars_vertex:ub,color_vertex:fb,common:db,cube_uv_reflection_fragment:pb,defaultnormal_vertex:mb,displacementmap_pars_vertex:gb,displacementmap_vertex:xb,emissivemap_fragment:bb,emissivemap_pars_fragment:vb,colorspace_fragment:yb,colorspace_pars_fragment:_b,envmap_fragment:Mb,envmap_common_pars_fragment:wb,envmap_pars_fragment:Sb,envmap_pars_vertex:Tb,envmap_physical_pars_fragment:Ub,envmap_vertex:Ab,fog_vertex:Eb,fog_pars_vertex:Rb,fog_fragment:Cb,fog_pars_fragment:Pb,gradientmap_pars_fragment:Ib,lightmap_pars_fragment:Lb,lights_lambert_fragment:Db,lights_lambert_pars_fragment:Fb,lights_pars_begin:kb,lights_toon_fragment:Nb,lights_toon_pars_fragment:zb,lights_phong_fragment:Ob,lights_phong_pars_fragment:Bb,lights_physical_fragment:Vb,lights_physical_pars_fragment:Hb,lights_fragment_begin:Gb,lights_fragment_maps:Wb,lights_fragment_end:Xb,logdepthbuf_fragment:qb,logdepthbuf_pars_fragment:jb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:Kb,map_fragment:Zb,map_pars_fragment:Jb,map_particle_fragment:$b,map_particle_pars_fragment:Qb,metalnessmap_fragment:ev,metalnessmap_pars_fragment:tv,morphinstance_vertex:nv,morphcolor_vertex:iv,morphnormal_vertex:sv,morphtarget_pars_vertex:rv,morphtarget_vertex:ov,normal_fragment_begin:av,normal_fragment_maps:cv,normal_pars_fragment:lv,normal_pars_vertex:hv,normal_vertex:uv,normalmap_pars_fragment:fv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:pv,clearcoat_pars_fragment:mv,iridescence_pars_fragment:gv,opaque_fragment:xv,packing:bv,premultiplied_alpha_fragment:vv,project_vertex:yv,dithering_fragment:_v,dithering_pars_fragment:Mv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Av,shadowmap_vertex:Ev,shadowmask_pars_fragment:Rv,skinbase_vertex:Cv,skinning_pars_vertex:Pv,skinning_vertex:Iv,skinnormal_vertex:Lv,specularmap_fragment:Dv,specularmap_pars_fragment:Fv,tonemapping_fragment:kv,tonemapping_pars_fragment:Uv,transmission_fragment:Nv,transmission_pars_fragment:zv,uv_pars_fragment:Ov,uv_pars_vertex:Bv,uv_vertex:Vv,worldpos_vertex:Hv,background_vert:Gv,background_frag:Wv,backgroundCube_vert:Xv,backgroundCube_frag:qv,cube_vert:jv,cube_frag:Yv,depth_vert:Kv,depth_frag:Zv,distanceRGBA_vert:Jv,distanceRGBA_frag:$v,equirect_vert:Qv,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:oy,meshmatcap_vert:ay,meshmatcap_frag:cy,meshnormal_vert:ly,meshnormal_frag:hy,meshphong_vert:uy,meshphong_frag:fy,meshphysical_vert:dy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:by,shadow_vert:vy,shadow_frag:yy,sprite_vert:_y,sprite_frag:My},Pe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ti={basic:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new me(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Tn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Tn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Tn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new me(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Tn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Tn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Tn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Tn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Tn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Tn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Tn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Tn([Pe.lights,Pe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ti.physical={uniforms:Tn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ih={r:0,b:0,g:0},ir=new Ln,wy=new Ae;function Sy(s,e,t,n,i,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,S=m(_);S===null?p(a,c):S&&S.isColor&&(p(S,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===Ra)?(h===void 0&&(h=new We(new en(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:nr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ir.copy(y.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(ir)),h.material.toneMapped=xt.getTransfer(S.colorSpace)!==Et,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new We(new Tt(2,2),new dt({name:"BackgroundMaterial",uniforms:nr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ih,ff(s)),n.buffers.color.setClear(ih.r,ih.g,ih.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:M}}function Ty(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,E,R,C,I){let P=!1,L=u(C,R,E);r!==L&&(r=L,l(r.object)),P=d(b,C,R,I),P&&m(b,C,R,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,y(b,E,R,C),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,E,R){let C=R.wireframe===!0,I=n[b.id];I===void 0&&(I={},n[b.id]=I);let P=I[E.id];P===void 0&&(P={},I[E.id]=P);let L=P[C];return L===void 0&&(L=f(c()),P[C]=L),L}function f(b){let E=[],R=[],C=[];for(let I=0;I<t;I++)E[I]=0,R[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:b,attributes:{},index:null}}function d(b,E,R,C){let I=r.attributes,P=E.attributes,L=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let $=I[z],oe=P[z];if(oe===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function m(b,E,R,C){let I={},P=E.attributes,L=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let $=P[z];$===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),I[z]=oe,L++}r.attributes=I,r.attributesNum=L,r.index=C}function x(){let b=r.newAttributes;for(let E=0,R=b.length;E<R;E++)b[E]=0}function g(b){p(b,0)}function p(b,E){let R=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;R[b]=1,C[b]===0&&(s.enableVertexAttribArray(b),C[b]=1),I[b]!==E&&(s.vertexAttribDivisor(b,E),I[b]=E)}function M(){let b=r.newAttributes,E=r.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==b[R]&&(s.disableVertexAttribArray(R),E[R]=0)}function _(b,E,R,C,I,P,L){L===!0?s.vertexAttribIPointer(b,E,R,I,P):s.vertexAttribPointer(b,E,R,C,I,P)}function y(b,E,R,C){x();let I=C.attributes,P=R.getAttributes(),L=E.defaultAttributeValues;for(let O in P){let z=P[O];if(z.location>=0){let ee=I[O];if(ee===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let $=ee.normalized,oe=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let ce=ue.buffer,xe=ue.type,Re=ue.bytesPerElement,Q=xe===s.INT||xe===s.UNSIGNED_INT||ee.gpuType===yl;if(ee.isInterleavedBufferAttribute){let ae=ee.data,se=ae.stride,ye=ee.offset;if(ae.isInstancedInterleavedBuffer){for(let Se=0;Se<z.locationSize;Se++)p(z.location+Se,ae.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<z.locationSize;Se++)g(z.location+Se);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let Se=0;Se<z.locationSize;Se++)_(z.location+Se,oe/z.locationSize,xe,$,se*Re,(ye+oe/z.locationSize*Se)*Re,Q)}else{if(ee.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)p(z.location+ae,ee.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let ae=0;ae<z.locationSize;ae++)_(z.location+ae,oe/z.locationSize,xe,$,oe*Re,oe/z.locationSize*ae*Re,Q)}}else if(L!==void 0){let $=L[O];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(z.location,$);break;case 3:s.vertexAttrib3fv(z.location,$);break;case 4:s.vertexAttrib4fv(z.location,$);break;default:s.vertexAttrib1fv(z.location,$)}}}}M()}function S(){w();for(let b in n){let E=n[b];for(let R in E){let C=E[R];for(let I in C)h(C[I].object),delete C[I];delete E[R]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let R in E){let C=E[R];for(let I in C)h(C[I].object),delete C[I];delete E[R]}delete n[b.id]}function A(b){for(let E in n){let R=n[E];if(R[b.id]===void 0)continue;let C=R[b.id];for(let I in C)h(C[I].object),delete C[I];delete R[b.id]}}function w(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ay(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ey(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Kn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!w)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function Ry(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Qn,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,_=M*4,y=p.clippingState||null;c.value=y,y=h(m,f,_,d);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Cy(s){let e=new WeakMap;function t(o,a){return a===oo?o.mapping=Qs:a===bl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kr(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var po=4,Am=[.125,.215,.35,.446,.526,.582],or=20,xf=new Zi,Em=new me,bf=null,vf=0,yf=0,_f=!1,rr=(1+Math.sqrt(5))/2,fo=1/rr,Rm=[new U(-rr,fo,0),new U(rr,fo,0),new U(-fo,0,rr),new U(fo,0,rr),new U(0,rr,-fo),new U(0,rr,fo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Py=new U,oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Py}=r;bf=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),_f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bf,vf,yf),this._renderer.xr.enabled=_f,e.scissorTest=!1,sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bf=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),_f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ot,minFilter:ot,generateMipmaps:!1,type:nn,format:Kn,colorSpace:on,depthBuffer:!1},i=Cm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iy(r)),this._blurMaterial=Ly(r,e,t)}return i}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,xf)}_sceneToCubeUV(e,t,n,i,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Em),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new ut({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new We(new en,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Em),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;sh(i,y*S,_>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qs||e.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rm[(i-r-1)%Rm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let p=[],M=0;for(let A=0;A<or;++A){let w=A/x,v=Math.exp(-w*w/2);p.push(v),A===0?M+=v:A<g&&(M+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[i],S=3*y*(i>_-po?i-_+po:0),T=4*(this._cubeSize-y);sh(t,S,T,3*y,2*y),c.setRenderTarget(t),c.render(u,xf)}};function Iy(s){let e=[],t=[],n=[],i=s,r=s-po+1+Am.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-po?c=Am[o-s+po-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,w=T>2?0:-1,v=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];M.set(v,x*m*T),_.set(f,g*m*T);let b=[T,T,T,T,T,T];y.set(b,p*m*T)}let S=new at;S.setAttribute("position",new kt(M,x)),S.setAttribute("uv",new kt(_,g)),S.setAttribute("faceIndex",new kt(y,p)),e.push(S),i>po&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cm(s,e,t){let n=new Xt(s,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ly(s,e,t){let n=new Float32Array(or),i=new U(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:If(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Pm(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Im(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function Dy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oo||c===bl,h=c===Qs||c===er;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new oh(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new oh(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ky(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,y=M.length;_<y;_+=3){let S=M[_+0],T=M[_+1],A=M[_+2];f.push(S,T,T,A,A,S)}}else if(m!==void 0){let M=m.array;x=m.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let S=_+0,T=_+1,A=_+2;f.push(S,T,T,A,A,S)}}else return;let g=new(uf(f)?Qo:Wi)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Uy(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ny(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zy(s,e,t){let n=new WeakMap,i=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*S*4*u),A=new Jo(T,y,S,u);A.type=Sn,A.needsUpdate=!0;let w=_*4;for(let b=0;b<u;b++){let E=g[b],R=p[b],C=M[b],I=y*S*4*b;for(let P=0;P<E.count;P++){let L=P*w;d===!0&&(i.fromBufferAttribute(E,P),T[I+L+0]=i.x,T[I+L+1]=i.y,T[I+L+2]=i.z,T[I+L+3]=0),m===!0&&(i.fromBufferAttribute(R,P),T[I+L+4]=i.x,T[I+L+5]=i.y,T[I+L+6]=i.z,T[I+L+7]=0),x===!0&&(i.fromBufferAttribute(C,P),T[I+L+8]=i.x,T[I+L+9]=i.y,T[I+L+10]=i.z,T[I+L+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new le(y,S)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Oy(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zm=new an,Lm=new Ws(1,1),Jm=new Jo,$m=new hi,Qm=new ta,Dm=[],Fm=[],km=new Float32Array(16),Um=new Float32Array(9),Nm=new Float32Array(4);function go(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Dm[i];if(r===void 0&&(r=new Float32Array(i),Dm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ch(s,e){let t=Fm[e];t===void 0&&(t=new Int32Array(e),Fm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function By(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function Wy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Nm.set(n),s.uniformMatrix2fv(this.addr,!1,Nm),ln(t,n)}}function Xy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Um.set(n),s.uniformMatrix3fv(this.addr,!1,Um),ln(t,n)}}function qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;km.set(n),s.uniformMatrix4fv(this.addr,!1,km),ln(t,n)}}function jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function Jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function e2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function t2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lm.compareFunction=cf,r=Lm):r=Zm,t.setTexture2D(e||r,i)}function n2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$m,i)}function i2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qm,i)}function s2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jm,i)}function r2(s){switch(s){case 5126:return By;case 35664:return Vy;case 35665:return Hy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return jy;case 35667:case 35671:return Yy;case 35668:case 35672:return Ky;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return $y;case 36295:return Qy;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function o2(s,e){s.uniform1fv(this.addr,e)}function a2(s,e){let t=go(e,this.size,2);s.uniform2fv(this.addr,t)}function c2(s,e){let t=go(e,this.size,3);s.uniform3fv(this.addr,t)}function l2(s,e){let t=go(e,this.size,4);s.uniform4fv(this.addr,t)}function h2(s,e){let t=go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function u2(s,e){let t=go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function f2(s,e){let t=go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function d2(s,e){s.uniform1iv(this.addr,e)}function p2(s,e){s.uniform2iv(this.addr,e)}function m2(s,e){s.uniform3iv(this.addr,e)}function g2(s,e){s.uniform4iv(this.addr,e)}function x2(s,e){s.uniform1uiv(this.addr,e)}function b2(s,e){s.uniform2uiv(this.addr,e)}function v2(s,e){s.uniform3uiv(this.addr,e)}function y2(s,e){s.uniform4uiv(this.addr,e)}function _2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Zm,r[o])}function M2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$m,r[o])}function w2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Qm,r[o])}function S2(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Jm,r[o])}function T2(s){switch(s){case 5126:return o2;case 35664:return a2;case 35665:return c2;case 35666:return l2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return x2;case 36294:return b2;case 36295:return v2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return S2}}var wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r2(t.type)}},Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T2(t.type)}},Tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function zm(s,e){s.seq.push(e),s.map[e.id]=e}function A2(s,e,t){let n=s.name,i=n.length;for(Mf.lastIndex=0;;){let r=Mf.exec(n),o=Mf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){zm(t,l===void 0?new wf(a,s,e):new Sf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Tf(a),zm(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);A2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Om(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var E2=37297,R2=0;function C2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bm=new st;function P2(s){xt._getMatrix(Bm,xt.workingColorSpace,s);let e=`mat3( ${Bm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case Ko:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+C2(s.getShaderSource(e),a)}else return r}function I2(s,e){let t=P2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L2(s,e){let t;switch(e){case em:t="Linear";break;case tm:t="Reinhard";break;case nm:t="Cineon";break;case xl:t="ACESFilmic";break;case sm:t="AgX";break;case rm:t="Neutral";break;case im:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new U;function D2(){xt.getLuminanceCoefficients(rh);let s=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function k2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fa(s){return s!==""}function Hm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(s){return s.replace(N2,O2)}var z2=new Map;function O2(s,e){let t=ct[e];if(t===void 0){let n=z2.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Af(t)}var B2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(s){return s.replace(B2,V2)}function V2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function H2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function G2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function X2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zu:e="ENVMAP_BLENDING_MULTIPLY";break;case $p:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function q2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=H2(t),l=G2(t),h=W2(t),u=X2(t),f=q2(t),d=F2(t),m=k2(r),x=i.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Qi?L2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,I2("linearToOutputTexel",t.outputColorSpace),D2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Af(o),o=Hm(o,t),o=Gm(o,t),a=Af(a),a=Hm(a,t),a=Gm(a,t),o=Wm(o),a=Wm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+g+o,y=M+p+a,S=Om(i,i.VERTEX_SHADER,_),T=Om(i,i.FRAGMENT_SHADER,y);i.attachShader(x,S),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(E){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(T)||"",P=R.trim(),L=C.trim(),O=I.trim(),z=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,T);else{let $=Vm(i,S,"vertex"),oe=Vm(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+$+`
`+oe)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||O==="")&&(ee=!1);ee&&(E.diagnostics={runnable:z,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:O,prefix:p}})}i.deleteShader(S),i.deleteShader(T),w=new mo(i,x),v=U2(i,x)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,E2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Y2=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rf(e),t.set(e,n)),n}},Rf=class{constructor(e){this.id=Y2++,this.code=e,this.usedTimes=0}};function K2(s,e,t,n,i,r,o){let a=new $o,c=new Ef,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,E,R,C){let I=R.fog,P=C.geometry,L=v.isMeshStandardMaterial?R.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||L),z=O&&O.mapping===Ra?O.image.height:null,ee=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=$!==void 0?$.length:0,ue=0;P.morphAttributes.position!==void 0&&(ue=1),P.morphAttributes.normal!==void 0&&(ue=2),P.morphAttributes.color!==void 0&&(ue=3);let ce,xe,Re,Q;if(ee){let pt=Ti[ee];ce=pt.vertexShader,xe=pt.fragmentShader}else ce=v.vertexShader,xe=v.fragmentShader,c.update(v),Re=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let ae=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),ye=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,De=!!v.map,He=!!v.matcap,F=!!O,B=!!v.aoMap,H=!!v.lightMap,V=!!v.bumpMap,X=!!v.normalMap,K=!!v.displacementMap,j=!!v.emissiveMap,te=!!v.metalnessMap,fe=!!v.roughnessMap,pe=v.anisotropy>0,N=v.clearcoat>0,D=v.dispersion>0,W=v.iridescence>0,J=v.sheen>0,Z=v.transmission>0,ne=pe&&!!v.anisotropyMap,Fe=N&&!!v.clearcoatMap,de=N&&!!v.clearcoatNormalMap,Ie=N&&!!v.clearcoatRoughnessMap,Ne=W&&!!v.iridescenceMap,ve=W&&!!v.iridescenceThicknessMap,we=J&&!!v.sheenColorMap,je=J&&!!v.sheenRoughnessMap,ze=!!v.specularMap,Ee=!!v.specularColorMap,et=!!v.specularIntensityMap,G=Z&&!!v.transmissionMap,ge=Z&&!!v.thicknessMap,Te=!!v.gradientMap,ke=!!v.alphaMap,_e=v.alphaTest>0,he=!!v.alphaHash,Ge=!!v.extensions,Ye=Qi;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let yt={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:xe,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:ye,instancingColor:ye&&C.instanceColor!==null,instancingMorph:ye&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:on,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:He,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:z,aoMap:B,lightMap:H,bumpMap:V,normalMap:X,displacementMap:f&&K,emissiveMap:j,normalMapObjectSpace:X&&v.normalMapType===lm,normalMapTangentSpace:X&&v.normalMapType===af,metalnessMap:te,roughnessMap:fe,anisotropy:pe,anisotropyMap:ne,clearcoat:N,clearcoatMap:Fe,clearcoatNormalMap:de,clearcoatRoughnessMap:Ie,dispersion:D,iridescence:W,iridescenceMap:Ne,iridescenceThicknessMap:ve,sheen:J,sheenColorMap:we,sheenRoughnessMap:je,specularMap:ze,specularColorMap:Ee,specularIntensityMap:et,transmission:Z,transmissionMap:G,thicknessMap:ge,gradientMap:Te,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:ke,alphaTest:_e,alphaHash:he,combine:v.combine,mapUv:De&&x(v.map.channel),aoMapUv:B&&x(v.aoMap.channel),lightMapUv:H&&x(v.lightMap.channel),bumpMapUv:V&&x(v.bumpMap.channel),normalMapUv:X&&x(v.normalMap.channel),displacementMapUv:K&&x(v.displacementMap.channel),emissiveMapUv:j&&x(v.emissiveMap.channel),metalnessMapUv:te&&x(v.metalnessMap.channel),roughnessMapUv:fe&&x(v.roughnessMap.channel),anisotropyMapUv:ne&&x(v.anisotropyMap.channel),clearcoatMapUv:Fe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(v.sheenRoughnessMap.channel),specularMapUv:ze&&x(v.specularMap.channel),specularColorMapUv:Ee&&x(v.specularColorMap.channel),specularIntensityMapUv:et&&x(v.specularIntensityMap.channel),transmissionMapUv:G&&x(v.transmissionMap.channel),thicknessMapUv:ge&&x(v.thicknessMap.channel),alphaMapUv:ke&&x(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(X||pe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(De||ke),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:C.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:j&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bt,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ge&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&v.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(M(b,v),_(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function M(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let b=m[v.type],E;if(b){let R=Ti[b];E=th.clone(R.uniforms)}else E=v.uniforms;return E}function S(v,b){let E;for(let R=0,C=h.length;R<C;R++){let I=h[R];if(I.cacheKey===b){E=I,++E.usedTimes;break}}return E===void 0&&(E=new j2(s,b,v,r),h.push(E)),E}function T(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function A(v){c.remove(v)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:w}}function Z2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function J2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||J2),n.length>1&&n.sort(f||qm),i.length>1&&i.sort(f||qm)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function $2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new jm,s.set(n,[o])):i>=r.length?(o=new jm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Q2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new me};break;case"SpotLight":t={position:new U,direction:new U,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function e_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var t_=0;function n_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function i_(s){let e=new Q2,t=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Ae,o=new Ae;function a(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,_=0,y=0,S=0,T=0,A=0;l.sort(n_);for(let v=0,b=l.length;v<b;v++){let E=l[v],R=E.color,C=E.intensity,I=E.distance,P=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*C,u+=R.g*C,f+=R.b*C;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],C);A++}else if(E.isDirectionalLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=L,d++}else if(E.isSpotLight){let L=e.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=I,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[x]=L;let O=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=P,y++}x++}else if(E.isRectAreaLight){let L=e.get(E);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=L,g++}else if(E.isPointLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=L,m++}else if(E.isHemisphereLight){let L=e.get(E);L.skyColor.copy(E.color).multiplyScalar(C),L.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=L,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==_||w.numSpotShadows!==y||w.numSpotMaps!==S||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=_,w.numSpotShadows=y,w.numSpotMaps=S,w.numLightProbes=A,n.version=t_++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ym(s){let e=new i_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ym(s),e.set(i,[a])):r>=o.length?(a=new Ym(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`;function a_(s,e,t){let n=new Qr,i=new le,r=new le,o=new Ve,a=new ro({depthPacking:eh}),c=new tl,l={},h=t.maxTextureSize,u={[jn]:tn,[tn]:jn,[bt]:bt},f=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let p=this.type;this.render=function(T,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=s.getRenderTarget(),b=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),R=s.state;R.setBlending($i),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==wi&&this.type===wi,I=p===wi&&this.type!==wi;for(let P=0,L=T.length;P<L;P++){let O=T[P],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ee=z.getFrameExtents();if(i.multiply(ee),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,z.mapSize.y=r.y)),z.map===null||C===!0||I===!0){let oe=this.type!==wi?{minFilter:$t,magFilter:$t}:{};z.map!==null&&z.map.dispose(),z.map=new Xt(i.x,i.y,oe),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let $=z.getViewportCount();for(let oe=0;oe<$;oe++){let ue=z.getViewport(oe);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(o),z.updateMatrices(O,oe),n=z.getFrustum(),y(A,w,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===wi&&M(z,w),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(v,b,E)};function M(T,A){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xt(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,w,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,w,d,x,null)}function _(T,A,w,v){let b=null,E=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=w.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=b.uuid,C=A.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let P=I[C];P===void 0&&(P=b.clone(),I[C]=P,A.addEventListener("dispose",S)),b=P}if(b.visible=A.visible,b.wireframe=A.wireframe,v===wi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=s.properties.get(b);R.light=w}return b}function y(T,A,w,v,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let C=e.update(T),I=T.material;if(Array.isArray(I)){let P=C.groups;for(let L=0,O=P.length;L<O;L++){let z=P[L],ee=I[z.materialIndex];if(ee&&ee.visible){let $=_(T,ee,v,b);T.onBeforeShadow(s,T,A,w,C,$,z),s.renderBufferDirect(w,null,C,$,T,z),T.onAfterShadow(s,T,A,w,C,$,z)}}}else if(I.visible){let P=_(T,I,v,b);T.onBeforeShadow(s,T,A,w,C,P,null),s.renderBufferDirect(w,null,C,P,T,null),T.onAfterShadow(s,T,A,w,C,P,null)}}let R=T.children;for(let C=0,I=R.length;C<I;C++)y(R[C],A,w,v,b)}function S(T){T.target.removeEventListener("dispose",S);for(let w in l){let v=l[w],b=T.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var c_={[hl]:ul,[fl]:ml,[dl]:gl,[Ns]:pl,[ul]:hl,[ml]:fl,[gl]:dl,[pl]:Ns};function l_(s,e){function t(){let G=!1,ge=new Ve,Te=null,ke=new Ve(0,0,0,0);return{setMask:function(_e){Te!==_e&&!G&&(s.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){G=_e},setClear:function(_e,he,Ge,Ye,yt){yt===!0&&(_e*=Ye,he*=Ye,Ge*=Ye),ge.set(_e,he,Ge,Ye),ke.equals(ge)===!1&&(s.clearColor(_e,he,Ge,Ye),ke.copy(ge))},reset:function(){G=!1,Te=null,ke.set(-1,0,0,0)}}}function n(){let G=!1,ge=!1,Te=null,ke=null,_e=null;return{setReversed:function(he){if(ge!==he){let Ge=e.get("EXT_clip_control");he?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ge=he;let Ye=_e;_e=null,this.setClear(Ye)}},getReversed:function(){return ge},setTest:function(he){he?ae(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(he){Te!==he&&!G&&(s.depthMask(he),Te=he)},setFunc:function(he){if(ge&&(he=c_[he]),ke!==he){switch(he){case hl:s.depthFunc(s.NEVER);break;case ul:s.depthFunc(s.ALWAYS);break;case fl:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case dl:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ke=he}},setLocked:function(he){G=he},setClear:function(he){_e!==he&&(ge&&(he=1-he),s.clearDepth(he),_e=he)},reset:function(){G=!1,Te=null,ke=null,_e=null,ge=!1}}}function i(){let G=!1,ge=null,Te=null,ke=null,_e=null,he=null,Ge=null,Ye=null,yt=null;return{setTest:function(pt){G||(pt?ae(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(pt){ge!==pt&&!G&&(s.stencilMask(pt),ge=pt)},setFunc:function(pt,zn,Rn){(Te!==pt||ke!==zn||_e!==Rn)&&(s.stencilFunc(pt,zn,Rn),Te=pt,ke=zn,_e=Rn)},setOp:function(pt,zn,Rn){(he!==pt||Ge!==zn||Ye!==Rn)&&(s.stencilOp(pt,zn,Rn),he=pt,Ge=zn,Ye=Rn)},setLocked:function(pt){G=pt},setClear:function(pt){yt!==pt&&(s.clearStencil(pt),yt=pt)},reset:function(){G=!1,ge=null,Te=null,ke=null,_e=null,he=null,Ge=null,Ye=null,yt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,y=null,S=null,T=null,A=new me(0,0,0),w=0,v=!1,b=null,E=null,R=null,C=null,I=null,P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=O>=2);let ee=null,$={},oe=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),ce=new Ve().fromArray(oe),xe=new Ve().fromArray(ue);function Re(G,ge,Te,ke){let _e=new Uint8Array(4),he=s.createTexture();s.bindTexture(G,he),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Te;Ge++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ge+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return he}let Q={};Q[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Ns),V(!1),X(qu),ae(s.CULL_FACE),B($i);function ae(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function se(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function ye(G,ge){return u[G]!==ge?(s.bindFramebuffer(G,ge),u[G]=ge,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Se(G,ge){let Te=d,ke=!1;if(G){Te=f.get(ge),Te===void 0&&(Te=[],f.set(ge,Te));let _e=G.textures;if(Te.length!==_e.length||Te[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ge=_e.length;he<Ge;he++)Te[he]=s.COLOR_ATTACHMENT0+he;Te.length=_e.length,ke=!0}}else Te[0]!==s.BACK&&(Te[0]=s.BACK,ke=!0);ke&&s.drawBuffers(Te)}function De(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let He={[xs]:s.FUNC_ADD,[kp]:s.FUNC_SUBTRACT,[Up]:s.FUNC_REVERSE_SUBTRACT};He[Np]=s.MIN,He[zp]=s.MAX;let F={[Op]:s.ZERO,[Bp]:s.ONE,[Vp]:s.SRC_COLOR,[Hc]:s.SRC_ALPHA,[jp]:s.SRC_ALPHA_SATURATE,[Xp]:s.DST_COLOR,[Gp]:s.DST_ALPHA,[Hp]:s.ONE_MINUS_SRC_COLOR,[Gc]:s.ONE_MINUS_SRC_ALPHA,[qp]:s.ONE_MINUS_DST_COLOR,[Wp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Kp]:s.ONE_MINUS_CONSTANT_COLOR,[Zp]:s.CONSTANT_ALPHA,[Jp]:s.ONE_MINUS_CONSTANT_ALPHA};function B(G,ge,Te,ke,_e,he,Ge,Ye,yt,pt){if(G===$i){x===!0&&(se(s.BLEND),x=!1);return}if(x===!1&&(ae(s.BLEND),x=!0),G!==Fp){if(G!==g||pt!==v){if((p!==xs||y!==xs)&&(s.blendEquation(s.FUNC_ADD),p=xs,y=xs),pt)switch(G){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.ONE,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ku:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,_=null,S=null,T=null,A.set(0,0,0),w=0,g=G,v=pt}return}_e=_e||ge,he=he||Te,Ge=Ge||ke,(ge!==p||_e!==y)&&(s.blendEquationSeparate(He[ge],He[_e]),p=ge,y=_e),(Te!==M||ke!==_||he!==S||Ge!==T)&&(s.blendFuncSeparate(F[Te],F[ke],F[he],F[Ge]),M=Te,_=ke,S=he,T=Ge),(Ye.equals(A)===!1||yt!==w)&&(s.blendColor(Ye.r,Ye.g,Ye.b,yt),A.copy(Ye),w=yt),g=G,v=!1}function H(G,ge){G.side===bt?se(s.CULL_FACE):ae(s.CULL_FACE);let Te=G.side===tn;ge&&(Te=!Te),V(Te),G.blending===Hi&&G.transparent===!1?B($i):B(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ke=G.stencilWrite;a.setTest(ke),ke&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),j(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(G){b!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),b=G)}function X(G){G!==Lp?(ae(s.CULL_FACE),G!==E&&(G===qu?s.cullFace(s.BACK):G===Dp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),E=G}function K(G){G!==R&&(L&&s.lineWidth(G),R=G)}function j(G,ge,Te){G?(ae(s.POLYGON_OFFSET_FILL),(C!==ge||I!==Te)&&(s.polygonOffset(ge,Te),C=ge,I=Te)):se(s.POLYGON_OFFSET_FILL)}function te(G){G?ae(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function fe(G){G===void 0&&(G=s.TEXTURE0+P-1),ee!==G&&(s.activeTexture(G),ee=G)}function pe(G,ge,Te){Te===void 0&&(ee===null?Te=s.TEXTURE0+P-1:Te=ee);let ke=$[Te];ke===void 0&&(ke={type:void 0,texture:void 0},$[Te]=ke),(ke.type!==G||ke.texture!==ge)&&(ee!==Te&&(s.activeTexture(Te),ee=Te),s.bindTexture(G,ge||Q[G]),ke.type=G,ke.texture=ge)}function N(){let G=$[ee];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function D(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(G){ce.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),ce.copy(G))}function je(G){xe.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),xe.copy(G))}function ze(G,ge){let Te=l.get(ge);Te===void 0&&(Te=new WeakMap,l.set(ge,Te));let ke=Te.get(G);ke===void 0&&(ke=s.getUniformBlockIndex(ge,G.name),Te.set(G,ke))}function Ee(G,ge){let ke=l.get(ge).get(G);c.get(ge)!==ke&&(s.uniformBlockBinding(ge,ke,G.__bindingPointIndex),c.set(ge,ke))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,$={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,y=null,S=null,T=null,A=new me(0,0,0),w=0,v=!1,b=null,E=null,R=null,C=null,I=null,ce.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:se,bindFramebuffer:ye,drawBuffers:Se,useProgram:De,setBlending:B,setMaterial:H,setFlipSided:V,setCullFace:X,setLineWidth:K,setPolygonOffset:j,setScissorTest:te,activeTexture:fe,bindTexture:pe,unbindTexture:N,compressedTexImage2D:D,compressedTexImage3D:W,texImage2D:Ne,texImage3D:ve,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:de,texStorage3D:Ie,texSubImage2D:J,texSubImage3D:Z,compressedTexSubImage2D:ne,compressedTexSubImage3D:Fe,scissor:we,viewport:je,reset:et}}function h_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,D){return d?new OffscreenCanvas(N,D):Xr("canvas")}function x(N,D,W){let J=1,Z=pe(N);if((Z.width>W||Z.height>W)&&(J=W/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(J*Z.width),Fe=Math.floor(J*Z.height);u===void 0&&(u=m(ne,Fe));let de=D?m(ne,Fe):u;return de.width=ne,de.height=Fe,de.getContext("2d").drawImage(N,0,0,ne,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ne+"x"+Fe+")."),de}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,D,W,J,Z=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=D;if(D===s.RED&&(W===s.FLOAT&&(ne=s.R32F),W===s.HALF_FLOAT&&(ne=s.R16F),W===s.UNSIGNED_BYTE&&(ne=s.R8)),D===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ne=s.R8UI),W===s.UNSIGNED_SHORT&&(ne=s.R16UI),W===s.UNSIGNED_INT&&(ne=s.R32UI),W===s.BYTE&&(ne=s.R8I),W===s.SHORT&&(ne=s.R16I),W===s.INT&&(ne=s.R32I)),D===s.RG&&(W===s.FLOAT&&(ne=s.RG32F),W===s.HALF_FLOAT&&(ne=s.RG16F),W===s.UNSIGNED_BYTE&&(ne=s.RG8)),D===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ne=s.RG8UI),W===s.UNSIGNED_SHORT&&(ne=s.RG16UI),W===s.UNSIGNED_INT&&(ne=s.RG32UI),W===s.BYTE&&(ne=s.RG8I),W===s.SHORT&&(ne=s.RG16I),W===s.INT&&(ne=s.RG32I)),D===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),W===s.UNSIGNED_INT&&(ne=s.RGB32UI),W===s.BYTE&&(ne=s.RGB8I),W===s.SHORT&&(ne=s.RGB16I),W===s.INT&&(ne=s.RGB32I)),D===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),W===s.UNSIGNED_INT&&(ne=s.RGBA32UI),W===s.BYTE&&(ne=s.RGBA8I),W===s.SHORT&&(ne=s.RGBA16I),W===s.INT&&(ne=s.RGBA32I)),D===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),D===s.RGBA){let Fe=Z?Ko:xt.getTransfer(J);W===s.FLOAT&&(ne=s.RGBA32F),W===s.HALF_FLOAT&&(ne=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ne=Fe===Et?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(N,D){let W;return N?D===null||D===Si||D===lo?W=s.DEPTH24_STENCIL8:D===Sn?W=s.DEPTH32F_STENCIL8:D===co&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Si||D===lo?W=s.DEPTH_COMPONENT24:D===Sn?W=s.DEPTH_COMPONENT32F:D===co&&(W=s.DEPTH_COMPONENT16),W}function S(N,D){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==$t&&N.minFilter!==ot?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function T(N){let D=N.target;D.removeEventListener("dispose",T),w(D),D.isVideoTexture&&h.delete(D)}function A(N){let D=N.target;D.removeEventListener("dispose",A),b(D)}function w(N){let D=n.get(N);if(D.__webglInit===void 0)return;let W=N.source,J=f.get(W);if(J){let Z=J[D.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&v(N),Object.keys(J).length===0&&f.delete(W)}n.remove(N)}function v(N){let D=n.get(N);s.deleteTexture(D.__webglTexture);let W=N.source,J=f.get(W);delete J[D.__cacheKey],o.memory.textures--}function b(N){let D=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(D.__webglFramebuffer[J]))for(let Z=0;Z<D.__webglFramebuffer[J].length;Z++)s.deleteFramebuffer(D.__webglFramebuffer[J][Z]);else s.deleteFramebuffer(D.__webglFramebuffer[J]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[J])}else{if(Array.isArray(D.__webglFramebuffer))for(let J=0;J<D.__webglFramebuffer.length;J++)s.deleteFramebuffer(D.__webglFramebuffer[J]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let J=0;J<D.__webglColorRenderbuffer.length;J++)D.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[J]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let W=N.textures;for(let J=0,Z=W.length;J<Z;J++){let ne=n.get(W[J]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(N)}let E=0;function R(){E=0}function C(){let N=E;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),E+=1,N}function I(N){let D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}function P(N,D){let W=n.get(N);if(N.isVideoTexture&&te(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,N,D);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+D)}function L(N,D){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Q(W,N,D);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+D)}function O(N,D){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Q(W,N,D);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+D)}function z(N,D){let W=n.get(N);if(N.version>0&&W.__version!==N.version){ae(W,N,D);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+D)}let ee={[pn]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Gr]:s.MIRRORED_REPEAT},$={[$t]:s.NEAREST,[vl]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[ot]:s.LINEAR,[ao]:s.LINEAR_MIPMAP_NEAREST,[Ut]:s.LINEAR_MIPMAP_LINEAR},oe={[hm]:s.NEVER,[gm]:s.ALWAYS,[um]:s.LESS,[cf]:s.LEQUAL,[fm]:s.EQUAL,[mm]:s.GEQUAL,[dm]:s.GREATER,[pm]:s.NOTEQUAL};function ue(N,D){if(D.type===Sn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===ot||D.magFilter===ao||D.magFilter===tr||D.magFilter===Ut||D.minFilter===ot||D.minFilter===ao||D.minFilter===tr||D.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ee[D.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ee[D.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ee[D.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,$[D.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,$[D.minFilter]),D.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,oe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===$t||D.minFilter!==tr&&D.minFilter!==Ut||D.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function ce(N,D){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",T));let J=D.source,Z=f.get(J);Z===void 0&&(Z={},f.set(J,Z));let ne=I(D);if(ne!==N.__cacheKey){Z[ne]===void 0&&(Z[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Z[ne].usedTimes++;let Fe=Z[N.__cacheKey];Fe!==void 0&&(Z[N.__cacheKey].usedTimes--,Fe.usedTimes===0&&v(D)),N.__cacheKey=ne,N.__webglTexture=Z[ne].texture}return W}function xe(N,D,W){return Math.floor(Math.floor(N/W)/D)}function Re(N,D,W,J){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,D.width,D.height,W,J,D.data);else{ne.sort((ve,we)=>ve.start-we.start);let Fe=0;for(let ve=1;ve<ne.length;ve++){let we=ne[Fe],je=ne[ve],ze=we.start+we.count,Ee=xe(je.start,D.width,4),et=xe(we.start,D.width,4);je.start<=ze+1&&Ee===et&&xe(je.start+je.count-1,D.width,4)===Ee?we.count=Math.max(we.count,je.start+je.count-we.start):(++Fe,ne[Fe]=je)}ne.length=Fe+1;let de=s.getParameter(s.UNPACK_ROW_LENGTH),Ie=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,D.width);for(let ve=0,we=ne.length;ve<we;ve++){let je=ne[ve],ze=Math.floor(je.start/4),Ee=Math.ceil(je.count/4),et=ze%D.width,G=Math.floor(ze/D.width),ge=Ee,Te=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,et,G,ge,Te,W,J,D.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,de),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function Q(N,D,W){let J=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(J=s.TEXTURE_3D);let Z=ce(N,D),ne=D.source;t.bindTexture(J,N.__webglTexture,s.TEXTURE0+W);let Fe=n.get(ne);if(ne.version!==Fe.__version||Z===!0){t.activeTexture(s.TEXTURE0+W);let de=xt.getPrimaries(xt.workingColorSpace),Ie=D.colorSpace===es?null:xt.getPrimaries(D.colorSpace),Ne=D.colorSpace===es||de===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ve=x(D.image,!1,i.maxTextureSize);ve=fe(D,ve);let we=r.convert(D.format,D.colorSpace),je=r.convert(D.type),ze=_(D.internalFormat,we,je,D.colorSpace,D.isVideoTexture);ue(J,D);let Ee,et=D.mipmaps,G=D.isVideoTexture!==!0,ge=Fe.__version===void 0||Z===!0,Te=ne.dataReady,ke=S(D,ve);if(D.isDepthTexture)ze=y(D.format===ho,D.type),ge&&(G?t.texStorage2D(s.TEXTURE_2D,1,ze,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,we,je,null));else if(D.isDataTexture)if(et.length>0){G&&ge&&t.texStorage2D(s.TEXTURE_2D,ke,ze,et[0].width,et[0].height);for(let _e=0,he=et.length;_e<he;_e++)Ee=et[_e],G?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,we,je,Ee.data):t.texImage2D(s.TEXTURE_2D,_e,ze,Ee.width,Ee.height,0,we,je,Ee.data);D.generateMipmaps=!1}else G?(ge&&t.texStorage2D(s.TEXTURE_2D,ke,ze,ve.width,ve.height),Te&&Re(D,ve,we,je)):t.texImage2D(s.TEXTURE_2D,0,ze,ve.width,ve.height,0,we,je,ve.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){G&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,ze,et[0].width,et[0].height,ve.depth);for(let _e=0,he=et.length;_e<he;_e++)if(Ee=et[_e],D.format!==Kn)if(we!==null)if(G){if(Te)if(D.layerUpdates.size>0){let Ge=gf(Ee.width,Ee.height,D.format,D.type);for(let Ye of D.layerUpdates){let yt=Ee.data.subarray(Ye*Ge/Ee.data.BYTES_PER_ELEMENT,(Ye+1)*Ge/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Ye,Ee.width,Ee.height,1,we,yt)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ve.depth,we,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,ze,Ee.width,Ee.height,ve.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ve.depth,we,je,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,ze,Ee.width,Ee.height,ve.depth,0,we,je,Ee.data)}else{G&&ge&&t.texStorage2D(s.TEXTURE_2D,ke,ze,et[0].width,et[0].height);for(let _e=0,he=et.length;_e<he;_e++)Ee=et[_e],D.format!==Kn?we!==null?G?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,we,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,we,je,Ee.data):t.texImage2D(s.TEXTURE_2D,_e,ze,Ee.width,Ee.height,0,we,je,Ee.data)}else if(D.isDataArrayTexture)if(G){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,ze,ve.width,ve.height,ve.depth),Te)if(D.layerUpdates.size>0){let _e=gf(ve.width,ve.height,D.format,D.type);for(let he of D.layerUpdates){let Ge=ve.data.subarray(he*_e/ve.data.BYTES_PER_ELEMENT,(he+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ve.width,ve.height,1,we,je,Ge)}D.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,we,je,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,ve.width,ve.height,ve.depth,0,we,je,ve.data);else if(D.isData3DTexture)G?(ge&&t.texStorage3D(s.TEXTURE_3D,ke,ze,ve.width,ve.height,ve.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,we,je,ve.data)):t.texImage3D(s.TEXTURE_3D,0,ze,ve.width,ve.height,ve.depth,0,we,je,ve.data);else if(D.isFramebufferTexture){if(ge)if(G)t.texStorage2D(s.TEXTURE_2D,ke,ze,ve.width,ve.height);else{let _e=ve.width,he=ve.height;for(let Ge=0;Ge<ke;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,ze,_e,he,0,we,je,null),_e>>=1,he>>=1}}else if(et.length>0){if(G&&ge){let _e=pe(et[0]);t.texStorage2D(s.TEXTURE_2D,ke,ze,_e.width,_e.height)}for(let _e=0,he=et.length;_e<he;_e++)Ee=et[_e],G?Te&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,we,je,Ee):t.texImage2D(s.TEXTURE_2D,_e,ze,we,je,Ee);D.generateMipmaps=!1}else if(G){if(ge){let _e=pe(ve);t.texStorage2D(s.TEXTURE_2D,ke,ze,_e.width,_e.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,je,ve)}else t.texImage2D(s.TEXTURE_2D,0,ze,we,je,ve);g(D)&&p(J),Fe.__version=ne.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function ae(N,D,W){if(D.image.length!==6)return;let J=ce(N,D),Z=D.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+W);let ne=n.get(Z);if(Z.version!==ne.__version||J===!0){t.activeTexture(s.TEXTURE0+W);let Fe=xt.getPrimaries(xt.workingColorSpace),de=D.colorSpace===es?null:xt.getPrimaries(D.colorSpace),Ie=D.colorSpace===es||Fe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ne=D.isCompressedTexture||D.image[0].isCompressedTexture,ve=D.image[0]&&D.image[0].isDataTexture,we=[];for(let he=0;he<6;he++)!Ne&&!ve?we[he]=x(D.image[he],!0,i.maxCubemapSize):we[he]=ve?D.image[he].image:D.image[he],we[he]=fe(D,we[he]);let je=we[0],ze=r.convert(D.format,D.colorSpace),Ee=r.convert(D.type),et=_(D.internalFormat,ze,Ee,D.colorSpace),G=D.isVideoTexture!==!0,ge=ne.__version===void 0||J===!0,Te=Z.dataReady,ke=S(D,je);ue(s.TEXTURE_CUBE_MAP,D);let _e;if(Ne){G&&ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,et,je.width,je.height);for(let he=0;he<6;he++){_e=we[he].mipmaps;for(let Ge=0;Ge<_e.length;Ge++){let Ye=_e[Ge];D.format!==Kn?ze!==null?G?Te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,et,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,Ye.width,Ye.height,ze,Ee,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,et,Ye.width,Ye.height,0,ze,Ee,Ye.data)}}}else{if(_e=D.mipmaps,G&&ge){_e.length>0&&ke++;let he=pe(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ke,et,he.width,he.height)}for(let he=0;he<6;he++)if(ve){G?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,we[he].width,we[he].height,ze,Ee,we[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,we[he].width,we[he].height,0,ze,Ee,we[he].data);for(let Ge=0;Ge<_e.length;Ge++){let yt=_e[Ge].image[he].image;G?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,yt.width,yt.height,ze,Ee,yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,et,yt.width,yt.height,0,ze,Ee,yt.data)}}else{G?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Ee,we[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,ze,Ee,we[he]);for(let Ge=0;Ge<_e.length;Ge++){let Ye=_e[Ge];G?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,ze,Ee,Ye.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,et,ze,Ee,Ye.image[he])}}}g(D)&&p(s.TEXTURE_CUBE_MAP),ne.__version=Z.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function se(N,D,W,J,Z,ne){let Fe=r.convert(W.format,W.colorSpace),de=r.convert(W.type),Ie=_(W.internalFormat,Fe,de,W.colorSpace),Ne=n.get(D),ve=n.get(W);if(ve.__renderTarget=D,!Ne.__hasExternalTextures){let we=Math.max(1,D.width>>ne),je=Math.max(1,D.height>>ne);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,ne,Ie,we,je,D.depth,0,Fe,de,null):t.texImage2D(Z,ne,Ie,we,je,0,Fe,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),j(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Z,ve.__webglTexture,0,K(D)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Z,ve.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(N,D,W){if(s.bindRenderbuffer(s.RENDERBUFFER,N),D.depthBuffer){let J=D.depthTexture,Z=J&&J.isDepthTexture?J.type:null,ne=y(D.stencilBuffer,Z),Fe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=K(D);j(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,ne,D.width,D.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,ne,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,ne,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,N)}else{let J=D.textures;for(let Z=0;Z<J.length;Z++){let ne=J[Z],Fe=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),Ie=_(ne.internalFormat,Fe,de,ne.colorSpace),Ne=K(D);W&&j(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Ie,D.width,D.height):j(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,Ie,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(D.depthTexture);J.__renderTarget=D,(!J.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);let Z=J.__webglTexture,ne=K(D);if(D.depthTexture.format===Wr)j(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(D.depthTexture.format===ho)j(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function De(N){let D=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),J){let Z=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),D.__depthDisposeCallback=Z}D.__boundDepthTexture=J}if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let J=N.texture.mipmaps;J&&J.length>0?Se(D.__webglFramebuffer[0],N):Se(D.__webglFramebuffer,N)}else if(W){D.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[J]),D.__webglDepthbuffer[J]===void 0)D.__webglDepthbuffer[J]=s.createRenderbuffer(),ye(D.__webglDepthbuffer[J],N,!1);else{let Z=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=D.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ne)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),ye(D.__webglDepthbuffer,N,!1);else{let Z=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ne)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(N,D,W){let J=n.get(N);D!==void 0&&se(J.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&De(N)}function F(N){let D=N.texture,W=n.get(N),J=n.get(D);N.addEventListener("dispose",A);let Z=N.textures,ne=N.isWebGLCubeRenderTarget===!0,Fe=Z.length>1;if(Fe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=D.version,o.memory.textures++),ne){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(D.mipmaps&&D.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let Ie=0;Ie<D.mipmaps.length;Ie++)W.__webglFramebuffer[de][Ie]=s.createFramebuffer()}else W.__webglFramebuffer[de]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<D.mipmaps.length;de++)W.__webglFramebuffer[de]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let de=0,Ie=Z.length;de<Ie;de++){let Ne=n.get(Z[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&j(N)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<Z.length;de++){let Ie=Z[de];W.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[de]);let Ne=r.convert(Ie.format,Ie.colorSpace),ve=r.convert(Ie.type),we=_(Ie.internalFormat,Ne,ve,Ie.colorSpace,N.isXRRenderTarget===!0),je=K(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,we,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,W.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ue(s.TEXTURE_CUBE_MAP,D);for(let de=0;de<6;de++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)se(W.__webglFramebuffer[de][Ie],N,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie);else se(W.__webglFramebuffer[de],N,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(D)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let de=0,Ie=Z.length;de<Ie;de++){let Ne=Z[de],ve=n.get(Ne),we=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(we=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,ve.__webglTexture),ue(we,Ne),se(W.__webglFramebuffer,N,Ne,s.COLOR_ATTACHMENT0+de,we,0),g(Ne)&&p(we)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),ue(de,D),D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)se(W.__webglFramebuffer[Ie],N,D,s.COLOR_ATTACHMENT0,de,Ie);else se(W.__webglFramebuffer,N,D,s.COLOR_ATTACHMENT0,de,0);g(D)&&p(de),t.unbindTexture()}N.depthBuffer&&De(N)}function B(N){let D=N.textures;for(let W=0,J=D.length;W<J;W++){let Z=D[W];if(g(Z)){let ne=M(N),Fe=n.get(Z).__webglTexture;t.bindTexture(ne,Fe),p(ne),t.unbindTexture()}}}let H=[],V=[];function X(N){if(N.samples>0){if(j(N)===!1){let D=N.textures,W=N.width,J=N.height,Z=s.COLOR_BUFFER_BIT,ne=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(N),de=D.length>1;if(de)for(let Ne=0;Ne<D.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ie=N.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<D.length;Ne++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ve=n.get(D[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,Z,s.NEAREST),c===!0&&(H.length=0,V.length=0,H.push(s.COLOR_ATTACHMENT0+Ne),N.depthBuffer&&N.resolveDepthBuffer===!1&&(H.push(ne),V.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<D.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ve=n.get(D[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let D=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function K(N){return Math.min(i.maxSamples,N.samples)}function j(N){let D=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function te(N){let D=o.render.frame;h.get(N)!==D&&(h.set(N,D),N.update())}function fe(N,D){let W=N.colorSpace,J=N.format,Z=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==on&&W!==es&&(xt.getTransfer(W)===Et?(J!==Kn||Z!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),D}function pe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=He,this.setupRenderTarget=F,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=se,this.useMultisampledRTT=j}function u_(s,e){function t(n,i=es){let r,o=xt.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===_l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return s.BYTE;if(n===Qu)return s.SHORT;if(n===co)return s.UNSIGNED_SHORT;if(n===yl)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===nn)return s.HALF_FLOAT;if(n===nf)return s.ALPHA;if(n===sf)return s.RGB;if(n===Kn)return s.RGBA;if(n===Wr)return s.DEPTH_COMPONENT;if(n===ho)return s.DEPTH_STENCIL;if(n===ni)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===rf)return s.RG;if(n===Sl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Fl||n===kl||n===Ul||n===Nl||n===zl||n===Ol||n===Bl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Yl||n===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===$l||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends Gi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Cf,p={},M=t.getContextAttributes(),_=null,y=null,S=[],T=[],A=new le,w=null,v=new Vt;v.viewport=new Ve;let b=new Vt;b.viewport=new Ve;let E=[v,b],R=new cl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=S[Q];return ae===void 0&&(ae=new Zr,S[Q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=S[Q];return ae===void 0&&(ae=new Zr,S[Q]=ae),ae.getGripSpace()},this.getHand=function(Q){let ae=S[Q];return ae===void 0&&(ae=new Zr,S[Q]=ae),ae.getHandSpace()};function P(Q){let ae=T.indexOf(Q.inputSource);if(ae===-1)return;let se=S[ae];se!==void 0&&(se.update(Q.inputSource,Q.frame,l||o),se.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",O);for(let Q=0;Q<S.length;Q++){let ae=T[Q];ae!==null&&(T[Q]=null,S[Q].disconnect(ae))}C=null,I=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",L),i.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ye=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?ho:Wr,ye=M.stencil?lo:Si);let De={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Xt(f.textureWidth,f.textureHeight,{format:Kn,type:bn,depthTexture:new Ws(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xt(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Q){for(let ae=0;ae<Q.removed.length;ae++){let se=Q.removed[ae],ye=T.indexOf(se);ye>=0&&(T[ye]=null,S[ye].disconnect(se))}for(let ae=0;ae<Q.added.length;ae++){let se=Q.added[ae],ye=T.indexOf(se);if(ye===-1){for(let De=0;De<S.length;De++)if(De>=T.length){T.push(se),ye=De;break}else if(T[De]===null){T[De]=se,ye=De;break}if(ye===-1)break}let Se=S[ye];Se&&Se.connect(se)}}let z=new U,ee=new U;function $(Q,ae,se){z.setFromMatrixPosition(ae.matrixWorld),ee.setFromMatrixPosition(se.matrixWorld);let ye=z.distanceTo(ee),Se=ae.projectionMatrix.elements,De=se.projectionMatrix.elements,He=Se[14]/(Se[10]-1),F=Se[14]/(Se[10]+1),B=(Se[9]+1)/Se[5],H=(Se[9]-1)/Se[5],V=(Se[8]-1)/Se[0],X=(De[8]+1)/De[0],K=He*V,j=He*X,te=ye/(-V+X),fe=te*-V;if(ae.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(fe),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Se[10]===-1)Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let pe=He+te,N=F+te,D=K-fe,W=j+(ye-fe),J=B*F/N*pe,Z=H*F/N*pe;Q.projectionMatrix.makePerspective(D,W,J,Z,pe,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function oe(Q,ae){ae===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ae=Q.near,se=Q.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(se=g.depthFar)),R.near=b.near=v.near=ae,R.far=b.far=v.far=se,(C!==R.near||I!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,I=R.far),R.layers.mask=Q.layers.mask|6,v.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let ye=Q.parent,Se=R.cameras;oe(R,ye);for(let De=0;De<Se.length;De++)oe(Se[De],ye);Se.length===2?$(R,v,b):R.projectionMatrix.copy(v.projectionMatrix),ue(Q,R,ye)};function ue(Q,ae,se){se===null?Q.matrix.copy(ae.matrixWorld):(Q.matrix.copy(se.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ae.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Bs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Q){return p[Q]};let ce=null;function xe(Q,ae){if(h=ae.getViewerPose(l||o),m=ae,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;se.length!==R.cameras.length&&(R.cameras.length=0,ye=!0);for(let F=0;F<se.length;F++){let B=se[F],H=null;if(d!==null)H=d.getViewport(B);else{let X=u.getViewSubImage(f,B);H=X.viewport,F===0&&(e.setRenderTargetTextures(y,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(y))}let V=E[F];V===void 0&&(V=new Vt,V.layers.enable(F),V.viewport=new Ve,E[F]=V),V.matrix.fromArray(B.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(B.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(H.x,H.y,H.width,H.height),F===0&&(R.matrix.copy(V.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ye===!0&&R.cameras.push(V)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(se[0]);F&&F.isValid&&F.texture&&g.init(F,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<se.length;F++){let B=se[F].camera;if(B){let H=p[B];H||(H=new ca,p[B]=H);let V=u.getCameraImage(B);H.sourceTexture=V}}}}for(let se=0;se<S.length;se++){let ye=T[se],Se=S[se];ye!==null&&Se!==void 0&&Se.update(ye,ae,l||o)}ce&&ce(Q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Re=new Km;Re.setAnimationLoop(xe),this.setAnimationLoop=function(Q){ce=Q},this.dispose=function(){}}},sr=new Ln,p_=new Ae;function m_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ff(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,sr.copy(y),sr.x*=-1,sr.y*=-1,sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),g.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(sr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let y=_.program;n.uniformBlockBinding(M,y)}function l(M,_){let y=i[M.id];y===void 0&&(m(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(M,S);let T=e.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){let _=u();M.__bindingPointIndex=_;let y=s.createBuffer(),S=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=i[M.id],y=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,b=w.length;v<b;v++){let E=w[v];if(d(E,T,v,S)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],I=0;for(let P=0;P<C.length;P++){let L=C[P],O=x(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,R+I,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,_,y,S){let T=M.value,A=_+"_"+y;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let w=S[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return S[A]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function m(M){let _=M.uniforms,y=0,S=16;for(let A=0,w=_.length;A<w;A++){let v=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,E=v.length;b<E;b++){let R=v[b],C=Array.isArray(R.value)?R.value:[R.value];for(let I=0,P=C.length;I<P;I++){let L=C[I],O=x(L),z=y%S,ee=z%O.boundary,$=z+ee;y+=ee,$!==0&&S-$<O.storage&&(y+=S-$),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=O.storage}}}let T=y%S;return T>0&&(y+=S-T),M.__size=y,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var ah=class{constructor(e={}){let{canvas:t=xm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=ft;let T=0,A=0,w=null,v=-1,b=null,E=new Ve,R=new Ve,C=null,I=new me(0),P=0,L=t.width,O=t.height,z=1,ee=null,$=null,oe=new Ve(0,0,L,O),ue=new Ve(0,0,L,O),ce=!1,xe=new Qr,Re=!1,Q=!1,ae=new Ae,se=new U,ye=new Ve,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function He(){return w===null?z:1}let F=n;function B(k,q){return t.getContext(k,q)}try{let k={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let q="webgl2";if(F=B(q,k),F===null)throw B(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let H,V,X,K,j,te,fe,pe,N,D,W,J,Z,ne,Fe,de,Ie,Ne,ve,we,je,ze,Ee,et;function G(){H=new Fy(F),H.init(),ze=new u_(F,H),V=new Ey(F,H,e,ze),X=new l_(F,H),V.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),K=new Ny(F),j=new Z2,te=new h_(F,H,X,j,V,ze,K),fe=new Cy(y),pe=new Dy(y),N=new Gx(F),Ee=new Ty(F,N),D=new ky(F,N,K,Ee),W=new Oy(F,D,N,K),ve=new zy(F,V,te),de=new Ry(j),J=new K2(y,fe,pe,H,V,Ee,de),Z=new m_(y,j),ne=new $2,Fe=new s_(H),Ne=new Sy(y,fe,pe,X,W,d,c),Ie=new a_(y,W,V),et=new g_(F,K,V,X),we=new Ay(F,H,K),je=new Uy(F,H,K),K.programs=J.programs,y.capabilities=V,y.extensions=H,y.properties=j,y.renderLists=ne,y.shadowMap=Ie,y.state=X,y.info=K}G();let ge=new Pf(y,F);this.xr=ge,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let k=H.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=H.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(k){k!==void 0&&(z=k,this.setSize(L,O,!1))},this.getSize=function(k){return k.set(L,O)},this.setSize=function(k,q,ie=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,O=q,t.width=Math.floor(k*z),t.height=Math.floor(q*z),ie===!0&&(t.style.width=k+"px",t.style.height=q+"px"),this.setViewport(0,0,k,q)},this.getDrawingBufferSize=function(k){return k.set(L*z,O*z).floor()},this.setDrawingBufferSize=function(k,q,ie){L=k,O=q,z=ie,t.width=Math.floor(k*ie),t.height=Math.floor(q*ie),this.setViewport(0,0,k,q)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(oe)},this.setViewport=function(k,q,ie,re){k.isVector4?oe.set(k.x,k.y,k.z,k.w):oe.set(k,q,ie,re),X.viewport(E.copy(oe).multiplyScalar(z).round())},this.getScissor=function(k){return k.copy(ue)},this.setScissor=function(k,q,ie,re){k.isVector4?ue.set(k.x,k.y,k.z,k.w):ue.set(k,q,ie,re),X.scissor(R.copy(ue).multiplyScalar(z).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(k){X.setScissorTest(ce=k)},this.setOpaqueSort=function(k){ee=k},this.setTransparentSort=function(k){$=k},this.getClearColor=function(k){return k.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(k=!0,q=!0,ie=!0){let re=0;if(k){let Y=!1;if(w!==null){let Me=w.texture.format;Y=Me===Tl||Me===Sl||Me===wl}if(Y){let Me=w.texture.type,Ce=Me===bn||Me===Si||Me===co||Me===lo||Me===_l||Me===Ml,Le=Ne.getClearColor(),Be=Ne.getClearAlpha(),$e=Le.r,tt=Le.g,Ke=Le.b;Ce?(m[0]=$e,m[1]=tt,m[2]=Ke,m[3]=Be,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=$e,x[1]=tt,x[2]=Ke,x[3]=Be,F.clearBufferiv(F.COLOR,0,x))}else re|=F.COLOR_BUFFER_BIT}q&&(re|=F.DEPTH_BUFFER_BIT),ie&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ne.dispose(),ne.dispose(),Fe.dispose(),j.dispose(),fe.dispose(),pe.dispose(),W.dispose(),Ee.dispose(),et.dispose(),J.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Rn),ge.removeEventListener("sessionend",Ro),si.stop()};function Te(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let k=K.autoReset,q=Ie.enabled,ie=Ie.autoUpdate,re=Ie.needsUpdate,Y=Ie.type;G(),K.autoReset=k,Ie.enabled=q,Ie.autoUpdate=ie,Ie.needsUpdate=re,Ie.type=Y}function _e(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function he(k){let q=k.target;q.removeEventListener("dispose",he),Ge(q)}function Ge(k){Ye(k),j.remove(k)}function Ye(k){let q=j.get(k).programs;q!==void 0&&(q.forEach(function(ie){J.releaseProgram(ie)}),k.isShaderMaterial&&J.releaseShaderCache(k))}this.renderBufferDirect=function(k,q,ie,re,Y,Me){q===null&&(q=Se);let Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Le=fn(k,q,ie,re,Y);X.setMaterial(re,Ce);let Be=ie.index,$e=1;if(re.wireframe===!0){if(Be=D.getWireframeAttribute(ie),Be===void 0)return;$e=2}let tt=ie.drawRange,Ke=ie.attributes.position,gt=tt.start*$e,Pt=(tt.start+tt.count)*$e;Me!==null&&(gt=Math.max(gt,Me.start*$e),Pt=Math.min(Pt,(Me.start+Me.count)*$e)),Be!==null?(gt=Math.max(gt,0),Pt=Math.min(Pt,Be.count)):Ke!=null&&(gt=Math.max(gt,0),Pt=Math.min(Pt,Ke.count));let jt=Pt-gt;if(jt<0||jt===1/0)return;Ee.setup(Y,re,Le,ie,Be);let zt,Dt=we;if(Be!==null&&(zt=N.get(Be),Dt=je,Dt.setIndex(zt)),Y.isMesh)re.wireframe===!0?(X.setLineWidth(re.wireframeLinewidth*He()),Dt.setMode(F.LINES)):Dt.setMode(F.TRIANGLES);else if(Y.isLine){let Je=re.linewidth;Je===void 0&&(Je=1),X.setLineWidth(Je*He()),Y.isLineSegments?Dt.setMode(F.LINES):Y.isLineLoop?Dt.setMode(F.LINE_LOOP):Dt.setMode(F.LINE_STRIP)}else Y.isPoints?Dt.setMode(F.POINTS):Y.isSprite&&Dt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Je=Y._multiDrawStarts,Ht=Y._multiDrawCounts,wt=Y._multiDrawCount,Gn=Be?N.get(Be).bytesPerElement:1,wr=j.get(re).currentProgram.getUniforms();for(let Wn=0;Wn<wt;Wn++)wr.setValue(F,"_gl_DrawID",Wn),Dt.render(Je[Wn]/Gn,Ht[Wn])}else if(Y.isInstancedMesh)Dt.renderInstances(gt,jt,Y.count);else if(ie.isInstancedBufferGeometry){let Je=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ht=Math.min(ie.instanceCount,Je);Dt.renderInstances(gt,jt,Ht)}else Dt.render(gt,jt)};function yt(k,q,ie){k.transparent===!0&&k.side===bt&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,hs(k,q,ie),k.side=jn,k.needsUpdate=!0,hs(k,q,ie),k.side=bt):hs(k,q,ie)}this.compile=function(k,q,ie=null){ie===null&&(ie=k),p=Fe.get(ie),p.init(q),_.push(p),ie.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),k!==ie&&k.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let re=new Set;return k.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let Le=Me[Ce];yt(Le,ie,Y),re.add(Le)}else yt(Me,ie,Y),re.add(Me)}),p=_.pop(),re},this.compileAsync=function(k,q,ie=null){let re=this.compile(k,q,ie);return new Promise(Y=>{function Me(){if(re.forEach(function(Ce){j.get(Ce).currentProgram.isReady()&&re.delete(Ce)}),re.size===0){Y(k);return}setTimeout(Me,10)}H.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let pt=null;function zn(k){pt&&pt(k)}function Rn(){si.stop()}function Ro(){si.start()}let si=new Km;si.setAnimationLoop(zn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(k){pt=k,ge.setAnimationLoop(k),k===null?si.stop():si.start()},ge.addEventListener("sessionstart",Rn),ge.addEventListener("sessionend",Ro),this.render=function(k,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(q),q=ge.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,q,w),p=Fe.get(k,_.length),p.init(q),_.push(p),ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),xe.setFromProjectionMatrix(ae,li,q.reversedDepth),Q=this.localClippingEnabled,Re=de.init(this.clippingPlanes,Q),g=ne.get(k,M.length),g.init(),M.push(g),ge.enabled===!0&&ge.isPresenting===!0){let Me=y.xr.getDepthSensingMesh();Me!==null&&Co(Me,q,-1/0,y.sortObjects)}Co(k,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ee,$),De=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,De&&Ne.addToRenderList(g,k),this.info.render.frame++,Re===!0&&de.beginShadows();let ie=p.state.shadowsArray;Ie.render(ie,k,q),Re===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,Y=g.transmissive;if(p.setupLights(),q.isArrayCamera){let Me=q.cameras;if(Y.length>0)for(let Ce=0,Le=Me.length;Ce<Le;Ce++){let Be=Me[Ce];ls(re,Y,k,Be)}De&&Ne.render(k);for(let Ce=0,Le=Me.length;Ce<Le;Ce++){let Be=Me[Ce];Po(g,k,Be,Be.viewport)}}else Y.length>0&&ls(re,Y,k,q),De&&Ne.render(k),Po(g,k,q);w!==null&&A===0&&(te.updateMultisampleRenderTarget(w),te.updateRenderTargetMipmap(w)),k.isScene===!0&&k.onAfterRender(y,k,q),Ee.resetDefaultState(),v=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],Re===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Co(k,q,ie,re){if(k.visible===!1)return;if(k.layers.test(q.layers)){if(k.isGroup)ie=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(q);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||xe.intersectsSprite(k)){re&&ye.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ae);let Ce=W.update(k),Le=k.material;Le.visible&&g.push(k,Ce,Le,ie,ye.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||xe.intersectsObject(k))){let Ce=W.update(k),Le=k.material;if(re&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ye.copy(k.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ye.copy(Ce.boundingSphere.center)),ye.applyMatrix4(k.matrixWorld).applyMatrix4(ae)),Array.isArray(Le)){let Be=Ce.groups;for(let $e=0,tt=Be.length;$e<tt;$e++){let Ke=Be[$e],gt=Le[Ke.materialIndex];gt&&gt.visible&&g.push(k,Ce,gt,ie,ye.z,Ke)}}else Le.visible&&g.push(k,Ce,Le,ie,ye.z,null)}}let Me=k.children;for(let Ce=0,Le=Me.length;Ce<Le;Ce++)Co(Me[Ce],q,ie,re)}function Po(k,q,ie,re){let Y=k.opaque,Me=k.transmissive,Ce=k.transparent;p.setupLightsView(ie),Re===!0&&de.setGlobalState(y.clippingPlanes,ie),re&&X.viewport(E.copy(re)),Y.length>0&&Mr(Y,q,ie),Me.length>0&&Mr(Me,q,ie),Ce.length>0&&Mr(Ce,q,ie),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function ls(k,q,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Xt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?nn:bn,minFilter:Ut,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[re.id],Ce=re.viewport||E;Me.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),Be=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(Me),y.getClearColor(I),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),De&&Ne.render(ie);let tt=y.toneMapping;y.toneMapping=Qi;let Ke=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),Re===!0&&de.setGlobalState(y.clippingPlanes,re),Mr(k,ie,re),te.updateMultisampleRenderTarget(Me),te.updateRenderTargetMipmap(Me),H.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Pt=0,jt=q.length;Pt<jt;Pt++){let zt=q[Pt],Dt=zt.object,Je=zt.geometry,Ht=zt.material,wt=zt.group;if(Ht.side===bt&&Dt.layers.test(re.layers)){let Gn=Ht.side;Ht.side=tn,Ht.needsUpdate=!0,Io(Dt,ie,re,Je,Ht,wt),Ht.side=Gn,Ht.needsUpdate=!0,gt=!0}}gt===!0&&(te.updateMultisampleRenderTarget(Me),te.updateRenderTargetMipmap(Me))}y.setRenderTarget(Le,Be,$e),y.setClearColor(I,P),Ke!==void 0&&(re.viewport=Ke),y.toneMapping=tt}function Mr(k,q,ie){let re=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Me=k.length;Y<Me;Y++){let Ce=k[Y],Le=Ce.object,Be=Ce.geometry,$e=Ce.group,tt=Ce.material;tt.allowOverride===!0&&re!==null&&(tt=re),Le.layers.test(ie.layers)&&Io(Le,q,ie,Be,tt,$e)}}function Io(k,q,ie,re,Y,Me){k.onBeforeRender(y,q,ie,re,Y,Me),k.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Y.onBeforeRender(y,q,ie,re,k,Me),Y.transparent===!0&&Y.side===bt&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,y.renderBufferDirect(ie,q,re,Y,k,Me),Y.side=jn,Y.needsUpdate=!0,y.renderBufferDirect(ie,q,re,Y,k,Me),Y.side=bt):y.renderBufferDirect(ie,q,re,Y,k,Me),k.onAfterRender(y,q,ie,re,Y,Me)}function hs(k,q,ie){q.isScene!==!0&&(q=Se);let re=j.get(k),Y=p.state.lights,Me=p.state.shadowsArray,Ce=Y.state.version,Le=J.getParameters(k,Y.state,Me,q,ie),Be=J.getProgramCacheKey(Le),$e=re.programs;re.environment=k.isMeshStandardMaterial?q.environment:null,re.fog=q.fog,re.envMap=(k.isMeshStandardMaterial?pe:fe).get(k.envMap||re.environment),re.envMapRotation=re.environment!==null&&k.envMap===null?q.environmentRotation:k.envMapRotation,$e===void 0&&(k.addEventListener("dispose",he),$e=new Map,re.programs=$e);let tt=$e.get(Be);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===Ce)return Bt(k,Le),tt}else Le.uniforms=J.getUniforms(k),k.onBeforeCompile(Le,y),tt=J.acquireProgram(Le,Be),$e.set(Be,tt),re.uniforms=Le.uniforms;let Ke=re.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ke.clippingPlanes=de.uniform),Bt(k,Le),re.needsLights=Ct(k),re.lightsStateVersion=Ce,re.needsLights&&(Ke.ambientLightColor.value=Y.state.ambient,Ke.lightProbe.value=Y.state.probe,Ke.directionalLights.value=Y.state.directional,Ke.directionalLightShadows.value=Y.state.directionalShadow,Ke.spotLights.value=Y.state.spot,Ke.spotLightShadows.value=Y.state.spotShadow,Ke.rectAreaLights.value=Y.state.rectArea,Ke.ltc_1.value=Y.state.rectAreaLTC1,Ke.ltc_2.value=Y.state.rectAreaLTC2,Ke.pointLights.value=Y.state.point,Ke.pointLightShadows.value=Y.state.pointShadow,Ke.hemisphereLights.value=Y.state.hemi,Ke.directionalShadowMap.value=Y.state.directionalShadowMap,Ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ke.spotShadowMap.value=Y.state.spotShadowMap,Ke.spotLightMatrix.value=Y.state.spotLightMatrix,Ke.spotLightMap.value=Y.state.spotLightMap,Ke.pointShadowMap.value=Y.state.pointShadowMap,Ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function Xe(k){if(k.uniformsList===null){let q=k.currentProgram.getUniforms();k.uniformsList=mo.seqWithValue(q.seq,k.uniforms)}return k.uniformsList}function Bt(k,q){let ie=j.get(k);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function fn(k,q,ie,re,Y){q.isScene!==!0&&(q=Se),te.resetTextureUnits();let Me=q.fog,Ce=re.isMeshStandardMaterial?q.environment:null,Le=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on,Be=(re.isMeshStandardMaterial?pe:fe).get(re.envMap||Ce),$e=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ke=!!ie.morphAttributes.position,gt=!!ie.morphAttributes.normal,Pt=!!ie.morphAttributes.color,jt=Qi;re.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(jt=y.toneMapping);let zt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dt=zt!==void 0?zt.length:0,Je=j.get(re),Ht=p.state.lights;if(Re===!0&&(Q===!0||k!==b)){let Cn=k===b&&re.id===v;de.setState(re,k,Cn)}let wt=!1;re.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ht.state.version||Je.outputColorSpace!==Le||Y.isBatchedMesh&&Je.batching===!1||!Y.isBatchedMesh&&Je.batching===!0||Y.isBatchedMesh&&Je.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Je.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Je.instancing===!1||!Y.isInstancedMesh&&Je.instancing===!0||Y.isSkinnedMesh&&Je.skinning===!1||!Y.isSkinnedMesh&&Je.skinning===!0||Y.isInstancedMesh&&Je.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Je.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Je.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Je.instancingMorph===!1&&Y.morphTexture!==null||Je.envMap!==Be||re.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==de.numPlanes||Je.numIntersection!==de.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==tt||Je.morphTargets!==Ke||Je.morphNormals!==gt||Je.morphColors!==Pt||Je.toneMapping!==jt||Je.morphTargetsCount!==Dt)&&(wt=!0):(wt=!0,Je.__version=re.version);let Gn=Je.currentProgram;wt===!0&&(Gn=hs(re,q,Y));let wr=!1,Wn=!1,Lo=!1,Gt=Gn.getUniforms(),Zn=Je.uniforms;if(X.useProgram(Gn.program)&&(wr=!0,Wn=!0,Lo=!0),re.id!==v&&(v=re.id,Wn=!0),wr||b!==k){X.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Gt.setValue(F,"projectionMatrix",k.projectionMatrix),Gt.setValue(F,"viewMatrix",k.matrixWorldInverse);let Bn=Gt.map.cameraPosition;Bn!==void 0&&Bn.setValue(F,se.setFromMatrixPosition(k.matrixWorld)),V.logarithmicDepthBuffer&&Gt.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Gt.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),b!==k&&(b=k,Wn=!0,Lo=!0)}if(Y.isSkinnedMesh){Gt.setOptional(F,Y,"bindMatrix"),Gt.setOptional(F,Y,"bindMatrixInverse");let Cn=Y.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Gt.setValue(F,"boneTexture",Cn.boneTexture,te))}Y.isBatchedMesh&&(Gt.setOptional(F,Y,"batchingTexture"),Gt.setValue(F,"batchingTexture",Y._matricesTexture,te),Gt.setOptional(F,Y,"batchingIdTexture"),Gt.setValue(F,"batchingIdTexture",Y._indirectTexture,te),Gt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Gt.setValue(F,"batchingColorTexture",Y._colorsTexture,te));let Jn=ie.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ve.update(Y,ie,Gn),(Wn||Je.receiveShadow!==Y.receiveShadow)&&(Je.receiveShadow=Y.receiveShadow,Gt.setValue(F,"receiveShadow",Y.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Zn.envMap.value=Be,Zn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&q.environment!==null&&(Zn.envMapIntensity.value=q.environmentIntensity),Wn&&(Gt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&_t(Zn,Lo),Me&&re.fog===!0&&Z.refreshFogUniforms(Zn,Me),Z.refreshMaterialUniforms(Zn,re,z,O,p.state.transmissionRenderTarget[k.id]),mo.upload(F,Xe(Je),Zn,te)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(mo.upload(F,Xe(Je),Zn,te),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Gt.setValue(F,"center",Y.center),Gt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Gt.setValue(F,"normalMatrix",Y.normalMatrix),Gt.setValue(F,"modelMatrix",Y.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Cn=re.uniformsGroups;for(let Bn=0,Jh=Cn.length;Bn<Jh;Bn++){let Ps=Cn[Bn];et.update(Ps,Gn),et.bind(Ps,Gn)}}return Gn}function _t(k,q){k.ambientLightColor.needsUpdate=q,k.lightProbe.needsUpdate=q,k.directionalLights.needsUpdate=q,k.directionalLightShadows.needsUpdate=q,k.pointLights.needsUpdate=q,k.pointLightShadows.needsUpdate=q,k.spotLights.needsUpdate=q,k.spotLightShadows.needsUpdate=q,k.rectAreaLights.needsUpdate=q,k.hemisphereLights.needsUpdate=q}function Ct(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(k,q,ie){let re=j.get(k);re.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),j.get(k.texture).__webglTexture=q,j.get(k.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,q){let ie=j.get(k);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};let Mt=F.createFramebuffer();this.setRenderTarget=function(k,q=0,ie=0){w=k,T=q,A=ie;let re=!0,Y=null,Me=!1,Ce=!1;if(k){let Be=j.get(k);if(Be.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(Be.__webglFramebuffer===void 0)te.setupRenderTarget(k);else if(Be.__hasExternalTextures)te.rebindTextures(k,j.get(k.texture).__webglTexture,j.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ke=k.depthTexture;if(Be.__boundDepthTexture!==Ke){if(Ke!==null&&j.has(Ke)&&(k.width!==Ke.image.width||k.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(k)}}let $e=k.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ce=!0);let tt=j.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(tt[q])?Y=tt[q][ie]:Y=tt[q],Me=!0):k.samples>0&&te.useMultisampledRTT(k)===!1?Y=j.get(k).__webglMultisampledFramebuffer:Array.isArray(tt)?Y=tt[ie]:Y=tt,E.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else E.copy(oe).multiplyScalar(z).floor(),R.copy(ue).multiplyScalar(z).floor(),C=ce;if(ie!==0&&(Y=Mt),X.bindFramebuffer(F.FRAMEBUFFER,Y)&&re&&X.drawBuffers(k,Y),X.viewport(E),X.scissor(R),X.setScissorTest(C),Me){let Be=j.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,ie)}else if(Ce){let Be=q;for(let $e=0;$e<k.textures.length;$e++){let tt=j.get(k.textures[$e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+$e,tt.__webglTexture,ie,Be)}}else if(k!==null&&ie!==0){let Be=j.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,ie)}v=-1},this.readRenderTargetPixels=function(k,q,ie,re,Y,Me,Ce,Le=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=j.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){X.bindFramebuffer(F.FRAMEBUFFER,Be);try{let $e=k.textures[Le],tt=$e.format,Ke=$e.type;if(!V.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=k.width-re&&ie>=0&&ie<=k.height-Y&&(k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le),F.readPixels(q,ie,re,Y,ze.convert(tt),ze.convert(Ke),Me))}finally{let $e=w!==null?j.get(w).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(k,q,ie,re,Y,Me,Ce,Le=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=j.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be)if(q>=0&&q<=k.width-re&&ie>=0&&ie<=k.height-Y){X.bindFramebuffer(F.FRAMEBUFFER,Be);let $e=k.textures[Le],tt=$e.format,Ke=$e.type;if(!V.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le),F.readPixels(q,ie,re,Y,ze.convert(tt),ze.convert(Ke),0);let Pt=w!==null?j.get(w).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,Pt);let jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bm(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.deleteBuffer(gt),F.deleteSync(jt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,q=null,ie=0){let re=Math.pow(2,-ie),Y=Math.floor(k.image.width*re),Me=Math.floor(k.image.height*re),Ce=q!==null?q.x:0,Le=q!==null?q.y:0;te.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,Ce,Le,Y,Me),X.unbindTexture()};let yn=F.createFramebuffer(),On=F.createFramebuffer();this.copyTextureToTexture=function(k,q,ie=null,re=null,Y=0,Me=null){Me===null&&(Y!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=Y,Y=0):Me=0);let Ce,Le,Be,$e,tt,Ke,gt,Pt,jt,zt=k.isCompressedTexture?k.mipmaps[Me]:k.image;if(ie!==null)Ce=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,tt=ie.min.y,Ke=ie.isBox3?ie.min.z:0;else{let Jn=Math.pow(2,-Y);Ce=Math.floor(zt.width*Jn),Le=Math.floor(zt.height*Jn),k.isDataArrayTexture?Be=zt.depth:k.isData3DTexture?Be=Math.floor(zt.depth*Jn):Be=1,$e=0,tt=0,Ke=0}re!==null?(gt=re.x,Pt=re.y,jt=re.z):(gt=0,Pt=0,jt=0);let Dt=ze.convert(q.format),Je=ze.convert(q.type),Ht;q.isData3DTexture?(te.setTexture3D(q,0),Ht=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(te.setTexture2DArray(q,0),Ht=F.TEXTURE_2D_ARRAY):(te.setTexture2D(q,0),Ht=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let wt=F.getParameter(F.UNPACK_ROW_LENGTH),Gn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wr=F.getParameter(F.UNPACK_SKIP_PIXELS),Wn=F.getParameter(F.UNPACK_SKIP_ROWS),Lo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,zt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,tt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke);let Gt=k.isDataArrayTexture||k.isData3DTexture,Zn=q.isDataArrayTexture||q.isData3DTexture;if(k.isDepthTexture){let Jn=j.get(k),Cn=j.get(q),Bn=j.get(Jn.__renderTarget),Jh=j.get(Cn.__renderTarget);X.bindFramebuffer(F.READ_FRAMEBUFFER,Bn.__webglFramebuffer),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let Ps=0;Ps<Be;Ps++)Gt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(k).__webglTexture,Y,Ke+Ps),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,j.get(q).__webglTexture,Me,jt+Ps)),F.blitFramebuffer($e,tt,Ce,Le,gt,Pt,Ce,Le,F.DEPTH_BUFFER_BIT,F.NEAREST);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||k.isRenderTargetTexture||j.has(k)){let Jn=j.get(k),Cn=j.get(q);X.bindFramebuffer(F.READ_FRAMEBUFFER,yn),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,On);for(let Bn=0;Bn<Be;Bn++)Gt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jn.__webglTexture,Y,Ke+Bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jn.__webglTexture,Y),Zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Cn.__webglTexture,Me,jt+Bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Cn.__webglTexture,Me),Y!==0?F.blitFramebuffer($e,tt,Ce,Le,gt,Pt,Ce,Le,F.COLOR_BUFFER_BIT,F.NEAREST):Zn?F.copyTexSubImage3D(Ht,Me,gt,Pt,jt+Bn,$e,tt,Ce,Le):F.copyTexSubImage2D(Ht,Me,gt,Pt,$e,tt,Ce,Le);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zn?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Ht,Me,gt,Pt,jt,Ce,Le,Be,Dt,Je,zt.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ht,Me,gt,Pt,jt,Ce,Le,Be,Dt,zt.data):F.texSubImage3D(Ht,Me,gt,Pt,jt,Ce,Le,Be,Dt,Je,zt):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,gt,Pt,Ce,Le,Dt,Je,zt.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,gt,Pt,zt.width,zt.height,Dt,zt.data):F.texSubImage2D(F.TEXTURE_2D,Me,gt,Pt,Ce,Le,Dt,Je,zt);F.pixelStorei(F.UNPACK_ROW_LENGTH,wt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Gn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Lo),Me===0&&q.generateMipmaps&&F.generateMipmap(Ht),X.unbindTexture()},this.initRenderTarget=function(k){j.get(k).__webglFramebuffer===void 0&&te.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?te.setTextureCube(k,0):k.isData3DTexture?te.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?te.setTexture2DArray(k,0):te.setTexture2D(k,0),X.unbindTexture()},this.resetState=function(){T=0,A=0,w=null,X.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function eg(s=document,e=nh){let t=s.querySelectorAll("script[data-bayside-asset]"),n=s.documentElement?.dataset?.publicRoot;if(n&&!t.length){let o=new URL(n,s.baseURI),a=s.documentElement.dataset.lightVersion;return e.setURLModifier(c=>{if(!c.startsWith("/assets/"))return c;let l=new URL(c.slice(1),o);return a&&/^\/assets\/(irradiance|air|trueno-light|city-light)\.bin$/.test(c)&&l.searchParams.set("v",a),l.href}),()=>e.setURLModifier(void 0)}if(!t.length)return;let i=new Map,r=new Map;for(let o of t)i.set("/assets/"+o.dataset.baysideAsset,o);return e.setURLModifier(o=>{if(r.has(o))return r.get(o);let a=i.get(o);if(!a)return o;let c=a.textContent,l=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(c):x_(c),h=URL.createObjectURL(new Blob([l],{type:a.type}));return r.set(o,h),i.delete(o),a.remove(),h}),()=>{for(let o of r.values())URL.revokeObjectURL(o);e.setURLModifier(void 0),r.clear()}}function x_(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function ng(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new at,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=tg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=tg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function tg(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new kt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Lf(s,e){if(e===of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===uo||e===Da){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===uo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var lh=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);o=Ji.resolveURL(l,this.path)}else o=Ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ki(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ag){try{o[mt.KHR_BINARY_GLTF]=new ed(e)}catch(u){i&&i(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ad(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new Nf;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new td(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new nd;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new id;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function b_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uf=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Js(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Zs(h),l.distance=u;break;case"spot":l=new Ks(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Nf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(i)}},zf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},qf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Zf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Jf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},$f=class{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Qf=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Ae,g=new U,p=new Rt,M=new U(1,1,1),_=new Ot(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(g,p,M));for(let y in c)if(y==="_COLOR_0"){let S=c[y];_.instanceColor=new xn(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);It.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ag="glTF",ka=12,ig={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ag)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ka,r=new DataView(e,ka),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===ig.JSON){let l=new Uint8Array(e,ka+o,a);this.content=n.decode(l)}else if(c===ig.BIN){let l=ka+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=rd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=rd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=xo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,on,f)})})}},nd=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},id=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},hh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,M=1-g,_=p-f+u;for(let y=0;y!==a;y++){let S=o[x+y+a],T=o[x+y+c]*h,A=o[m+y+a],w=o[m+y]*h;r[y]=M*S+_*T+g*A+p*w}return r}},v_=new Rt,sd=class extends hh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return v_.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sg={9728:$t,9729:ot,9984:vl,9985:ao,9986:tr,9987:Ut},rg={33071:ei,33648:Gr,10497:pn},Df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y_={CUBICSPLINE:void 0,LINEAR:Os,STEP:zs},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function __(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function ar(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function M_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function w_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function S_(s){let e,t=s.extensions&&s.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kf(t.attributes):e=s.indices+":"+kf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kf(s.targets[n]);return e}function kf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function od(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var A_=new Ae,ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new js(this.options.manager):this.textureLoader=new Aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ki(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ar(r,a,i),Ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ji.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Df[i.type],a=xo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new kt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Df[i.type],l=xo[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(M);_||(x=new l(a,p*d,i.count*d/h),_=new vs(x,d/h),t.cache.add(M,_)),g=new bi(_,c,f%d/h,m)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),g=new kt(x,c,m);if(i.sparse!==void 0){let p=Df.SCALAR,M=xo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new M(o[1],_,i.sparse.count*p),T=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,w=S.length;A<w;A++){let v=S[A];if(g.setX(v,T[A*c]),c>=2&&g.setY(v,T[A*c+1]),c>=3&&g.setZ(v,T[A*c+2]),c>=4&&g.setW(v,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=sg[f.magFilter]||ot,h.minFilter=sg[f.minFilter]||Ut,h.wrapS=rg[f.wrapS]||pn,h.wrapT=rg[f.wrapT]||pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==ot,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new an(x);g.needsUpdate=!0,f(g)}),t.load(Ji.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ai(u,o),u.userData.mimeType=o.mimeType||T_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new to,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new eo,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){let u=i[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let h=r.alphaMode||Ff.OPAQUE;if(h===Ff.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ff.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ut){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ft)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&ar(i,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return og(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=S_(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=og(new at,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?__(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,M=l[d];if(g.mode===ii.TRIANGLES||g.mode===ii.TRIANGLE_STRIP||g.mode===ii.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new sa(x,M):new We(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ii.TRIANGLE_STRIP?p.geometry=Lf(p.geometry,Da):g.mode===ii.TRIANGLE_FAN&&(p.geometry=Lf(p.geometry,uo));else if(g.mode===ii.LINES)p=new oa(x,M);else if(g.mode===ii.LINE_STRIP)p=new Hs(x,M);else if(g.mode===ii.LINE_LOOP)p=new aa(x,M);else if(g.mode===ii.POINTS)p=new Gs(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&w_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),g.extensions&&ar(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ar(i,u[0],r),u[0];let f=new rt;r.extensions&&ar(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Ze.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ae;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ra(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let _=0,y=f.length;_<y;_++){let S=f[_],T=d[_],A=m[_],w=x[_],v=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let b=n._createAnimationTracks(S,T,A,w,v);if(b)for(let E=0;E<b.length;E++)p.push(b[E])}let M=new Ma(r,void 0,p);return Ai(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,A_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new $r:l.length>1?h=new rt:l.length===1?h=l[0]:h=new It,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&ar(n,h,r),r.matrix!==void 0){let u=new Ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new rt;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Dn||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=yi;break;case _s.rotation:l=_i;break;case _s.translation:case _s.scale:l=Mi;break;default:n.itemSize===1?l=yi:l=Mi;break}let h=i.interpolation!==void 0?y_[i.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+_s[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=od(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof _i?sd:hh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E_(s,e,t){let n=e.attributes,i=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=od(xo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=od(xo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Qt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function og(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=rd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return xt.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Ai(s,e),E_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?M_(s,e.targets,t):s})}var cg=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var M=new Uint8Array(p.length),_=0;_<p.length;++_){var y=p.charCodeAt(_);M[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<p.length;++_)M[S++]=M[_]<60?n[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,S)}function c(p,M,_,y,S,T,A){var w=p.exports.sbrk,v=y+3&-4,b=w(v*S),E=w(T.length),R=new Uint8Array(p.exports.memory.buffer);R.set(T,E);var C=M(b,y,S,E,T.length);if(C==0&&A&&A(b,v,S),_.set(R.subarray(b,b+y*S)),w(b-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var M={object:new Worker(p),pending:0,requests:{}};return M.object.onmessage=function(_){var y=_.data;M.pending-=y.count,M.requests[y.id][y.action](y.value),delete M.requests[y.id]},M}function m(p){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([M],{type:"text/javascript"}),y=URL.createObjectURL(_),S=u.length;S<p;++S)u[S]=d(y);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function x(p,M,_,y,S){for(var T=u[0],A=1;A<u.length;++A)u[A].pending<T.pending&&(T=u[A]);return new Promise(function(w,v){var b=new Uint8Array(_),E=++f;T.pending+=p,T.requests[E]={resolve:w,reject:v},T.object.postMessage({id:E,count:p,size:M,source:b,mode:y,filter:S},[b.buffer])})}function g(p){var M=p.data;if(!M.id)return self.close();self.ready.then(function(_){try{var y=new Uint8Array(M.count*M.size);c(_,_.exports[M.mode],y,M.count,M.size,M.source,_.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:M.id,count:M.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,M,_,y,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,M,_,y,r.exports[l[S]])},decodeIndexBuffer:function(p,M,_,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,M,_,y)},decodeIndexSequence:function(p,M,_,y){c(r,r.exports.meshopt_decodeIndexSequence,p,M,_,y)},decodeGltfBuffer:function(p,M,_,y,S,T){c(r,r.exports[h[S]],p,M,_,y,r.exports[l[T]])},decodeGltfBufferAsync:function(p,M,_,y,S){return u.length>0?x(p,M,_,h[y],l[S]):o.then(function(){var T=new Uint8Array(p*M);return c(r,r.exports[h[y]],T,p,M,_,r.exports[l[S]]),T})}}})();var uh=class extends wa{constructor(e){super(e),this.type=nn}parse(e){let o=function(w,v){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(v||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(v||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(v||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(v||""))}},u=function(w,v,b){v=v||1024;let R=w.pos,C=-1,I=0,P="",L=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));for(;0>(C=L.indexOf(`
`))&&I<v&&R<w.byteLength;)P+=L,I+=L.length,R+=128,L+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));return-1<C?(b!==!1&&(w.pos+=I+C+1),P+L.slice(0,C)):!1},f=function(w){let v=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},P,L;for((w.pos>=w.byteLength||!(P=u(w)))&&o(1,"no header found"),(L=P.match(v))||o(3,"bad initial token"),I.valid|=1,I.programtype=L[1],I.string+=P+`
`;P=u(w),P!==!1;){if(I.string+=P+`
`,P.charAt(0)==="#"){I.comments+=P+`
`;continue}if((L=P.match(b))&&(I.gamma=parseFloat(L[1])),(L=P.match(E))&&(I.exposure=parseFloat(L[1])),(L=P.match(R))&&(I.valid|=2,I.format=L[1]),(L=P.match(C))&&(I.valid|=4,I.height=parseInt(L[1],10),I.width=parseInt(L[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},d=function(w,v,b){let E=v;if(E<8||E>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);E!==(w[2]<<8|w[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*v*b);R.length||o(4,"unable to allocate buffer space");let C=0,I=0,P=4*E,L=new Uint8Array(4),O=new Uint8Array(P),z=b;for(;z>0&&I<w.byteLength;){I+4>w.byteLength&&o(1),L[0]=w[I++],L[1]=w[I++],L[2]=w[I++],L[3]=w[I++],(L[0]!=2||L[1]!=2||(L[2]<<8|L[3])!=E)&&o(3,"bad rgbe scanline format");let ee=0,$;for(;ee<P&&I<w.byteLength;){$=w[I++];let ue=$>128;if(ue&&($-=128),($===0||ee+$>P)&&o(3,"bad scanline data"),ue){let ce=w[I++];for(let xe=0;xe<$;xe++)O[ee++]=ce}else O.set(w.subarray(I,I+$),ee),ee+=$,I+=$}let oe=E;for(let ue=0;ue<oe;ue++){let ce=0;R[C]=O[ue+ce],ce+=E,R[C+1]=O[ue+ce],ce+=E,R[C+2]=O[ue+ce],ce+=E,R[C+3]=O[ue+ce],C+=4}z--}return R},m=function(w,v,b,E){let R=w[v+3],C=Math.pow(2,R-128)/255;b[E+0]=w[v+0]*C,b[E+1]=w[v+1]*C,b[E+2]=w[v+2]*C,b[E+3]=1},x=function(w,v,b,E){let R=w[v+3],C=Math.pow(2,R-128)/255;b[E+0]=bs.toHalfFloat(Math.min(w[v+0]*C,65504)),b[E+1]=bs.toHalfFloat(Math.min(w[v+1]*C,65504)),b[E+2]=bs.toHalfFloat(Math.min(w[v+2]*C,65504)),b[E+3]=bs.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=f(g),M=p.width,_=p.height,y=d(g.subarray(g.pos),M,_),S,T,A;switch(this.type){case Sn:A=y.length/4;let w=new Float32Array(A*4);for(let b=0;b<A;b++)m(y,b*4,w,b*4);S=w,T=Sn;break;case nn:A=y.length/4;let v=new Uint16Array(A*4);for(let b=0;b<A;b++)x(y,b*4,v,b*4);S=v,T=nn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:_,data:S,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case Sn:case nn:o.colorSpace=on,o.minFilter=ot,o.magFilter=ot,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var bo=(s,e,t)=>Math.max(e,Math.min(s,t)),cd=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function cr(s,e,t){let n=bo((t-s)/(e-s),0,1);return n*n*(3-2*n)}var ld=[0,15,24,34,45,56,70],lg=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost"],Ua=class{constructor(e){this.car=e,this.previous={},this.visible={},this.reset()}reset(){this.beforeStep(),this.at(1)}beforeStep(){for(let e of lg)this.previous[e]=this.car[e]}at(e){let{car:t,visible:n,previous:i}=this;for(let r of lg)n[r]=i[r]+(t[r]-i[r])*e;return n.gear=t.gear,n.boosting=t.boosting,n}},vo=class{constructor(){this.reset()}reset(e=0,t=0,n=0){this.x=e,this.z=t,this.heading=n,this.vx=this.vz=this.speed=0,this.steerAngle=this.yawRate=this.slip=this.drift=0,this.accel=this.lateralAccel=this.wheelSpin=0,this.gear=1,this.rpm=900,this.boost=1,this.boosting=this._empty=!1,this._steering=this._kick=this._swing=this._reverseDelay=0}step(e,{throttle:t=0,brake:n=0,steer:i=0,handbrake:r=0,boost:o=0},a=0){let c=bo(a,0,1),l=Math.sin(this.heading),h=Math.cos(this.heading),u=-l*this.vx-h*this.vz,f=-h*this.vx+l*this.vz,d=Math.hypot(this.vx,this.vz),m=u<0||d===0&&n>0&&!t&&!this._reverseDelay,x=m?-1:1,g=Math.atan2(-f*x,Math.max(.001,Math.abs(u)));this._reverseDelay=u>0?.23:Math.max(0,this._reverseDelay-e),this._steering=cd(this._steering,i,i?9:14,e);let p=Math.abs(this._steering),M=m?0:cr(5,13,d),_=t*cr(.48-.13*c,.96,p)*cr(9,17,d);this._kick=M?Math.max(r,this._kick-e*(.64-.1*c)):0;let y=Math.max((.48+.079*c)*_,.86*this._kick),S=this._steering*M*(.055+y),A=g*S>=0&&Math.abs(S)<Math.abs(g)?3.6-2*r:6.4,w=bo((S-g)*A,-2.1,2.1);this._swing=cd(this._swing,w,18,e);let v=M*cr(.11,.56,Math.abs(g)),b=.24*v,E=this._steering*(1-b)+bo(g/.5,-1,1)*b,R=(16+3.5*v+2*r)*(1-.125*c),C=x*E*Math.min(d/5.6,1.42,R/Math.max(1,d));this.lateralAccel=x*d*C,this.yawRate=C+this._swing*M,this.heading+=this.yawRate*e,o||(this._empty=!1),this.boosting=!!(o&&t&&!m&&!r&&!n&&!this._empty&&this.boost>0),this.boosting?(this.boost=Math.max(0,this.boost-e*.3),this.boost||(this._empty=!0)):this.boost=Math.min(1,this.boost+e*(.035*M+.24*v));let I=m?n:t,P=m?t:n,L=m?6.5*Math.max(0,1-d/13):10/(1+d*.026),O=.34+.0012*d*d+(1-I)*1.15,z=E*E*(1.1+.002*d*d)+Math.abs(g)*(.5+.012*d*d),ee=r*(12-8*v*t),$=I*L+(this.boosting?8*o:0),oe=bo(d+e*($-O-z-(15-2.6*c)*P-ee),0,73);this.accel=x*(oe-d)/e,this.speed=oe,this.slip=(g+this._swing*e)*cr(0,2,oe),this.drift=m?0:cr(6,13,oe)*cr(.13,.55,Math.abs(this.slip));let ue=this.heading-this.slip;this.vx=-x*oe*Math.sin(ue),this.vz=-x*oe*Math.cos(ue),this.x+=this.vx*e,this.z+=this.vz*e;let ce=Math.atan(2.6*E/Math.max(5.6,d*d/R));if(this.steerAngle=bo(ce-this.slip*.78,-.64,.64),this.wheelSpin=x*oe/.335*(1+.23*this.drift*t)*(1-r),m)this.gear=-1;else{for(this.gear=Math.max(1,this.gear);this.gear<6&&oe>ld[this.gear];)this.gear++;for(;this.gear>1&&oe<ld[this.gear-1]*.84;)this.gear--}let xe=7350*oe/(m?15:ld[this.gear]),Re=Math.max(900+1800*I,xe+1250*this.drift*t);this.rpm=cd(this.rpm,Math.min(7800,Re),13,e)}};var fi=10.4,lr=Object.freeze([111,459,562,787,1015,1308,1526,1760]),An=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),ht=(s,e,t)=>Math.max(e,Math.min(t,s)),fh=class{constructor(){let e=[[0,186],[0,75],[0,-72],[0,-105],[-24,-191],[-121,-234],[-191,-216],[-218,-158],[-271,-119],[-360,-149],[-424,-104],[-413,-34],[-348,26],[-342,82],[-396,161],[-370,250],[-267,299],[-209,277],[-186,209],[-126,191],[-90,257],[-39,273],[0,233]],t=new ys(e.map(([n,i])=>new U(n,0,i)),!0);t.arcLengthDivisions=8192,this.length=t.getLength(),this.points=t.getSpacedPoints(Math.ceil(this.length/1.4)),this.points.pop(),this.step=this.length/this.points.length,this.points.forEach((n,i)=>{let r=this.points[(i+1)%this.points.length],o=this.points[(i+this.points.length-1)%this.points.length];n.heading=Math.atan2(o.x-r.x,o.z-r.z),n.dx=r.x-n.x,n.dz=r.z-n.z,n.invD2=1/(n.dx*n.dx+n.dz*n.dz)})}at(e,t=0){let n=(e%this.length+this.length)%this.length/this.step,i=Math.floor(n),r=n-i,o=this.points[i%this.points.length],a=this.points[(i+1)%this.points.length],c=o.heading+An(a.heading,o.heading)*r;return{x:o.x+r*o.dx+Math.cos(c)*t,z:o.z+r*o.dz-Math.sin(c)*t,heading:c}}nearest(e,t){let n=1/0,i=0,r=0;for(let l=0;l<this.points.length;l++){let h=this.points[l],u=e-h.x,f=t-h.z;if(u*u+f*f>n+4)continue;let d=ht((h.dx*u+h.dz*f)*h.invD2,0,1),m=(u-h.dx*d)**2+(f-h.dz*d)**2;m<n&&(n=m,i=l,r=d)}let o=(i+r)*this.step,a=this.at(o),c=(e-a.x)*Math.cos(a.heading)-(t-a.z)*Math.sin(a.heading);return{...a,m:o,distance:Math.sqrt(n),lateral:c}}contain(e,t){let n=e.heading-t.heading,i=fi-(Math.abs(Math.cos(n))*.83+Math.abs(Math.sin(n))*2.07+.09);if(t.distance<=i)return 0;let r=Math.sign(t.lateral),o=r*Math.cos(t.heading),a=-r*Math.sin(t.heading);e.x=t.x+o*i,e.z=t.z+a*i;let c=Math.max(0,e.vx*o+e.vz*a),l=1-Math.min(.67,c*.031+.007);e.vx=(e.vx-1.18*c*o)*l,e.vz=(e.vz-1.18*c*a)*l;let h=t.heading+(Math.cos(n)<0?Math.PI:0);return e.heading+=An(h,e.heading)*Math.min(.84,.05+c*.042),c}};function R_(s,e,t){let n=s-e;return n-t*Math.round(n/t)}function C_(s,e){let t=e.x-s.x,n=e.z-s.z;if(t*t+n*n>21)return 0;let i=Math.cos(s.heading),r=Math.sin(s.heading),o=Math.cos(e.heading),a=Math.sin(e.heading),c=Math.abs(i*o+r*a),l=Math.abs(r*o-i*a),h=.84*(1+c)+2.09*l,u=2.09*(1+c)+.84*l,f=1/0,d=0,m=0;function x(_,y,S){let T=_*t+y*n,A=S-Math.abs(T);if(A<=0)return!0;if(A<f){let w=T<0?-1:1;f=A,d=w*_,m=w*y}return!1}if(x(i,-r,h)||x(o,-a,h)||x(r,i,u)||x(a,o,u))return 0;let g=f*.5+.001;s.x-=g*d,s.z-=g*m,e.x+=g*d,e.z+=g*m;let p=Math.max(0,(s.vx-e.vx)*d+(s.vz-e.vz)*m);if(!p)return 0;let M=.585*p;return s.vx-=M*d,s.vz-=M*m,e.vx+=M*d,e.vz+=M*m,p}var dh=class{constructor(e,t=0){this.track=e,this.car=new vo,this.best=t,this.active=!1,this.input={},this.link=this.longest=this.grace=0,this.near=!1,this.distance=0}reset(e,t){this.link=this.longest=this.grace=0,this.near=!1,this.hold=this.cooldown=this.time=0;let n=this.track.at(t.m+13,-2.25);this.car.reset(n.x,n.z,n.heading);let i=this.car.speed=e.speed;this.car.vx=-Math.sin(n.heading)*i,this.car.vz=-Math.cos(n.heading)*i,this.distance=Math.hypot(e.x-n.x,e.z-n.z),this.input={throttle:0,brake:0,handbrake:0,steer:0,boost:0}}step(e,t,n,i){if(!this.active)return 0;let{car:r,track:o,input:a}=this,c=o.nearest(r.x,r.z),l=R_(c.m,t.m,o.length),h=Math.max(9,.615*r.speed),u=An(o.at(c.m+32).heading,c.heading),f=-1.52+.66*Math.sin(c.m*.018)-ht(u*1.44,-1.52,1.52),d=Math.abs(l)<11?ht(f-.46*(t.lateral-f),-5,5):f,m=o.at(c.m+h,d),x=Math.atan2(r.x-m.x,r.z-m.z),g=An(x,r.heading-r.slip),p=Math.max(Math.abs(u),Math.abs(An(o.at(c.m+51).heading,o.at(c.m+22).heading))),M=ht(Math.sqrt(434/Math.max(p,.09)),19.8,46)*(1-.064*n),_=Math.max(0,e.speed+(12+.22*e.speed-l)*.62),y=Math.min(M,_);a.steer=ht(2.64*g,-1,1),a.throttle=ht(.26+(y-r.speed)*.75,0,1),a.brake=r.speed>.5?ht((r.speed-y-1.35)*.45,0,.84):0,a.boost=+(l<-22&&p<.17&&y>r.speed+2),this.hold=Math.max(0,this.hold-i),this.cooldown=Math.max(0,this.cooldown-i),!this.cooldown&&Math.abs(a.steer)>.57&&r.speed>14&&Math.abs(c.lateral)<5.8&&(this.hold=.115,this.cooldown=1.58),a.handbrake=+(this.hold>0),Math.abs(a.steer)>.64&&r.speed<y+1.3&&!a.brake&&(a.throttle=1),r.step(i,a,n);let S=C_(e,r);o.contain(r,o.nearest(r.x,r.z)),this.distance=Math.hypot(e.x-r.x,e.z-r.z);let T=e.slip*r.slip>0&&Math.abs(An(e.heading,r.heading))<.99;return this.near=this.distance<24&&Math.min(e.drift,r.drift)>.12&&T,this.time+=i,S>2.6?this.breakLink():this.near?(this.grace=1.55,this.link+=i,this.longest=Math.max(this.link,this.longest),this.best=Math.max(this.longest,this.best)):this.grace>0&&(this.grace-=i,this.grace<=0&&this.breakLink()),S}breakLink(){this.grace=this.link=0,this.near=!1}};var ph=class{constructor(e){this.track=e,this.hold=this.cooldown=0,this.input={brake:0,throttle:0,boost:0,back:0,handbrake:0,steer:0}}plan(e,t,n,i){let{track:r,input:o}=this,a=e.speed,c=Math.max(9,.57*a),l=_=>r.at(_).heading,h=44;for(let _=0;_<=77;_+=7){let y=t.m+_+12,S=Math.abs(An(l(y+12),l(y-12)))/24,T=Math.sqrt((14.94-n*1.8)/Math.max(1e-4,S)+Math.max(0,_-9)*24);h=Math.min(h,Math.max(18,T))}let u=An(l(t.m+32),t.heading),f=ht(-u*3,-2.72,2.72)+.72*Math.sin(t.m*.031)*Math.min(1,t.m/280),d=r.at(t.m+c,f),m=Math.atan2(e.x-d.x,e.z-d.z),x=An(m,e.heading-e.slip),g=2*a/Math.max(c,1)*x,p=Math.min(1.42,(16+3.3*e.drift)/Math.max(1,a))*(1-.115*n),M=ht(g/Math.max(.4,p),-1,1);return this.cooldown=Math.max(0,this.cooldown-i),this.hold=Math.max(0,this.hold-i),!this.cooldown&&Math.abs(M)>.68&&a>17.4&&Math.abs(t.lateral)<4.8&&(this.hold=.116,this.cooldown=1.49),o.handbrake=+(this.hold>0),o.steer=M,o.throttle=ht(.42+(h-a)*.84,0,1),o.brake=ht((a-h-.73)*.65,0,.97),Math.abs(M)>.69&&a<h+1.05&&o.brake<.16&&(o.throttle=1),o.boost=+(t.m>695&&t.m<737&&a<h-3.4&&Math.abs(M)<.21),o}};function hg(s){return!!(s.steer||s.handbrake||s.boost||s.throttle>.024||s.brake>.024)}var Ms=s=>Math.max(0,Math.min(1,s)),hr=()=>2*Math.random()-1,P_=2*Math.PI;function I_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(e*1.38),e);for(let n=0;n<2;n++){let i=t.getChannelData(n);for(let[o,a]of[[6.12,.33],[12,.23],[18.4,.19],[22.1,-.28],[27.2,.38],[41.1,-.15],[55.7,.13]]){let c=Math.round((o+n*(.07+o*.011))/343*e);i[c]+=a,i[c+1]+=a*.27}let r=0;for(let o=Math.floor(e*.033);o<i.length;o++){let a=o/e;r+=(hr()-r)*(.42-.19*a),i[o]+=r*.025*Math.exp(-4.73*a)*Math.sqrt(48e3/e)}}return t}function L_(s,e){let t=Math.round(s.sampleRate*32/30),n=s.createBuffer(1,t,s.sampleRate),i=s.createBuffer(1,t,s.sampleRate),r=n.getChannelData(0),o=i.getChannelData(0),a=t/(32*e),c=Array.from({length:e},()=>1+.07*hr());for(let l=0;l<32*e;l++){let h=Math.round((l+.02*hr())*a)+t,u=c[l%e]*(1+.08*hr()),f=l%2?.6:1;for(let d=0;d<3*a;d++){let m=d/a,x=(h+d)%t,g=P_*m,p=u*(1-Math.exp(-50*m));r[x]+=p*Math.exp(-2.7*m)*(Math.sin(g)+.6*Math.sin(2.15*g)+.42*Math.sin(4.1*g)+.35*hr()),o[x]+=f*p*Math.exp(-1.6*m)*(Math.sin(.51*g)+.47*Math.sin(1.52*g)+.26*Math.sin(3.2*g))}}for(let l of[r,o]){let h=l.reduce((u,f)=>u+f,0)/t;for(let u=0;u<t;u++)l[u]=Math.tanh((l[u]-h)*1.85)}return[n,i]}var mh=class{constructor(e=4){this.cylinders=e,this.muted=this.paused=!1,this.spool=this.throttle=this.cut=this.nextHit=0}unlock(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!e||this.disabled))try{this.ctx||this.setup(new e),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch(t){this.ctx?.close?.()?.catch(()=>{}),this.ctx=null,this.disabled=!0,console.warn("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",t)}}setMuted(e){this.muted=e,this.volume()}setPaused(e){this.paused=e,this.volume()}volume(){this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.paused?0:.61,this.ctx.currentTime,.015)}setup(e){this.ctx=e,this.bus=e.createGain(),this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=8,t.attack.value=.002,t.release.value=.12,this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=Math.min(17400,e.sampleRate*.45),this.cabin.Q.value=-.65,this.bus.connect(t).connect(this.cabin).connect(this.master).connect(e.destination);let n=e.createConvolver();n.normalize=!1,n.buffer=I_(e),this.room=e.createGain(),this.room.gain.value=0,this.bus.connect(n).connect(this.room).connect(t);let i=e.createChannelMerger(2),r=e.createGain();r.gain.value=.15,this.bus.connect(r);for(let l=0;l<2;l++){let h=e.createDelay(.1);h.delayTime.value=l?.049:.031,r.connect(h).connect(i,0,l)}i.connect(t),this.noise=e.createBuffer(1,3*e.sampleRate,e.sampleRate);let o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=hr();let[a,c]=L_(e,this.cylinders);this.ownPan=e.createStereoPanner(),this.ownGain=e.createGain(),this.ownPan.connect(this.ownGain).connect(this.bus),this.engine=this.layer("lowpass",.72,a,this.ownPan),this.partnerPan=e.createStereoPanner(),this.partnerPan.connect(this.bus),this.secondEngine=this.layer("lowpass",.67,a,this.partnerPan),this.intake=this.layer("lowpass",1.2,c,this.ownPan),this.combustion=this.layer("bandpass",.85,this.noise,this.ownPan),this.turbo=this.layer("bandpass",4,this.noise,this.ownPan),this.road=this.layer("lowpass",.55),this.rain=this.layer("bandpass",.52),this.spray=this.layer("highpass",.51),this.trainPan=e.createStereoPanner(),this.trainPan.connect(this.bus),this.flange=this.layer("bandpass",7.2,this.noise,this.trainPan),this.rail=this.layer("lowpass",.71,this.noise,this.trainPan),this.rubber=this.layer("bandpass",10,this.noise,this.ownPan),this.squeal=this.layer("bandpass",19,this.noise,this.ownPan),this.whistle=e.createOscillator(),this.whistleGain=e.createGain(),this.whistleGain.gain.value=0,this.whistle.connect(this.whistleGain).connect(this.ownPan),this.whistle.start(),this.volume()}layer(e,t,n=this.noise,i=this.bus){let r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;let o=this.ctx.createBiquadFilter();o.type=e,o.Q.value=t;let a=this.ctx.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(i),r.start(0,n===this.noise?Math.random()*n.duration:0),(c,l,h,u)=>{u&&r.playbackRate.setTargetAtTime(u,c,.023),o.frequency.setTargetAtTime(l,c,.035),a.gain.setTargetAtTime(h,c,.02)}}burst(e,t,n,i,r,o=!1){let a=this.ctx,c=o?a.createOscillator():a.createBufferSource(),l=a.createGain(),h=c;o||(c.buffer=this.noise,h=a.createBiquadFilter(),h.type="bandpass",h.Q.value=.9,c.connect(h)),h.frequency.setValueAtTime(t,e),h.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(r,e+.004),l.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(l).connect(this.bus),c.start(e),c.stop(e+i)}crash(e){if(!this.ctx||this.paused||this.muted||e<1)return;let t=this.ctx.currentTime;if(t<this.nextHit)return;this.nextHit=t+.15;let n=Ms(e/14);this.burst(t,170,38,.27,.52*n,!0),this.burst(t,1900,140,.64,1.8*n),this.burst(t+.04,3800,850,.4,.57*n)}bellow(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;for(let[n,i,r]of[[0,89,.16],[.062,102,.105],[.18,156,.059]])this.burst(t+n,i,i*.48,2.61,.76*r*e,!0),this.burst(t+n,i*4.1,i*1.27,2.39,1.82*e)}collapse(e){if(!this.ctx||this.paused||this.muted)return;let t=this.ctx.currentTime;this.burst(t,101,29,1.97,.49*e,!0),this.burst(t,1230,72,2.41,3.18*e),this.burst(t+.18,161,54,2.84,4.61*e);for(let n=0;n<8;n++){let i=n/8;this.burst(t+.04+i*i*1.78,2160-980*i,213+70*i,.81,.5*(1-i*.46)*e)}}update(e,{throttle:t=0,brake:n=0,handbrake:i=0},r,o,a,c,l,h){if(!this.ctx||this.paused||this.muted||this.ctx.state!=="running")return;let u=this.ctx.currentTime,f=o?.shelter||0,d=o?.rain||0;this.room.gain.setTargetAtTime(.42*f,u,.108),this.cabin.frequency.setTargetAtTime(a?3550:Math.min(17400,this.ctx.sampleRate*.45),u,.055);let m=Math.max(650,e.rpm),x=Ms(m/8e3),g=Ms(e.speed/65),p=e.boosting?1:0,M=e.gear>this.gear&&this.gear>0,_=this.throttle>.65&&t<.35;if(M&&(this.cut=u+.095),(M||_)&&this.spool>.32){this.burst(u,5200,1200,.5,.74*this.spool);for(let I=0;I<(M?1:3);I++){let P=u+.045+I*(.085+.022*hr()),L=this.spool/(I+1);this.burst(P,175,44,.12,.3*L,!0),this.burst(P,2900,280,.15,1.15*L)}this.spool*=.52}this.gear=e.gear,this.throttle=t;let y=u<this.cut?0:e.gear===-1?n:t;this.spool+=(y*Ms((x-.18)*1.7)-this.spool)*(1-Math.exp(-r*5));let S=h?.position||e,T=h?.heading??e.heading,A=Math.sqrt(h?.rate??1),w=(I,P,L)=>Math.max(-1,Math.min(1,(I*Math.cos(T)-P*Math.sin(T))/L)),v=1,b=1,E=0;if(h){let I=e.x-S.x,P=e.z-S.z,L=Math.max(1,Math.hypot(I,P));if(b=Ms(7/L)**.83,E=w(I,P,L),h.fixed){let O=(e.vx*I+e.vz*P)/L;v=343/(343+Math.min(85,Math.max(-85,O)))}}this.ownPan.pan.setTargetAtTime(E,u,.055),this.ownGain.gain.setTargetAtTime(b,u,.055);let R=m/3600*(1+(.015-.012*x)*Math.sin(17*u))*v*A;if(this.engine(u,340+1680*x+550*y,.2+.19*y+.07*x,R),this.intake(u,230+640*x,.08+.23*y,R),this.combustion(u,440+1170*x,.05+.34*x*y+.25*p),this.turbo(u,1500+2300*this.spool,.14*this.spool+.46*p),this.whistle.frequency.setTargetAtTime(920+2070*this.spool,u,.09),this.whistleGain.gain.setTargetAtTime(.012*this.spool,u,.08),this.road(u,370+g*1100,.43*g+.22*p),this.rain(u,a?1870:3520,(.096-.065*f)*d),this.spray(u,2800+910*g,(.066+.122*d)*g*(1-.56*f)),l?.active){let I=l.car,P=I.x-S.x,L=I.z-S.z,O=Math.max(1,Math.hypot(P,L)),z=Ms(7/O)*(.17+.095*l.input.throttle),ee=(((h?.fixed?0:e.vx)-I.vx)*P+((h?.fixed?0:e.vz)-I.vz)*L)/O,$=343/(343-Math.min(86,Math.max(-86,ee)));this.partnerPan.pan.setTargetAtTime(w(P,L,O),u,.046),this.secondEngine(u,342+I.rpm*.219,z,I.rpm/3600*$*A)}else this.secondEngine(u,380,0);if(c){let I=c.x-S.x,P=c.z-S.z,L=Math.hypot(I,P,c.y),O=(this.lastTrain-L)/Math.max(.01,r),z=this.lastTrain?343/(343-Math.max(-65,Math.min(65,O))):1;this.lastTrain=L;let ee=Ms((103-L)/91)**2;this.trainPan.pan.setTargetAtTime(w(I,P,L),u,.057),this.flange(u,1623*z,.125*ee,z),this.rail(u,367*z,.76*ee*(.77+.23*Math.cos(49*u)),z)}let C=Math.max(e.drift,i*.68*Ms(e.speed/10));this.rubber(u,850+260*C+83*Math.sin(u*13),1.35*C),this.squeal(u,1880-270*C+110*Math.sin(u*21),.87*C)}};var Yt=Math.random,Na=s=>Math.max(0,Math.min(1,s));function D_(){let e=new Uint8Array(16384),t=Float32Array.from({length:4096},Yt),n=(o,a)=>t[(a&63)*64+(o&63)];function i(o,a){let c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,f=h*h*(3-2*h),d=u*u*(3-2*u),m=(1-f)*n(c,l)+f*n(c+1,l),x=(1-f)*n(c,l+1)+f*n(c+1,l+1);return m+(x-m)*d}for(let o=0;o<e.length;o++){let a=(o%128+.5)*2/128-1,c=(Math.floor(o/128)+.5)*2/128-1,l=2.7*a+i(4*a,4*c),h=2.7*c+i(4*a+9,4*c),u=0;for(let d=1;d<=16;d*=2)u+=(i(d*l,d*h)-.5)/d;let f=Na(1-a*a-c*c);e[o]=255*Na(f*(f+u*1.2))}let r=new mn(e,128,128,ni);return r.generateMipmaps=!0,r.minFilter=Ut,r.magFilter=ot,r.needsUpdate=!0,r}var za=class{constructor(e,t,n,i,r,o,a){this.capacity=n,this.clock=t,this.track=o===1,this.limit=this.track?24:2.5,this.logSize=this.track?12288:o===2?3072:4608,this.log=new Float32Array(this.logSize*12),this.selected=new Uint16Array(n);let c=new $s,l=new Tt;c.index=l.index,c.setAttribute("position",l.attributes.position),this.buffer=new Ea(new Float32Array(n*12),12),this.buffer.setUsage(kn);for(let[u,f]of["a","b","c"].entries())c.setAttribute(f,new bi(this.buffer,4,u*4));let h=new dt({uniforms:{clock:t,cloud:{value:a},ambientMist:{value:new U(1,1,1)}},transparent:!0,depthWrite:!1,side:bt,blending:o===3?Fn:Hi,vertexShader:`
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
        }`});h.forceSinglePass=!0,this.mesh=new We(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=o,e.add(this.mesh),this.reset()}reset(){this.logIndex=this.count=0,this.snapshot=null,this.head=this.mesh.geometry.instanceCount=0,this.until=0,this.mesh.visible=!1,this.buffer.clearUpdateRanges()}emit(e,t,n,i,r,o,a,c,l,h,u,f){let d=this.buffer.array,m=this.head*12;d[m]=t,d[m+1]=n,d[m+2]=i,d[m+3]=r,d[m+4]=o,d[m+5]=a,d[m+6]=c,d[m+7]=l,d[m+8]=h,d[m+9]=u,d[m+10]=f,d[m+11]=this.clock.value;for(let g=0;g<12;g++)this.log[this.logIndex*12+g]=d[m+g];this.logIndex=(this.logIndex+1)%this.logSize,this.count=Math.min(this.logSize,this.count+1),this.buffer.addUpdateRange(m,12),this.buffer.needsUpdate=!0,this.head=(this.head+1)%this.capacity;let x=this.mesh.geometry;x.instanceCount=Math.min(x.instanceCount+1,this.capacity),this.until=Math.max(this.until,this.clock.value+e),this.mesh.visible=!0}seek(){let{buffer:e,mesh:t,selected:n,log:i,logSize:r,clock:o}=this;this.snapshot??(this.snapshot={data:e.array.slice(),count:t.geometry.instanceCount,visible:t.visible});let a=0;for(let c=0;c<this.count&&a<this.capacity;c++){let l=(this.logIndex+r-1-c)%r,h=l*12,u=o.value-i[h+11];if(u>this.limit)break;u>=-1e-4&&(this.track||u<i[h+7])&&(n[a++]=l)}for(let c=0;c<a;c++){let l=n[a-1-c]*12;for(let h=0;h<12;h++)e.array[c*12+h]=i[l+h]}t.geometry.instanceCount=a,t.visible=a>0,e.clearUpdateRanges(),a&&e.addUpdateRange(0,12*a),e.needsUpdate=!0}resume(){this.snapshot&&(this.buffer.array.set(this.snapshot.data),this.buffer.clearUpdateRanges(),this.buffer.needsUpdate=!0,this.mesh.geometry.instanceCount=this.snapshot.count,this.mesh.visible=this.snapshot.visible,this.snapshot=null)}},F_=`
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
`,k_=`
  float density = texture2D(cloud, coord).r;
  gl_FragColor = vec4(tint.rgb * (0.83 + density * 0.27), tint.a * density);
`,U_=`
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
`,N_=`
  float falloff = 1.0 - abs(2.0 * coord.y - 1.0);
  gl_FragColor = vec4(tint.rgb, tint.a * falloff * smoothstep(0.,0.9,coord.x));
`,z_=`
  if (age >= 24.0) { gl_Position = vec4(2.,2.,2.,1.); return; }
  vec4 edge = mix(a, b, coord.y);
  vec2 p = edge.xy + edge.zw * position.x * 2.0;
  vec4 eye = modelViewMatrix * vec4(p.x, 0.012, p.y, 1.);
  gl_Position = projectionMatrix * eye;
  coord.y = mix(c.x, c.y, coord.y);
  float fade = (1.0 - smoothstep(15.0, 24.0, age)) * (1.0 - smoothstep(25., 72., -eye.z));
  tint = vec4(0.005,0.008,0.012,c.z * fade);
`,O_=`
  float x = coord.x;
  float outer = smoothstep(0.,0.09,min(x, 1.0-x));
  float grooves = smoothstep(0.06,0.17,abs(fract(x*4.0 + 0.5) - 0.5));
  float rubber = 0.8 + 0.1*sin(93.0*x) + 0.1*sin(68.0*coord.y + abs(x-0.5)*12.0);
  gl_FragColor = vec4(tint.rgb, tint.a * outer * rubber * (0.52 + 0.48*grooves));
`,Oa=class{constructor(e){this.clock={value:0},this.tracks=new za(e,this.clock,3072,z_,O_,1),this.clouds=new za(e,this.clock,320,F_,k_,2,D_()),this.streaks=new za(e,this.clock,256,U_,N_,3),this.wheels=[{side:-1},{side:1}],this.reset()}reset(){this.liveTime=null,this.clock.value=0,this.tracks.reset(),this.clouds.reset(),this.streaks.reset();for(let e of this.wheels)e.mark=!1,e.smoke=e.drops=e.mist=e.length=0}rewind(e){this.liveTime??(this.liveTime=this.clock.value),this.clock.value=this.liveTime-e;for(let t of[this.tracks,this.clouds,this.streaks])t.seek()}resume(){if(this.liveTime!=null){this.clock.value=this.liveTime,this.liveTime=null;for(let e of[this.tracks,this.clouds,this.streaks])e.resume()}}impact(e,t,n,i,r){let o=Na(r/18);for(let a=0;a<70*o;a++){let c=Yt()*Math.PI*2,l=1+Yt()*(3+8*o),h=.12+Yt()*.44,u=.15+Yt()*.53;this.streaks.emit(u,e,.13+Yt()*.26,t,.018+Yt()*.032,n*h+Math.cos(c)*l,Yt()*4.8,i*h+Math.sin(c)*l,u,1,.009+Yt()*.026,Yt())}}update(e,t,n,i){if(this.clock.value+=n,i){let g=i.day*(1-.71*i.shelter);this.clouds.mesh.material.uniforms.ambientMist.value.set(.058+g*1.05,.09+g*.96,.134+g*.85)}for(let g of[this.clouds,this.streaks,this.tracks])this.clock.value>=g.until&&(g.mesh.visible=!1);let r=Math.sin(e.heading),o=Math.cos(e.heading),a=e.heading-e.slip,c=Na((e.speed-3)/24),l=c*(i?(i.wetness+.47*i.rain)*(1-.58*i.shelter):1),h=Math.max(e.drift,(t.handbrake||0)*c*.74),u=.098+.046*h,f=u*Math.cos(a),d=-u*Math.sin(a),m=t.brake||t.handbrake?1:.28,x=Math.min(n,.08);for(let g of this.wheels){let p=g.side,M=e.x+r*1.164+o*p*.71,_=e.z+o*1.164-r*p*.71,y=g.mark?Math.hypot(M-g.x,_-g.z):0;h<.09?g.mark=!1:(!g.mark||y>.32)&&(g.mark&&y<5&&(this.tracks.emit(24,g.x,g.z,g.nx,g.nz,M,_,f,d,g.length,g.length+y,.72*h),g.length=(g.length+y)%1e3),Object.assign(g,{mark:!0,x:M,z:_,nx:f,nz:d}));let S=Math.abs(e.wheelSpin*.335-e.speed),T=h*(.72+.28*Na(S/5))*(1-.39*l);for(g.smoke+=x*T*Math.min(57,20+e.speed),g.mist+=x*22*l,g.drops+=x*105*l;g.smoke>=1||g.mist>=1||g.drops>=1;){let A=Yt()*x,w=M-e.vx*A,v=_-e.vz*A,b=g.drops>=1,E=!b&&g.mist>=1,R=p*(Yt()+.2)*(b?2.4:1.35),C=b?.28+Yt()*.53:.12+Yt()*.22,I=e.vx*C+o*R,P=e.vz*C-r*R;if(b){g.drops--;let L=.12+Yt()*.25;this.streaks.emit(L,w,.09,v,-.014,I,Yt()*2.1,P,L,l*.44,.006+Yt()*.009,0)}else{E?g.mist--:g.smoke--;let L=E?.25+Yt()*.24:1.6+Yt()*.85,O=(E?-.82:.64)*(.84+Yt()*.62),z=E?.18*l:.38*T;this.clouds.emit(L,w,E?.12:.24,v,O,I,Yt(),P,L,z,Yt()*6.28,m)}}}}};var gh=class{constructor(e=!1){let t=this.n=e?64:96,n=this.h=e?12:18;this.scale=t/32,this.bytes=new Uint8Array(t*n*t),this.texture=new hi(this.bytes,t,n,t),this.texture.format=ni,this.texture.magFilter=this.texture.minFilter=ot,this.texture.needsUpdate=!0,this.anchor=new U,this.active=!1,this.uniforms={wheelMist:{value:this.texture},mistOrigin:{value:this.anchor},mistActive:{value:!1},secondMotor:{value:new Ve},rearPower:{value:new le}}}update(e,t,n,i){let{scale:r,anchor:o,uniforms:a}=this,c=t.clouds.mesh.visible||!!n?.clouds.mesh.visible;this.active=a.mistActive.value=c;let l=u=>.32+.68*Math.min(1,Math.max(0,-u.accel)*.135);if(a.rearPower.value.set(l(e),n?l(i):0),n&&a.secondMotor.value.set(i.x,i.z,Math.cos(i.heading),Math.sin(i.heading)),!c)return;let h=u=>Math.floor(u*r)/r-16;o.set(h(e.x),0,h(e.z)),this.bytes.fill(0),t.clouds.mesh.visible&&this.add(t),n?.clouds.mesh.visible&&this.add(n),this.texture.needsUpdate=!0}add(e){let t=e.clouds.buffer.array,n=e.clock.value,i=e.clouds.mesh.geometry.instanceCount,{scale:r,anchor:o}=this;for(let a=0;a<12*i;a+=12){let c=n-t[a+11],l=t[a+7];if(c>=l||c<-1e-4)continue;let h=(1-Math.exp(-1.9*c))/1.9,u=t[a+9]+c*Math.sin(5.7*t[a+9]),f=t[a+3]<0,d=t[a]+t[a+4]*h+Math.sin(u)*c*.3-o.x,m=t[a+2]+t[a+6]*h+Math.cos(u)*c*.3-o.z;if(d<0||d>32||m<0||m>32)continue;let x=t[a+1]+t[a+5]*h+(f?.04:.32)*c,g=Math.min(1,Math.max(0,c/l)),p=.54*Math.abs(t[a+3])*(1+(f?1.35:3.5)*Math.sqrt(g)),M=p*(f?.43:.88),_=Math.min(1,d*.46,m*.46,(32-d)*.46,(32-m)*.46),y=.76*t[a+8]*(1-g)*_/p;this.deposit(d*r-.5,x*r-.5,m*r-.5,Math.max(.92,p*r),Math.max(.87,M*r),y)}}deposit(e,t,n,i,r,o){let{n:a,h:c,bytes:l}=this,h=Math.max(0,Math.ceil(e-i)),u=Math.min(a-1,Math.floor(e+i)),f=Math.max(0,Math.ceil(t-r)),d=Math.min(c-1,Math.floor(t+r)),m=Math.max(0,Math.ceil(n-i)),x=Math.min(a-1,Math.floor(n+i)),g=1/(i*i),p=1/(r*r);for(let M=m;M<=x;M++)for(let _=f;_<=d;_++){let y=a*(c*M+_),S=1-(M-n)**2*g-(_-t)**2*p;if(!(S<=0))for(let T=h;T<=u;T++){let A=S-(T-e)**2*g;A>0&&(l[y+T]=Math.min(255,l[y+T]+Math.round(63.75*o*A*A)))}}}};var xh=class{constructor(e,t=0,n=0){this.length=e,this.record=t,this.bestLap=n,this.reset()}reset(){this.outlap=!1,this.total=this.lapTime=this.progress=this.last=0,this.lap=1,this.cancel()}join(e){this.reset(),this.progress=this.last=e,this.outlap=e>0}cancel(){this.streak=this.grace=this.chain=0,this.multiplier=1}bank(){let e=Math.round(this.chain);return this.total+=e,this.record=Math.max(this.record,this.total),this.cancel(),e}update(e,t,n,i){let r=t-this.last;r>this.length/2&&(r-=this.length),r<-this.length/2&&(r+=this.length),this.last=t,this.progress+=r,this.lapTime+=n;let o={};return i>3.3?(this.chain>3&&(o.lost=!0),this.cancel()):e.drift>.1&&e.speed>7?(this.streak+=n*e.drift,this.multiplier=ht(1+Math.floor(this.streak/1.04),1,5),this.grace=1.55,this.chain+=n*e.speed*e.drift*this.multiplier*12):this.grace>0&&(this.grace-=n,this.grace<=0&&(o.points=this.bank())),this.progress>=this.length-.005&&(this.progress-=this.length,this.outlap?this.outlap=!1:(this.lap++,o.lapTime=this.lapTime,this.bestLap=this.bestLap?Math.min(this.lapTime,this.bestLap):this.lapTime),this.lapTime=0,o.points=this.bank()),o}};var Ba=class s extends We{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;let n=this,i=t.color!==void 0?new me(t.color):new me(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Qn,u=new U,f=new U,d=new U,m=new Ae,x=new U(0,0,-1),g=new Ve,p=new U,M=new U,_=new Ve,y=new Ae,S=this.camera,T=new Xt(r,o,{samples:l,type:nn}),A=new dt({name:c.name!==void 0?c.name:"unspecified",uniforms:th.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(w,v,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),m.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(d),M.subVectors(f,x),M.reflect(u).negate(),M.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(M),S.far=b.far,S.updateMatrixWorld(),S.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=S.projectionMatrix;_.x=(Math.sign(g.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(g.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],g.multiplyScalar(2/g.dot(_)),R.elements[2]=g.x,R.elements[6]=g.y,R.elements[10]=g.z+1-a,R.elements[14]=g.w,n.visible=!1;let C=w.getRenderTarget(),I=w.xr.enabled,P=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(T),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(v,S),w.xr.enabled=I,w.shadowMap.autoUpdate=P,w.setRenderTarget(C);let L=b.viewport;L!==void 0&&w.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Ba.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Lt=Object.freeze({rows:4096,road:56,width:128,curb:4,probeCols:12,probeRows:1024,probeHeights:[.58,2.55],lateral:10.4,probeSpan:9.75,sun:[.53,.18,-1],hall:{lo:102,hi:206,side:13.6,bay:8}}),ug=[[0,[-13.57,0,206],[0,0,-104],[0,14,0],[1,0,0]],[512,[13.57,0,102],[0,0,104],[0,14,0],[-1,0,0]],[1024,[-13.6,11.8,206],[0,0,-104],[13.6,4.7,0],[.327,-.945,0]],[1536,[13.6,11.8,102],[0,0,104],[-13.6,4.7,0],[-.327,-.945,0]],[2048,[-13.6,.04,206],[0,0,-104],[4,0,0],[0,1,0]],[2560,[13.6,.04,102],[0,0,104],[-4,0,0],[0,1,0]]],fg=512,ur=Object.freeze({shape:[256,12,256],base:[-464,0,-296],span:[512,18,640]});function sn(s,e,t,n,i,r=[0,-1,0]){var a;((a=s.userData).sources??(a.sources=[])).push([...e,...t.map(c=>c*n),i,...r])}var dg=new en(1,1,1),B_=new vi(.5,.5,1,10),V_=new U(0,1,0),H_=new Rt,be=(s,e,t)=>new U(s,e,t),gn=(s,e,t)=>new Rt().setFromEuler(new Ln(s,e,t,"YXZ"));function St(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function di(s,e){let t=new Map,n=new me,i=new Ae,r=new U,o=new U,a=new Rt,c=new U;function l(m,x,g,p,M,_,y){let S=[m.id,x.id,y].join("/");t.has(S)||t.set(S,{geometry:m,material:x,casts:y,matrices:[],colors:[]});let T=t.get(S),A=Array.isArray(g)?n.fromArray(g):n.set(g);T.colors.push(A.r,A.g,A.b),i.compose(p,_,M).toArray(T.matrices,T.matrices.length)}function h(m,x,g,p,M,_,y,S,T=H_,A=!0){l(dg,m,x,o.set(g,p,M),c.set(_,y,S),T,A)}function u(m,x,g,p,M,_=0,y=!1){r.subVectors(p,g);let S=r.length();S<.001||l(_?dg:B_,m,x,o.lerpVectors(g,p,.5),c.set(M,S,_||M),a.setFromUnitVectors(V_,r.normalize()),y)}function f(m,x,g,p,M=!1){for(let _=1;_<g.length;_++)u(m,x,g[_-1],g[_],p,0,M)}function d(){for(let m of t.values()){let x=new Ot(m.geometry,m.material,m.colors.length/3);x.instanceMatrix.array.set(m.matrices),x.instanceColor=new xn(new Float32Array(m.colors),3),x.castShadow=m.casts&&!m.material.transparent&&!m.material.isMeshBasicMaterial,x.receiveShadow=!!m.material.isMeshStandardMaterial,x.name=e+" / "+m.material.name,m.material.isMeshBasicMaterial&&(x.userData.lightSource=!0),s.add(x)}}return{block:h,strut:u,run:f,commit:d}}function Ei(s,e,t,n=.4){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Kt(i);return r.colorSpace=ft,r.anisotropy=8,new qe({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.44})}function pg(s,e,{block:t,strut:n,run:i},r,o){let a=St(8960),c=new qe({name:"Tyre stock",roughness:.91,metalness:.02}),l=new qe({name:"Tool steel",roughness:.52,metalness:.39}),h=new qe({name:"Wooden pallets",roughness:.82});for(let C of[c,l,h])C.userData.lightChart="props";let u=1646628,f=11019804,d=10591630,m=12369068,x=13089175,g=[f,1790283,3426665,8536618],p=[[.201,-.078],[.203,-.097],[.213,-.103],[.228,-.098],[.267,-.109],[.289,-.104],[.309,-.084],[.315,-.058],[.306,-.053],[.315,-.048],[.315,-.006],[.306,-.001],[.315,.004],[.315,.049],[.306,.054],[.315,.059],[.309,.084],[.289,.104],[.267,.109],[.228,.098],[.213,.103],[.203,.097],[.201,.078],[.291,.065],[.291,-.065],[.201,-.078]],M=new va(p.map(([C,I])=>new le(C,I)),24),_=[],y=new me;function S(C,I,P,L,O=!1){let z=gn(O?Math.PI/2:0,L,0),ee=new Ae().compose(be(C,I,P),z,be(1,1,1));_.push([ee,.012+a()*.013])}let T=[[-1,106,1],[-1,122,2],[-1,146,3],[-1,162,0],[-1,178,2],[-1,194,1],[1,114,2],[1,130,0],[1,138,3],[1,154,1],[1,170,2],[1,186,0]];for(let[C,I,P]of T){let L=g[P],O=(ce,xe,Re)=>be(C*(12.22-ce),xe,I+C*Re),z=(ce,xe,Re,Q,ae,se,ye,Se,De=!1,He=0)=>{let F=O(Re,Q,ae);t(ce,xe,F.x,F.y,F.z,se,ye,Se,He?gn(0,He,0):void 0,De)},ee=(...ce)=>z(l,...ce),$=(ce,xe,Re,Q=u)=>n(l,Q,O(...ce),O(...xe),Re);if(P===0||P===2){ee(L,0,.676,-.81,.75,1.1,1.67,!0),ee(u,.38,.693,-.81,.02,1.02,1.53),ee(d,0,1.245,-.81,.86,.074,1.736);for(let xe=0;xe<7;xe++){let Re=a()<.17?.05+.23*a():0,Q=1.093-xe*.138;ee(L,.334+Re,Q,-.81,.15,.124,1.483),ee(m,.422+Re,Q+.048,-.81,.026,.022,1.42)}for(let xe of[-1,1])for(let Re of[-1,1])z(c,u,.29*xe,.06,-.81+.63*Re,.11,.142,.099);for(let xe=0;xe<4;xe++){let Re=-1.406+xe*.156;$([.19,1.28,Re],[.19,1.53,Re],.096,[x,f,3363681,d][xe]),$([.19,1.52,Re],[.19,1.57,Re],.049,xe%2?u:f)}ee(8859686,.18,1.371,-.32,.33,.207,.243),$([.32,1.367,-.32],[.522,1.367,-.32],.053,d),$([.52,1.214,-.14],[.52,1.491,-.451],.023,m);let ce=P===0?[1,.47,.224]:[.461,.89,1];$([-.286,1.28,-1.44],[-.44,1.97,-1.44],.036),$([-.44,1.97,-1.44],[.22,2.11,-1.05],.036),ee(u,.212,2.087,-1.046,.24,.153,.566,!0),z(o,ce.map(xe=>xe*5.72),.212,2.004,-1.046,.211,.029,.519),sn(s,O(.212,1.95,-1.046).toArray(),ce,11.2,.37,[-C*.54,-1,.03])}else{for(let ce of[.248,.947,1.642,2.332])ee(5267555,-.15,ce,-.77,.89,.066,1.91,!0);for(let ce of[.264,-.559])for(let xe of[-1.68,.145])ee(5923419,ce,1.212,xe,.055,2.39,.056,!0);$([-.565,.22,-1.61],[-.565,2.315,.136],.031),$([-.565,.22,.136],[-.565,2.315,-1.61],.031);for(let ce=0;ce<3;ce++)for(let xe=0;xe<3;xe++){if(a()<.19)continue;let Re=.219+a()*.313,Q=.291+.693*ce+Re*.5,ae=-1.354+.592*xe,se=a()*.114;z(h,a()<.52?9201479:11766104,-.174+se,Q,ae,.598,Re,.537,!0),z(h,x,.129+se,Q,ae,.013,Re,.053),ee(x,.133+se,Q+.037,ae+.116,.012,.081,.129)}}for(let ce=0;ce<3;ce++)z(h,6900015,-.083,.034,.73+ce*.824,1.03,.122,.132);for(let ce=0;ce<6;ce++)z(h,ce%2?9136967:7623990,-.084,.126,.673+ce*.331,1.03,.073,.282);if(P===1)for(let ce=0;ce<6;ce++){let xe=O(-.097,.485,.936+.216*ce);S(xe.x,xe.y,xe.z,0,!0)}else for(let ce of[1.043,1.806]){let xe=3+Math.floor(a()*5);for(let Re=0;Re<xe;Re++){let Q=O(-.06+.069*a(),.271+Re*.216,ce+.056*a());S(Q.x,Q.y,Q.z,a()*.25)}}let oe=O(-.04,2.32,-2.174),ue=[];for(let ce=0;ce<=72;ce++){let xe=ce*Math.PI/12;ue.push(be(oe.x+C*.0022*ce,oe.y-.47+.475*Math.cos(xe),oe.z+.288*Math.sin(xe)))}ue.push(O(.189,1.16,-1.89),O(.31,.67,-1.78),O(.34,.21,-1.62)),i(r,P%2?9516571:2238249,ue,.029),$([-.91,2.336,-2.174],[.26,2.336,-2.174],.067,d)}let A=new Ot(M,c,_.length);A.name="Service / spare tyres",_.forEach(([C,I],P)=>{A.setMatrixAt(P,C),A.setColorAt(P,y.setScalar(I))}),A.castShadow=A.receiveShadow=!0;let w=[],v=[0,2,4,7,15,18,20,22,24,25],b=p.length;for(let C=0;C<24;C+=2)for(let I=1;I<v.length;I++){let P=C*b+v[I-1],L=P+2*b,O=(C+2)*b+v[I],z=O-2*b;w.push(P,L,z,O,z,L)}let E=M.index,R=new Wi(w,1);A.onBeforeRender=(C,I,P)=>{let L=P.position;M.index=Math.abs(L.x)>48||L.z<59||L.z>249||L.y<0||P.parent?.isCubeCamera?R:E},A.onBeforeShadow=()=>{M.index=R},A.onAfterRender=A.onAfterShadow=()=>{M.index=E},e.add(A)}function mg(s){let e=new qe({name:"Salt-etched panes",roughness:.27,metalness:.22,transparent:!0,opacity:.233,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{etched:{value:s.concrete},worn:{value:s.cracks}}),t.vertexShader=`varying vec4 pane;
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
      `)},e}var{lo:Va,hi:yh,side:_h,bay:bh}=Lt.hall,fr=2172201,ws=3753803,vh=8665129,gg=3762018,xg=12091456;var bg=9737094,hd=15242793,vg=[4.75,5.8,6],G_=[8.7,2.75,.47],yg=[7.8,.075,.012];function ts(s,e){let t=Ze.smoothstep;return t(e,Va-8,Va+7)*(1-t(e,yh-7,yh+8))*(1-t(Math.abs(s),_h-1,_h+4))}function W_(){return Ei(1536,208,(s,e,t)=>{s.fillStyle="#152e33",s.fillRect(0,0,e,t),s.strokeStyle="#bcc3ae",s.lineWidth=4,s.strokeRect(9,9,e-18,t-18),s.fillStyle="#f8ab47",s.fillRect(16,16,202,176),s.fillStyle="#132630",s.font="900 161px Arial",s.fillText("07",26,161),s.fillStyle="#ecebdd",s.font="700 93px sans-serif",s.fillText("\u6771\u6E7E\u57E0\u982D  \u8377\u5F79\u4E0A\u5C4B",290,106),s.font="bold 47px Arial",s.fillText("E A S T   P I E R     /     T R A N S I T   S H E D",298,170),s.fillStyle="#f8ab47",s.fillRect(1216,29,4,151),s.textAlign="center",s.font="900 93px Arial",s.fillText("\u2191  \u2191",1375,145)},.32)}function X_(){return Ei(512,768,(s,e,t)=>{s.fillStyle="#e1dfbf",s.fillRect(0,0,e,t),s.fillStyle="#c1331c",s.fillRect(12,12,e-24,144),s.fillStyle="#fff",s.font="900 90px sans-serif",s.textAlign="center",s.fillText("\u706B\u6C17\u53B3\u7981",256,114),s.strokeStyle="#ac301c",s.lineWidth=30,s.beginPath(),s.arc(256,383,169,0,Math.PI*2),s.stroke(),s.fillStyle="#25282e",s.beginPath(),s.moveTo(252,234),s.bezierCurveTo(385,347,211,340,349,346),s.bezierCurveTo(375,583,100,539,171,364),s.bezierCurveTo(175,433,247,339,252,234),s.fill(),s.beginPath(),s.moveTo(130,261),s.lineTo(381,498),s.stroke(),s.font="bold 37px Arial",s.fillText("NO OPEN FLAMES",256,644),s.font="bold 39px sans-serif",s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916\u7ACB\u5165\u7981\u6B62",256,712);let n=St(127);for(let i=0;i<6500;i++)s.fillStyle=i%5?"#3e30211f":"#ddd7c24b",s.fillRect(e*n(),t*n(),n()*6,n()*5)},.08)}function _g(s,e){let t=new rt;t.name="East Pier \u2022 Transit Shed 07";let n=di(t,"Transit shed"),{block:i,strut:r,run:o,commit:a}=n,c=St(1248),l=(p,M,_)=>new qe({name:p,roughness:M,metalness:_}),h=l("Oxidized metal",.59,.48),u=l("Painted concrete",.85,.01),f=mg(e),d=new ut({name:"Luminous tubes"}),m=W_(),x=X_(),g=Ei(512,192,(p,M,_)=>{p.fillStyle="#1c191a",p.fillRect(0,0,M,_),p.strokeStyle="#eda23d",p.lineWidth=6,p.strokeRect(12,12,M-24,_-24),p.fillStyle="#efa538",p.font="bold 117px Arial",p.textAlign="center",p.fillText("12.5 t",256,134)},.13);h.userData.wear="paint",u.userData.wear="masonry",h.userData.lightChart=u.userData.lightChart="hall";for(let p of[-1,1]){let M=_h*p,_=gn(0,-p*Math.PI/2,0),y=(A,w,v,b=0,E=!1,R=ws)=>r(h,R,A,w,v,b,E),S=(A,w,v,b,E,R,C,I,P=!1)=>i(h,A,w,v,b,E,R,C,I,P);i(u,6843494,p*12.13,-.55,154,3.38,1.04,104),i(u,7432536,M+p*.21,1.04,154,.42,2.08,104),i(u,11906454,M+p*.21,11.33,154,.42,1.66,104),i(u,3165777,M-p*.03,.93,154,.045,1.51,104),S(hd,M-p*.062,1.78,154,.024,.073,104),S(fr,M-p*.045,2.12,154,.33,.115,104);let T=gn(0,0,-p*Math.atan2(4.7,13.6));for(let A=0;A<10;A++){let w=(A+.5)/10;i(h,A%3?5329743:5656131,p*(1-w)*13.6,11.967+4.7*w,154,1.466,.15,104,T),S(ws,p*(1-w)*13.6,11.74+4.7*w,154,.19,.19,104,T,!0)}i(h,fr,M-p*.08,10.49,154,.42,.26,104),i(h,gg,M-p*.41,8.58,154,.74,.32,104),S(xg,M-p*.91,8.53,154,.34,.055,104);for(let A=Va;A<=yh;A+=bh){let w=M-p*.53;i(h,ws,w,5.94,A,1.04,11.88,.16);for(let C of[-.52,.52])i(h,gg,w+C,5.83,A,.097,11.66,.58),S(5662043,w+C-p*.055,5.67,A,.05,11.24,.05);i(u,9012596,w,.448,A,1.58,.895,1.34),S(vh,w,.927,A,1.38,.134,.98);for(let C of[1.3,5.36,8.49,11.17]){S(4608589,w-p*.615,C,A,.11,.62,.59);for(let I of[-.196,.196])for(let P of[-.176,.176])S(bg,w-p*.691,C+P,A+I,.07,.058,.058)}let v=be(M-p*.83,8.9,A);y(v,be(p*8.98,11.68,A),.31,.31,!0),y(be(M,11.68,A),be(0,16.38,A),.35,.38,!0),y(be(M,11.56,A),be(0,11.56,A),.23,.22,!0);for(let C=0;C<9;C++){let I=P=>be(p*(_h-P*1.51),P%2?11.5+.517*P:11.58,A);y(I(C),I(C+1),.13,.14,!0),C%2&&y(I(C),be(I(C).x,11.64,A),.068,.074,!0)}if(A===yh)break;let b=A+4,E=p<0&&[118,134,166,182].includes(A),R=E?6.62:2.18;for(let C=1;C<7;C++)i(h,ws,M,(10.48+R)/2,A+C*bh/7,.14,10.48-R,.069);for(let C=1;C<=5;C++)2.18+1.385*C>=R&&i(h,ws,M,2.18+1.385*C,b,.14,.064,8);if(E){i(h,8549730,M+p*.09,4.35,b,.22,4.51,7.86);for(let C=0;C<25;C++)S(4275768,M-p*.043,2.24+.175*C,b,.058,.043,7.72);S(vh,M-p*.07,6.6,b,.42,.43,7.84)}for(let C=0;C<7;C++)for(let I=0;I<6;I++){let P=2.873+1.385*I;if(P<R||c()<.26)continue;let L=c();i(f,L<.25?9678246:L<.7?7901842:12963243,M+p*.075,P,A+(C+.5)*bh/7,.022,1.318,1.08,void 0,!1)}A%24===6&&(y(be(M-p*.1,2.18,A),be(M-p*.1,10.43,A+8),.096,.09,!0),y(be(M-p*.1,2.18,A+8),be(M-p*.1,10.43,A),.096,.09,!0)),(A-Va)%16===0&&(i(x,16777215,w-p*.73,3.6,A,.644,.967,.027,_,!1),S(ws,w-p*.94,5.66,A,.57,.16,1.38),i(d,G_,w-p*1.176,5.54,A,.195,.124,1.174,void 0,!1),sn(s,[w-p*1.198,5.39,A],[1,.414,.108],31,.61,[-p*.65,-1,0]));for(let C=0;C<3;C++){let I=2.53+.313*C;y(be(M-p*1.23,I,A),be(M-p*1.23,I,A+bh),.153-.03*C,0,!0,[vh,fr,bg][C]);for(let P of[.42,4,7.38])y(be(M-p*1.23,I,A+P),be(M-p*1.23,I,A+P+.083),.218-.03*C,0,!1,xg)}if(c()<.42){let C=M-p*1.34;o(h,vh,[be(C,2.52,A+.6),be(C,2.79,A+.3),be(C,6.36,A+.3),be(C,6.65,A+1),be(C,6.65,A+6.76),be(C,6.27,A+7.15),be(C,2.55,A+7.15)],.118),S(fr,C,4.65,A+.3,.45,.77,.62),i(d,yg,C-p*.233,4.82,A+.3,.018,.032,.273,void 0,!1)}for(let C=0;C<2;C++){let I=[],P=.33+c()*.8;for(let L=0;L<=8;L++)I.push(be(M-p*(1.46+C*.11),7.74-P*Math.sin(L/8*Math.PI),A+L));o(h,fr,I,.048)}for(let C of[-2,2]){let I=p*6.88,P=b+C,L=c()<.13;y(be(I,11.59,P),be(I,9.39,P),.049),S(ws,I,9.39,P,.44,.17,2.77,void 0,!0),i(d,L?5725276:vg,I,9.276,P,.33,.077,2.56,void 0,!1),L||sn(s,[I,9.125,P],[.56,.787,1],26,1.24)}S(ws,p*11.97,7.145,b,2.11,.119,8,void 0,!0),S(10374692,p*10.93,7.23,b,.074,.173,8);for(let C of[7.77,8.3])y(be(10.91*p,C,A),be(10.91*p,C,A+8),.058,0,!1,hd);for(let C=0;C<4;C++)S(12415797,p*10.91,7.78,A+C*2,.063,1.12,.067)}for(let A=0;A<8;A++){let w=Va+4+A*13;i(u,6708826,p*12,-4.4,w,2.12,8.65,2.22)}}for(let p of[126,178]){for(let _ of[-1.27,1.27]){i(h,11751201,0,9.34,p+_,25.73,1.174,.47);for(let y of[8.74,9.93])i(h,14383401,0,y,p+_,25.97,.131,.74);for(let y=-12;y<=12;y++)i(h,8861460,y,9.34,p+_,.072,1.06,.69,void 0,!1)}let M=p===126?-7.64:9.06;i(h,5257257,M,10.19,p,3.76,.92,3.56),i(h,14980402,M,8.426,p,2.45,.56,2.66);for(let _ of[-1,1])r(h,fr,be(M+_*.33,8.3,p),be(M+_*.21,6.81,p),.056),i(d,yg,M+_*.98,8.11,p+1.22,.143,.113,.143,void 0,!1);i(h,hd,M,6.71,p,.79,.6,.55),i(g,16777215,M,9.38,p+1.67,2.41,.92,.043,void 0,!1)}i(m,16777215,-.32,8.1,180,11.78,1.589,.115);for(let p of[-5,0,5])i(h,fr,p,8.41,179.68,.113,1.94,.077),i(d,vg,p,8.964,180.106,1.2,.055,.095,void 0,!1);return pg(s,t,n,h,d),a(),s.add(t),t}function ud(){let s=[],e=[],t=[],n=new me;function i(o,a,c,l=20,h=12){let u=new ys(a.map(([x,g,p])=>be(x,g,p))),f=s.length/3,d=be(...c),m=new U;for(let x=0;x<=l;x++){let g=x/l,p=u.getPoint(g),M=u.getTangent(g);d.addScaledVector(M,-M.dot(d)).normalize(),m.crossVectors(M,d).normalize();let _=g*(a.length-1),y=Math.min(a.length-2,Math.floor(_)),S=T=>Ze.lerp(a[y][T],a[y+1][T],_-y);n.set(o);for(let T=0;T<h;T++){let A=2*Math.PI*T/h,w=p.clone().addScaledVector(d,S(3)*Math.cos(A)).addScaledVector(m,S(4)*Math.sin(A));s.push(...w.toArray());let v=1-.062*Math.cos(8*A)-.12*Math.sin(g*Math.PI)**8;if(e.push(n.r*v,n.g*v,n.b*v),x>0){let b=f+x*h+T,E=f+x*h+(T+1)%h;t.push(b-h,E-h,b,E-h,E,b)}}}}function r(){let o=new at;return o.setAttribute("position",new Ue(s,3)),o.setAttribute("color",new Ue(e,3)),o.setIndex(t),o.computeVertexNormals(),o}return{piece:i,build:r}}var Ha=2106152,Ga=1118742,Mg=4145992,q_=12894388,wg=12924954;function j_(){let{piece:s,build:e}=ud(),t=[0,1,0];s(Ha,[[.199,-.053,.103,.026,.023],[.18,-.028,.067,.037,.027],[.164,-.006,.035,.047,.023],[.165,.002,.021,.045,.016],[.183,.003,.013,.039,.012],[.186,.004,.009,.03,.004]],t),s(Mg,[[.2,-.05,.103,.019,.015],[.191,-.027,.073,.032,.022],[.181,-.003,.043,.038,.013],[.187,.005,.027,.031,.006],[.19,.005,.021,.014,.001]],t);for(let n=0;n<4;n++){let i=.033-.021*n,r=.158-i*i*2.7,o=[.0108,.0111,.0101,.0091][n];s(n===0?Mg:Ha,[[r+.005,i-.009,.036,o,o],[r+.022,i,.022,o,o*1.1],[r+.025,i,0,o,o],[r+.014,i+.001,-.019,o,o],[r-.004,i+.002,-.023,o,o*.92],[r-.016,i+.003,-.014,o*.78,o*.81],[r-.016,i+.003,-.01,.003,.002]],t,21),s(Ga,[[r+.02,i,.025,o*.68,o*.57],[r+.028,i,.019,o*.92,o*.77],[r+.031,i,.01,o*.78,o*.48],[r+.031,i,.005,o*.32,.001]],t,8)}s(Ha,[[.169,-.016,.055,.023,.02],[.146,-.004,.03,.019,.016],[.142,.014,.016,.014,.015],[.141,.037,.006,.013,.012],[.141,.053,-.003,.011,.011],[.141,.057,-.003,.004,.002]],[1,0,0]);for(let n=0;n<2;n++){let i=n?1:-1;s(n?wg:q_,[[.207,-.043+i*.021,.094,.002,.002],[.207,-.022+i*.028,.065,.0028,.0028],[.19,.002+i*.034,.043,.0022,.0022],[.19,.009+i*.033,.025,.001,.001]],t,14,6)}for(let[n,i]of[Ha,Ga,wg,Ga].entries()){let r=.091+n*.0095;s(i,[[.2,-.05,r,.036,.032],[.201,-.054,r+.004,.038,.035],[.203,-.056,r+.011,.037,.033]],[1,0,0],4)}return e()}function Y_(){let{piece:s,build:e}=ud(),t=[];for(let n=0;n<=22;n++){let i=n/22,r=.036+.031*i+.005*Math.sin(i*54)+.002*Math.cos(i*103);t.push([0,i,0,r,r*.9])}return s(1579553,t,[1,0,0],55,18),e()}function Sg(s,e){let t=j_(),n=Y_(),i=new qe({name:"Stitched driving gloves",vertexColors:!0,roughness:.83,metalness:.022,emissive:526344,side:bt}),r=be(0,1,0),o=[];for(let c of[-1,1]){let l=new We(t,i);l.scale.x=c;let h=c*.195;l.rotation.z=h,s.add(l);let u=be(.204,-.056,.12),f=new We(n,i);e.add(f),o.push({glove:l,forearm:f,wrist:u,elbow:be(.367+c*.232,.523,.136)})}let a=new U;return c=>{s.updateMatrix();for(let{glove:l,forearm:h,wrist:u,elbow:f}of o)l.visible=h.visible=c,c&&(l.updateMatrix(),h.position.copy(u).applyMatrix4(l.matrix).applyMatrix4(s.matrix),a.subVectors(f,h.position),h.scale.y=a.length(),h.quaternion.setFromUnitVectors(r,a.normalize()))}}function K_(){let{piece:s,build:e}=ud(),t=[1,0,0];s(Ha,[[0,.357,.15,.071,.055],[0,.418,.147,.143,.099],[0,.582,.168,.149,.119],[0,.767,.231,.179,.129],[0,.816,.259,.193,.112],[0,.86,.26,.125,.089],[0,.882,.26,.031,.044]],t,26,18);for(let n of[-1,1]){let i=n*.161,r=n*.092;s(Ga,[[i*.71,.84,.247,.054,.053],[i,.802,.231,.082,.082],[n*.195,.714,.192,.069,.064],[n*.216,.602,.147,.062,.068],[n*.232,.523,.136,.064,.056],[n*.235,.493,.132,.022,.025]],t,18,13),s(8726551,[[r,.463,.088,.022,.011],[r*.81,.619,.051,.025,.012],[r,.764,.105,.026,.011],[r,.854,.169,.026,.013],[r,.87,.26,.025,.012],[r,.842,.362,.022,.014]],t,18,9),s(11248263,[[i,.831,.18,.011,.008],[n*.217,.819,.213,.012,.01],[n*.24,.724,.146,.011,.009],[n*.26,.61,.117,.008,.008]],[0,0,1],12,8)}return s(Ga,[[0,.817,.258,.074,.067],[0,.849,.252,.084,.079],[0,.945,.237,.073,.071]],t),e()}function Z_(){let s=[],e=[],t=[],n=[],i=[[-.143,.064,.114,.04],[-.137,.089,.152,.08],[-.128,.106,.165,.102],[-.119,.113,.17,.116],[-.092,.126,.174,.125],[-.061,.131,.166,.137],[-.044,.132,.159,.145],[-.033,.132,.157,.148],[.006,.133,.153,.152],[.048,.13,.141,.143],[.059,.126,.136,.14],[.065,.123,.127,.139],[.088,.112,.111,.13],[.115,.093,.086,.101],[.138,.068,.061,.072],[.149,.046,.036,.045],[.155,.012,.01,.017],[.156,2e-4,2e-4,2e-4]],r=72,o=new me;for(let f=0;f<i.length-1;f++)for(let d=0;d<r;d++){let m=(d+.5-r/2)*2*Math.PI/r,x=Math.abs(m)<1.44,g=f>=6&&f<=9&&x,p=x&&(f===6||f===9||Math.abs(m)>1.306&&g),M=f===2||f===10,_=f===4&&Math.abs(m)<.4||f===11&&Math.abs(Math.abs(m)-.61)<.095,y=Math.abs(m)>.61&&Math.abs(m)<.887&&f>10,S=p||_||f===0?1053463:g?1515818:M?12990489:y?3159610:15392714,T=s.length/3;for(let[A,w]of[[d,f],[d+1,f],[d+1,f+1],[d,f+1]]){let[v,b,E,R]=i[w],C=(A-r/2)*2*Math.PI/r,I=Math.cos(C),P=g?1.022:1;s.push(b*Math.sin(C)*P,v,-I*(I>0?E:R)*P),o.set(S),e.push(o.r,o.g,o.b),n.push(g?1:0)}t.push(T,T+2,T+1,T,T+3,T+2)}let a=new at;a.setAttribute("position",new Ue(s,3)),a.setAttribute("color",new Ue(e,3)),a.setAttribute("visor",new Ue(n,1)),a.setIndex(t),a.computeVertexNormals();let c=a.attributes.position,l=a.attributes.normal,h=new Map,u=[];for(let f=0;f<c.count;f++){let d=[c.getX(f),c.getY(f),c.getZ(f)].map(m=>Math.round(m*1e4)).join();u.push(d),h.has(d)||h.set(d,new U),h.get(d).add(new U().fromBufferAttribute(l,f))}for(let f of h.values())f.normalize();for(let f=0;f<u.length;f++){let d=h.get(u[f]);l.setXYZ(f,d.x,d.y,d.z)}return a}function Tg(s){let e=new rt;e.name="Pilot",e.position.x=.3668;let t=new qe({name:"Harness and suit",vertexColors:!0,side:bt,roughness:.87}),n=new qe({name:"Enamel and visor",vertexColors:!0,roughness:.24,metalness:.14,envMapIntensity:.41});n.onBeforeCompile=o=>{o.vertexShader=`attribute float visor;varying float reflective;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
reflective=visor;`),o.fragmentShader=`varying float reflective;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.29,.123,reflective);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.117,.79,reflective);")};let i=new We(Z_(),n);i.name="Full-face helmet";let r=new We(K_(),t);return r.receiveShadow=i.receiveShadow=!0,e.add(r,i),s.add(e),(o,a)=>{e.visible=!a;let c=Ze.clamp(o.lateralAccel/18,-1,1),l=Ze.clamp(o.accel/15,-1,1);i.position.set(c*.014,1.043,.247+.008*l),i.rotation.set(.046+l*.035,.16*c-.68*o.slip,-.088*c,"YXZ")}}function J_(s){let e=document.createElement("canvas");e.width=896,e.height=224;let t=e.getContext("2d"),n=new Kt(e);n.colorSpace=ft,n.anisotropy=4;let i=new We(new Tt(.278,.0695),new ut({name:"Fluorescent digital cluster",map:n,color:new me(1.34,1.43,1.46)}));i.position.set(.3668,.795,-.534),i.rotation.x=-.19,s.add(i);let r="#60ffdf",o="#0f2725",a="#ff612c",c=[63,6,91,79,102,109,125,7,127,111];function l(u,f,d){let m=c[d]||0;t.save(),t.translate(u,f),t.transform(1,0,-.079,1,0,0);for(let[x,[g,p,M]]of[[4,0,0],[63,4,1],[63,72,1],[4,135,0],[0,72,1],[0,4,1],[4,67,0]].entries())t.save(),t.translate(g,p),M&&t.rotate(Math.PI/2),t.fillStyle=m&1<<x?r:o,t.beginPath(),t.moveTo(0,0),t.lineTo(7,-7),t.lineTo(50,-7),t.lineTo(57,0),t.lineTo(50,7),t.lineTo(7,7),t.closePath(),t.fill(),t.restore();t.restore()}let h="";return(u,f)=>{if(i.visible=f,!f)return;let d=Math.round(u.speed*3.6),m=Math.round(u.rpm/200),x=[d,m,u.gear,Math.round(u.boost*12)].join("/");if(h!==x){h=x,t.fillStyle="#060c0c",t.fillRect(0,0,896,224),t.textAlign="left",t.fillStyle=r,t.font="bold 22px Arial",t.fillText("\xD71000 r/min",24,38);for(let g=0;g<=40;g++){let p=28+g*6.6,M=14+75*Math.pow(g/40,1.7);t.fillStyle=g<=m?g<33?r:a:o,t.fillRect(p,157-M,5,M),g%5===0&&(t.fillStyle=g<33?r:a,t.fillText(g/5,p-4,188),t.fillRect(p,145-M,6,7))}l(337,39,d>=100?Math.floor(d/100):-1),l(420,39,d>=10?Math.floor(d/10)%10:-1),l(503,39,d%10),t.fillStyle=r,t.font="bold 22px Arial",t.fillText("km/h",494,205),t.fillStyle=m>34?a:"#e0eee3",t.font="bold 87px monospace",t.fillText(u.gear<0?"R":u.gear,632,128),t.font="bold 19px Arial",t.fillText("N\u2082O",638,196);for(let g=0;g<12;g++)t.fillStyle=g/12<u.boost?r:o,t.fillRect(638+g*17,146,14,20);n.needsUpdate=!0}}}var ns={low:.069,range:1.505,rate:5.62,axes:[-.059,.538]};function $_(s){let e=new rt;e.name="Windshield linkage";let t=new qe({name:"Wiper blade",color:1382688,roughness:.56,metalness:.27}),n=new en(1,1,1),i=[];for(let h of ns.axes)for(let[u,f,d,m]of[[0,.363,.011,.017],[.12,.37,.008,.007],[.37,.632,.008,.007]]){let x=new We(n,t);e.add(x),i.push({pivot:h,from:u,to:f,width:d,offset:m,blade:x})}s.add(e);let r=be(0,0,0),o=be(0,0,0),a=be(0,0,0),c=be(1,0,0);function l(h,u,f,d,m){let x=u-Math.cos(d)*f,g=f*Math.sin(d);return h.set(x,.865+g*.5+m,-.778+g*.866+.193*x*x-m*.45)}return(h,u)=>{if(e.visible=u,!u)return;let f=ns.low+.5*ns.range*(1-Math.cos(h));for(let{pivot:d,from:m,to:x,width:g,offset:p,blade:M}of i)l(r,d,m,f,p),l(o,d,x,f,p),a.subVectors(o,r),M.position.lerpVectors(r,o,.5),M.scale.set(a.length()+.005,g,g),M.quaternion.setFromUnitVectors(c,a.normalize())}}function Ag(s,e,t){let n=e.getObjectByName("SteeringWheel"),i=new rt;i.name="Steering hub",n.getWorldPosition(i.position),n.getWorldQuaternion(i.quaternion),s.add(i),i.attach(n);let r=i.quaternion.clone(),o=Sg(i,s),a=Tg(s),c=J_(s),l=$_(s),h=new We(new en(.016,.029,.027),new qe({name:"Centre marker",color:16296244,roughness:.69,emissive:4334596}));h.position.set(0,.158,-.003),i.add(h);let u=be(0,0,1),f=new Rt,d=0;return(m,x,g,p)=>{d=Ze.damp(d,1.16*Math.tanh(m.steerAngle*3.8),19,x),i.quaternion.copy(r).multiply(f.setFromAxisAngle(u,d)),t.visible=!g,o(!0),a(m,g),c(m,g),l(p.wipePhase,p.rain>.025)}}var Eg=`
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
    float fraction=(angle-${ns.low})/${ns.range};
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
    float density=windshield.x*min(residual(p,${ns.axes[0]}),residual(p,${ns.axes[1]}));
    vec3 drop=lenses(p*34.,time,density)+.67*lenses(p*71.+vec2(7.83,2.3),time*1.68,density);
    vec3 refracted=sampleFrame(uv-drop.xy*vec2(.013,.021),1.53);
    float rim=max(0.,dot(drop.xy,vec2(-.53,-.85)));
    return mix(color,refracted,clamp(drop.z*.82,0.,.9))+vec3(.47,.54,.62)*rim*rim;
  }
`;var Wa=["\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0447\u0430\u0441","\u041D\u043E\u0447\u043D\u043E\u0439 \u043B\u0438\u0432\u0435\u043D\u044C","\u0421\u0438\u043D\u0438\u0435 \u0441\u0443\u043C\u0435\u0440\u043A\u0438"],Ri=class{constructor(e=0){this.index=e%Wa.length,this.rain=+(this.index===1),this.night=this.index===1?1:this.index===2?.8:0,this.day=this.index===1?.046:this.index===2?.22:1,this.sun=this.index===0?1:0,this.electric=this.index===1?1.23:this.index===2?1:.32,this.shelter=0,this.wetness=.81,this.uniform={value:new Ve},this.change=0,this.wipePhase=0,this.glassWet=0,this.update({x:0,z:186},0)}get name(){return Wa[this.index]}next(){this.index=(this.index+1)%Wa.length,this.change=2.5}update(e,t){let n=this.index,i=this.change?1-Math.exp(-t*3.35):1,r=(o,a)=>o+(a-o)*i;this.night=r(this.night,n===1?1:n===2?.8:0),this.rain=r(this.rain,n===1?1:0),this.sun=r(this.sun,n===0?1:0),this.electric=r(this.electric,n===1?1.23:n===2?1:.32),this.day=r(this.day,n===1?.046:n===2?.22:1),this.wetness=r(this.wetness,n===1?1:n===2?.64:.81),this.shelter=ts(e.x,e.z),this.glassWet=Ze.damp(this.glassWet,this.rain*(1-this.shelter),1.3,t),this.rain>.025?this.wipePhase=(this.wipePhase+t*ns.rate)%(2*Math.PI):this.wipePhase=0,this.change=Math.max(0,this.change-t),this.uniform.value.set(this.night,this.rain,this.wetness,this.sun)}};var Q_=lr.slice(1).reduce((s,e,t)=>s+"+"+(e-lr[t]).toFixed(1)+"*step("+((e+lr[t])*.5-22).toFixed(1)+",v)",(lr[0]-22).toFixed(1));function eM(s){let e=[],t=[],n=[];for(let r=0;r<=s.points.length;r++){let o=r*s.step;for(let c of[-1,1]){let l=c*(fi+.08),h=s.at(o,l);e.push(h.x,-h.z,0),t.push(l,o)}let a=2*r;r&&n.push(a-2,a-1,a,a,a-1,a+1)}let i=new at;return i.setAttribute("position",new Ue(e,3)),i.setAttribute("uv",new Ue(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function Rg(s,e,t,n=new Ri){let i=new Ba(eM(e),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.001});i.rotation.x=-Math.PI/2,i.receiveShadow=!0,i.renderOrder=-1;let r=i.onBeforeRender,o={value:1};i.onBeforeRender=function(x,g,p){let M=p.projectionMatrix.elements;o.value=.5*Math.abs(M[5]);let _=M[8],y=M[9];M[8]=M[9]=0;try{r.call(this,x,g,p)}finally{M[8]=_,M[9]=y}};let a=i.getRenderTarget();a.texture.generateMipmaps=!0,a.texture.minFilter=Ut;let{textureMatrix:c,tDiffuse:l}=i.material.uniforms,h=new Ve,u=new Ve,f=new le,d={value:0},m={value:0};i.material=new qe({map:t.asphalt,normalMap:t.normal,normalScale:new le(.37,.37),roughnessMap:t.roughness,roughness:.62,envMapIntensity:.12});for(let x of[t.asphalt,t.roughness,t.normal])x.repeat.setScalar(1/5.1);return i.material.onBeforeCompile=x=>{Object.assign(x.uniforms,{textureMatrix:c,mirrorTex:l,oldTar:{value:t.cracks},pose:{value:h},brake:d,clock:m,focalScale:o,climate:n.uniform,partnerPose:{value:u},partnerState:{value:f}}),x.vertexShader=`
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
        float along=v-(${Q_});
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
      float shed=(1.-smoothstep(${Lt.hall.side-1},${Lt.hall.side},abs(roadXZ.x)))*
        smoothstep(${Lt.hall.lo}.,${Lt.hall.lo+3}.,roadXZ.y)*(1.-smoothstep(${Lt.hall.hi-3}.,${Lt.hall.hi}.,roadXZ.y));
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
    `)},s.add(i),{road:i,mirror:a,update(x,g,p=0,M){if(m.value=p,h.set(x.x,x.z,Math.cos(x.heading),-Math.sin(x.heading)),d.value=Math.max(g.handbrake,g.brake),f.x=M?.active?1:0,M?.active){let _=M.car;u.set(_.x,_.z,Math.cos(_.heading),-Math.sin(_.heading)),f.y=Math.max(M.input.handbrake,M.input.brake)}}}}var vn=new U(...Lt.sun).normalize(),fd=.687-Math.atan2(vn.z,vn.x),Pg=fd,Cg=`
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
`;function Ig(s,e,t,n,i=new Ri){e.mapping=oo,s.environment=e,s.environmentIntensity=.22,s.environmentRotation.y=fd,s.fog=new na(11049378,.0028);let r={panorama:{value:e},sun:{value:vn},rotation:{value:fd},ripples:{value:t},time:{value:0},conditions:i.uniform},o=new We(new qs(1,36,18),new dt({side:tn,uniforms:r,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:Cg+`
      varying vec3 ray;
      void main(){ gl_FragColor=vec4(sky(normalize(ray)),1.); }`}));o.frustumCulled=!1,o.renderOrder=-10,s.add(o);let a=new We(new Tt(2600,2600),new dt({uniforms:r,vertexShader:`
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:Cg+`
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
      }`}));a.rotation.x=-Math.PI/2,a.position.y=-7.5,s.add(a);let c=new Js(new me(1,4.48/8.6,1.85/8.6),8.6);c.castShadow=!0,c.shadow.autoUpdate=!1;let l=n?27:39;Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.5,far:250}),c.shadow.camera.updateProjectionMatrix(),c.shadow.mapSize.setScalar(n?1024:2048),c.shadow.bias=-58e-6,c.shadow.normalBias=.019,c.shadow.radius=2;let h=new Sa(11323647,8217704,.51),u=new me(12560801),f=new me(2372939),d=Array.from({length:n?2:4},()=>new Zs(16777215,0,24,2));s.add(c,c.target,h,...d);let m=[],x=new U(1/0,1/0,1/0),g=new U(-vn.z,0,vn.x).normalize(),p=new U().crossVectors(vn,g),M=2*l/c.shadow.mapSize.x,_=(y,S,T=!1)=>{r.time.value=S,s.environmentIntensity=.16*i.day,s.fog.color.copy(u).lerp(f,i.night),s.fog.density=.00237+92e-5*i.rain,h.intensity=.43*i.day+.037,c.intensity=8.6*i.sun;let A=Math.hypot(y.x-x.x,y.z-x.z)>.011||Math.abs(y.heading-x.y)>.006;c.shadow.needsUpdate=!c.shadow.map||(A||T)&&i.sun>1e-4,c.shadow.needsUpdate&&x.set(y.x,y.heading,y.z),c.target.position.set(y.x,0,y.z);for(let b of[g,p]){let E=c.target.position.dot(b);c.target.position.addScaledVector(b,Math.round(E/M)*M-E)}c.position.copy(c.target.position).addScaledVector(vn,140);let w=s.userData.sources||[];if(m.length!==w.length){m.length=0;for(let b of w)m.push({point:b,brightness:Math.max(b[3],b[4],b[5])})}for(let b of m){let E=b.point,R=(E[0]-y.x)**2+(E[2]-y.z)**2+(E[1]-1.2)**2;b.score=b.brightness*Math.max(0,1-R/729)/(R+1)}m.sort((b,E)=>E.score-b.score);let v=m[d.length]?.score||0;for(let b=0;b<d.length;b++){let E=d[b],R=m[b];if(!R||R.score<.001){E.intensity=0;continue}let C=R.point;E.position.fromArray(C),E.color.fromArray(C,3),E.intensity=i.electric*Ze.smoothstep(R.score,v,v*1.76+.037)}};return _.sunLight=c,_}function Lg(s,e,t,n,i,r,o){let a=Array.from({length:3},()=>({target:new Kr(n?128:256,{generateMipmaps:!0,minFilter:Ut,type:i}),center:new U})),c=new dd(a),l=new Yr(.37,1100,a[0].target),h={localSky:{value:a[0].target.texture},probeCenter:{value:a[0].center},oldSky:{value:a[0].target.texture},oldCenter:{value:a[0].center},skyMix:{value:1}};function u(){let{previous:g,current:p}=c;h.localSky.value=p.target.texture,h.probeCenter.value=p.center,h.oldSky.value=g.target.texture,h.oldCenter.value=g.center,h.skyMix.value=c.mix}let f=new We(t.geometry,new dt({name:"Road in secondary cameras",uniforms:{...r.uniforms,paving:{value:t.material.map},weather:o.uniform,fogColor:{value:e.fog.color}},vertexShader:`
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
      }`}));f.rotation.copy(t.rotation),f.visible=!1,e.add(f);let d=new U;function m(g,p){let M=s.getRenderTarget(),_=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,g.visible=t.visible=!1,f.visible=!0;try{p()}finally{g.visible=t.visible=!0,f.visible=!1,s.setRenderTarget(M),s.shadowMap.autoUpdate=_}}function x(g,p,M){m(g,()=>{s.setRenderTarget(M),s.render(e,p)})}return{uniforms:h,behind:x,refresh(g,p,M,_,y,S){if(d.set(g.position.x,1.07,g.position.z),p||!c.current){c.reset(d),l.position.copy(d),l.renderTarget=c.current.target,l.renderTarget.texture.generateMipmaps=!0,m(g,()=>l.update(s,e)),u();return}if(y===0)return;let T=S?1:_.speed>18?2:1,A=Math.min(.18,4.3*y/T);d.x+=A*_.vx,d.z+=A*_.vz,c.advance(d,T,M,(v,b)=>{l.position.copy(v.center),l.updateMatrixWorld(),v.target.texture.generateMipmaps=b===5,m(g,()=>{s.setRenderTarget(v.target,b),s.render(e,l.children[b])})})&&u()}}}var dd=class{constructor(e){this.maps=e}reset(e){this.current=this.previous=this.maps[0],this.staging=this.maps[1],this.current.center.copy(e),this.face=0,this.mix=1,this.unsettled=!1}advance(e,t,n,i){let r=this.mix;if(this.mix=Math.min(1,r+t/6),n&&(this.unsettled=!0),!this.face){if(!this.unsettled&&this.current.center.distanceToSquared(e)<.35*.35)return this.mix!==r;this.unsettled=n,this.staging.center.copy(e)}for(let o=0;o<t;o++)if(i(this.staging,this.face),++this.face===6){this.previous=this.current,this.current=this.staging,this.staging=this.maps.find(a=>a!==this.current&&a!==this.previous),this.mix=0,this.face=0;break}return!0}};function Dg(s,e,t,n){let i=t?68:128,r=new Xt(Math.round(i*3.53),i,{type:n}),o=new We(new Tt(.182,.0505),new dt({name:"Rear view",uniforms:{rearImage:{value:r.texture}},vertexShader:`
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
      }`}));o.position.set(0,1.127,-.154),o.rotation.set(.168,.192,0,"YXZ"),o.layers.set(1),s.suspension.add(o);let a=new Vt(21.5,3.53,.12,830),c=!1;return(l,h,u,f,d)=>{o.visible=h,h&&(!c||d||u%(f?4:2)===0)&&(a.position.set(l.x+1.89*Math.sin(l.heading),1.071,l.z+1.89*Math.cos(l.heading)),a.rotation.set(-.037,l.heading+Math.PI,0,"YXZ"),e.behind(s.rig,a,r)),c=h}}var tM=`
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
`,nM=`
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
`;function pd(s){let e={value:new Ve(0,0,1,1)};return s.name="Road light \u2022 area filter",s.transparent=!0,s.depthWrite=!1,s.customProgramCacheKey=()=>"road-led-area-v1",s.onBeforeRender=t=>t.getCurrentViewport(e.value),s.onBeforeCompile=t=>{t.uniforms.lampViewport=e,t.vertexShader=tM+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
diffuser(mvPosition,gl_Position);`),t.fragmentShader=nM+t.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=lampCoverage();
#include <opaque_fragment>`)},s}function Fg(s,e){let t=new at,n=[],i=[],r=[],o=[];for(let h=0;h<s.length;h+=3){let u=n.length/3;for(let[f,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(s[h],s[h+1],s[h+2]),i.push(e[h],e[h+1],e[h+2]),r.push(f,d);o.push(u,u+1,u+2,u,u+2,u+3)}t.setAttribute("position",new Ue(n,3)),t.setAttribute("color",new Ue(i,3)),t.setAttribute("uv",new Ue(r,2)),t.setIndex(o);let a={value:new Ve},c=new dt({name:"Aviation and harbour lights",vertexColors:!0,transparent:!0,blending:Fn,depthWrite:!1,uniforms:{lampViewport:a},vertexShader:`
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
      }`});c.onBeforeRender=h=>h.getCurrentViewport(a.value);let l=new We(t,c);return l.name="Rooftop signals",l.renderOrder=-3,l}function kg(s){let e=[];s.traverse(a=>{!a.isInstancedMesh||a.geometry.type!=="BoxGeometry"||(a.userData.lightSource||a.name.endsWith(" lighting"))&&a.material.isMeshBasicMaterial&&!a.material.map&&!a.material.transparent&&e.push(a)});let t=new Ae,n=new U,i=new me,r=new Tt(1,1),o=0;for(let a of e){let c=[],l=[];for(let f=0;f<a.count;f++){a.getMatrixAt(f,t);let[,d,m]=n.setFromMatrixScale(t).toArray().sort((g,p)=>g-p);(d<=.46&&m<=7?c:l).push(f)}if(!c.length)continue;let h=new Ot(r,pd(a.material.clone()),c.length);h.renderOrder=-4,h.name=a.name+" / diffusers",h.userData.lightSource=!0,h.position.copy(a.position),h.quaternion.copy(a.quaternion),h.scale.copy(a.scale);let u=(f,d)=>{for(let[m,x]of d.entries())a.getMatrixAt(x,t),f.setMatrixAt(m,t),a.instanceColor&&(a.getColorAt(x,i),f.setColorAt(m,i));f.count=d.length,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere()};u(h,c),a.parent.add(h),l.length?u(a,l):a.removeFromParent(),o+=c.length}return o}var Ug=`
  vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);
  vec3 rX=cross(sY,normal),rY=cross(normal,sX);
  float detS=dot(sX,rX);
  vec3 slope=sign(detS)*(dFdx(heightS)*rX+dFdy(heightS)*rY);
  normal=normalize(normal-clamp(slope/max(abs(detS),.000001),vec3(-.21),vec3(.21)));
`,iM=`
  vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 size=vec2(abs(normal.x)>.55?sizes.z:sizes.x,abs(normal.y)>.55?sizes.z:sizes.y);
  vec2 pitch=vec2(4.,1.)*panelScale;
  vec2 sheet=size*uv/pitch;
  float saltSeed=fract(dot(instanceMatrix[3].xyz,vec3(.355,.177,.268)));
  saltSurface=vec4(sheet+vec2(saltSeed,0.),saltSeed,uv.y);
`,sM=`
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
`;function pi(s,e,t){if(s.userData.structural=!0,!e)return s;let[n,i,r]=[[.75,1.6,[2.18,2.33,2.59]],[.25,.94,[9.7,4.45,3.89]],[0,.72,[2.04,11.5,21.5]]][t];return s.customProgramCacheKey=()=>"viaduct-cladding-v1",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{saltSheet:{value:e},bandStart:{value:n},panelScale:{value:i},recovery:{value:r}}),o.vertexShader=`varying vec4 saltSurface; uniform float panelScale;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+iM),o.fragmentShader=`varying vec4 saltSurface; uniform sampler2D saltSheet; uniform vec3 recovery; uniform float bandStart;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+sM).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+saltMask*(.13*rust-.058*grain.g),.37,.95);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Ug)},s}function Ng(s,e,t,n){if(!e)return s;let i=t/n;return s.customProgramCacheKey=()=>"jersey-wall-v1",s.onBeforeCompile=r=>{r.uniforms.saltSheet={value:e},r.uniforms.panelPitch={value:i},r.vertexShader=`varying vec2 concreteMeters;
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
`+Ug).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor-.31*darkToe-.17*drip,.33,.9);`)},s}function zg(s){return Ei(384,768,(e,t,n)=>{e.fillStyle="#1d3036",e.fillRect(0,0,t,n),e.strokeStyle="#bcbeb0",e.lineWidth=7,e.strokeRect(12,12,t-24,n-24),e.textAlign="center",e.fillStyle="#dece9c",e.font="900 57px sans-serif",e.fillText("\u6771\u6E7E\u5927\u6A4B",192,97),e.fillRect(44,135,296,7),e.fillStyle="#e9e3cc",e.font="900 230px Arial",e.fillText("P"+s,192,392,321),e.fillStyle="#ec6e32",e.fillRect(19,456,346,103),e.fillStyle="#27272a",e.font="900 58px Arial",e.fillText("12.0 m",192,530),e.fillStyle="#becccc",e.font="bold 34px Arial",e.fillText("EAST BAY   /   03",192,634);for(let i=0;i<12;i++)e.fillRect(49+i*24,680,12,i%5?30:48);for(let i of[28,t-28])for(let r of[28,n-28])e.fillStyle="#687570",e.beginPath(),e.arc(i,r,9,0,2*Math.PI),e.fill()},.09)}function Og(s,e,{steel:t,dark:n,rust:i,warm:r}){let{box:o,beam:a}=s,c=pi(new qe({name:"Marine enamel",color:4815489,roughness:.58,metalness:.32}),e.bridge,1),l=new qe({name:"Rubber bellows",color:2106150,roughness:.76}),h=new qe({name:"Weathered safety yellow",color:12023852,roughness:.64,metalness:.23}),u=[zg(1),zg(2)],f=(x,g)=>{let p=x*11.65;o(c,be(p,-.31,g),1.54,.71,107,0,!0);for(let M of[-.593,.028])o(t,be(p,M,g),1.71,.094,107);for(let M of[1,-1]){let _=p+x*(.71+M*.072);a(M===1?i:n,be(_,.19,g-53.5),be(_,.19,g+53.5),.122)}for(let M=-15;M<15;M++){let _=g+(M+.5)*107/30;a(n,be(x*10.83,-1.51,_),be(x*12.38,-.23,_),.28,!1,.21),o(n,be(p+.725*x,.13,_),.49,.34,.134)}};function d(x,g){for(let p of[1,-1]){let M=x+p*1.98,_=(y,S,T=0)=>be(y,S,M+T*p);for(let y of[12.55,13.49])o(c,_(0,y),24.38,.175,.529,0,!0),o(t,_(0,y-.087),24.48,.05,.613);for(let y=-6;y<=6;y++){let S=y*1.98;o(n,_(S,13.02),.148,1.18,.24),o(c,_(S,12.596,.225),.366,.343,.168),y<6&&a(c,_(S,12.58),_(S+1.98,13.47),.117,!0,.121)}o(n,_(0,13.59,.51),24.06,.095,1.44);for(let y of[14.08,14.62])a(y<14.5?t:h,_(-12,y,1.14),_(12,y,1.14),.066);for(let y=-12;y<=12;y+=1.5)o(t,_(y,14.1,1.14),.061,1.11,.061);for(let y=-9;y<=9;y+=6)o(n,_(y,12.429,.12),1.43,.153,.321),o(r,_(y,12.329,.174),1.19,.065,.219),o(t,_(y,12.41,-.23),.122,.21,.675)}for(let p=-5;p<=5;p++)o(n,be(p*1.98,13.311,x),.16,.457,3.94,0,!0);for(let p of[-1,1]){let M=(_,y,S=0)=>be(_*p,y,x+S);f(p,x),o(n,M(13,.275),2.68,.55,4.114,0,!0),o(c,M(13,.799),2.535,.502,4.003);for(let _ of[1.074,5.86,11.61])o(t,M(13,_),2.42,.143,3.88),o(n,M(13,_+.094),2.371,.066,3.836);for(let _ of[-1,1]){let y=_*1.948;o(c,M(12.19,7.24,y),.31,12.56,.241,0,!0),o(i,M(13.88,7.24,y),.194,12.55,.211);for(let S=0;S<5;S++)o(i,M(12.18,1.57+S*.79,y+.14*_),.325,.34,.068);for(let S=0;S<8;S++)o(t,M(12.19,1.49+1.51*S,y+_*.134),.38,.13,.094);o(n,M(13.023,6.52,_*1.949),1.396,2.633,.163),o(u[g],M(13.023,6.52,_*2.048),1.317,2.551,.062,_===1?0:Math.PI)}for(let _ of[-.315,.315])a(t,M(11.648,.46,_),M(11.648,14.27,_),.082),a(n,M(11.743,1.12,_+1.124),M(11.743,12.56,_+1.124),.17);for(let _=0;_<38;_++)a(t,M(11.651,1.01+_*.34,-.312),M(11.651,1.01+_*.34,.312),.045);for(let _=0;_<6;_++){let y=1.327+_*2.12;for(let S of[-.314,.314])o(n,M(11.764,y,S),.339,.13,.13);o(c,M(11.754,y,1.1),.32,.149,1.18)}o(c,M(11.36,10.668),1.3,.228,3.09,0,!0);for(let _ of[-1,1]){a(c,M(11.84,9.31,_*1.37),M(10.87,10.57,_*1.37),.144,!0,.12),o(h,M(10.831,11.16,_*1.402),.091,1.12,.091);for(let y of[11.25,11.69])a(h,M(10.83,y,_*1.402),M(11.96,y,_*1.402),.071)}for(let _ of[11.25,11.69])a(h,M(10.83,_,-1.402),M(10.83,_,1.402),.071);for(let _=0;_<5;_++){let y=19.17+7.1*_,S=13-(y-13)*10.9/41;o(c,M(S,y),2.58,.42,3.99,0,!0),o(t,M(S,y+.26),2.44,.113,3.895)}o(n,M(2.1,55.78),2.57,.206,3.87),a(t,M(1.36,55.75),M(1.36,59.73),.144)}}function m(x,g,p){let M=g.clone().sub(x),_=M.length(),y=T=>x.clone().addScaledVector(M,T),S=(T,A,w,v)=>a(T,y(A-v/(2*_)),y(A+v/(2*_)),w);o(c,be(x.x,.23,x.z),.962,.31,1.029,0,!0),o(n,be(x.x,.407,x.z),.847,.089,.912),S(l,.019,.585,.84),S(t,.027,.669,.16),S(c,.038,.471,.444),S(n,.045,.516,.108),S(i,.053,.327,.29),S(l,.077,.323,.17),S(t,.085,.344,.132),p&&S(n,.091,.198,.307);for(let T of[-1,1])for(let A of[-1,1])o(t,be(x.x+T*.352,.491,x.z+.37*A),.102,.093,.106)}return{portal:d,anchor:m}}var rn=(s,e,t)=>new U(s,e,t),Hn=(s,e,t=0,n=0)=>rn(s.x+Math.cos(s.heading)*t-Math.sin(s.heading)*n,e,s.z-Math.sin(s.heading)*t-Math.cos(s.heading)*n),rM=rn(0,1,0),oM=rn(0,1,0),aM=s=>new Rt().setFromAxisAngle(oM,s),Xa=(s,e=.44,t=.52)=>new qe({color:s,roughness:e,metalness:t}),qa=(s,e)=>new ut({color:new me(s).multiplyScalar(e)});function cM(s,e){let t=new en,n=new vi(.5,.5,1,8),i=new Tt(1,1),r=new Map;function o(a,c,l,h,u,f){let d=a.id+"-"+c.id+"-"+f;r.has(d)||r.set(d,{shape:a,mat:c,shadow:f,matrices:[]}),r.get(d).matrices.push(new Ae().compose(l,u,h))}return{box:(a,c,l,h,u,f=0,d=!1)=>o(t,a,c,rn(l,h,u),aM(f),d),beam:(a,c,l,h,u=!1,f=0)=>{let d=l.clone().sub(c),m=rn(h,d.length(),f||h),x=new Rt().setFromUnitVectors(rM,d.normalize());o(f?t:n,a,c.clone().lerp(l,.5),m,x,u)},commit(){for(let{mat:a,shape:c,matrices:l,shadow:h}of r.values()){let u=!e&&c===t&&a.isMeshBasicMaterial,f=new Ot(u?i:c,u?pd(a.clone()):a,l.length);u&&(f.renderOrder=-4),l.forEach((d,m)=>f.setMatrixAt(m,d)),f.castShadow=h,f.receiveShadow=!a.isMeshBasicMaterial,s.add(f)}}}}function wh(s,e,t,n=.18){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Kt(i);return r.colorSpace=ft,r.anisotropy=8,new qe({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:n,roughness:.53})}function Mh(s,e,t){return wh(1024,352,(n,i,r)=>{n.fillStyle="#006050",n.fillRect(0,0,i,r),n.lineWidth=6,n.strokeStyle="#fff",n.strokeRect(11,11,i-22,r-22),n.fillStyle="white",n.font="bold 125px sans-serif",n.fillText(s,220,169),n.font="600 65px Arial",n.fillText(e,229,272),n.lineWidth=8,n.beginPath(),n.arc(893,110,69,0,Math.PI*2),n.stroke(),n.font="bold 74px Arial",n.textAlign="center",n.fillText(t,893,137),n.beginPath(),n.moveTo(114,287),n.lineTo(114,70),n.moveTo(46,151),n.lineTo(114,60),n.lineTo(182,151),n.lineWidth=27,n.stroke(),n.fillStyle="#d9e3bb",n.font="700 39px Arial",n.fillText("C1",896,277)},.46)}function Bg(s){return wh(256,192,(e,t,n)=>{e.fillStyle="#221b17",e.fillRect(0,0,t,n),e.fillStyle="#ffb41b",s<0&&(e.translate(256,0),e.scale(-1,1));for(let i=0;i<2;i++){let r=6+114*i;e.beginPath(),e.moveTo(r,7),e.lineTo(r+63,7),e.lineTo(r+133,96),e.lineTo(r+63,185),e.lineTo(r,185),e.lineTo(r+70,96),e.closePath(),e.fill()}},1.6)}function lM(s,e,t){let n=[],i=[],r=[],o=[],a=[],c=[[0,-.18,.21],[0,.19,.36],[.24,.55,.62],[.29,.78,.76],[.61,.78,1],[.61,-.35,.38]];for(let f of[-1,1])for(let d=0;d<=e.points.length;d++){let m=d*e.step,x=e.at(m);for(let[g,[p,M,_]]of c.entries()){let y=Hn(x,M,(fi+p)*f),S=n.length/3,T=c.length;n.push(...y.toArray()),i.push(m/3,(M+p)/2),a.push((f<0?56:60)+Ze.clamp(M/.78*4,.5,3.5),m/e.length),o.push(_*.84,_*.92,_),d&&g&&r.push(S-T-1,S-1,S,S-T-1,S,S-T)}}let l=new at;l.setAttribute("position",new Ue(n,3)),l.setAttribute("uv",new Ue(i,2)),l.setAttribute("bakeUV",new Ue(a,2)),l.setAttribute("color",new Ue(o,3)),l.setIndex(r),l.computeVertexNormals();let h=new qe({map:t.concrete,normalMap:t.concreteNormal,vertexColors:!0,normalScale:new le(.42,.42),side:bt,roughness:.8});h.userData.lightChart="barrier",Ng(h,t.bridge,e.length,Math.ceil(e.length/3.7));let u=new We(l,h);u.castShadow=u.receiveShadow=!0,s.add(u)}function Vg(s,e,t,{bake:n=!1}={}){let{box:i,beam:r,commit:o}=cM(s,n),a=Xa(7964294,.55,.48),c=Xa(3423039,.68,.35),l=pi(Xa(11946026,.62,.37),t.bridge,2),h=pi(Xa(11578531,.81,.03),t.bridge,0),u=Xa(8817549,.67,.22),f=qa(16760436,9),d=qa(10347519,6),m=qa(16722195,5),x=qa(16741390,2.7),g=Og({box:i,beam:r},t,{steel:a,dark:c,rust:l,warm:f}),p=[Mh("\u6E7E \u5CB8 \u7DDA","Bayshore","B"),Mh("\u65B0   \u6E2F","Shinko","K5"),Mh("\u5927 \u9ED2 \u753A","Daikoku","K1"),Mh("\u6A2A    \u6D5C","Yokohama","K3")],M=[Bg(-1),Bg(1)];lM(s,e,t);let _=[50,100,150].map(v=>wh(256,192,(b,E,R)=>{b.fillStyle="#f1e9dc",b.fillRect(0,0,E,R),b.fillStyle="#101820",b.textAlign="center",b.font="bold 114px Arial",b.fillText(v,128,139),b.fillStyle="#f13d12",b.fillRect(0,161,E,31)},.34));for(let v of[359,562,803,1050,1380,1590]){let b=Math.sign(An(e.at(v+19).heading,e.at(v-18).heading));for(let[E,R]of _.entries()){let C=e.at(v-50*(E+1),b*10.54);i(a,Hn(C,1.13),.09,1.4,.09,C.heading),i(R,Hn(C,1.73),1.04,.78,.041,C.heading-b*.18)}}let y=wh(1536,162,(v,b,E)=>{v.fillStyle="#11171e",v.fillRect(0,0,b,E),v.fillStyle="#eee",v.textAlign="center",v.font="italic 900 112px Arial",v.fillText("BAYSIDE   86",768,123);for(let R of[38,1183])for(let C=0;C<10;C++)v.fillStyle=C%3===0?"#b32914":"#ff5730",v.beginPath(),v.moveTo(R+C*27,138),v.lineTo(R+19+C*27,138),v.lineTo(R+67+C*27,24),v.lineTo(R+48+C*27,24),v.closePath(),v.fill()},.68),S=e.at(-.35);for(let v of[-1,1])i(c,Hn(S,3.36,11.05*v),.49,6.84,.66,S.heading,!0),i(x,Hn(S,3.34,10.78*v),.062,5.18,.068,S.heading);i(c,Hn(S,6),22.6,1.93,.57,S.heading,!0),i(y,Hn(S,6,0,-.31),17.61,1.86,.04,S.heading);let T=qa(15201279,3.34),A=(v,b,E,R,C,I,P)=>i(v,Hn(S,E,b,-R),C,I,P,S.heading);for(let v of[5.072,6.932])A(a,0,v,.353,22.18,.071,.14);for(let v=-2;v<=2;v++){let b=v*3.86;A(c,b,5.025,.45,2.22,.182,.224),A(T,b,5.012,.573,2.07,.06,.03),A(a,b,4.941,.505,2.27,.037,.348);for(let E of[-1,1])A(a,b+E*.884,5.096,.41,.08,.198,.217),A(c,b+E*.52,5.006,.599,.038,.083,.039)}for(let v of[5.28,6.81])A(a,0,v,-.341,21.58,.079,.116);for(let v=-6;v<=6;v++){let b=v*1.66;A(a,b,6,-.353,.082,1.83,.123),A(c,b+.224,5.66,-.39,.339,.52,.193),A(x,b+.226,5.781,-.49,.132,.045,.013);for(let E of[5.44,6.57])A(c,b,E,-.437,.169,.16,.074)}for(let v of[-1,1]){let b=v*9.78;for(let E of[5.53,6,6.47]){A(a,b,E,.378,1.08,.338,.152),A(c,b,E,.47,.982,.282,.12);for(let R=-2;R<=2;R++)A(m,b+R*.18,E,.54,.122,.138,.032)}}for(let v of[-1,1]){let b=(R,C,I=.45)=>Hn(e.at(R),C,(fi+I)*v),E=Math.ceil(e.length/3.7);for(let R=0;R<E;R++){let C=e.length*R/E,I=C+e.length/E,P=e.at(C),O=An(e.at(C+14).heading,e.at(C-14).heading)*v>.34;if(i(a,b(C,.95),.113,.49,.11,P.heading),r(a,b(C,1.13),b(I,1.13),.101),i(c,b(C,.37,.11),.046,.77,.033,P.heading),R%2===0&&(i(c,b(C,.67,.244),.086,.152,.362,P.heading),i(v>0?x:d,b(C,.67,.184),.055,.096,.27,P.heading)),O&&R%2===0&&(i(c,b(C,1.49),.084,1.52,.081,P.heading),i(M[v>0?0:1],b(C,1.97,.39),1.93,1.36,.068,P.heading-v*.83)),C>480&&C<656||C>970&&C<1120||C>1330&&C<1480){i(a,b(C,1.83),.105,2.48,.072,P.heading);for(let z=0;z<6;z++)r(u,b(C,1.41+z*.32),b(I,1.41+z*.32),.032)}}for(let R=7;R<e.length;R+=32){if(R<85||R>e.length-22)continue;let C=e.at(R),I=(P,L,O=0)=>Hn(C,P,v*L,O);i(c,I(1.32,10.91),.32,1.29,.32,C.heading),i(a,I(.83,10.91),.446,.087,.579,C.heading),i(a,I(1.28,10.74),.034,.55,.238,C.heading),i(c,I(1.382,10.716),.03,.08,.124,C.heading);for(let P of[-1,1])i(a,I(.92,10.797,P*.224),.088,.114,.081,C.heading);for(let P of[1.95,4.36,7.931])r(c,I(P-.073,10.91),I(P+.073,10.91),P<2?.36:.237);r(a,I(.72,10.91),I(8.1,10.91),.164,!0),r(a,I(8.07,10.91),I(9.18,10.08),.137,!0),r(a,I(9.16,10.1),I(9.52,8.27),.13),i(c,I(9.52,8.04),1.88,.145,.53,C.heading),i(a,I(9.641,8.18),1.47,.126,.427,C.heading),i(c,I(9.75,8.493),.68,.097,.326,C.heading);for(let P of[-1,1])i(a,I(9.472,8.037,P*.249),1.91,.077,.042,C.heading);i(f,I(9.438,8.02),1.61,.044,.434,C.heading),sn(s,I(9.32,8.02).toArray(),[1,.486,.186],88,.87,[-v*.22*Math.cos(C.heading),-1,v*.22*Math.sin(C.heading)]),i(l,I(1.77,10.912),.203,.42,.199,C.heading)}}for(let v=0;v<e.length;v+=6){let b=e.at(v+3);i(c,Hn(b,-1.11),22.1,2.09,9.25,b.heading),v%36===0&&(i(h,Hn(b,-5.68),5.8,7.2,3.6,b.heading),i(h,Hn(b,-2.78),17,1.48,3.6,b.heading))}lr.forEach((v,b)=>{let E=e.at(v),R=E.heading,C=(I,P,L=0)=>Hn(E,P,I,L);for(let I of[-1,1]){r(a,C(I*11.11,-.1),C(I*11.11,9),.39,!0);for(let L of[6.1,8.8])r(a,C(I*11.11,L),C(0,L),.27,!0);for(let L=0;L<7;L++)r(a,C(L*1.58*I,L%2?8.8:6.1),C((L+1)*1.58*I,L%2?6.1:8.8),.098);let P=I*4.47;i(c,C(P,7.54,-.29),8.24,2.95,.16,R,!0),i(p[(b+(I===1?1:0))%4],C(P,7.54,-.397),8.12,2.82,.054,R);for(let L of[-2.42,2.42])i(a,C(P+L,9.05,-.76),.105,.085,1.16,R),i(d,C(P+L,9.018,-1.27),1.19,.082,.29,R),sn(s,C(P+L,8.909,-1.27).toArray(),[.49,.81,1],13,.53);i(m,C(I*11.11,9.11),.2,.22,.2,R)}});for(let[v,b]of[37,-70].entries()){g.portal(b,v);for(let E of[-1,1]){let R=(C,I,P=0)=>rn(E*C,I,b+P);r(h,R(13,-9),R(13,14),2.25,!0,3.7),r(h,R(13,13),R(2.1,54),2.22,!0,3.62),r(a,R(11.95,13,1.84),R(1.15,53,1.84),.26);for(let C of[-1,1]){let I=P=>R(12.9-10.35*P,14+39*P,C*1.873);for(let P=0;P<16;P++)r(d,I(P/16),I((P+.973)/16),.099,!1,.059)}i(l,R(2.1,54.8),2.26,1.9,3.63),i(m,R(2.1,55.91),.37,.56,.38);for(let C of[-1,1])for(let I=0;I<13;I++){let P=26+I*2.17,L=R(13-(P-13)*10.9/41,P,C*1.71),O=R(11.59,.1,C*(9+I*3.63));r(u,L,O,.114),r(a,O,O.clone().lerp(L,.087),.28),g.anchor(O,L,I%3===0),I%3===0&&i(f,O.clone().lerp(L,.092),.23,.15,.22)}}i(h,rn(0,53,b),5.45,2,3.65),i(h,rn(0,14.2,b),26.58,1.28,3.66,0,!0);for(let E of[-1,1])i(c,rn(0,13.59,b+E*3.222),24.05,.106,.095),i(d,rn(0,13.59,b+E*3.301),24,.037,.036)}let w=-39;for(let v=-575;v<w;v+=13){i(h,rn(v,11.15,5),13.03,1.6,8.36,0,!0);for(let b of[-1,1])i(a,rn(v,12.42,5+b*4.06),13.01,1.16,.19),i(c,rn(v,10.31,5+b*3.2),13.03,.37,.46),i(x,rn(v,12.39,5+b*4.16),.3,.14,.06),r(c,rn(v,12.5,5+b*3.88),rn(v,17.88,5+b*3.88),.104);i(c,rn(v,17.84,5),.129,.14,8),i(c,rn(v,17.35,5),13.12,.055,.045),e.nearest(v,5).distance>17&&v%26===-3&&(i(h,rn(v,.95,5),2.39,19.18,4.4),i(h,rn(v,9.69,5),3.49,1.27,7.6))}o()}var qt=(s,e=1)=>new me(s).multiplyScalar(e),Qe=qt(3422275),hn=qt(2107185),dr=qt(16756307,2.4),yo=qt(12444415,1.72),_o=qt(16722449,3.9),Sh=null,pr={kind:-2},Th=s=>({kind:8+s}),mi=(s,e,t=3.62)=>({kind:s,seed:e,floorHeight:t}),hM=[["\u6681\u904B\u8F38","AKATSUKI     /     TRANSIT","#0a4950","#f5eecf"],["\u6771\u6E7E\u88FD\u9244","TOH-WAN    STEEL","#8d2414","#ffdb9b"],["\u73C8\u7432  \u5F25\u751F","KISSA    YAYOI","#1a1919","#fc854c"],["\u6D5C\u98A8\u30DB\u30C6\u30EB","HAMAKAZE    HOTEL","#1b2f47","#fedba2"],["\u6771\u6D0B\u96FB\u6A5F","TOYO     ELECTRIC","#092139","#7caad0"],["\u9752\u8449\u5009\u5EAB","A O B A      /      F R E I G H T","#153126","#bed7ac"],["\u30E2\u30FC\u30BF\u30FC\u5546\u4F1A","KAI    MOTOR    WORKS","#391b19","#ed5722"],["\u6F6E\u898B\u6E2F","S H I O M I     B A Y","#092936","#99e5de"]];function uM(){let s=document.createElement("canvas");s.width=1024,s.height=2048;let e=s.getContext("2d");for(let[n,[i,r,o,a]]of hM.entries()){let c=n*256;e.fillStyle=o,e.fillRect(0,c,1024,256),e.strokeStyle=a,e.lineWidth=6,e.strokeRect(18,c+17,988,222),e.lineWidth=2,e.strokeRect(29,c+28,966,200),e.fillStyle=a,e.font='900 136px "Hiragino Sans", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,512,c+107,908),e.font="bold 31px Arial",e.fillText(r,512,c+198,904),e.fillStyle="#02060b5c";for(let l=0;l<32;l++)e.fillRect(0,c+8*l,1024,2);for(let l=0;l<8;l++)e.fillRect(l*128,c,2,256)}let t=new Kt(s);return t.colorSpace=ft,t.anisotropy=4,t}function Hg(s,e,t){let n=new ut({vertexColors:!0,fog:!1,name:"Bayside elevations"});n.userData.bakeTint=new me(.095,.112,.134);let i=uM();return n.onBeforeCompile=r=>{Object.assign(r.uniforms,{offices:{value:s.office},homes:{value:s.homes},windowSky:{value:s.hdr},skyAngle:{value:Pg},cityAtlas:s.cityAtlas,cityEnergy:s.energy||{value:new le(1,.32)},sunBake:s.useBake||{value:0},flashA:{value:t?.[0].flash??new Ve(0,0,0,0)},flashB:{value:t?.[1].flash??new Ve(0,0,0,0)},stone:{value:s.concrete},lettering:{value:i},citySky:e?.uniform??{value:new Ve},solar:{value:vn}}),r.vertexShader=`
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
    `},n}var fM=[18.8,22,21,19,16.5,15.1,17.6,18],dM=[5,6,5,5,5,3,5,5];function mr(){let s=[],e=[],t=[],n=[],i=[];function r(c,l,h,u,f,d=Sh,m=1,x=1){let g=s.length/3;s.push(...c,...l,...h,...u);for(let _ of[x,x,1,1])e.push(f.r*_*m,f.g*_*m,f.b*_*m),n.push(d?.kind??-1,d?.seed||0);let p=1,M=1;if(d?.kind>=0&&d.kind<8){let _=Math.hypot(l[0]-c[0],l[2]-c[2]);p=Math.max(.25,Math.round(_/fM[d.kind]*2)*.5),M=Math.max(.2,Math.abs(u[1]-c[1])/(d.floorHeight*dM[d.kind]))}else d?.kind===-2&&(p=Math.hypot(l[0]-c[0],l[2]-c[2])*.13,M=(u[1]-c[1])*.13);t.push(0,0,p,0,p,M,0,M),i.push(g,g+1,g+2,g,g+2,g+3)}function o(c,l,h,u,f,d,m,x=Sh,g=m,p=0){let M=u*.5,_=d*.5,y=Math.min(M*.74,_*.74,p),S=y?[[y-M,_],[M-y,_],[M,_-y],[M,y-_],[M-y,-_],[y-M,-_],[-M,y-_],[-M,_-y]]:[[-M,_],[M,_],[M,-_],[-M,-_]],T=S.map(([v,b])=>[c+v,l,h+b]),A=S.map(([v,b])=>[c+v,l+f,h+b]),w=S.length;for(let v=0;v<w;v++){let b=(v+1)%w,E=x?.kind>=0&&x.kind<8,R=y&&v%2===1&&y<2.2;r(T[v],T[b],A[b],A[v],R?Qe:m,R?null:x,E?.88+.12*Math.cos(v*6.283/w):.79+.21*Math.cos(v*6.283/w),E?.77:.91)}for(let[v,b]of[[A,!0],[T.slice().reverse(),!1]]){let E=s.length/3;for(let R of v){s.push(...R),n.push(-1,0),t.push(0,0);let C=b?1:.48;e.push(g.r*C,g.g*C,g.b*C)}for(let R=1;R<w-1;R++)i.push(E,E+R,E+R+1)}}function a(c){let l=new at;return l.setAttribute("position",new Ue(s,3)),l.setAttribute("color",new Ue(e,3)),l.setAttribute("uv",new Ue(t,2)),l.setAttribute("faceStyle",new Ue(n,2)),l.setAttribute("facadePixel",new Wi(new Uint16Array(s.length/3*2),2)),l.setIndex(i),l.computeVertexNormals(),new We(l,c)}return{block:o,quad:r,mesh:a}}var Ss=1024,pM=1.6,mM=943080258;function gM(s,e){let t=[],n=new U,i=new U,r=new U;s.updateWorldMatrix(!0,!0),s.traverse(u=>{if(!u.isMesh||u.isInstancedMesh)return;let f=u.geometry,{position:d,faceStyle:m}=f.attributes;if(!m)return;let x=(g,p)=>1+Math.ceil(Math.round(g.distanceTo(p)*1e3)/(pM*1e3));for(let g=0;g<d.count;g+=4){let p=m.getX(g);p>=0&&p<8&&(n.fromBufferAttribute(d,g),i.fromBufferAttribute(d,g+1),r.fromBufferAttribute(d,g+3),t.push({o:u,i:g,w:x(n,i),h:x(n,r)}))}}),t.sort((u,f)=>f.h-u.h||f.w-u.w);let o=0,a=1,c=0,l=0,h=17;for(let{o:u,i:f,w:d,h:m}of t){if(o+d>Ss&&(a+=c,o=0,c=0),d<2||m<2||d>Ss||a+m>Ss)throw Error("\u041F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");c=Math.max(c,m);let{position:x,facadePixel:g}=u.geometry.attributes;n.fromBufferAttribute(x,f).applyMatrix4(u.matrixWorld),i.fromBufferAttribute(x,f+1).applyMatrix4(u.matrixWorld).sub(n),r.fromBufferAttribute(x,f+3).applyMatrix4(u.matrixWorld).sub(n);for(let p of[o,a,d,m,n.x,n.y,n.z,i.x,i.z,r.y])h=Math.imul(h^Math.round(p*1e3),16777619)>>>0;e?e(o,a,d,m,n,i,r):(g.setXY(f,o,a),g.setXY(f+1,o+d-1,a),g.setXY(f+2,o+d-1,a+m-1),g.setXY(f+3,o,a+m-1)),l+=d*m,o+=d}return[mM,Ss,t.length,l,h]}function Gg(s,e){if(e.byteLength!==24+Ss*Ss*4)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430");let t=new Uint32Array(e,0,6);if(!t[5]||!gM(s).every((i,r)=>i===t[r]))throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0433\u043E\u0440\u043E\u0434\u0443");let n=new mn(new Uint8Array(e,24),Ss,Ss);return n.minFilter=n.magFilter=ot,n.needsUpdate=!0,n}function xM({block:s},e){s(337,10.25,-95,18,1.65,58,Qe),s(337,19.9,-95,19,1,58,hn),s(337,20.9,-95,14,.6,54,Qe),s(337,-4.7,-119,18,24.6,10,qt(16773855),mi(2,e()),Qe);for(let t of[-1,1]){s(337+t*6.65,11.9,-95,4.7,.63,58,Qe),s(337+t*4.65,12.53,-95,.31,.06,58,dr),s(337+t*6,19.55,-95,.55,.35,58,yo),s(337+t*8.75,12.53,-95,.5,1.3,58,Qe);for(let n=0;n<6;n++){let i=-68-10*n;s(337+t*6,-4.7,i,1.55,15,1.55,Qe),s(337+t*8.75,12.4,i,.5,7.5,.56,Qe),s(337+t*8.75,16.6,i-4.75,.5,.3,9.5,Qe)}}s(337,19.8,-65.93,19.2,.27,.36,dr)}function bM(s,e){let{block:t,quad:n}=s,i=qt(16738332,1.36),r=qt(11678738,.89),o=qt(16771278,2);t(0,-4.7,0,68,6,68,Qe),t(0,1.3,0,44,10,42,hn),t(0,9.4,0,44.8,.55,42.8,dr);function c(h,u,f,d){let m=new U().subVectors(u,h).normalize(),x=Math.abs(m.y)>.9?new U(1,0,0):new U(0,1,0);x.cross(m).normalize();let g=new U().crossVectors(m,x),p=y=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([S,T])=>y.clone().addScaledVector(x,S*f/2).addScaledVector(g,T*f/2).toArray()),M=p(h),_=p(u);for(let y=0;y<4;y++){let S=(y+1)%4;n(M[y],M[S],_[S],_[y],d,Sh,y%2?.55:1)}}let l=[[1.3,30],[13,24],[24,19],[33,15.4],[42,12.5],[50,10.5],[58,9],[65,8],[72,7],[79,6.6],[87,6],[94,5.6],[101,5],[108,4.4],[115,3.8],[122,3.2],[128,2.7],[135,2.1],[142,1.65]].map(([h,u])=>[[u,u],[-u,u],[-u,-u],[u,-u]].map(([f,d])=>new U(f,h,d)));for(let h=1;h<l.length;h++){let u=l[h-1],f=l[h],d=h<6?.9:h<14?.55:.37;for(let m=0;m<4;m++){let x=(m+1)%4;if(c(u[m],f[m],2.1*d,i),c(f[m],f[x],d,i),h>2)c(u[m],f[x],d,r),c(u[x],f[m],d,r);else{let g=new U().subVectors(u[x],u[m]).normalize();for(let p of[m,x]){let M=p===m?1:-1,_=u[p].clone().addScaledVector(g,M*(h===1?5:9)),y=f[p].clone().addScaledVector(g,M*(h===1?9:19));c(_,y,1.4,i),c(_,f[p],d,r)}}}}for(let[h,u,f]of[[71,22,8],[121,11,5]]){t(0,h,0,u,f,u,r),t(0,h+1.4,0,u+.4,f*.48,u+.4,hn);for(let d=0;d<2;d++)t(0,h+1.6+d*f*.3,0,u+.6,.86,u+.6,o);t(0,h+f,0,u+1.4,.94,u+1.4,i);for(let d of[-u/2,u/2])e(d,h+f+1.2,u/2,_o)}for(let h=0;h<9;h++){let u=3.3-.32*h;t(0,142+h*4,0,u,4,u,h%2?o:r)}t(0,178,0,.72,1.55,.72,r),e(0,180,0,_o),e(0,142,1.8,o)}var Ah=[11984122,10798302,15852240,8623531,15067638,15320228],Eh=qt(9274752),Xg=qt(2236973),vM=qt(13616296),yM=qt(16034129,1.9),md=qt(6314323),Un=-4.7,Wg=[0,1,2,3,4,6,7];function qg(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=1.5+o()*4,u=e+(o()-.5)*n*.29;if(l(u,r,t,n*.39,h,i*.42,Qe),l(u,r+h,t,n*.42,.32,i*.46,hn),!c){let f=2+Math.floor(o()*3);for(let d=0;d<f;d++){let m=e+(d-(f-1)/2)*2.36;l(m,r,t-i*.34,1.85,1.3,2.16,md),l(m,r+1.3,t-i*.34,1.62,.19,1.78,hn)}if(o()<.45){let d=e-n*.31,m=t+i*.26;for(let x of[-1,1])l(d+x*1.16,r,m,.29,2.15,2.8,hn);l(d,r+2.15,m,3.6,3.42,3.6,Eh,null,Qe,1.04),l(d,r+5.57,m,3.9,.38,3.9,Qe,null,Qe,1.12)}}if(c||o()<.23){let f=r+h+.32,d=(c?7:2)+o()*12;if(l(u,f,t,.65,d*.39,.65,Qe),l(u,f+d*.39,t,.32,d*.61,.32,md),a(u,f+d+.29,t,_o),c)for(let m of[-1,1])l(u+1.05*m,f+d*.27,t,1.69,.23,.27,hn),l(u+1.816*m,f+d*.218,t,.36,2.35,.59,Eh)}}function _M(s,e,t,n,i,r,o,a,c){let{block:l}=s,h=Math.floor(o()*5),u=h===3?Math.min(n,i)*.24:.72+o()*.92,f=[3,0,2,0,7][h],d=qt(Ah[Math.floor(o()*Ah.length)],.64+.61*o()),m=c<3,x=h===0?3:h===2?1:2,g=h%2===0?yM:yo,p=Un,M=3.16+o()*.68,_=mi(f,o(),M),y=Math.max(6,r*(.09+o()*.12));l(e,p,t,n,y,i,d,mi(1,o(),3.7),hn,.64),p+=y;for(let S=0;S<=x;S++){let T=S===0,A=T?(r-y)*(.68+.13*o()):(r+Un-p)/(x-S+1);if(l(e,p,t,n+.34,.86,i+.34,Xg,null,Qe,u),T?(n*=.91,i*=.92):(n*=h===0?.76:.88,i*=.82),l(e,p+.86,t,n,A-.86,i,d,_,hn,u),m&&h===0)for(let w of[-1,1]){let v=e+w*(n*.5-u-1.13);l(v,p+.86,t+i*.5+.18,1.23,A-.86,.64,Qe)}p+=A}if(h===0||h===4){l(e,p,t,n+.78,.59,i+.78,hn,null,Qe,u),p+=.59;let S=Math.max(5,Math.floor(n/1.44)),T=h===0?5.8:2.6;l(e,p,t,n*.93,T,i*.93,g,null,Qe,u);for(let A=0;A<S;A++)l(e+((A+.5)/S-.5)*(n*.89-u),p,t+i*.465+.21,.57,T+.77,.66,Qe);p+=T,l(e,p,t,n+.56,.64,i+.56,hn,null,Qe,u),p+=.64}else l(e,p,t,n+.78,1.76,i+.78,g,{kind:-3,seed:.53/1.76},Qe,u),p+=1.76;qg(s,e,t,n,i,p,o,a,!0)}function MM(s,e,t,n,i,r,o,a,c,l){let{block:h,quad:u}=s,f=Wg[Math.floor(Wg.length*o())],d=qt(Ah[Math.floor(o()*Ah.length)],.61+.58*o()),m=4.62+o()*.7;h(e,Un,t,n,m,i,d,mi(3,o(),4.5),hn);let x=Un+m;h(e,x,t,n+.71,.63,i+.81,Qe);let g=r-m-.63,p=mi(f,o(),3.05+o()*.59),M=f===0||f===3?1.51:0,_=x+.63+g,y=c<2&&o()<.58,S=y?n-5.15:n,T=y?e-2.575:e;if(h(T,x+.63,t,S,g,i,d,p,hn,M),y){let A=e+n*.5-2.575;h(A,x+.63,t-1.27,5.15,g+2.7,i-2.54,d,mi(5,o(),4.25),Xg),h(A,_+2.7,t-1.27,5.43,.31,i-2.21,Qe)}if(h(T,_,t,S+.27,.6,i+.36,hn,null,Qe,M),c<2){let A=t+i*.5;if(f===4||f===7){let w=Math.round(g/(p.floorHeight*1.03));for(let v=1;v<w;v++){let b=_-g+g*v/w;h(T,b,A+.35,S+.12,.27,.83,v%2?Eh:Qe)}}if(o()<.44){let w=1.25+o()*.955;for(let v of[-1,1])h(T+v*(S*.5-1.48),x+.64,A+.38,.46,g,.93,Qe);h(T,x+.34,A+.74,S-1.51,.74,w,o()<.5?dr:yo,{kind:-3,seed:.14/.74},Qe)}}if(c<3&&qg(s,T,t,S,i,_+.6,o,a,!1),c<2&&S>13&&o()<.34){let A=Math.floor(o()*8),w=Math.min(19,S*.69),v=w/4,b=T+(o()-.5)*S*.18,E=_+1.48,R=t+i*.5+1.08;for(let C of[-1,1])h(b+C*w*.34,_+.6,R-1.54,.32,v+1.61,.38,Qe);h(b,E-.24,R-1.18,w+.48,v+.48,1.18,hn),u([b-w*.5,E,R],[b+w*.5,E,R],[b+w*.5,E+v,R],[b-w*.5,E+v,R],qt(16777215,.65+.18*o()),Th(A))}}function jg(s,e,t={},n){let i=St(43901),r={value:null},o=Hg({...t,cityAtlas:r},e,n),a=[],c=[],l=new rt;l.name="Harbour skyline";let h={towers:0,blocks:0};s.add(l);let u=mr(),f=St(3435);for(let m=0;m<5;m++){let x=-116+m*18.6,g=9+f()*4,p=9+f()*8,M=-301-g*.5;u.block(x,Un,M,17.18,p,g,qt(14081760),mi(m%2?6:5,f(),3.3),Qe,.41),u.block(x,Un+p,M,17.53,.48,g+.43,Qe),u.block(x+2,Un+p+.48,M-1,6.3,2.58,4.7,Eh,pr,Qe);for(let _ of[-1,1])u.block(x+5.1*_,Un+p+.48,M+1,.71,f()*6+2.5,.76,Qe),u.block(x+5.13*_,Un+.13,-296.7,.182,6.27,.21,Qe),u.block(x+5.13*_,Un+6.4,-296.4,.27,.23,1.22,dr)}let d=u.mesh(o);d.name="Quay buildings",l.add(d);for(let[m,x,g,p,M,_]of[["north",-900,-290,0,1400,260],["west",-475,342,Math.PI/2,587,205],["south",440,342,Math.PI,902,243],["tower",42,-330,0,0,0]]){let y=function(A,w,v,b){a.push(x+A*Math.cos(p)+v*Math.sin(p),w,g-A*Math.sin(p)+v*Math.cos(p)),c.push(b.r,b.g,b.b)},S=Math.max(1,Math.ceil(M/215)),T=M/S;for(let A=0;A<S;A++){let w=mr(),{block:v}=w,b=A*T,E=b+T;if(m==="tower")bM(w,y);else{m==="west"&&b<=337&&E>337&&xM(w,i),v((b+E)*.5,-10,-_/2,T,5.3,_,vM,pr,Qe),v((b+E)*.5,Un,-.77,T,.66,1.54,md);for(let P=b+9;P<E;P+=32)v(P,Un-1.95,.29,.59,2.42,.62,Qe),v(P,Un,-2.12,.22,5.5,.22,Qe),v(P,Un+5.5,-1.86,.7,.2,.96,Qe),y(P,Un+5.72,-1.3,dr);let C=Math.floor(_/46),I=(_-7)/C;for(let P=0;P<C;P++)for(let L=b+4;L<E-18;){let O=Math.min(E-L-3,18+i()*29),z=18+i()*(I-24),ee=L+O/2,$=-7-I*(P+.5)+i()*2-.96,oe=ee+x;if(L+=O+4.6+i()*9,m==="north"&&Math.abs(oe-42)<39+O/2&&$>-111||m==="north"&&oe+O/2>-178&&oe-O/2<9&&$>-135||m==="west"&&Math.abs(ee-337)<12+O/2&&P<3)continue;let ue=m==="north"&&oe>94&&oe<273-.35*$,xe=!ue&&P>0&&i()<(P===1?.24:.44)?68+i()*92:14+i()*(P?41:23);ue&&(xe=10+i()*13),m==="north"&&$<-155&&Math.abs(oe-(186-g-$)*.53)<O*.5+11&&(xe=Math.min(xe,(186-g-$)*.18-27)),m==="north"&&oe>-156&&oe<106&&(xe=Math.min(xe,42+i()*22)),xe>62?(_M(w,ee,$,O,z,xe,i,y,P),h.towers++):(MM(w,ee,$,O,z,xe,i,y,P,m),h.blocks++)}}let R=w.mesh(o);R.name="Skyline / "+m+" / "+A,R.position.set(x,0,g),R.rotation.y=p,l.add(R)}}return l.add(Fg(a,c)),l.userData=h,t.cityLight&&(r.value=Gg(l,t.cityLight)),l}var gi=(s,e,t)=>new U(s,e,t),Ts=2639695,is=3161669,Mo=1054753,ss=5465447,As=9668473,gd=16746549,xd=5892821;function Es(s,e,t,n=8){let i=St(n),r=[],o=[],a=[],c=[],l=[];function h(m,x,g=16,p=0,M=.03){let _=new me(x),y=r.length/3,S=gi(0,1,0),T=gi(1,0,0),A=null,w=null,v=0,b=m.map(([P,L,O])=>gi(P,L,O)),E=b[1].clone().sub(b[0]).normalize(),R=Math.abs(E.x)<.93?T:S,C=m.reduce((P,L)=>Math.max(P,L[3]),0),I=Array.from({length:g},()=>1+(i()-.5)*M);for(let P=0;P<m.length;P++){let L=b[P],O=b[Math.min(P+1,b.length-1)].clone().sub(b[Math.max(P-1,0)]).normalize();w?(w.applyQuaternion(new Rt().setFromUnitVectors(A,O)),v+=b[P-1].distanceTo(L)):w=R.clone().addScaledVector(O,-R.dot(O)).normalize();let z=new U().crossVectors(O,w).normalize();A=O;let[,,,ee,$=ee,oe=1]=m[P];for(let ue=0;ue<g;ue++){let ce=2*Math.PI*ue/g,xe=I[ue]*(1+M*(Math.sin(5*ce+.17*P)+.6*Math.cos(9*ce-.51*P))),Re=L.clone().addScaledVector(w,Math.cos(ce)*ee*xe).addScaledVector(z,Math.sin(ce)*$*xe);r.push(...Re.toArray());let Q=oe*(.91+i()*.18);if(a.push(_.r*Q,_.g*Q,_.b*Q),c.push(p),l.push(C*6.28*ue/(g*14),v/14),P){let ae=y+P*g,se=(ue+1)%g;o.push(ae+ue-g,ae+se-g,ae+ue,ae+se-g,ae+se,ae+ue)}}}}function u(m,x,g,p,M,_,y,S=0,T=14){let A=[];for(let w=0;w<=8;w++){let v=(w/8-.5)*Math.PI;A.push([m,x+Math.sin(v)*M,g,Math.cos(v)*p,Math.cos(v)*_,.68+.31*w/8])}h(A,y,T,S,S?0:.036)}function f(m,x,g,p,M,_=0,y=.043){let S=[];for(let T=0;T<=7;T++){let A=T/7,w=1-A,v=m.map((E,R)=>w*w*E+2*w*A*x[R]+A*A*g[R]),b=p*(.017+Math.pow(w,.79));S.push([...v,b,b*.86,.68+.41*A])}h(S,M,p<1?6:10,_,y)}function d(){let m=new at;for(let[g,p,M]of[["position",r,3],["color",a,3],["glow",c,1],["uv",l,2]])m.setAttribute(g,new Ue(p,M));m.setIndex(o),m.computeVertexNormals();let x=new We(m,e);return x.name=t,x.userData.skipBake=!0,s.add(x),x}return{loft:h,bulb:u,spine:f,finish:d}}function Yg(s,e,t){return new dt({name:"Salt and chitin",vertexColors:!0,side:bt,uniforms:{skin:{value:e},sky:s.uniform,solar:{value:vn},tide:{value:0},strikeA:{value:t[0].flash},strikeB:{value:t[1].flash}},vertexShader:`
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
      }`})}var wM=gi(0,1,0),Kg=(s,e,t)=>Ze.smoothstep(s,e,t);function Zg(s,e,t,n,i,r){let o=e.clone().sub(s),a=Math.max(1e-4,o.length());o.multiplyScalar(1/a);let c=Ze.clamp((n*n-i*i+a*a)/(2*a),0,a),l=Math.sqrt(Math.max(.001,n*n-c*c)),h=t.clone().addScaledVector(o,-t.dot(o)).normalize();return r.copy(s).addScaledVector(o,c).addScaledVector(h,l)}function Rh(s,e,t,n){let i=t.clone().sub(e);s.position.copy(e),s.scale.y=i.length()/n,s.quaternion.setFromUnitVectors(wM,i.normalize())}function Ch(s,e,t,n,i,r){let o=Es(s,e,t,r),a=t.includes("tibia"),c=i,l=n;o.loft([[0,-1.4,0,c*.37],[0,.6,0,c*.86],[0,l*.18,.1,c],[0,l*.34,.4,c*.86],[0,l*.63,.28,c*.62],[0,l*.86,0,c*.48],[0,l,0,a?.24:c*.68],[0,l+.91,0,.11]],is,15,0,.095),a||o.bulb(0,n,0,c*.72,c*.79,c*.74,Mo,0,10);for(let h=0;h<4;h++){let u=l*(.06+.174*h),f=c*(1-.136*h);o.loft([[0,u,0,f*.84],[0,u+.14*l,0,f*1.12],[0,u+.151*l,0,f*.82]],h%2?Ts:ss,12,0,.071),o.spine([.1,u,f*.78],[.32,u+.11*l,f*1.29],[.56,u+.21*l,f*1.59],f*.23,As)}return o.finish()}function SM(s,e,t){let n=Es(s,e,"Sickle palm",17+t);n.bulb(0,0,0,8.1,8.6,8,is),n.loft([[0,2,0,8.6,7.8],[5*t,-6,3,8.9,8.5],[8*t,-12,4,6,5],[9*t,-18,5,3.5,3],[6*t,-24,6,1.95,1.5],[t,-27,7,.09]],Ts,17,0,.066);for(let a=0;a<5;a++){let c=a*.82;n.spine([8*t,-4-2.1*a,c],[13*t,-8-2*a,c],[t*(17-1.04*a),-13-1.3*a,c],2-a*.14,ss),a<3&&n.spine([t*6.6,-12-2*a,5],[t*3.2,-14-2*a,5],[t*.63,-15.4-2*a,5],1.15,As)}let i=n.finish(),r=Es(i,e,"Articulated thumb",271+t);r.loft([[0,1,0,3.6],[-3.4*t,-5.3,.3,4.4],[-5.2*t,-10.4,.75,3.55],[-4.6*t,-14.1,1,2.59],[-3.5*t,-17,1,1.94],[0,-20.8,1,.09]],ss,13,0,.07);let o=r.finish();return o.position.set(-2*t,-4,3),{base:i,tip:o}}function TM(s,e){let t=Es(s,e,"Carapace",112);t.loft([[0,-36,-8,2],[0,-26,-8,14],[0,-13,-5,17,15],[0,1,-3,25,18],[0,10,-2,28,19],[0,16,0,24,17],[0,22,0,13],[0,29,2,3]],Ts,37,0,.054);for(let h=0;h<6;h++){let u=-24+h*6;t.bulb(0,u,u*.28+9,9+h*1.6,6,6.7,is);for(let f of[-1,1])t.spine([f*(5+h*2),u,12+u*.3],[f*(17+h),u+1,9],[f*(19+h*2.8),u+9,-6],3+h*.31,ss),t.spine([f*(10+h),u+2,13+u*.28],[f*18,u+4,8],[f*20,u+6,1],.52,xd,1.2)}for(let h of[-1,1]){t.bulb(20*h,10,0,14.1,13,15.3,is);for(let u=0;u<8;u++){let f=9-u*3.6;t.spine([h*20,12,f],[h*(34+u),20,f-3],[h*(39+4*Math.sin(u)),24+u*2.1,f-11],5.2-u*.15,Ts),t.spine([h*(9+u*.92),16,f],[h*(13+u),23,f-2],[h*(21+u),25+u*2.7,f-3],4.2,is)}for(let u=0;u<4;u++)t.spine([h*18,3+u*3,14],[h*24,7+u*3,15],[h*29,10+u*3,8],.63,xd,1.87)}let n=t.finish(),i=Es(n,e,"Crowned head",27);i.bulb(0,1,0,19.5,13,17,Mo,0,31),i.loft([[0,-4,16,5.8,3.4],[0,0,9,17,12],[0,4,4,21,16],[0,10,-1,19.3,16.7],[0,16,-5,14.8,11.4],[0,19,-9,8,7],[0,21,-13,2]],ss,28,0,.071);let r=St(680);for(let h of[-1,1]){for(let u=0;u<6;u++){let f=1.46+h*.44+u*2.13,d=6.6+.4*u,m=20.6-.75*u,x=18.8-.52*u;i.loft([[h*f,d,x,.61,.69],[h*(f+1),d+3.74,x-1.95,1.93,1.15],[h*(f+1.64),m-2,7.8-.51*u,2.41,1.86],[h*(f+1.8),m,1.63-u,2.54,1.57],[h*(f+1.36),m+1.63,-7.78,1.68,1.17],[h*(f+.3),m+5.4-u*.51,-14.46,.04]],u%2?Ts:is,12,0,.057),u%2===0&&i.spine([h*(f+1),m-1,7.64],[h*(f+2.7),m+3.4,-3.4],[h*(f+1.74),m+7,-11],1.24,ss)}i.loft([[h*9,4,3,8,8.5],[h*17,9,1,7.1,6.8],[h*23,14,-1,4.7,5.4],[h*28,20,-3,3.8,4.2],[h*30,28,-5,2.55,3.1],[h*28,35,-6,1.12],[h*25,39,-4,.07]],is,19,0,.047);for(let u=0;u<5;u++)i.spine([h*(16+u*2.4),9+u*3.9,0],[h*(21+u*2.5),17+u*3.6,-1],[h*(21+u*2.23),20+u*4.45,-3],2-u*.27,As),i.spine([h*(6+u*1.34),6,17.3-u*.44],[h*(15+u),9,14-u],[h*(18+u*1.8),13+u*2,7-u],2.82,Ts);i.spine([h*5,2,18],[h*14,4,18],[h*20,10,11],3,Mo),i.bulb(h*10,1.83,17.43,3.54,1.52,2.06,gd,5.9),i.bulb(h*10,1.77,19.44,.54,1.12,.49,Mo);for(let u=0;u<3;u++)i.bulb(h*(14+u*1.57),2.89+u*1.24,15.64-u*.91,.85,.67,.9,gd,3.7);i.spine([h*13,-3,9],[h*8,-4,24],[h*3,-14,24],4.44,ss);for(let u=0;u<6;u++){let f=11+2*u,d=12.8-.84*u;i.spine([h*d,-2.6,f],[h*(d+3.6),-7.7,f+1.3],[h*(d+1.97),-12.7-u*.47,f+3.39],2.54-.22*u,is)}for(let u=0;u<21;u++){let f=r(),d=.28+.67*r(),m=25.3+5.1*f+r()*.52;i.bulb(h*m,18.77+f*11,-.17-3.43*f,d,d*.84,d*1.11,u%4===0?As:ss,0,8)}for(let u=0;u<8;u++){let f=h*(1+u*1.3);i.spine([f,-2,17-u*.3],[f,-6,19-u*.3],[f*.82,-7-r()*2.9,18-u*.32],.87,As)}}let o=i.finish();o.position.set(0,21,13);let a=Es(o,e,"Lower jaw",36);a.bulb(0,-1.06,6,12.3,4.9,8.2,Mo),a.bulb(0,1.22,8.2,9.6,2.5,5.2,6823959);let c=[];for(let h of[-1,1]){a.spine([h*10,0,5],[h*13,-1,12],[h*7,4.8,18],2.46,As);for(let u=0;u<6;u++){let f=h*(.88+u*1.67);a.spine([f,0,12.33-u*.18],[f,2.45,13.98-u*.19],[f*.85,3.13+r()*1.95,14-u*.29],.82,As)}}let l=a.finish();l.position.set(0,-7.11,7.9);for(let h of[-1,1])for(let u=0;u<3;u++){let f=Es(o,e,"Sensory barbel",u+8),d=h*(2.1+u);f.spine([0,0,0],[d,-8,7],[-d,-21-u*3.3,12],u===2?1.2:.7,Ts);let m=f.finish();m.position.set(h*(10.5+u*1.8),-3,11-u),c.push(m)}return{thorax:n,head:o,jaw:l,tendrils:c}}function rs(s,e,t,n,i){return Kg(s,e,t)*(1-Kg(s,n,i))}function Jg(s,e,t,n){let i=Yg(e,t.chitin,n),{thorax:r,head:o,jaw:a,tendrils:c}=TM(s,i),l=[],h=[],u=(m,x,g)=>gi(m,x,g).applyQuaternion(r.quaternion).add(r.position);for(let m of[-1,1]){for(let x=-1;x<=1;x++){let g=154+3*m+x;l.push({side:m,row:x,upper:Ch(s,i,"Walking leg",35,5.1,g),lower:Ch(s,i,"Walking tibia",52,4.51,g+8),foot:gi(-84+m*(x===0?72:55),-5,-359+x*37),pole:gi(m,1.29,.47*x)})}h.push({side:m,action:n.find(x=>x.side===m),upper:Ch(s,i,"Crusher humerus",41,9.49,23+m),lower:Ch(s,i,"Crusher forearm",46,7.5,29+m),pole:gi(m*.88,.52,-.87),...SM(s,i,m)})}let f=gi(0,0,0),d=gi(0,0,0);return function(x){i.uniforms.tide.value=x;let g=Math.sin(x*1.43),p=0,M=0,_=0,y=0,S=0;for(let T of n){let A=x-T.at,w=rs(A,-3,-1,.32,2.3),v=rs(A,-2.4,-.84,-.66,.16),b=rs(A,-.62,.16,.74,2.21);p+=T.side*(.34*w+.19*b),M+=T.side*(v-.85*b),_+=v,y+=b,S+=rs(A,-2.3,-1.3,-.43,.82)}r.position.set(-84+Math.sin(x*.61)*3+p*9.5,43+1.8*g+6*_-12*y,-357+4*y),r.rotation.set(.042*Math.sin(x*.71)+.28*y-.14*_,.14+.11*Math.sin(x*.42)+.53*p,.164*M+.022*g,"YXZ"),o.rotation.set(-.028-.24*S+.29*y+.066*g,.11*Math.sin(x*.88)+p*.72,-.107*M,"YXZ"),a.rotation.x=.18+.06*Math.sin(x*1.95)+.63*S;for(let T=0;T<c.length;T++){let A=T%3,w=Math.sin(x*(1+A*.153)+T*1.4);c[T].rotation.set(-.16+.13*w-.46*y,.12*Math.cos(x+T),w*.087+M*.27)}for(let{side:T,row:A,foot:w,pole:v,upper:b,lower:E}of l){let R=u(T*16,-10+A*2,10*A-5);Zg(R,w,v,35,52,f),Rh(b,R,f,35),Rh(E,f,w,52)}for(let{side:T,action:A,upper:w,lower:v,base:b,tip:E,pole:R}of h){let C=x-A.at,I=rs(C,-2.58,-.78,-.64,.035),P=rs(C,-.08,.44,.69,2.39),L=rs(C,-2.13,-.17,1.1,3.02),O=rs(C,-1.86,-.94,-.67,.07),z=rs(C,.1,.66,1,2.8),ee=u(T*23,9.4,1),$=Math.sin(x*.8+T*2),oe=-84+T*(74+4*$),ue=44+3*g+4*$,ce=-351+7*Math.sin(T+x*.74);d.set(Ze.lerp(oe,A.x,L)+T*(7*I-3*z),Ze.lerp(ue,A.h+24,L)+I*26-P*17,Ze.lerp(ce,A.z-6,L)+z*8),Zg(ee,d,R,41,46,f),Rh(w,ee,f,41),Rh(v,f,d,46),b.position.copy(d),b.rotation.set(-.55-.08*$+.54*L+.22*z,T*(.2+.1*$),T*(-.33+.28*L+.77*O),"YXZ"),E.rotation.z=-T*(.21+.12*$+.48*I-.18*P)}}}var bd=qt(9077114),Ph=qt(2631729),vd=qt(16182753),Ih=15.7,Ci=Ze.smoothstep,AM=Ze.clamp;function EM(s,e,t,n){let i=e.side===1?15:18,r=6,o=9.22,a=(e.h-r)/i,c=11.84,l=mr(),h=mr(),u=mr();h.block(0,-4.7,0,31,10.1,26,vd,mi(6,.29,3.46),Qe,.43),h.block(0,5.4,0,31.6,.6,26.6,bd,pr),h.block(0,4.2,13.2,18,.21,.4,yo);for(let S of[-1,1])h.block(S*13.31,5.99,0,.9,11+n()*9,3.45,Qe);let f=h.mesh(t);s.add(f);let d=mi(e.side===1?0:2,.481,a);l.block(0,-a/2+.16,0,o-.07,a-.29,c-.07,vd,d,Ph,.21),l.block(0,-a/2,0,o-.011,.16,c-.011,bd,pr,Ph),l.block(0,a/2-.13,0,o-.01,.121,c-.01,Qe);for(let S of[-1,1])l.block(S*(o/2-.17),-a/2+.16,0,.22,a-.29,c-.013,Qe),l.block(S*o*.29,-a/2+.16,0,.12,a-.29,c-.014,hn);let m=6*i,x=new Ot(l.mesh(t).geometry,t,m),g=new xn(new Float32Array(m*3),3);x.geometry.setAttribute("damage",g),g.setUsage(kn),x.name="Seismic joints",x.instanceMatrix.setUsage(kn),x.boundingSphere=new Qt(new U(0,26,0),99),s.add(x),u.block(0,0,0,28.21,.83,24.4,Qe),u.block(.75,.83,-1,18.6,4.76,11.5,bd,pr,hn,.28);for(let S=-1;S<=1;S++)u.block(6*S,5.59,-.33,5.02,1.34,5.3,Ph),u.block(6*S,6.93,-.33,4.74,.3,4.82,Qe);for(let S=-1;S<=1;S++)u.block(S*7,.83,9,.22,6.28,.18,Qe);u.block(0,2.25,9.3,19,5.6,.78,Ph),u.quad([-9.3,2.48,9.73],[9.3,2.48,9.73],[9.3,7.66,9.73],[-9.3,7.66,9.73],vd,Th(e.side===1?1:7)),u.block(-11,.83,-7,.241,12.3,.24,Qe),u.block(-11,13.13,-7,.43,.33,.42,_o);let p=u.mesh(t);p.name="Escaping roof deck",s.add(p);let M=[];for(let S=0;S<i;S++)for(let T=-1;T<=1;T++)for(let A=0;A<=1;A++){let w=(S+1)/i,v=r+(S+.5)*a,b=(1-w)*1.21+n()*.24+(T*e.side>0?.1:0);M.push({x:T*o,y:v,z:(A-.5)*c,delay:b,vx:(T*5.5-e.side*3+(n()-.5)*6.2)*w,vy:-4.2-n()*7+Math.abs(T)*w*9,vz:((A-.5)*9+n()*4)*w,seed:n(),rx:(A-.5)*.84+n()*.87,ry:n()*.92-.46,rz:e.side*.41-T*.72+n()*.72,stop:3.5+n()*5+w*3.2})}let _=new It,y=-1;return function(T){let A=AM(T,0,5);if(y===A)return;y=A;for(let[v,b]of M.entries()){let E=Math.max(0,A-b.delay),R=(b.vy+Math.sqrt(b.vy*b.vy+2*Ih*Math.max(0,b.y-b.stop)))/Ih,C=Math.min(R,E),I=Math.max(0,E-R),P=I*Math.exp(-9*I)*7,L=C*(.75+.18*C)+P*.17;_.position.set(b.x+b.vx*C,b.y+b.vy*C-Ih*.5*C*C+P,b.z+b.vz*C),_.rotation.set(b.rx*L,b.ry*L,b.rz*L,"ZXY"),_.updateMatrix(),g.setXYZ(v,v%6*.5,Math.floor(v/6)*.2,Ci(C,0,.55)*(.2+.8*b.seed)),x.setMatrixAt(v,_.matrix)}g.needsUpdate=x.instanceMatrix.needsUpdate=!0;let w=Math.min(A,Math.sqrt((e.h-4)/9.4));p.position.set(-e.side*5.4*w,e.h-9.4*w*w,3.9*w),p.rotation.set(.34*w,.18*w,.79*w*e.side)}}function RM(){let e=St(55984),t=new hi(Uint8Array.from({length:1024*32},()=>e()*255),32,32,32);return t.format=ni,t.magFilter=t.minFilter=ot,t.wrapS=t.wrapT=t.wrapR=pn,t.needsUpdate=!0,t}function CM(s,e,t,n,i,r){let o=r?36:65,a=new Tt(2,2),c=new xn(new Float32Array(3*o),3).setUsage(kn);a.setAttribute("plume",c);let l=new dt({name:"Concrete dust and fuel vapour",depthWrite:!1,transparent:!0,uniforms:{noiseField:{value:n},sky:t.uniform,t:{value:0},light:{value:e.flash}},vertexShader:`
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
      }`}),h=new Ot(a,l,o);h.instanceMatrix.setUsage(kn),h.boundingSphere=new Qt(new U(0,48,0),134),h.name="Rolling dust",h.renderOrder=2,s.add(h);let u=[];for(let d=0;d<o;d++){let m=i()*Math.PI*2,x=d>=o*.7,g=d%2===0&&!x,p=(g?7:x?2:4)+i()*8;u.push({fire:x,base:g,delay:g?.93+i()*.87:x?(d%4===0?1.54:0)+i()*.45:i()*1.45,life:(x?1.71:g?9.03:7.1)*(.76+i()*.64),x:Math.cos(m)*p,z:Math.sin(m)*p,seed:i()*4.25,r:(g?27:x?15:17)*(.64+.58*i()),y:g?6.22:e.h-(x?i()*12:i()*26),vy:g?i()*2.81:2.8+i()*5.29})}u.sort((d,m)=>d.z-m.z);let f=new Ae;return function(m){if(h.visible=m>0&&m<16,!h.visible)return;let x=0;l.uniforms.t.value=m;for(let g of u){let p=m-g.delay;if(p<=0||p>=g.life)continue;let M=p/g.life,_=1-Math.exp(-p*(g.fire?4.4:1.39)),y=1-Math.exp(-p*1.28),S=g.base?0:Math.min(25,g.delay*g.delay*16),T=g.vy*p*(.8+.3*M),A=(1-Ci(M,g.fire?.37:.42,1))*Ci(p,0,.118),w=g.r*_*(.86+.63*M);f.makeScale(w,w,w).setPosition(g.x*(.51+1.41*y)+p*3.72+Math.sin(g.seed+p*1.39)*p,g.y+T-S,g.z*(.66+y)+p*.86+2.8),h.setMatrixAt(x,f),c.setXYZ(x,(g.fire?1:.14)*(1-Ci(M,.11,.79)),A*(g.fire?.92:.72),g.seed),x++}h.count=x,h.instanceMatrix.needsUpdate=c.needsUpdate=!0}}function PM(s,e,t,n){let i=n?185:414,r=new ya(1,0),o=new ut({fog:!0}),a=new Ot(r,o,i);a.name="Facade fragments",a.instanceMatrix.setUsage(kn),a.boundingSphere=new Qt(new U(0,33,0),153),s.add(a);let c=[];for(let h=0;h<i;h++){let u=h%5===0,f=t()*Math.PI*2,d=7+t()*25,m=t()**2*1.67+.2,x=t()**2*1.68;c.push({delay:x,dx:Math.cos(f),dz:Math.sin(f),h:e.h-t()*10-x**2*12,speed:d,vy:t()*25-6,rate:1+t()*5,w:u?.29:m*.56,h2:u?1.23:m,d:m*.4,flame:u});let g=t();a.setColorAt(h,u?new me(5.7,.98,.086):g<.78?new me(.028,.023,.022):new me(.45,.44,.49))}let l=new It;return function(u){if(a.visible=u>0&&u<7.4,!!a.visible){for(let[f,d]of c.entries()){let m=u-d.delay,x=d.h+d.vy*m-.5*Ih*m*m;if(m<=0||x<-3)l.position.setScalar(0),l.quaternion.identity(),l.scale.setScalar(0);else{let g=4.6+d.speed*m/(1+m*.25),p=1-Ci(m,d.flame?.74:2.8,d.flame?1.78:4.6);l.scale.set(d.w*p,d.h2*p,d.d*p),l.position.set(g*d.dx-e.side*2*m,x,g*d.dz),l.rotation.set(d.rate*m,m*4.71,d.rate*.71*m)}l.updateMatrix(),a.setMatrixAt(f,l.matrix)}a.instanceMatrix.needsUpdate=!0}}}function $g(s,e,t,n,i){let r=RM(),o=e.map(a=>{let c=St(817+a.side),l=new rt;l.name=a.side>0?"North Quay offices":"Shipyard elevator",l.position.set(a.x,0,a.z),s.add(l);let h=EM(l,a,t,c),u=CM(l,a,n,r,c,i),f=PM(l,a,c,i);return d=>{let m=d-a.at,x=a.h-4-31*Ci(m,.58,2.28),g=Ci(m,-.06,.19)*(1-Ci(m,.22,1.67))+.47*Ci(m,1.43,1.8)*(1-Ci(m,1.8,3.45));a.flash.set(a.x,x,a.z+6,g*3.51),h(m),u(m),f(m)}});return a=>{for(let c of o)c(a)}}var Qg=[3.92,7.18];function e0(){return[{side:1,x:-15,z:-319,h:52,at:Qg[0],flash:new Ve(0,0,0,0)},{side:-1,x:-145,z:-325,h:61,at:Qg[1],flash:new Ve(0,0,0,0)}]}var Lh=class{constructor(e=!0){this.enabled=e,this.reset()}reset(){this.history=[{time:-1/0,start:null}]}toggle(e,t){this.enabled=!this.enabled,this.reset(),this.enabled&&e>=74&&e<=530&&this.history.push({time:t,start:t})}tick(e,t,n){if(!this.enabled||!n)return;let i=this.history.at(-1).start!==null,r=e>=74&&e<371,o=e>925&&e<1190;(i&&o||!i&&r)&&(this.history.push({time:t,start:r?t:null}),this.history.length>5&&this.history.shift())}at(e){if(!this.enabled)return-1/0;for(let t=this.history.length-1;t>=0;t--){let n=this.history[t];if(e>=n.time)return n.start===null?null:e-n.start}return null}};function t0(s,e,t,n,i,r){let o=$g(s,n,i,e,r),a=new rt;a.name="Undertow",s.add(a);let c=Jg(a,e,t,n),l=-1/0;return function(u,f,d,m,x){a.visible=u!==-1/0;let g=u??-1;if(a.visible){let p=-.11*Math.sin(f*.8)-.54;c(Ze.lerp(p,g,Ze.smoothstep(g,0,1.22)))}if(o(g),x>0&&g>l&&g-l<.16)for(let p of n){let M=Math.hypot(d.x-p.x,d.z-p.z),_=p.at+Math.min(1.8,M/343),y=_-2.02,S=Ze.clamp(219/Math.max(M,1),.14,1);l<y&&g>=y&&m.bellow(S),l<_&&g>=_&&m.collapse(S)}return l=g,g>=0&&g<17&&d.z<134&&d.x>-247}}function n0(s){return Ze.smoothstep(s,56,156)*(1-Ze.smoothstep(s,359,447))}var it=-4.5,vt=4147537,Dh=2503227,gr=1515301,Nt=8752785,Zt=14539986,un=12862502,Rs=14918191,Cs=1848126,Pi=16756051,Fh=14349567,ja=16721424,i0=new U(0,1,0);function IM(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function LM(s,e,t,n,i){let r=document.createElement("canvas");r.width=1024,r.height=512;let o=r.getContext("2d"),a=(h,u,f,d,m)=>{o.fillStyle=m,o.fillRect(h,u,f,d)},c=(h,u,f,d,m=n)=>{o.fillStyle=m,o.font=d,o.fillText(f,h,u)};a(0,0,1024,512,s),t&&(c(82,129,t,"italic 900 85px Arial, sans-serif"),a(65,140,246,6,n),a(61,151,180,4,n));for(let h of[0,218]){for(let f=19;f<1001;f+=23)a(f,h+9,9,198,"#0002"),a(f,h+9,3,198,"#0004"),a(f+10,h+9,2,198,"#ffffff47");for(let f=0;f<280;f++){let d=i()*1024,m=i()**4*165;a(d,h+9,1+i()*4,m,"#44251617"),a(d,h+208-m*.5,1.5,m*.5,"#1e181126")}let u=o.createLinearGradient(0,h,0,h+216);u.addColorStop(0,"#080505cc"),u.addColorStop(.15,"#0000"),u.addColorStop(.7,"#0000"),u.addColorStop(1,"#19110899"),a(0,h,1024,216,u),a(0,h,1024,3,"#f9f3e84d"),a(0,h+209,1024,4,"#ffffff2d");for(let f of[0,1006])a(f,h,18,216,"#14131057"),a(f+3,h+2,9,8,"#131818"),a(f+3,h+204,9,8,"#131818")}c(903,39,e+" 7812","bold 15px monospace"),c(906,57,"45G1","13px monospace"),a(900,157,40,29,"#ffd06f"),a(904,167,31,4,"#3f3931");for(let h=0;h<8;h++)a(25+h*137,201,22,5,"#ffd36e");a(805,218,219,218,s);for(let h=235;h<428;h+=42)a(813,h,199,13,"#0807063d"),a(813,h+13,199,3,"#ffffff45");a(911,218,5,215,"#161b1b");for(let h of[833,887,935,985])a(h-4,224,12,202,"#0006"),a(h,224,4,202,"#999a91"),a(h,224,1,202,"#d9d7c7"),a(h-7,383,20,6,"#ccc6b8");c(939,262,e,"bold 13px monospace"),c(940,274,"22G1","10px monospace");let l=new Kt(r);return l.colorSpace=ft,l.anisotropy=4,l}function DM(){let s=new en(1,1,1),e=s.attributes.uv;for(let t=0;t<e.count;t++){let n=Math.floor(t/4),i=n<2,r=n===2||n===3,o=i?808:2,a=i||r?220:2,c=i?211:r?797:1020;e.setXY(t,(o+e.getX(t)*c)/1024,1-(a+(1-e.getY(t))*212)/512)}return s}function FM(){let s=new Uint8Array(16384);for(let t=0;t<4096;t++){let n=(t%64-31.5)/32,i=(Math.floor(t/64)-31.5)/32,r=Math.max(0,1-n*n-i*i);s.set([255,255,255,Math.round(255*r**3)],t*4)}let e=new mn(s,64,64);return e.magFilter=ot,e.needsUpdate=!0,e}function s0(s,e,t){let n=new rt;n.name="Port";let i=IM(971),r=[],o=new en(1,1,1),a=new vi(.5,.5,1,24),c=new Tt(1,1).rotateX(-Math.PI/2),l=new qe({roughness:.64,metalness:.28}),h=new qe({map:t,roughness:.7,metalness:.19});h.color.setRGB(3.15,3.15,3.15);let u=new ut,f=new ut({map:FM(),transparent:!0,depthWrite:!1,blending:Fn,opacity:.33}),d=new ut({transparent:!0,opacity:.44,depthWrite:!1,color:1514529});function m(F,B,H){let V={name:F,geometry:B,material:H,matrices:[],colors:[]};return r.push(V),V}function x(F,B,H,V,X,K,j,te,fe=g,pe=1){F.matrices.push(new Ae().compose(M.set(H,V,X),fe,_.set(K,j,te))),F.colors.push(new me(B).multiplyScalar(pe))}let g=new Rt,p=new Rt().setFromAxisAngle(i0,Math.PI/2),M=new U,_=new U,y=new U,S=new Rt,T=m("Cladding",o,h),A=m("Floodlight spill",c,f),w=m("Contact shadows",c,d),v=(...F)=>x(L,...F),b=(...F)=>x(T,...F),E=(F,B,H,V,X,K,j,te=3)=>x(O,F,B,H,V,X,K,j,g,te),R=(F,B,H,V,X,K)=>x(z,F,B,H,V,X,K,X),C=(F,B,H,V,X=it)=>x(w,16777215,F,X+.024,B,H,1,V),I=(F,B,H,V,X=it)=>x(A,Pi,F,X+.045,B,H,1,V);function P(F,B,H,V,X,K,j,te,fe=te){y.set(X-B,K-H,j-V);let pe=y.length();S.setFromUnitVectors(i0,y.normalize()),v(F,(B+X)*.5,(H+K)*.5,(V+j)*.5,te,pe,fe,S)}let L,O,z;function ee(F){L=m(F+" structures",o,l),O=m(F+" lighting",o,u),z=m(F+" vessels",a,l)}let $=DM(),oe=[["#943b28","TSYU","TOYO","#e9e7d8"],["#2f536f","HKTU","HOKUTO","#d7e3ec"],["#c4c2b6","JMLU","\u6D77\u904B","#263848"],["#17726f","KSCU","KAISEI","#eee3bd"],["#b3542f","HKEU","","#fff8d5"],["#414958","NCRU","NORTH","#f3cb5a"]].map(([F,B,H,V])=>m("Container "+B,$,new qe({map:LM(F,B,H,V,i),roughness:.76,metalness:.15})));function ue(F,B,H,V=!1,X=it){H>0&&C(F,B,V?3.1:13,V?13:3.1,X);for(let fe=0;fe<H;fe++){let pe=oe[Math.floor(i()*oe.length)];x(pe,16777215,F,X+2.59*(fe+.5),B,12.19,2.59,2.44,V?p:g,(.7+i()*.36)*(fe+1===H?1:.78))}}function ce(F,B,H,V){let X=(F+B)*.5,K=(H+V)*.5,j=B-F,te=V-H;v(5395544,X,it-2.2,K,j,4.4,te);for(let fe of[F,B]){v(Nt,fe,it-.3,K,1.4,.6,te);for(let pe=H+4;pe<V-2;pe+=9)v(gr,fe,it-1.7,pe,2.2,2.7,1.45),v(Rs,fe,it-.23,pe,1.55,.48,2.6),v(vt,fe,it+.3,pe,.48,.6,.58),v(Rs,fe,it+.68,pe,.64,.17,.78)}for(let fe of[H,V]){v(Nt,X,it-.25,fe,j,.5,1.35);for(let pe=F+4;pe<B-2;pe+=10)v(gr,pe,it-1.7,fe,1.5,2.7,2.2),v(Rs,pe,it-.23,fe,2.6,.48,1.55)}}function xe(F,B,H,V){let fe=B*Math.PI/180,pe=D=>74-Math.cos(fe)*D,N=D=>31.5+Math.sin(fe)*D;for(let D of[-1,1]){let W=F+D*9,J=F+D*5;for(let Z of[74,104]){C(Z,W,5,13),v(vt,Z,it+1.05,W,2.7,1.7,11);for(let ne=-2;ne<=2;ne++)v(gr,Z,it+.62,W+ne*2,3,1.24,1.3);v(un,Z,it+2.4,W,2.95,1.35,9.2),P(un,Z,it+2.9,W,Z,31.5,J,1.9,2.1),P(Zt,Z,9.5,W-D*1.3,Z,15,W-D*1.95,2.06,2.24),v(un,Z,8.8,W,2.85,1.5,4.9),E(Pi,Z,7.94,W+D*1.7,1.1,.35,.55,5),I(Z,W,15,17)}v(un,89,9,W,30,1.7,1.65),P(un,74,9.5,W,89,31.5,J,.98),P(un,104,9.5,W,89,31.5,J,.98),P(un,74,31.5,J,83,57,J,1.32),P(un,102,31.5,J,83,57,J,1.32),P(Zt,79,45,J,83,57,J,1.4),P(Zt,92,45,J,83,57,J,1.4);for(let Z of[112,127])P(Dh,83,57,J,Z,31.5+2.4,J,.17);for(let Z of[50*.5,50*.98])P(Dh,83,57,J,pe(Z),N(Z)+2.6,J,.16);for(let Z of[!1,!0]){let Fe=de=>Z?[pe(50*de/14),N(50*de/14)]:[74+54*de/14,31.5];for(let de=0;de<14;de++){let[Ie,Ne]=Fe(de),[ve,we]=Fe(de+1),je=Z&&Math.floor(de/3)%2?Zt:un;for(let ze of[0,2.7])P(je,Ie,Ne+ze,J,ve,we+ze,J,.52,.69);P(je,Ie,Ne+(de%2?0:2.7),J,ve,we+(de%2?2.7:0),J,.29),D===1&&de%2===0&&v(je,Ie,Ne,F,.54,.6,10)}}v(Zt,101,31.5+3,J,54,.21,.43),v(Nt,101,31.5+4.1,J,54,.1,.12);for(let Z=0;Z<14;Z++)v(Nt,74+Z*4,31.5+3.55,J,.11,1.16,.1);v(un,83,57,J,2.4,2.6,2.4),E(ja,83,57+1.7,J,.47,.82,.47,8);for(let Z of[75,96,116])v(Dh,Z,31.5-.53,J,2,.6,1.24),E(Fh,Z,31.5-.92,J,1.9,.25,1.2,5);E(ja,pe(50),N(50)+2.96,J,.5,.72,.5,7)}v(un,83,57-.85,F,1.6,1.9,10),v(Zt,83,57+1.15,F,3,.25,12.6),v(vt,83,57+3.5,F,.14,5,.14),v(un,pe(50),N(50),F,1,.87,10.7),v(un,pe(50),N(50)+2.6,F,.76,.76,10.7),v(un,128,31.5+1.2,F,1.2,3.3,11),b(Zt,110,31.5+5.65,F,17,5.8,8.9),v(vt,110,31.5+8.56,F,17.8,.48,9.8);for(let D of[-1,1]){v(Cs,110,31.5+6.44,F+D*4.49,15.7,1.5,.12);for(let W=-3;W<=3;W++)v(Nt,110+W*2.17,31.5+6.44,F+D*4.58,.12,1.57,.13);v(Zt,101.7,15,F+D*6.8,.15,33,.15),v(Zt,100.8,15,F+D*6.8,.15,33,.15);for(let W=0;W<44;W++)v(Nt,101.25,-1+W*.74,F+D*6.8,.94,.13,.1)}v(vt,122,31.5-2.8,F,8,5.6,8.8),v(Zt,H,31.5-1.12,F,7.1,1.8,12.5),v(Zt,H,31.5-3.54,F+5.64,3.62,3.24,3.28),v(Cs,H,31.5-3.45,F+5.64,3.76,2.12,3.39);for(let D of[-1,1])for(let W of[-1,1])P(gr,H+D*2.24,31.5-2,F+W*4.1,H+D*1.17,V,F+W*5.3,.09);v(Rs,H,V,F,2.9,1.25,12.6),v(Dh,H,V+.79,F,1.7,.6,9.6);for(let D of[-5.3,5.3])E(Pi,H,V+.45,F+D,3.01,.24,.48);V>15&&ue(H,F,1,!0,V-3.22)}function Re(F,B,H,V){let X=it+H;v(Nt,F,X-H/2,B,.4,H,.4),v(vt,F,X,B,4.2,1.3,2.45),v(Nt,F,X+.73,B,4.45,.15,2.8);for(let K of[-1,1]){for(let j=-1;j<2;j++)E(V,F+1.35*j,X,B+K*1.3,1.06,.85,.21,5);E(V,F+K*2.15,X,B,.22,.84,1.95,5)}I(F,B,28,28)}function Q(F,B,H,V,X,K){let j=it+X;C(F,B,H+3,V+3),b(10396835,F,it+X/2,B,H,X,V),v(vt,F,j,B,H+1.5,1,V+1.4),v(K,F,j-1.1,B,H+.24,.94,V+.24);for(let te of[-1,1]){v(Cs,F,j-3.2,B+te*V/2,H-2,2.25,.25);for(let fe=-H/2+3;fe<H/2-1;fe+=4.2)v(Nt,F+fe,j-3.2,B+te*V/2,.2,2.36,.42);for(let fe=-V/2+4;fe<V/2-3;fe+=9){let pe=F+te*H/2;b(5397859,pe,it+2.5,B+fe,.28,5,6.7),v(vt,pe,it+5.5,B+fe,.68,.33,7.2),E(Pi,pe,it+5.22,B+fe,.56,.21,2.6),X>=10&&(v(Cs,pe,j-3.22,B+fe,.25,1.93,8.7),i()>.64&&E(Fh,pe+te*.17,j-3.22,B+fe,.16,1.75,2,.86)),v(Nt,pe,it+X/2,B+fe-4,.66,X,.42),te===-1&&I(pe-3,B+fe,9,11)}for(let fe=-V/2+5;fe<V/2;fe+=13)v(vt,F+te*H*.28,j+1,B+fe,3.1,1.7,2.4),v(Nt,F+te*H*.28,j+2,B+fe,3.45,.35,2.7)}}function ae(){let H=new io;H.moveTo(-12,109),H.lineTo(-13.5,91),H.lineTo(-13.5,-51),H.quadraticCurveTo(-13.5,-76,0,-88),H.quadraticCurveTo(13.5,-76,13.5,-51),H.lineTo(13.5,91),H.lineTo(12,109),H.closePath();let V=new ba(H,{depth:7.4,bevelSegments:2,bevelThickness:.24,bevelSize:.34}).rotateX(-Math.PI/2),X=new We(V,new qe({color:2110017,roughness:.61,metalness:.32}));X.name="Container ship",X.position.set(43,-1.7-7.65,0),n.add(X),v(Zt,43,-1.7+8.5,-87,17,17,14),v(Zt,43,-1.7+17.6,-85,25.2,3.7,10),v(vt,43,-1.7+19.58,-85,26.2,.56,10.8),v(Cs,43,-1.7+17.78,-85,25.45,1.75,10.23);for(let K=-6;K<=6;K++)v(Zt,43+K*2,-1.7+17.78,-79.84,.14,1.78,.2),K%3===0&&E(Pi,43+K*2+1,-1.7+17.78,-79.86,1.68,1.57,.13,.7);for(let K=1;K<6;K++){v(Nt,43,-1.7+K*3,-87,20,.3,16);for(let j=-3;j<=3;j++)v(Cs,43+j*2.3,-1.7+K*3-1.1,-80,1.1,1,.17),v(Cs,43,-1.7+K*3-1.1,-87+j*2,17.16,.82,.95)}v(Nt,43,-1.7+25,-85,.42,11,.42);for(let K of[21,24,26])v(Zt,43,-1.7+K,-85,31-K,.26,.26);E(ja,43,-1.7+30.5,-85,.44,.55,.44,6),v(un,45,-1.7+9.8,-99,6,19.6,5),v(gr,45,-1.7+19.8,-99,6.2,3.1,5.2);for(let K=0;K<3;K++)R(vt,43+.6+K*1.4,-1.7+22,-99,.9,2.4);for(let K of[-1,1]){v(un,43+K*13.86,-7,-20,.1,1.1,142),v(Nt,43+K*13.62,-1.7+.07,-20,.38,.48,142);for(let j=-90;j<51;j+=4)v(Zt,43+K*13.5,-1.7+.62,j,.1,1.24,.1);v(Zt,43+K*13.5,-1.7+1.18,-20,.1,.1,142);for(let j=-66;j<=56;j+=24.8)v(vt,43+K*12,-1.7+2,j,.72,4,.72),E(Pi,43+K*12,-1.7+4,j,.77,.48,.77)}for(let K=0;K<10;K++){let j=2+Math.floor(i()*3);for(let te=-4;te<=4;te++)ue(43+te*2.51,-61+K*12.45,j-(i()<.28?1:0),!0,-1.7)}v(Zt,43,-1.7+5,79,.48,10,.48),E(Pi,43,-1.7+10,79,.7,.7,.7);for(let K of[-1,1])P(vt,43,-1.7+8,79,43+K*4,-1.7,74,.11),P(gr,51,-1.7,K*70,66,it+.74,K*89,.19)}function se(F,B,H,V,X){let K=H*.5,j=it+V;R(X,F,j-V/2,B,H,V),R(vt,F,it+.56,B,H+.44,1.12),R(Nt,F,j,B,H+.78,.42),R(vt,F,j+.42,B,H-3.2,.32),R(un,F,j-2,B,H+.13,.82);for(let te=1;te<5;te++)R(Nt,F,it+te*V/5,B,H+.11,.13);for(let te=0;te<24;te++){let fe=te*Math.PI/12,pe=(te+1)*Math.PI/12,N=F+Math.sin(fe)*K,D=B+Math.cos(fe)*K;v(vt,N,j+.8,D,.12,1.5,.12),P(vt,N,j+1.5,D,F+Math.sin(pe)*K,j+1.5,B+Math.cos(pe)*K,.12)}for(let te of[-.6,.6])v(vt,F+K+.45,j-V/2,B+te,.14,V+3.2,.14);for(let te=1;te<V+2;te+=.64)v(Nt,F+K+.45,it+te,B,.14,.13,1.32);R(vt,F-K*.62,j+1.3,B-1,1.4,2.3),E(ja,F-K*.62,j+2.6,B-1,.33,.5,.33,5)}function ye(F,B,H){R(vt,F,it+6,B,7,12);for(let V=0;V<9;V++){let X=(H-12)/9,K=it+12+(V+.5)*X,j=5.9-V*.26;if(R(V%2?Zt:un,F,K,B,j,X),R(Nt,F,K+X/2,B,j+.35,.28),V%3===2){R(vt,F,K+X/2,B,j+2.3,.51);for(let te of[-1,1])E(ja,F+te*(j/2+1),K+X/2+.5,B,.45,.64,.45,7)}}R(gr,F,it+H,B,3.72,.82),P(vt,F-3.8,it,B,F-2.45,it+H,B,.44)}function Se(){ee("East quay"),ce(66,438,-122,339);for(let F of[74,104])v(vt,F,it+.12,108.5,1.34,.22,461),v(Nt,F,it+.25,108.5,.28,.14,461),v(Rs,F-2.8,it+.02,108.5,.22,.03,461);for(let F of[-116,-13,127,208,298])Re(113,F,24,Pi);for(let F of[-80,6,92,178,264]){Q(238,F,68,67,12+i()*6,6190468),Q(357,F,84,72,17+i()*9,un),Re(192,F,20,Fh);for(let B=0;B<4;B++)for(let H=0;H<17;H++)i()<.13||ue(125+B*16,F-24+H*2.86,2+Math.floor(i()*4))}for(let F of[-110,-42,-2,54,126,171,213,301,326])for(let B=0;B<7;B++){let H=1+Math.floor(i()*4);ue(81.5+2.53*B,F,H,!0)}xe(-76,0,61,14),xe(22,0,59,19),xe(86,49,91,12),xe(253,14,87,15),ae()}function De(){ee("West quay"),ce(-254,-64,-68,148);for(let F of[-48,-17,36,74,112])se(-85,F,F<0?26:30,12+i()*6,12236714),se(-122,F,F<0?25:28,12+i()*6,9542813);for(let F of[-60,15,92,138])Re(-146,F,21,Pi);Q(-207,-34,59,54,15,4610662),Q(-207,67,59,72,15,4610662),ye(-198,126,72),ye(-220,126,57);for(let F=0;F<13;F++){let B=-48+F*14;if(B>-5&&B<15)continue;let H=15+i()*18;R(Nt,-163,it+H/2,B,5.1,H);for(let V=5;V<H;V+=5)R(vt,-163,it+V,B,7.7,.47),E(Pi,-159.3,it+V+.45,B,.58,.58,2.8,2.2);for(let V=0;V<3;V++){let X=-161+V*1.22,K=it+H-2.3*V;R(V===1?Rs:vt,X,(it+K)/2,B+V-2,.65,K-it),v(Nt,X-2,K,B+V-2,4.5,.68,.68)}}for(let F of[-151,-103]){for(let B=0;B<4;B++)v(B===2?Rs:Nt,F+B-1.5,it+5.7,38,.76,.76,195);for(let B=-58;B<138;B+=9){v(vt,F,it+5.14,B,5.68,.42,.6);for(let H of[-1,1])v(vt,F+H*2,it+2.5,B,.57,5,.57)}}}function He(){for(let j of[-1,1]){let te=5+j*8.6;v(Nt,-69,11.72,5+j*6.48,70,1.94,4.58),v(Rs,-69,12.73,5+j*4.88,70,.08,.47),v(vt,-69,12.78,te,70,1.56,.32),v(vt,-69,16.95,te,70,.66,.32);for(let fe=0;fe<15;fe++){let pe=-104+fe*5;v(Zt,pe,14.95,te,.45,6.35,.42),P(Nt,pe,17.77,te,pe,20.4,5,.41),fe!==14&&(fe%5<2&&(v(Cs,pe+2.5,14.92,te,4.72,3.41,.21),v(Nt,pe+2.5,14.92,te,.13,3.41,.27)),E(Fh,pe+2.5,17.32,te-j*2,4.36,.2,.54,2.9),fe%3===0&&(v(vt,pe+2,13.1,te-j*1.25,3.2,.78,.74),v(vt,pe+2,13.79,te-j,3.2,.96,.2)))}P(6714754,-69,17.88,5+j*9.42,-69,20.69,5,71.8,.54),v(2648190,-69,17.72,5+j*9.48,71.8,.92,.52);for(let fe of[-94,-68,-42])v(Nt,fe,1,5+j*6.5,1.32,20,1.52),P(vt,fe,5,5+j*6.5,fe,10.9,5+j*1.2,.95),v(vt,fe,10.39,5+j*5.5,2.11,.89,7.04)}b(Zt,-34.5,14.79,5,1.8,7.88,17.48),v(vt,-34.5,18.62,5,.5,1.2,12),v(vt,-34.5,19.68,5,.5,1.2,5.8),v(2648190,-34.5+.9,12.4,5,.34,1,17.6);let H=document.createElement("canvas");H.width=768,H.height=192;let V=H.getContext("2d");V.fillStyle="#102835",V.fillRect(0,0,768,192),V.fillStyle="#f4fcfc",V.textAlign="center",V.font='bold 99px "Hiragino Sans", "Yu Gothic", sans-serif',V.fillText("\u6E7E \u5CB8 \u3075 \u982D \u99C5",384,104),V.font="bold 49px Arial, sans-serif",V.fillText("Wangan-futo",384,168);let X=new Kt(H);X.colorSpace=ft;let K=new We(new Tt(12,3),new ut({map:X,color:new me(1.5,1.5,1.5)}));K.name="Station sign",K.rotation.y=Math.PI/2,K.position.set(-34.5+.95,15.75,5),n.add(K)}Se(),De(),He();for(let{name:F,geometry:B,material:H,matrices:V,colors:X}of r){if(!V.length)continue;let K=new Ot(B,H,V.length);K.name=F;for(let j=0;j<V.length;j++)K.setMatrixAt(j,V[j]),K.setColorAt(j,X[j]);K.computeBoundingSphere(),n.add(K)}return s.add(n),n}function r0(s,e,t,n){let i=[],r=[],o=[],a=[],c=St(84374);function l(f,d,m,x,g,p=0,M=1){let _=o.length/3,y=d%2*.5+.006,S=(d<2?.5:0)+.006;for(let[T,A]of f.entries()){let w=T===1||T===2?1:0,v=T>=2?1:0;o.push(A.x,A.y,A.z),i.push(y+.488*(w*x+m),S+.488*(v?M:p));let b=v?.94:.54;r.push(b,g,d===3?1:0)}a.push(_,_+1,_+2,_,_+2,_+3)}function h({j:f,p:d,h:m,trim:x,tube:g,iron:p,grey:M,side:_,strut:y,metal:S}){let T=.57+c()*.55;for(let w=5;w<m-.1;w+=6){let v=Math.min(w+6,m);l([d(-4.52,w,.281),d(4.52,w,.281),d(4.52,v,.281),d(-4.52,v,.281)],(f+Math.floor(w/12))%2,0,1,T,0,(v-w)/6)}for(let w of[-1,1]){let v=w*4.667,b=(R,C)=>d(v,C,R);for(let R=.27,C=0;R<m-.12;R+=7.14,C++){let I=w===_&&(C===0&&f%4!==1||f%3===0&&C===1),P=Math.min(R+7.14,m),L=b(.199,R),O=b(-7.52,R),z=b(-7.52,P),ee=b(.199,P),$=c()*.11,oe=Math.min(1,(P-R)/7.14);if(l(w>0?[L,O,z,ee]:[O,L,ee,z],I?3:2,$,.88,T,0,oe),I){let ue=d(w*5.42,R+(P-R)*.51,-3.32),ce=ue.clone().sub(d(w*4.42,R+(P-R)*.51,-3.32));sn(n,ue.toArray(),[1,.284,.11],33,2.1,ce.toArray())}}let E=(R,C,I)=>d(w*R,C,I);for(let[R,C,I]of[[4.786,-.42,.145],[4.74,-.68,.047],[4.87,-6.98,.091]])y(S,p,E(R,.25,C),E(R,m-.31,C),I),y(S,M,E(R,m-.31,C),E(4.27,m+.13,C),I+.025);for(let R=1.24;R<m-.26;R+=2.92)x(M,4.74*w,R,-.42,.298,.091,.26);if(f%3!==2)for(let R=2.1;R<m-1.35;R+=4.53){let C=R<3?-5.43:-2.05-c()*.73,I=(4.93+c()*.08)*w;x(2696481,I,R-.514,C,.61,.09,1.62),x(c()<.5?9209987:6511703,I,R,C,.54,.928,1.48),x(2631206,I+.28*w,R,C,.04,.77,1.21);for(let P=0;P<6;P++)x(7367780,I+.303*w,R-.33+P*.132,C,.051,.052,1.21);y(S,M,d(I,R+.12,C+.72),d(v,R+.33,C+1.39),.058)}}for(let w of[-7.56,.42])x(4539200,0,m+.513,w,9.45,.331,.182);for(let w=0;w<5;w++)x(p,1.66,m+.54+w*.172,-.922,2.02,.081,.084);let A=-2.93+c()*1.16;if(f%4!==3){let w=1.9+c()*4.68;y(S,p,d(A,m+.36,-3),d(A,m+w,-3),.093);for(let v=0;v<3;v++){let b=m+w-.14-v*.37;x(M,A,b,-3,1.74-.31*v,.042,.071)}w>5&&g([3.1,.098,.015],A,m+w+.023,-3,.093,.137,.093)}for(let w=0;w<3;w++)x(p,-3.044+w*3.06,.288,4.57,.068,.024,.64)}function u(){let f=new at;f.setAttribute("position",new Ue(o,3)),f.setAttribute("uv",new Ue(i,2)),f.setAttribute("color",new Ue(r,3)),f.setIndex(a),f.computeVertexNormals();let d=new qe({name:"West quay flats",map:e.quay,roughness:.69,metalness:.15,vertexColors:!0});d.userData.bakeTint=new me(.11,.09,.08),d.onBeforeCompile=x=>{x.uniforms.illumination=t.uniform,x.fragmentShader=`uniform vec4 illumination;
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
      `)};let m=new We(f,d);m.name="Glazed shop houses and tiled end walls",m.receiveShadow=!0,s.add(m)}return{dress:h,commit:u}}var kM=[.74,.39,.15],kh=[4.75,2.4,.71],o0=[.19,2.33,2.22],Ya=7557177,xr=2432540;function UM(s,e,t,n){let i=document.createElement("canvas");i.width=1536,i.height=512;let r=i.getContext("2d");r.fillStyle="#102728",r.fillRect(0,0,1536,512),r.textAlign="center",r.textBaseline="middle",r.font="900 234px sans-serif",r.fillStyle="#ffe2ad",r.shadowColor="#ffa031",r.shadowBlur=22,r.fillText("\u6C50 \u898B \u9280 \u5EA7",768,200,1260),r.font="bold 61px serif",r.fillText("S H I O M I       \u2022       G I N Z A",768,389,1024),r.shadowBlur=0;for(let[h,u]of[[21,7],[41,2]])r.lineWidth=u,r.strokeStyle="#de9c46",r.strokeRect(h,h,1536-2*h,512-2*h);for(let h of[87,1449])for(let u=0;u<5;u++)r.beginPath(),r.arc(h,117+u*69,9.6,0,Math.PI*2),r.fill();let o=St(602);for(let h=0;h<8154;h++)r.fillStyle=o()<.5?"#bb835d28":"#0f0d174d",r.fillRect(o()*1536,o()*512,.5+2*o(),11*o());let a=new Kt(i);a.colorSpace=ft,a.anisotropy=8;let c=new ut({map:a,color:new me(1.92,1.75,1.58),name:"Nameplate"});c.onBeforeCompile=h=>{h.uniforms.sky=e.uniform,h.fragmentShader=`uniform vec4 sky;
`+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.48+sky.x*.71;`)};let l=new We(new Tt(7.16,2.36),c);l.userData.skipBake=!0,l.rotation.y=n,l.position.copy(t(0,10.76,.47)),s.add(l)}function a0(s,e,t,n,{block:i,strut:r},o,a){let c=t.at(874),l=c.heading,h=Math.cos(l),u=Math.sin(l),f=(S,T,A)=>be(c.x+h*S+u*A,T,c.z+h*A-u*S),d=gn(0,l,0);function m(S,T,A,w,v,b,E,R,C=!1){let I=f(A,w,v);i(S,T,I.x,w,I.z,b,E,R,d,C)}let x=(S,T,A)=>f(S,T+7.45+2.27*(1-S*S/128.82),A);for(let S of[-1,1]){let T=S*11.35;m(o,Ya,T,4.45,0,.74,9.4,1.41,!0),m(o,xr,T,.8,0,1.59,1.7,1.93);for(let A of[2.6,6.15,8.96])m(o,Ya,T,A,0,1.27,.37,1.71);for(let A of[-.726,.726])for(let w of[-1,1])m(a,kh,T+w*.23,5.22,A,.075,6.11,.054);m(a,o0,T,9.7,0,.51,1.11,.51),m(o,xr,T,10.34,0,.95,.21,.95);for(let A=0;A<4;A++){let w=A*1.78+3.9,v=x(w*S,.61,.56);sn(s,v.toArray(),[1,.46,.155],32,1.12)}}for(let S=0;S<36;S++){let T=22.7*S/36-11.35,A=T+22.7/36;for(let w of[-.41,.41]){for(let v of[0,1.23])r(o,Ya,x(T,v,w),x(A,v,w),.2,.22,!0),r(a,v?kh:o0,x(T,v,w+.134),x(A,v,w+.134),.067);r(o,xr,x(T,S%2*1.23,w),x(A,(1-S%2)*1.23,w),.11,.07)}S%2===0&&r(o,Ya,x(T,0,.41),x(T,1.2,-.41),.19,.135);for(let w=0;w<3;w++){let v=x(T+.21*w,.98,.63);i(a,kh,v.x,v.y,v.z,.117,.138,.116,d,!1)}}m(o,xr,0,10.76,.12,7.33,2.46,.62,!0),UM(e,n,f,l);for(let S=-2;S<=2;S++)m(a,kM,S*1.5,9.49,.22,1.23,.06,.12);sn(s,f(0,10.14,.78).toArray(),[1,.56,.239],167,2.73,[u,-.7,h]);let g=new qs(.25,12,8),p=[],M=St(9783);for(let S of[1047,1060,1074,1087]){let T=t.at(S),A=new U(Math.cos(T.heading),0,-Math.sin(T.heading)),w=b=>be(T.x,6.53+b*b*.016,T.z).addScaledVector(A,b);for(let b of[-1,1]){let E=w(b*12.1),R=E.clone();R.y=-2.72,r(o,Ya,R,E,.151)}let v=w(-12.1);for(let b=-8;b<=9;b++){let E=w(b*12.1/9);if(r(o,xr,v,E,.039),v=E,b===9)break;let R=E.clone();R.y-=.162+M()*.16,r(o,xr,E,R,.048);let C=R.clone();C.y-=.31;let I=(b+8)%3===0;p.push([C,I?kh:[3.14,.204,.048]]);for(let P of[-.32,.32]){let L=C.clone();L.y+=P,i(o,xr,L.x,L.y,L.z,.267,.055,.265,d,!1)}b%2===0&&sn(s,C.toArray(),I?[1,.53,.22]:[1,.132,.035],17,.72)}}let _=new Ot(g,a,p.length),y=new Ae;p.forEach(([S,T],A)=>{_.setColorAt(A,new me(...T)),_.setMatrixAt(A,y.makeScale(1,1.42,1).setPosition(S))}),_.name="Bon festival lanterns",_.userData.lightSource=!0,e.add(_)}var h0=[["\u6E2F\u30BF\u30A4\u30E4","BAY   \u2022   TIRE",6674684],["\u97F3\u76E4\u6A2A\u4E01","ANALOG   RECORDS",16147286],["\u6C50\u98A8\u3089\u30FC\u3081\u3093","SHIOKAZE",16743994],["\u307F\u306A\u3068\u5E02\u5834","MINATO   MARKET",6086352],["\u6DF1\u591C\u6574\u5099","MIDNIGHT    AUTO",9547775],["\u55AB\u8336\u307F\u305A\u304D","MIZUKI    JAZZ",15099286],["\u6771\u6E7E\u9152\u5834","EAST   BAY",16729638],["\u6F6E\u898B\u5546\u5E97","SHIOMI    24H",7655418]],Ka=5725538,os=2304043,yd=1119776,NM=8663064,_d=13551791,c0=[7428934,6452599,12957851,4610148,12366494,7754832],br=4604486,Uh=[.46,1.37,2.42],Nh=[2.52,1.24,.38],zM=[3.28,.26,.064];function OM(){let s=document.createElement("canvas");s.width=s.height=2048;let e=s.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=St(70832);for(let[i,[r,o,a]]of h0.entries()){let c="#"+a.toString(16).padStart(6,"0");for(let l of[!1,!0]){e.save();let h=l?1536+i%4*128:0,u=l?1024*Math.floor(i/4):i*256,f=l?128:1536,d=l?1024:256;e.translate(h,u);let m=!l&&(i===6||i===4||i===3);if(e.fillStyle=m?["#c3aa83","#cc955b","#d9c4a4"][i%3]:i===2||i===6?"#8c1e09":i===3?"#10515b":"#0e111a",e.fillRect(0,0,f,d),e.shadowColor=m?"#00000000":c,e.strokeStyle=m?"#59371b":c,e.shadowBlur=14,e.lineWidth=5,i%3!==1&&e.strokeRect(10,10,f-20,d-20),e.fillStyle=m?i===4?"#152140":"#661303":c,l){let x=Array.from(r);e.font="900 91px sans-serif";for(let[g,p]of x.entries())e.fillText(p,64,120+690*(g+.5)/x.length,105);e.fillStyle="#fff7de",e.font="900 50px Arial",e.fillText(i===3||i===7?"24H":"\u25C9",64,926,100),e.fillRect(28,80,72,9)}else if(i===1||i===5){e.font="italic 900 154px serif",e.fillText(o,752,123,1290),e.fillStyle="#f3ded3";for(let x of[64,1472])for(let g=40;g<230;g+=33)e.beginPath(),e.arc(x,g,7,0,2*Math.PI),e.fill()}else m?(e.font="900 198px serif",e.fillText(Array.from(r).join("  "),769,145,1334),e.lineWidth=10,e.strokeRect(36,24,f-72,d-48)):(e.font="900 152px sans-serif",e.fillText(r,524,133,948),e.fillStyle="#fff2d0",e.font="bold 49px Arial",e.fillText(o,1243,131,473),e.fillRect(1023,64,438,7),e.fillRect(1023,194,438,7));e.shadowBlur=0;for(let x=0;x<f*d/260;x++)e.fillStyle=t()<.61?"#09060645":"#ffebb226",e.fillRect(f*t(),d*t(),.5+2*t(),1+8*t());e.restore()}}let n=new Kt(s);return n.colorSpace=ft,n.anisotropy=8,n}function l0(s,e,t,n){let i=[],r=[],o=[];function a(l,h,u,f,d){let m=i.length/3;for(let g of l)i.push(...g.toArray());let x=.006;for(let[g,p]of[[0,0],[1,0],[1,1],[0,1]])r.push(h+x+g*(f-x*2),u+x+p*(d-x*2));o.push(m,m+1,m+2,m,m+2,m+3)}function c(){let l=new at;l.setAttribute("position",new Ue(i,3)),l.setAttribute("uv",new Ue(r,2)),l.setIndex(o);let h=new ut({name:"Shop lights",map:e,side:bt,color:new me().setScalar(t?3.3:1.83)});h.onBeforeCompile=f=>{f.uniforms.climate=n.uniform,f.fragmentShader=`uniform vec4 climate;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.47+.53*climate.x;`)};let u=new We(l,h);u.userData.skipBake=!0,s.add(u)}return{quad:a,commit:c}}function BM(){let s=new qe({name:"Salt-stained cladding",metalness:.08,roughness:.73});return s.onBeforeCompile=function(e){e.uniforms.pitting={value:s.userData.surface},e.vertexShader=`varying vec3 facadePos;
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
      `)},s}function VM(s){let e=[];for(let[t,n]of[[830,958],[1034,1141]])for(let i of[1,-1]){let r;for(let o=t;o<=n;o+=.5){let a=s.at(o,i*16.3);if(r&&Math.hypot(a.x-r.x,a.z-r.z)<10.83)continue;let c=a.heading-i*Math.PI/2,l=Math.cos(c),h=Math.sin(c),u=(d,m,x)=>be(a.x+d*l+x*h,m,a.z+x*l-d*h),f=!0;for(let d of[-4.8,4.8])for(let m of[-8,2.1]){let x=u(d,0,m);(Math.abs(x.z-5)<8.8||s.nearest(x.x,x.z).distance<12.9)&&(f=!1)}f&&(e.push({side:i,m:o,pos:a,local:u,heading:c}),r=a)}}return e}function u0(s,e,t,n){let i=new rt;i.name="West quay / commercial district";let{block:r,strut:o,run:a,commit:c}=di(i,"West quay"),l=BM();l.userData.surface=t.concrete;let h=new qe({name:"Shutters and ducts",roughness:.53,metalness:.46}),u=new qe({name:"Storefront glass",color:9881821,metalness:.7,roughness:.18,transparent:!0,depthWrite:!1,opacity:.145}),f=new ut({name:"Western district tubes"}),d=l0(i,t.shops,!1,n),m=l0(i,OM(),!0,n),x=St(232314),g=r0(i,t,n,s),p=new Map,M=VM(e);for(let[_,{m:y,local:S,side:T,heading:A}]of M.entries()){let w=gn(0,A,0),v=(se,ye,Se,De,He,F,B,H,V=!1,X=w)=>{let K=S(Se,De,He);r(se,ye,K.x,K.y,K.z,F,B,H,X,V)},b=(...se)=>v(h,...se),E=(...se)=>v(f,...se),R=(se,ye,Se,De,He)=>[S(se-De/2,ye-He/2,Se),S(se+De/2,ye-He/2,Se),S(se+De/2,ye+He/2,Se),S(se-De/2,ye+He/2,Se)],C=1+Math.floor(x()**1.7*5.49),I=5+3*C,P=c0[Math.floor(x()*c0.length)],L=(_*3+Math.floor(_/4))%8,O=h0[L][2],z=new me(O).multiplyScalar(3).toArray(),ee=[Math.sin(A),-.43,Math.cos(A)];v(l,6578524,0,-4.13,-2.22,11.77,8.54,14.42,!0),v(l,10657163,0,.14,4.93,11.7,.28,.2),v(l,P,0,I*.5,-4.38,9.26,I,6.4,!0),v(l,P,0,(I+3.4)/2,-.49,9.25,I-3.4,1.44,!0);for(let se of[-1,1])v(l,P,se*4.21,1.82,-.48,.84,3.29,1.45,!0),b(br,se*3.56,1.8,.08,.128,3.16,.24);v(l,12170664,0,I+.175,-3.6,9.56,.35,8.2,!0),v(l,Ka,1.74,I+.87,-2.6,2.4,1.47,3.3,!0);let $=L%4;if(d.quad(R(-1.16,1.898,-1.155,5.32,3.14),$%2*.5,Math.floor($/2)*.5,.5,.5),b(os,2.67,1.79,-.28,2.67,3.22,.45),x()>.45){for(let se=0;se<23;se++)b(Ka,2.57,.36+.135*se,-.044,2.13,.105,.076);b(_d,2.56,2.5,.05,.72,.29,.038)}else{E($===2?Nh:Uh,2.54,1.74,-.038,1.88,2.72,.04);for(let se of[1.61,2.54,3.47])b(os,se,1.76,.01,.08,3,.08);for(let se of[.42,1.07,2.69])b(os,2.54,se,.019,2,.08,.113);b(_d,2.67,1.43,.14,.038,.71,.036)}for(let se=0;se<4;se++)b(os,-3.74+1.74*se,1.84,.05,.061,3.18,.092);for(let se of[.39,2.82,3.31])b(os,-1.1,se,.042,5.25,.065,.092);v(u,8559521,-1.111,1.86,-.027,5.21,3,.036),b(os,-1.1,3.23,-.38,5.25,.055,1.51),E($>=2?Nh:Uh,-1.1,3.18,-.41,3.84,.048,.079);let ue=gn(.211,A,0);b(O,0,3.503,.91,8.12,.143,1.86,!0,ue);for(let se=-4;se<=4;se++)b(13813416,se*.92,3.584,.91,.179,.019,1.837,!1,ue);b(O,0,3.15,1.806,8.164,.31,.055);let ce=[.12,0,-1.23,0,-.8,.42,0,-.22][L],xe=[7.87,8.8,5.82,8.65,6.73,6.46,7.1,8][L],Re=[1.12,1.4,1.16,1.25,1.03,1.82,1.47,1.19][L],Q=3.75+.5*Re+(L===5?.38:0);if(b(os,ce,Q,.511,xe+.17,Re+.12,.372,!0),m.quad(R(ce,Q,.715,xe,Re),0,1-(L+1)*.125,.75,.125),L%2===1&&E(z,ce,Q-Re*.5-.085,.652,xe,.062,.069),L===5||L===1)for(let se=0;se<24;se++)E(Nh,ce+xe*((se+.5)/24-.5),Q+Re*.5+.06,.703,.066,.082,.071);if(sn(s,S(0,3.07,1.94).toArray(),new me(O).toArray(),73,2.24,ee),x()>.18){let se=4.13+L%3*.96+_%2*.45,ye=T*4.174,Se=Math.min(5.33+se*.5+x()*1.55,I+.8),De=1.48;for(let He of[-.36*se,.36*se])b(Ka,ye,Se+He,.7,.16,.16,1.73);b(os,ye,Se,De,.28,se,1.033,!0);for(let He of[-1,1]){let F=ye+.151*He,B=.483*se,H=[S(F,Se-B,De+.468*He),S(F,Se-B,De-.468*He),S(F,Se+B,De-.468*He),S(F,Se+B,De+.468*He)];m.quad(H,.75+.0625*(L%4),.5-.5*Math.floor(L/4),.0625,.5)}E(z,ye,Se,De+.523,.113,se*.959,.053),sn(s,S(ye,Se,De+.64).toArray(),new me(O).toArray(),63,1.65,ee)}g.dress({j:_,p:S,h:I,trim:b,tube:E,iron:br,grey:Ka,side:T,strut:o,metal:h});for(let se=0;se<C;se++){let ye=6.54+3*se,Se=se%2===0;for(let De of[-4.337,4.193])b(os,De,ye,.293,.074,2.98,.074);if(b(br,0,ye-1.173,.323,8.73,.117,.179),Se){v(l,8290680,0,ye-1.09,.73,9.27,.184,1.37);for(let De=-10;De<=10;De++)b(br,.44*De,ye-.568,1.336,.042,1.03,.041);b(br,0,ye-.113,1.336,9.12,.082,.078),b(12368044,2.79,ye-.66,.89,1.18,.73,.61);for(let De=0;De<7;De++)b(br,2.79,ye-.4-.083*De,1.206,.89,.036,.03)}}o(h,Ka,S(-4.3,.12,2.91),S(-4.3,10.54,2.91),.219,0,!0);for(let se of[7.914,9.641])b(br,-4.3,se,2.91,.1,.16,2.428);let ae=p.get(T);if(ae&&y-ae.m<19)for(let se=0;se<4;se++){let ye=2.023+se%2*1.783,Se=se<2?7.975:9.72,De=[];for(let He=0;He<=6;He++){let F=ae.p(-4.3,Se,ye).lerp(S(-4.3,Se,ye),He/6);F.y-=Math.sin(He*Math.PI/6)*(.45+se*.091),De.push(F)}a(h,yd,De,.031)}if(p.set(T,{p:S,m:y}),_%3===1){b(x()>.42?NM:_d,3.25,1.14,1.08,1.26,1.86,.86),E([.4,.48,.53],3.25,1.51,1.529,1.12,.952,.025),b(yd,3.19,.49,1.519,.69,.186,.05);for(let se=1.18;se<1.96;se+=.253){b(yd,3.25,se-.105,1.558,1.13,.048,.05);for(let ye=2.77;ye<3.77;ye+=.14)E(x()<.45?Nh:x()<.53?zM:Uh,ye,se,1.555,.083,.146,.047),E(Uh,ye,se-.105,1.584,.064,.013,.012)}}}return a0(s,i,e,n,{block:r,strut:o},h,f),c(),d.commit(),m.commit(),g.commit(),i.userData.plots=M.length,s.add(i),i}var zh={start:1324,bays:18,pitch:8},HM=zh.start+zh.bays*zh.pitch,Ii=6386808,Li=2699575,GM=10332835,WM=14665379,En=4618107,as=2707799,vr=13131052,f0=15248190,Za=[-1,1],Ja=[[12.35,10.96],[11.76,12.6],[10.09,14.55],[7.58,16.19],[4.15,17.26],[0,17.69]];function XM(){return Ei(1536,244,(s,e,t)=>{s.fillStyle="#1b3338",s.fillRect(0,0,e,t),s.strokeStyle="#a8b1a1",s.lineWidth=5,s.strokeRect(8,8,e-16,t-16),s.fillStyle="#e2e0c8",s.textAlign="center",s.font="bold 111px sans-serif",s.fillText("\u5357 \u6E2F \u9023 \u7D61 \u6A4B",773,133,896),s.font="600 42px sans-serif",s.fillStyle="#9cb7b2",s.fillText("S O U T H     H A R B O U R     B R I D G E",771,201,830);for(let n of[34,e-270])s.fillStyle="#bd4724",s.fillRect(n,32,236,181),s.font="bold 134px Arial",s.fillStyle="#fce6c0",s.fillText("03",n+118,177);for(let n=0;n<23;n++)for(let i of[15,t-15])s.fillStyle="#53554e",s.fillRect(24+67*n,i,7,6)},.18)}function d0(s,e,t){let n=new rt;n.name="South harbour / arched span";let{block:i,strut:r,commit:o}=di(n,"South span"),a=pi(new qe({name:"Salvaged steel",metalness:.32,roughness:.59}),t.bridge,1),c=pi(new qe({name:"Oxide primer",metalness:.22,roughness:.67}),t.bridge,2),l=pi(new qe({name:"Piers",roughness:.84}),t.bridge,0),h=new qe({name:"Rolled strapping",roughness:.51,metalness:.49});h.userData.structural=!0;let u=new ut({name:"Bridge work lights"}),f=XM(),{start:d,pitch:m,bays:x}=zh,g=(y,S,T)=>{let A=e.at(y,S);return be(A.x,T,A.z)};function p(y,S,T,A,w,v,b,E,R=!1,C=0){let I=e.at(T,A);i(y,S,I.x,w,I.z,v,b,E,gn(0,I.heading,C),R)}function M(y,S,T,A,w,v,b,E=!1,R=0){let C=g(T,A,w),I=g(T+m,A,w),P=Math.atan2(C.x-I.x,C.z-I.z);i(y,S,(C.x+I.x)*.5,w,(C.z+I.z)*.5,v,b,C.distanceTo(I)+.021,gn(0,P,R),E)}function _(y,S){let T=e.at(y),A=(w,v,b,E,R,C,I=h,P=!1)=>p(I,C,y,w,v,b,E,R,P);for(let w of[-5.35,-3.9,0,3.9,5.35]){let v=Math.abs(w)>4?16.8:17.2;A(w,(v+12.37)*.5,.222,v-12.37,.32,Ii,a,!0)}A(0,12.69,11.78,1.984,.6,as,a,!0);for(let w of[11.69,13.69])A(0,w,12,.161,.83,Ii);i(f,16777215,T.x+.332*S*Math.sin(T.heading),12.69,T.z+.332*S*Math.cos(T.heading),11.42,1.82,.067,gn(0,T.heading+(S<0?Math.PI:0),0),!1);for(let w of Za){for(let b=0;b<4;b++){let E=g(y,w*(5.38+b*1.64),b%2?13.65:11.7),R=g(y,w*(7.02+b*1.64),b%2?11.7:13.65);r(a,En,E,R,.19,.207,!0)}A(w*9.1,11.72,6.39,.37,.681,as,a,!0);for(let b of[6.68,8.92])A(b*w,11.38,1.78,.38,.97,Li),A(b*w,11.153,1.51,.082,.759,[3.8,2.19,.82],u);let v=g(y,w*7.81,11.02);sn(s,v.toArray(),[1,.58,.238],78,1.57)}}for(let y=0;y<=x;y++){let S=d+y*m,T=y%6===0,A=T?1.11:.69,w=T?1.64:.69,v=T?as:En;for(let b of Za){let E=12.35*b,R=(L,O,z,ee,$,oe,ue=h,ce=!1)=>p(ue,oe,S,b*L,O,z,ee,$,ce);R(12.35,-2.55,2.09,6.51,w+1.21,10262407,l,!0),R(12.35,.812,1.82,.34,w+.64,Li,h,!0),R(12.35,1.11,1.61,.284,w+.499,vr,c),R(12.35,6.181,A,9.983,w,v,a,!0);for(let L of Za)R(12.35+L*A*.5,6.181,.124,10.052,w+.244,v,a,!0);for(let L of[1.55,2.46,7.71,10.67])R(12.35,L,A+.293,.15,w+.343,Li),R(12.35,L+.104,A+.334,.083,w+.327,Ii);for(let L of Za){for(let O=0;O<6;O++)p(h,Ii,S+L*w*.39,b*(12.35-A*.5-.1),1.382+.242*O,.109,.107,.123);T&&r(h,GM,g(S+.38*L,b*11.623,2.53),g(S+.38*L,b*11.623,9.82),.143)}T&&(R(11.625,4.01,.37,1.856,1.177,Li),R(11.399,4.01,.13,1.65,1.089,10525052),R(11.312,4.117,.069,.418,.291,vr),R(11.319,4.548,.066,.12,.501,Li));for(let L=0;L<Ja.length-1;L++){let[O,z]=Ja[L],[ee,$]=Ja[L+1],oe=b*Math.atan2($-z,ee-O),ue=b*(O+ee)/2,ce=(z+$)/2,xe=Math.hypot(ee-O,$-z)+.108,Re=T?1.17:.728;p(a,v,S,ue,ce,xe,Re,w*.61,!0,oe);for(let Q of Za){let ae=Re*.5*Q;p(a,En,S,ue-Math.sin(oe)*ae,ce+Math.cos(oe)*ae,xe+.105,.109,w,!1,oe)}(T||L===2)&&R(O,z,.88,1.071,w+.14,T?vr:En,T?c:a)}if(y===x)continue;let C=(y%2===0?1:-1)*b,I=(L,O,z,ee=Ii,$=!1,oe=!1)=>r(oe?a:h,ee,g(S+L[0],b*L[1],L[2]),g(S+O[0],b*O[1],O[2]),z,oe?z*.79:0,$),P=(L,O,z,ee,$,oe=a,ue=!1)=>M(oe,$,S,L*b,O,z,ee,ue);P(12.39,10.492,.832,1.57,as,a,!0),P(12.39,9.721,1.02,.154,En,a,!0),P(12.38,1.018,.798,.47,En,a,!0),P(12.38,-.293,2.48,.57,as,a,!0);for(let L of[2.235,8.17])P(12.46,L,.214,.298,En,a,!0);if((y%3!==1||b===1)&&(I([0,12.31,C>0?1.15:9.873],[m,12.31,C>0?9.873:1.15],.386,En,!0,!0),y%3===0&&I([0,12.397,C<0?1.15:9.873],[m,12.397,C<0?9.873:1.15],.273,as,!0,!0)),b===1||y%6===1||y%6===4){P(12.837,5.316,.173,6.299,b===1?as:En,a,!0);for(let L=1;L<8;L++)p(a,L===4?En:as,S+L,b*12.718,5.31,.129,6.09,.104,!1);P(12.833,8.468,.53,.185,vr,c,!0)}if(b===1){for(let[L,O,z]of[[4.728,.335,Li],[5.18,.39,vr],[5.7,.152,WM],[7.414,.462,Ii]])I([0,11.758,L],[m,11.758,L],O,z),I([3.37,11.758,L],[3.557,11.758,L],O+.145,Li);p(h,Li,S+3.46,b*11.889,6.152,.57,3.94,.254),P(11.728,3.598,1.227,.244,En,a,!0),P(11.183,4.498,.094,.094,f0,h);for(let L=1;L<8;L+=2)p(h,f0,S+L,b*11.183,4.05,.081,.926,.081)}else{for(let L=1;L<4;L++){let O=S+L*2;p(a,En,O,E,8.935,.17,1.66,.16),y%3===0&&p(a,En,O,E,5.266,.222,6.13,.167,!0)}P(11.974,8.289,.286,.18,vr,c)}for(let L=0;L<3;L++){let[O,z]=Ja[L],[ee,$]=Ja[L+1];M(a,as,S,b*(O+ee)/2,(z+$)/2+.556,Math.hypot(ee-O,$-z)+.105,.141,!0,b*Math.atan2($-z,ee-O)),P(O,z+.39,.255,.286,Ii,h,!0)}if(P(7.57,16.38,.667,.787,En,a,!0),P(4.15,17.254,.473,.54,En,a,!0),I([0,7.68,16.092],[m,4.11,17.317],.166,Ii,!0,!0),y%3!==1&&I([0,4.147,17.35],[m,0,17.639],.194,En,!0,!0),y%2===0){let L=S+3.5,O=b*7.45;for(let z of[-1.26,1.26])r(h,Li,g(L+z,O,14.92),g(L+z,O,16.221),.125);p(h,Li,L,O,14.773,.881,.354,3.525),p(h,Ii,L,O,14.611,.967,.154,3.664),p(u,[2.63,3.79,4.431],L,O,14.487,.347,.112,3.27),sn(s,g(L,O,14.28).toArray(),[.53,.833,1],80,1.56)}}T&&(p(c,vr,S,0,17.67,1.92,1.38,w+.05,!0),p(h,Ii,S,0,18.53,2.262,.372,w+.39))}return _(d,1),_(HM,-1),o(),s.add(n),n}var wo=36,tc=36,Md=2*Math.PI/tc,Qa=[1,-1],So=12138536,Nn=2567987,_r=12830148,yr=3561315,ec=14603450,Oh=13591092,qM=7831433,$a=[3.67,1.16,.28],jM=[.33,1.77,2.74],wd=560,Sd={x:-346,z:-229,y:36,heading:1.08,radius:wo,count:tc,cycle:wd};function YM(){let s=[];function e(n,i,r,o,a,c,l){let h=new en(a,c,l).translate(i,r,o),u=new Float32Array(h.attributes.position.count*3),f=new me(n);for(let d=0;d<u.length;d+=3)f.toArray(u,d);h.setAttribute("color",new kt(u,3)),s.push(h)}e(Nn,0,-.348,0,.194,.65,1.27),e(Oh,0,-.727,0,2.49,.33,2.62),e(Nn,0,-.942,0,2.657,.133,2.79),e(1982542,0,-1.658,0,2.312,1.345,2.343),e(So,0,-2.511,0,2.423,.425,2.51),e(Nn,0,-2.801,0,2.109,.22,2.118);for(let n of Qa){for(let i of[-1.177,0,1.177])e(_r,i,-1.61,n*1.18,.108,1.404,.129);e(ec,n*1.19,-1.616,0,.124,1.365,.11),e(Oh,0,-2.267,n*1.242,2.539,.118,.181),e(Oh,n*1.21,-2.267,0,.169,.118,2.53)}let t=ng(s);for(let n of s)n.dispose();return t}function KM(){return Ei(1536,256,(s,e,t)=>{s.fillStyle="#18363b",s.fillRect(0,0,e,t),s.strokeStyle="#c3c4a7",s.lineWidth=6,s.strokeRect(13,13,e-26,t-26),s.textAlign="center",s.font="900 118px sans-serif",s.fillStyle="#f0d19f",s.fillText("\u6771 \u6E7E \u89B3 \u89A7 \u8ECA",768,140,980),s.font="bold 41px sans-serif",s.fillStyle="#c3d8c9",s.fillText("H  A  R  B  O  U  R     \u2022     W  H  E  E  L",768,209,1210);for(let n of[132,e-132]){s.beginPath(),s.arc(n,128,72,0,2*Math.PI),s.stroke();for(let i=0;i<12;i++)s.beginPath(),s.moveTo(n,128),s.lineTo(n+72*Math.cos(i*Math.PI/6),128+72*Math.sin(i*Math.PI/6)),s.stroke()}},.71)}function p0(s,e){let{x:t,y:n,z:i,heading:r}=Sd,o=new rt;o.name="North quay / observation wheel",o.position.set(t,n,i),o.rotation.y=r;let a=new rt;a.name="Driven rim",o.add(a);let c=di(o,"Passenger pier"),l=di(a,"Ferris wheel"),h=new qe({name:"Powder coat",roughness:.51,metalness:.36}),u=pi(new qe({name:"Station",roughness:.65,metalness:.25}),e.bridge,1),f=new ut({name:"Rim lamps"}),d=(T,A,w=0)=>be(Math.sin(A)*T,-Math.cos(A)*T,w),m=-39.49,x=(T,A,w,v,b,E,R,C=h,I=!1)=>c.block(C,T,A,w,v,b,E,R,void 0,I),g=(T,A,w,v,b=!1)=>c.strut(h,T,A,w,v,0,b);x(yr,0,m-1.2,0,58.4,2.4,32.65,u,!0),x(yr,51.44,m-.755,-3,44.48,1.11,6.51,u,!0);for(let T of[-6.12,.12]){x(Nn,51.45,m+.843,T,44.5,.139,.132),x(_r,51.45,m+.397,T,44.5,.095,.098);for(let A=0;A<13;A++){let w=29.2+A*3.69;x(Nn,w,m+.31,T,.127,1.24,.127),A%3===1&&(g(Nn,be(w,m-5.31,T),be(w,m-.766,T),1.1),x(yr,w,m+1.99,T,.22,4.38,.22),x($a,w,m+4.27,T,.75,.343,.434,f))}}for(let T=-4;T<=4;T++)for(let A of Qa){let w=A*15.4;g(Nn,be(T*6.9,m-5.32,w),be(T*6.9,m+.88,w),1.98),x(_r,T*6.9,m+1.2,w,.079,2.27,.091),T<4&&x($a,T*6.9+3.45,m+.64,w,5.57,.136,.171,f)}for(let T of Qa){x(Nn,0,m+1.35,T*15.4,55.72,.081,.09),x(yr,0,m+1.53,T*8.7,24.8,3.06,5.23,u,!0),x(Nn,0,m+3.79,T*8.7,25.4,.381,6.09),x(So,0,m+4.113,T*8.7,25.71,.373,6.2),x($a,0,m+3.522,T*11.43,4,.194,.207,f);for(let A=-4;A<=4;A++)x([1.24,.681,.33],A*2.65,m+1.755,T*11.36,2.382,1.89,.111,f),x(_r,A*2.65+1.24,m+1.81,T*11.47,.174,3.72,.196);for(let A of Qa){let w=be(18*A,m+1.45,T*8.07),v=be(0,0,T*3.82);x(Nn,18*A,m+.87,T*8.07,5.88,1.74,4.12,h,!0),x(Oh,18*A,m+1.92,T*8.07,4.122,.531,3.16),g(ec,w,v,1.456,!0),g(So,be(23.2*A,m,T*8.07),v,.604);for(let b=0;b<6;b++){let E=b/6,R=(b+1)/6,C=w.clone().lerp(v,E),I=w.clone().lerp(v,R);g(Nn,C,C.clone().lerp(I,.065),1.741),g(_r,C,be(C.x+A*5.2*(1-R),I.y,I.z),.266)}}g(yr,be(-11.4,-24,T*6.45),be(11.4,-24,T*6.45),.861);for(let[A,w,v]of[[8.4,3.57,Nn],[7.34,4.52,ec],[6.44,4.86,So],[2.86,5.37,Nn]])g(v,be(0,0,T*(w-.76)),be(0,0,T*w),A)}c.block(KM(),16777215,0,m+5.86,10.76,18.7,3.12,.222,void 0,!1),g(Nn,be(0,0,-4.53),be(0,0,4.53),3.44),c.commit();for(let T=0;T<tc;T++){let A=T*Md;l.strut(h,Nn,d(wo,A,-2.14),d(wo,A,2.14),.355),l.strut(h,yr,d(32.21,A,-1.87),d(32.21,A,1.87),.263);for(let w of Qa){let v=(b,E,R=1.87)=>d(b,A+Md*E,R*w);for(let b=0;b<2;b++){let E=b*.5;l.strut(h,_r,v(36,E),v(36,E+.5),.451),l.strut(h,So,v(32.21,E),v(32.21,E+.5),.319),l.strut(h,ec,v(32.21,E),v(36,E+.5),.187,.207),l.strut(f,T%6<3?$a:jM,v(36,E,2.178),v(36,E+.471,2.178),.175,.177)}l.strut(h,yr,v(36,0),v(32.21,0),.293,.352),l.strut(h,ec,v(3.1,0,2.54),v(32.21,0),.183,.187),l.strut(h,qM,v(4.11,-2,2.54),v(32.21,0),.124,.127),l.strut(h,So,v(7.36,0),v(7.36,1),.41),l.strut(f,$a,v(7.36,0,2.14),v(7.36,.95,2.14),.241,.177),T%3===0&&l.strut(h,_r,v(32.21,0),v(32.21,1,-1.87),.163)}}l.commit(),a.traverse(T=>{T.isInstancedMesh&&(T.userData.mobile=!0)});let p=new qe({vertexColors:!0,roughness:.35,metalness:.3,name:"Cable cars"}),M=new Ot(YM(),p,tc);M.name="Passenger gondolas",M.userData.mobile=!0,M.instanceMatrix.setUsage(kn),M.boundingSphere=new Qt(new U,wo+3.51),o.add(M),s.add(o);let _=new Ae,y=NaN;function S(T){if(T===y)return;y=T;let A=2*Math.PI*(T%wd)/wd;a.rotation.z=A;for(let w=0;w<tc;w++){let v=A+Md*w;M.setMatrixAt(w,_.makeTranslation(wo*Math.sin(v),-wo*Math.cos(v),0))}M.instanceMatrix.needsUpdate=!0}return S(0),{spin:S,base:o,wheel:a,cabins:M}}var m0=.357,ZM=`
  float strength=fract(uv.y*2.);
  float beat=windTime*1.33+position.x*.65+position.z*.42;
  float gust=sin(beat)*.014+sin(beat*.51+position.y*1.83)*.009;
  transformed+=vec3(1.,.064,.51)*strength*strength*gust;
`;function JM(s,e,t){let n=new qe({name:"Zelkova, ivy and wild grasses",map:s,side:bt,shadowSide:bt,alphaTest:m0,alphaToCoverage:!0,roughness:.83,vertexColors:!0});n.userData.bakeTint=new me(.119,.177,.042);let i=new ro({depthPacking:eh,side:bt,map:s,alphaTest:m0});for(let r of[n,i])r.onBeforeCompile=o=>{o.uniforms.windTime=e,o.vertexShader=`uniform float windTime;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+ZM),r!==i&&(o.uniforms.skyState=t?.uniform||{value:new Ve(0,0,.81,1)},o.uniforms.rimDir={value:vn},o.fragmentShader=`uniform vec4 skyState; uniform vec3 rimDir;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 worldV=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
          float scatter=pow(max(0.,dot(rimDir,-worldV)),4.2);
          // Thin sunlit leaves transmit warm light towards the eye.
          float backlight=skyState.w*(.083+.91*scatter)*(.28+.72*diffuseColor.g);
          outgoingLight+=diffuseColor.rgb*vec3(1.24,.86,.31)*backlight;
          #include <opaque_fragment>
        `))};return{canopy:n,depth:i}}function Td(s,e,{canopy:t,depth:n},i){let r=[],o=[],a=[],c=[],l=new U,h=new Rt;function u(d,m,x,g,p,M,_,y){let S=r.length/3;h.setFromEuler(new Ln(x,m,g,"YXZ"));let T=_%2,A=_<2?1:0,w=.87+.31*i(),v=.07+.115*i();for(let b=0;b<=2;b++)for(let E=0;E<=2;E++){let R=E*.5,C=b*.5;l.set((R-.5)*p,C*M,v*(C*C+.4*Math.abs(2*R-1))*p).applyQuaternion(h).add(d),r.push(l.x,l.y,l.z),o.push(.5*(T+.021+.958*R),.5*(A+.009+.973*C));let I=y*(.64+.36*C);if(c.push(I*w,I,I*.91),E&&b){let P=S+b*3+E;a.push(P-4,P-3,P,P-4,P,P-1)}}}function f(){if(!r.length)return;let d=new at;d.setAttribute("position",new Ue(r,3)),d.setAttribute("uv",new Ue(o,2)),d.setAttribute("color",new Ue(c,3)),d.setIndex(a),d.computeVertexNormals(),d.computeBoundingSphere(),d.boundingSphere.radius+=.061;let m=new We(d,t);m.name="Wind / "+e,m.castShadow=m.receiveShadow=!0,m.customDepthMaterial=n,m.userData.foliage=!0,s.add(m)}return{cluster:u,commit:f}}function g0(s,e,t,n){let i=new rt;i.name="Seawall planting and climbing ivy";let r=St(87423),o={value:0},a=JM(t.leaves,o,n),{strut:c,block:l,commit:h}=di(i,"Raised beds"),u=new qe({name:"Planters and bark",roughness:.94}),f=8551274,d=3418654,m=Td(i,"Depot",a,r);function x(_,y,S){let T=r()-.5,A=r()-.5,w=_.clone().add(be(.38*T,y*.27,.38*A)),v=_.clone().add(be(T,y*.46,A));c(u,4864304,_,w,y*.052,0,!0),c(u,5587511,w,v,y*.04,0,!0);let b=r()*Math.PI;for(let E=0;E<8;E++){let R=E*2.4+b,C=.53+r()*.47,I=be(Math.cos(R),0,Math.sin(R)),P=v.clone().addScaledVector(I,S*C*.52);P.y+=y*(.08+r()*.17);let L=P.clone().addScaledVector(I,S*C*.344);L.y+=y*(.063+r()*.126),c(u,5324339,v,P,y*.018,0,!0),c(u,5850683,P,L,y*.009,0,!0);for(let O=0;O<3;O++){let z=R+1.981*O+r()*.41,ee=L.clone().add(be(Math.sin(z)*S*.185,(.02+.08*r())*y,Math.cos(z)*S*.192));c(u,5257255,L,ee,y*.005);let $=.32+r()*.91;for(let oe=0;oe<2;oe++){let ue=S*(.479+.293*r());m.cluster(oe?ee:L,z+oe*1.63,$*(oe?.58:1),r()-.5,ue,ue*(.71+.298*r()),r()<.26?1:0,.64+.43*r())}}}}for(let _ of[-1,1]){let y=_*16.11;l(u,f,y,-.75,154,4.9,1.38,104,void 0,!0);for(let S=105;S<206;S+=16)c(u,4538941,be(y,-9,S),be(y,-1,S),1.48),l(u,f,y,-1.1,S,4.91,1.32,1.776);for(let S of _>0?[109.6,136.4,164.2,182.1,199.4]:[119,152.5,182.7]){l(u,f,y,.32,S,3.36,.811,5.034),l(u,d,y,.732,S,3.082,.097,4.74),x(be(y+_*.42,.78,S),6.777+r()*3.73,1.81+r()*.52);for(let A=0;A<11;A++)m.cluster(be(y+r()*2-1,.78,S+r()*4-2),r()*6.28,.073,r()*.18-.09,.63,.33+r()*.69,3,.68)}for(let S of[0,2,3,6,9,10,12]){let T=102+S*8+r()*3.4+1.1,A=1.82+r()*4.184;for(let w=0;w<4;w++){let v=be(_*13.466,10.512,T+.281*w),b=3+Math.floor(A*(.47+r()*.89));for(let E=0;E<b;E++){let R=v.clone().add(be(-_*(r()-.411)*.21,-.493,.091*(r()-.38)));c(u,3883297,v,R,.024),m.cluster(v,-_*1.57+r()-.5,r()*.39-.19,Math.PI+(r()-.5)*1.24,.49+.75*r(),.87+r()*.45,2,.41+.378*r()),v=R}}}for(let S=0;S<76;S++){let T=104+r()*100,A=e.nearest(11.19*_,T),w=Math.max(0,11.32-A.distance)/Math.cos(A.heading);m.cluster(be(_*(11.19+w+r()*.46),.024,T),1.571+r()-.5,.032,0,.45+r()*.43,.27+r()*.86,3,.73)}}m.commit(),m=Td(i,"Market",a,r);for(let[_,y]of[[845,-1],[886,1],[932,-1],[947,1],[1043,-1],[1071,1],[1101,-1],[1138,1]]){let S=e.at(_,y*13.39),T=gn(0,S.heading,0);l(u,5658197,S.x,-3.81,S.z,2.921,8.964,5.47,T,!0),l(u,f,S.x,.724,S.z,3.01,.307,5.62,T),l(u,d,S.x,.896,S.z,2.71,.16,5.411,T),x(be(S.x,1,S.z),3.89+r()*1.082,1.326);for(let A=0;A<22;A++){let w=e.at(_+(r()-.5)*4.879,y*(12.34+r()*1.87));m.cluster(be(w.x,.963,w.z),r()*6,.071,r()*.46-.23,.86,.42+r()*.89,3,.58+r()*.58)}}m.commit(),m=Td(i,"North pier",a,r);let{heading:g,x:p,z:M}=Sd;for(let _=0;_<6;_++){let y=_<3?-26:26,S=-11.6+_%3*6.4,T=p+y*Math.cos(g)+S*Math.sin(g),A=M+S*Math.cos(g)-y*Math.sin(g);l(u,f,T,-3.21,A,3.379,.62,4.1,gn(0,g,0)),x(be(T,-2.909,A),6.144+r()*1.72,1.67)}return m.commit(),h(),s.add(i),{group:i,wind(_){o.value=_}}}var x0=ug.length*fg,b0=Lt.road+2*Lt.curb,$M=Lt.width-b0;function v0(s,e){let t=new Uint16Array(Lt.rows-x0),n=new Map,i=new Ae,r=new U,o=new U,a=new U,c=0,l=0,h=0,u=new Uint16Array(16);return s.updateMatrixWorld(!0),s.traverse(f=>{if(!f.isInstancedMesh||f.geometry.type!=="BoxGeometry"||!f.material.userData.structural)return;let d=new Float32Array(f.count*4);l+=f.count;for(let m=0;m<f.count;m++){f.getMatrixAt(m,i),i.premultiply(f.matrixWorld),r.setFromMatrixScale(i);let x=r.x>r.y?r.x>r.z?0:2:r.y>r.z?1:2,g=r.getComponent(x),p=Math.min(15,Math.max(1,Math.ceil(g/1.57))),M=p*4+2,_=u[p];for(;_<t.length&&t[_]+M>$M;)_++;if(_===t.length)throw new Error("Structural irradiance atlas is full");u[p]=_;let y=b0+t[_],S=x0+_;if(d.set([y,S,x,p],m*4),h=Math.max(h,_+1),t[_]+=M,c+=M,!!e)for(let T=0;T<3;T++)for(let A=0;A<2;A++){let w=x===T,v=w?p*4+A:(2*(T-+(T>x))+A)*p,b=A*2-1;a.set(0,0,0).setComponent(T,b).transformDirection(i);for(let E=0;E<(w?1:p);E++){let R=p===1?0:(E/(p-1)-.5)*.935;o.set(0,0,0).setComponent(x,R).setComponent(T,b*.5),o.applyMatrix4(i).addScaledVector(a,.017),e(S*Lt.width+y+v+E,o,a)}}}if(!e){f.geometry=f.geometry.clone(),f.geometry.setAttribute("steelChart",new xn(d,4));let m=f.material;if(!n.has(m)){let x=m.clone();x.customProgramCacheKey=m.customProgramCacheKey,x.onBeforeCompile=m.onBeforeCompile,x.userData.lightChart="steel",n.set(m,x)}f.material=n.get(m)}}),{used:c,boxes:l,rows:h}}var y0=`
  int axis=int(steelChart.z);
  int face=abs(normal.x)>.51?0:(abs(normal.y)>.51?1:2);
  float side=step(0.,normal[face]);
  float columns=steelChart.w;
  float laneIndex=2.*float(face-(face>axis?1:0))+side;
  float tx=axis==face?4.*columns+side:columns*laneIndex+(position[axis]+.5)*(columns-1.);
  vSteelLight=(steelChart.xy+vec2(tx,0.)+.5)/vec2(${Lt.width}.,${Lt.rows}.);
`;function _0(s,e){if(e.byteLength<12)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let t=new DataView(e),n=t.getUint32(4,!0);if(t.getUint32(0)!==1447646001||n>e.byteLength-12||!t.getUint32(8,!0))throw Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,12,n))),r=new Map,o=12+n,a=new Map;s.traverse(c=>{c.isMesh&&!c.material.transparent&&a.set(c.name,c.geometry)});for(let[c,l,h]of i){let u=a.get(c);if(!u||u.attributes.position.count!==l||u.index.count!==h||o+l*4>e.byteLength)throw Error("\u041A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.delete(c);let f=new Uint8Array(e,o,l*4);r.set(u,new kt(f,4,!0)),o+=4*l}if(a.size||!r.size||o!==e.byteLength)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F Toyota");for(let[c,l]of r)c.setAttribute("visibilityCone",l)}var M0=`
  varying vec4 vCone;
  attribute vec4 visibilityCone;
`,w0=`
  vec3 openAxis=normalMatrix*(visibilityCone.xyz*2.-1.);
  vCone=vec4(inverseTransformDirection(openAxis,viewMatrix),visibilityCone.w);
`,S0=`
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
`,T0=`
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
`;var C0=5,To=2*C0,nc=.557;function Rd(s,e){return(1-Ze.smoothstep(e,.054-.042*s,.142-.042*s))*(.135+.865*Math.exp(-2.61*s*s-10.84*e*e))}function Cd(s){return 242+151*s.night+46*s.shelter}function A0(s,e){let t=[],n=Math.tan(nc);for(let i=0;i<s;i++)for(let r=0;r<e;r++){let o=2*(i+.5)/s-1,a=1.19*(r+.5)/e-1,c=o*o+a*a;if(c>=1)continue;let l=1/Math.sqrt(1+n*n*c),h=Ze.smoothstep(l,Math.cos(nc),Math.cos(nc*.6)),u=l**3*n*n*2*1.19/(s*e),f=Rd(o,a)*h*u;f>1e-5&&t.push({u:o*n,v:a*n,flux:f})}return t}function Ad(s,e,t,n,i,r,o){return{x:s.x,z:s.z,dx:e.x-s.x,dz:e.z-s.z,normalX:t,normalZ:n,low:i,high:r,kind:o}}function QM(s,e){let t=s.x,n=s.z,i=Math.sin(s.heading),r=Math.cos(s.heading),o=(a,c)=>({x:t+r*a+i*c,z:n-i*a+r*c});for(let a of[-1,1])e.push(Ad(o(.838*a,-2.03),o(.838*a,2.03),r*a,-i*a,.15,.963,4)),e.push(Ad(o(-.838,2.03*a),o(.838,2.03*a),i*a,r*a,.15,.93,4))}var Ed=class{constructor(){this.reset()}reset(){this.flux=this.x=this.y=this.z=this.nx=this.ny=this.nz=this.squared=0}add(e,t,n,i,r,o,a){this.flux+=e,this.x+=t*e,this.y+=n*e,this.z+=i*e,this.nx+=r*e,this.ny+=o*e,this.nz+=a*e,this.squared+=e*(t*t+n*n+i*i)}store(e,t,n){if(this.flux<1e-8)return;let i=this.flux,r=this.x/i,o=this.y/i,a=this.z/i,c=Math.max(.265,this.squared/i-r*r-o*o-a*a),l=Math.max(1e-8,Math.hypot(this.nx,this.ny,this.nz)),h=t*12,u=n,f=i/(Math.PI*Math.PI);e[h]=r,e[h+1]=o,e[h+2]=a,e[h+3]=c,e[h+4]=this.nx/l,e[h+5]=this.ny/l,e[h+6]=this.nz/l,e[h+7]=i,e[h+8]=u.r*f,e[h+9]=.855*u.g*f,e[h+10]=.642*u.b*f}},E0=new me(.074,.079,.092),R0=new me(.184,.192,.21),e3=new me(.35,.32,.31),Bh=class{constructor(e,t=!1){this.track=e,this.rays=t?A0(8,7):A0(15,12),this.patches=Array.from({length:To},()=>new Ed),this.lights=new Float32Array(To*12),this.edges=[],this.rails=[];for(let n=0;n<e.points.length;n++)for(let i of[-1,1]){let r=e.at(n*e.step,i*(fi+.145)),o=e.at((n+1)*e.step,i*(fi+.145)),a=Math.hypot(o.x-r.x,o.z-r.z);this.rails.push(Ad(r,o,i*(o.z-r.z)/a,-i*(o.x-r.x)/a,0,.78,i<0?2:3))}}cast(e,t,n,i,r,o){let{track:a,edges:c,rails:l,rays:h,patches:u,lights:f}=this;c.length=0;let d=Math.floor(t.m/a.step),m=Math.ceil(36/a.step);i&&Math.hypot(e.x-i.x,e.z-i.z)<31&&QM(i,c);for(let M=d-m;M<=d+m;M++){let _=(M*2+l.length)%l.length;for(let y=_;y<=_+1;y++){let S=l[y];(S.x-e.x)**2+(S.z-e.z)**2<32**2&&c.push(S)}}let x=Math.cos(e.heading),g=Math.sin(e.heading),p=Cd({night:n.night,shelter:ts(e.x,e.z)});for(let M of[-1,1]){let _=e.x+.515*M*x-2.014*g,y=e.z-.515*M*g-2.014*x;for(let S of h){let T=S.u+M*.0318,A=-g+x*T,w=-x-g*T,v=S.v-.0598,b=v<-.001?-.697/v:30,E=null;b>30&&(b=30);for(let P=0;P<c.length;P++){let L=c[P],O=A*L.dz-w*L.dx;if(Math.abs(O)<1e-6)continue;let z=L.x-_,ee=L.z-y,$=(z*L.dz-ee*L.dx)/O;if($<.015||$>=b)continue;let oe=(z*w-ee*A)/O;if(oe<0||oe>1)continue;let ue=.697+$*v;ue<L.low||ue>L.high||A*L.normalX+w*L.normalZ>=0||(b=$,E=L)}if(b>=30)continue;let R=b*Math.sqrt(1+T*T+v*v),C=S.flux*p*R**.23*(1-(R/54)**4)**2,I=.697+b*v;if(E)u[o+E.kind].add(C,_+b*A,I,y+b*w,E.normalX,0,E.normalZ);else{let P=Ze.smoothstep(R,5,9),L=C*(1-.32*n.wetness);u[o].add(L*(1-P),_+b*A,0,y+b*w,0,1,0),u[o+1].add(L*P,_+b*A,0,y+b*w,0,1,0)}}}u[o].store(f,o,E0),u[o+1].store(f,o+1,E0),u[o+2].store(f,o+2,R0),u[o+3].store(f,o+3,R0),u[o+4].store(f,o+4,r||e3)}update(e,t,n,i,r,o){this.lights.fill(0);for(let a of this.patches)a.reset();return this.cast(e,t,n,i,o,0),i&&this.cast(i,this.track.nearest(i.x,i.z),n,e,r,C0),this.lights}},P0=`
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
`;var{width:Pd,rows:Id,probeCols:Ao,probeRows:Eo,probeHeights:Gh}=Lt,D0=Gh.length,Vh=Pd*Id*4,Hh=54,t3=Ao*D0*Eo,I0=Ze.clamp;var n3=`
  uniform vec4 bodyFrame;
  uniform vec3 fieldSH[36];
  vec3 irradianceSH(vec3 n,int i){
    return fieldSH[i]+1.732051*(n.x*fieldSH[i+1]+n.y*fieldSH[i+2]+n.z*fieldSH[i+3])
      +3.872983*(n.x*n.y*fieldSH[i+4]+n.y*n.z*fieldSH[i+5]+n.z*n.x*fieldSH[i+7])
      +1.118034*(3.*n.y*n.y-1.)*fieldSH[i+6]+1.936492*(n.x*n.x-n.z*n.z)*fieldSH[i+8];
  }
`,i3=`
  uniform sampler2D solarMap;
  uniform sampler2D practicalMap;
  uniform vec2 energy;
`,s3={steel:"vec2 luxUV=vSteelLight;",road:"vec2 luxUV=vec2(clamp((.5+lane.x/20.8)*56.,.5,55.5)/128.,lane.y*inverseLength);",barrier:"vec2 luxUV=vec2(vBakeUV.x/128.,vBakeUV.y);",props:`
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
  `},L0=`varying vec3 hallPos, hallN, localCoord;
`,r3=`
  vec4 localHall=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localHall=instanceMatrix*localHall;
  #endif
  hallPos=(modelMatrix*localHall).xyz;
  hallN=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  localCoord=position;
`,o3=`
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
`,a3=`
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
`,c3=`
  // Perturb the shading normal by the measured screen-space albedo gradient.
  vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
  vec3 rx=cross(dpdy,normal),ry=cross(normal,dpdx);
  float det=dot(dpdx,rx);
  float heightMM=.0034*coat.g+.0015*grime;
  vec3 grad=sign(det)*(dFdx(heightMM)*rx+dFdy(heightMM)*ry);
  normal=normalize(max(abs(det),.000000001)*normal-grad);
`,ic=class{constructor(e,t,n={},i=null){if(e.byteLength!==32+Vh*2+Hh*t3*2)throw Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");let r=new Uint32Array(e,0,8);if(![943081289,1,Pd,Id,Ao,Eo,D0].every((a,c)=>r[c]===a))throw Error("\u0423\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F");this.samples=r[7],this.length=t,this.data=new Int16Array(e,32+Vh*2),this.mix=new Float32Array(Hh),this.harmonics=new Float32Array(27),this.patches=new Float32Array(108),this.bodyFrame=new Ve,this.energy=new le(1,.72);let o=a=>{let c=new mn(new Uint8Array(e,32+a,Vh),Pd,Id);return c.minFilter=c.magFilter=ot,c.wrapT=pn,c.needsUpdate=!0,c};this.uniforms={solarMap:{value:o(0)},practicalMap:{value:o(Vh)},fieldSH:{value:this.patches},bodyFrame:{value:this.bodyFrame},energy:{value:this.energy},inverseLength:{value:1/t},useBake:{value:1},bounceLights:{value:i||new Float32Array(To*12)},weathering:{value:n.concrete},scaleMap:{value:n.cracks},patina:{value:n.shed}},this.applied=new Set}sample(e,t,n=.95){let i=I0((.5+.5*t/Lt.probeSpan)*(Ao-1),0,Ao-1),r=(e/this.length%1+1)*Eo-.5,o=I0((n-Gh[0])/(Gh[1]-Gh[0]),0,1),a=Math.min(Ao-2,Math.floor(i)),c=Math.floor(r),l=i-a,h=r-c,u=this.mix;u.fill(0);for(let f=0;f<2;f++)for(let d=0;d<2;d++)for(let m=0;m<2;m++){let x=((f*Eo+(c+d+Eo)%Eo)*Ao+(a+m))*Hh,g=(f?o:1-o)*(d?h:1-h)*(m?l:1-l)*(8/32767**2);for(let p=0;p<Hh;p++){let M=this.data[x+p];u[p]+=Math.abs(M)*M*g}}for(let f=0;f<9;f++)for(let d=0;d<3;d++)this.harmonics[f*3+d]=u[f*6+d]*this.energy.x+u[f*6+d+3]*this.energy.y;return this.harmonics}sampleBody(e,t){let n=e.heading-t.heading,i=Math.cos(n),r=Math.sin(n);this.bodyFrame.set(e.x,e.z,Math.cos(e.heading),-Math.sin(e.heading));for(let o=0;o<4;o++){let a=o%2?.72:-.72,c=o<2?-1.56:1.56,l=this.sample(t.m+i*c+r*a,t.lateral+i*a-r*c);this.patches.set(l,o*27)}return this.patches}apply(e,t){e.traverse(n=>{if(!n.isMesh||!n.material.isMeshStandardMaterial)return;let i=n.material,r=t||i.userData.lightChart;if(!r||this.applied.has(i))return;let o=r==="vehicle"&&n.geometry.hasAttribute("visibilityCone");this.applied.add(i);let a=i.onBeforeCompile,c=i.customProgramCacheKey();i.customProgramCacheKey=()=>c+"|diffuse-"+r+"|"+(i.userData.wear||"")+(o?"|cone":""),i.onBeforeCompile=(l,h)=>{a.call(i,l,h),this.shade(l,r,i,o)},i.needsUpdate=!0})}shade(e,t,n,i=!1){Object.assign(e.uniforms,this.uniforms);let r=e.vertexShader,o=e.fragmentShader,a=`uniform float useBake;
`+P0;i&&(r=M0+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+w0),a+=S0,o=o.replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+T0)),t==="steel"&&(a+=`varying vec2 vSteelLight;
`,r=`attribute vec4 steelChart; varying vec2 vSteelLight;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+y0)),t==="barrier"&&(a+=`varying vec2 vBakeUV;
`,r=`attribute vec2 bakeUV; varying vec2 vBakeUV;
`+r.replace("#include <begin_vertex>",`#include <begin_vertex>
vBakeUV=bakeUV;`)),t==="hall"&&(a+=L0+o3,n.userData.wear==="paint"&&(a+=`#define STEEL_SURFACE
`),r=L0+r.replace("#include <begin_vertex>",`#include <begin_vertex>
`+r3),o=o.replace("#include <map_fragment>",`#include <map_fragment>
`+a3).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+c3).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.31*(age-.39),.14,1.);`)),t==="road"&&(a+=`uniform float inverseLength;
`);let c=t==="vehicle";a+=c?n3:i3;let l=c?`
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
      ${s3[t]}
      vec4 solar=texture2D(solarMap,luxUV);
      vec4 luminaire=texture2D(practicalMap,luxUV);
      float exposureSky=solar.a;
      vec3 fieldIrr=4.*(solar.rgb*solar.rgb*energy.x+luminaire.rgb*luminaire.rgb*energy.y);
      ${t==="steel"?"fieldIrr+=vec3(.006,.008,.012)*energy.x;":""}
    `,h="#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )",u=ct.lights_fragment_begin.replace(h,`reflectedLight.directDiffuse*=1.-useBake;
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
      `),e.vertexShader=r,e.fragmentShader=a+o}};var Ld=`
  varying vec2 st;
  void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function F0(s){let[e,t,n]=ur.shape;if(s.byteLength!==e*t*n*4)throw new Error("\u041D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043E\u0431\u044A\u0451\u043C\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430");let i=new hi(new Uint8Array(s),e,t,n);return i.magFilter=i.minFilter=ot,i.needsUpdate=!0,i}function l3(){let s=St(7351),e=Uint8Array.from({length:32**3},()=>Math.floor(s()*256)),t=new hi(e,32,32,32);return t.format=ni,t.magFilter=t.minFilter=ot,t.wrapS=t.wrapT=t.wrapR=pn,t.needsUpdate=!0,t}var k0=`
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
`,{lo:h3,hi:u3,side:f3}=Lt.hall,d3=`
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
      float inShed=step(abs(p.x),${f3})*step(${h3}.,p.z)*step(p.z,${u3}.)*step(p.y,15.);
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
`;function U0(s,e,t,n,i,r){let o=new Xt(2,2,{type:s,depthBuffer:!1,minFilter:$t,magFilter:$t}),a=new Xi,c={depthTex:{value:n},scatterVolume:{value:i},noiseTex:{value:l3()},sunDepth:{value:null},sunMatrix:{value:t.shadow.matrix},eye:{value:new U},sun:{value:vn},origin:{value:new U(...ur.base)},extent:{value:new U(...ur.span)},rayBasis:{value:new Ae},motor:{value:new Ve},electric:{value:1},conditions:e.uniform,time:{value:0},slices:{value:32},sampleShift:{value:0},...r.uniforms},l=new dt({name:"Sun shafts and local scattering",uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:Ld,fragmentShader:d3});a.add(new We(new Tt(2,2),l));let h=new le;return{uniforms:{fogLight:{value:o.texture},volumeSize:{value:h}},resize(u,f,d){let m=d?Math.min(.42,Math.sqrt(272e3/(u*f))):.247;h.set(Math.ceil(u*m),Math.ceil(f*m)),o.setSize(h.x,h.y),c.slices.value=d?60:24},compute(u,f,d,m,x,g){c.time.value=x,c.sampleShift.value=g*.6180339887,c.electric.value=e.electric,c.motor.value.set(m.x,m.z,Math.cos(m.heading),Math.sin(m.heading)),c.sunDepth.value=t.shadow.map?.texture||null,c.eye.value.setFromMatrixPosition(f.matrixWorld),c.rayBasis.value.copy(f.matrixWorld).setPosition(0,0,0).multiply(f.projectionMatrixInverse),u.setRenderTarget(o),u.render(a,d)}}}var{side:p3,lo:Wh,hi:Dd}=Lt.hall,N0=`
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
`;function m3(s,e,t){let n=new Tt(1,1),i=new $s;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("sampleOffset",new xn(Float32Array.from({length:e*4},t),4)),i.instanceCount=e;let r=new dt({name:"World rain streaks",uniforms:s,depthWrite:!1,blending:Fn,transparent:!0,side:bt,vertexShader:N0+`
      attribute vec4 sampleOffset;
      varying vec2 loc;
      void main(){
        loc=position.xy;
        vec3 size=vec3(50.,16.,50.);
        vec3 fall=vec3(-1.72,-13.7-6.2*sampleOffset.w,.93);
        vec3 center=vec3(cameraPosition.x,6.,cameraPosition.z);
        vec3 p=mod(sampleOffset.xyz*size+fall*time-center+.5*size,size)-.5*size+center;
        float d=length(p-cameraPosition);
        bool covered=abs(p.x)<${p3} && p.z>${Wh}. && p.z<${Dd}. && p.y<14.;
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
      }`});return r.forceSinglePass=!0,new We(i,r)}function g3(s,e,t){let n=new at,i=[];for(let o=0;o<e;o++)i.push((t()-.5)*26,.12+t()**1.45*11,Wh+t()*(Dd-Wh));n.setAttribute("position",new Ue(i,3));let r=new dt({name:"Airborne dust in light shafts",uniforms:s,blending:Fn,transparent:!0,depthWrite:!1,vertexShader:N0+`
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
      }`});return new Gs(n,r)}function z0(s,e,t,n,i){let r=St(42995),o={time:{value:0},driver:{value:new Ve},velocity:{value:new U},grid:{value:n},base:{value:new U(...ur.base)},span:{value:new U(...ur.span)},shadows:{value:null},worldToSun:{value:i.shadow.matrix},sunlight:{value:1},rain:{value:0},night:{value:0},electric:{value:1}},a=m3(o,t?5300:14400,r),c=g3(o,t?3600:12900,r);e.layers.enable(1);for(let l of[c,a])l.frustumCulled=!1,l.layers.set(1),l.renderOrder=5,s.add(l);return c.onBeforeRender=()=>{o.shadows.value=i.shadow.map?.texture||null},(l,h,u)=>{o.time.value=h,o.driver.value.set(l.x,l.z,Math.cos(l.heading),Math.sin(l.heading)),o.velocity.value.set(l.vx,0,l.vz),o.rain.value=u.rain,o.night.value=u.night,o.sunlight.value=u.sun,o.electric.value=u.electric,a.visible=u.rain>.003,c.visible=Math.abs(l.x)<36&&l.z>Wh-24&&l.z<Dd+24}}function O0(s){let e=new rt,t=new en,n=new qe({color:12961740,roughness:.38,metalness:.57}),i=new qe({color:1976883,roughness:.58}),r=new qe({color:13386266}),o=new ut({color:new me(1.54,1.28,.91)}),a=new Map;function c(l,h,u,f,d,m,x){a.has(l)||a.set(l,[]),a.get(l).push(new Ae().makeScale(d,m,x).setPosition(h,u,f))}for(let l=-1;l<=1;l++){let h=l*19.4;c(i,h,.46,0,19.46,.82,2.38),c(n,h,2,0,19,2.78,2.98),c(n,h,3.53,0,16.8,.23,2.54),c(i,h,2.32,0,19.02,1.18,3.03),c(r,h,1.48,0,19.03,.33,3.05);for(let u of[-1,1]){for(let f=0;f<12;f++){let d=(f-5.5)*1.47;c(o,h+d,2.34,u*1.524,1.27,.92,.032),c(i,h+d+.09,2.22,u*1.548,.046,.72,.025)}for(let f=-1;f<=1;f++)c(n,h+6.02*f,1.83,u*1.568,1.83,2.33,.04),c(i,h+6.02*f,2.31,u*1.6,1.38,.94,.04),c(o,h+6.02*f,2.31,u*1.63,1.14,.83,.04);c(o,h+9.52*u,1.3,0,.05,.22,1.8)}}for(let[l,h]of a){let u=new Ot(t,l,h.length);h.forEach((f,d)=>u.setMatrixAt(d,f)),e.add(u)}return s.add(e),l=>e.position.set(-312+243*Math.sin(l*.107),12,5)}function sc(s,e,t){let n=s.nearest(e.x,e.z);if(n.distance>9.64){let r=n.distance-9.64,o=Math.sign(n.lateral)*(9.64+.22*Math.tanh(r/.22));e.x=n.x+o*Math.cos(n.heading),e.z=n.z-o*Math.sin(n.heading);let a=(e.x-t.x)**2+(e.z-t.z)**2,c=.74+Math.sqrt(Math.max(0,4.08**2-a));e.y=Math.max(e.y+.82*ht(r,0,1),c)}let i=Math.abs(e.x)<14?1-Ze.smoothstep(Math.abs(e.z-186.35),1.83,5):0;e.y=ht(e.y,.23,5.68-.82*i)}var Xh=class{constructor(e,t,n){this.camera=e,this.track=n,this.mode=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.reset(),t.addEventListener("pointerdown",i=>{i.button!==0||this.mode>=2||this.blocked||(t.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),t.addEventListener("pointermove",i=>{this.drag?.id!==i.pointerId||this.blocked||(this.orbit+=(this.drag.x-i.clientX)*.007,this.height=ht(this.height+(i.clientY-this.drag.y)*.016,-.76,3.5),this.drag.x=i.clientX,this.drag.y=i.clientY)}),t.addEventListener("lostpointercapture",()=>{this.drag=null})}reset(){this.yaw=this.orbit=this.height=this.shake=this.nitro=0,this.preview=1}change(){return this.mode=(this.mode+1)%4,this.height=this.orbit=this.preview=0,["\u041F\u043E\u0433\u043E\u043D\u044F","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043A\u0430\u043C\u0435\u0440\u0430","\u041A\u0430\u043F\u043E\u0442","\u0418\u0437 \u0441\u0430\u043B\u043E\u043D\u0430"][this.mode]}update(e,t,n,i,r,o,a=0){let c=this.camera,l=c.aspect,h=this.mode===2&&!r,u=this.mode===1,f=1-Math.exp(-t*7),d=e.heading-e.slip*.84;this.yaw+=An(d,this.yaw)*f,i&&(this.preview*=Math.exp(-t*3.5),this.drag||(this.orbit*=1-f,this.height*=1-f)),this.shake*=Math.exp(-t*9),this.nitro=Ze.damp(this.nitro,e.boosting?1:0,7,t);let m=this.preview,x=this.reduced?0:this.shake,g=this.orbit-m*(.412+(this.reduced?0:.061*Math.sin(n*.21))),p=ht(e.speed/54,0,1),M=r?e.heading+Math.PI:this.yaw+g,_=x*Math.sin(102*n),y=ht((1.48-l)*20,0,18),S=this.reduced?0:p*7+this.nitro*9;if(this.inside=this.mode===3&&!r&&!!o,c.near=this.inside?.055:h?.155:.42,this.inside){let T=this.reduced?0:ht(e.lateralAccel*66e-5,-.013,.013);c.position.set(.3668+T,1.07+_*.021,.275+ht(e.accel*.0014,-.03,.018)).applyMatrix4(o),c.quaternion.setFromRotationMatrix(o),c.rotateY(-e.slip*.38),c.rotateX(-.091+_*.014),c.fov=67.5+y*.85+S*.47}else if(h){let T=Math.sin(e.heading),A=Math.cos(e.heading);c.position.set(e.x-T*.77,1.116+_*.033,e.z-A*.77),c.lookAt(e.x-T*14,.52,e.z-A*14),c.fov=67+y+S}else{let T=ht(1/l-.85,0,2),A=(u?8:5.76)+.57*p+T*(2.67-m*.36)-m*.46,w=(u?3.56:2.01)+this.height+p*.27-m*.82,v=c.position;v.set(e.x+Math.sin(M)*A,w+_*.11,e.z+Math.cos(M)*A),sc(this.track,v,e);let b=r?-1:1,E=(1-m)*b*(u?2:1.27),R=-m*Math.sin(g)*.78,C=r?0:a*(1-m)*(1-Ze.smoothstep(Math.abs(g),.25,1.2));c.lookAt(e.x-E*Math.sin(d)+R*Math.cos(M),.87+.13*m+C*(u?1.26:.72),e.z-E*Math.cos(d)-R*Math.sin(M)),c.fov=(u?56:49)-m*7+y+S+4.1*C}this.reduced||c.rotateZ(ht(-e.lateralAccel*.00145,-.037,.037)+_*.018),c.updateProjectionMatrix()}};var x3=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],b3=[[-2,-6],[6,-2],[-6,2],[2,6]];function oc(s,e,t,n,i=!0){let r=i?x3:b3,[o,a]=r[n%r.length],c=s.projectionMatrix;return c.elements[8]+=o/(8*e),c.elements[9]+=a/(8*t),s.projectionMatrixInverse.copy(c).invert(),n+1<r.length}function B0(s,e){return["\u0410\u0432\u0442\u043E",...s===nn?["TAA"]:[],...e?["MSAA"]:[],"FXAA","\u0412\u044B\u043A\u043B"]}function V0(s,e,t,n){return t?e&&n.includes("MSAA")?"MSAA":"\u0412\u044B\u043A\u043B":n.includes(s)&&s!=="\u0410\u0432\u0442\u043E"?s:e&&n.includes("MSAA")?"MSAA":"FXAA"}var rc=class{constructor(){this.frame=new Ve(0,0,0,0),this.project=new Ae,this.previous=new Ae,this.inverse=new Ae,this.valid=!1}update(e,t){if(!e){this.valid=!1,this.frame.set(0,0,0,0);return}let n=e.elements,i=1/Math.hypot(n[0],n[2]);this.frame.set(n[12],n[14],n[0]*i,n[2]*i),this.project.copy(t),this.valid&&this.project.multiply(this.previous).multiply(this.inverse.copy(e).invert()),this.previous.copy(e),this.valid=!0}},Fd=`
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
`,v3=`
  varying vec2 st;
  uniform sampler2D rawColor,lastColor,depthTex;
  uniform bool validHistory;
  uniform vec2 clip;
  ${Fd}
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
`;function H0(s,e,t){let n={rawColor:{value:t},lastColor:{value:null},validHistory:{value:!1}};for(let a of["viewToWorld","previousVP","bodyHistory","partnerHistory","motor","companion","depthTex","clip"])n[a]=e[a];let i=s("Temporal resolve",n,v3),r=[],o=0;return{resize(a,c,l){if(l)if(r.length)for(let h of r)h.setSize(a,c);else for(let h=0;h<2;h++)r.push(new Xt(a,c,{type:nn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut}));else{for(let h of r)h.dispose();r.length=0}n.lastColor.value=null,o=0},apply(a,c,l){if(!r.length)return t;let h=r[o];return n.validHistory.value=l,n.lastColor.value=l?r[1-o].texture:null,a.setRenderTarget(h),a.render(i,c),o=1-o,h.texture}}}var G0=`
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
`;var kd=[1.2,2,2.8,4,5.6,8,16],qh=class{constructor(e,t,n){this.track=t,this.active=!1,this.stop=2,this.lens=44,this.bokeh=new le,e.addEventListener("pointerdown",i=>{!this.active||i.button!==0||(e.setPointerCapture(i.pointerId),this.drag={x:i.clientX,y:i.clientY,id:i.pointerId})}),e.addEventListener("pointermove",i=>{!this.active||this.drag?.id!==i.pointerId||(this.orbit+=(this.drag.x-i.clientX)*.0085,this.pitch=ht(this.pitch+(i.clientY-this.drag.y)*.005,-.075,1.27),this.drag.x=i.clientX,this.drag.y=i.clientY,n())}),e.addEventListener("lostpointercapture",()=>{this.drag=null}),e.addEventListener("wheel",i=>{this.active&&(i.preventDefault(),this.lens=ht(this.lens*Math.exp(-.0013*i.deltaY),23,105),n())},{passive:!1})}begin(e,t){this.drag=null,this.active=!0;let n=t.position.x-e.x,i=t.position.z-e.z,r=Math.hypot(n,i);this.orbit=r>2.5?Math.atan2(n,i):e.heading-.61,this.pitch=r>2.5?ht(Math.atan2(t.position.y-.68,r),-.075,1.27):.095}update(e,t){let n=35.9/Math.min(1,t.aspect),i=6.83/Math.min(1,Math.max(.69,t.aspect)),r=i*Math.cos(this.pitch),o=Math.sin(this.orbit),a=Math.cos(this.orbit),c=t.position;c.set(e.x+o*r,.68+Math.sin(this.pitch)*i,e.z+a*r),sc(this.track,c,e),t.lookAt(e.x,.68,e.z),t.near=.29,t.filmGauge=n,t.setFocalLength(this.lens);let l=Math.max(.28,Math.hypot(c.x-e.x,c.z-e.z,c.y-.68)-.73),h=this.lens*.001;this.bokeh.set(l,.5*h*h/(kd[this.stop]*(l-h)*t.getFilmHeight()*.001)),Oe("focal").textContent=Math.round(this.lens)+" \u043C\u043C",Oe("aperture").textContent="\u0192/"+kd[this.stop]}aperture(){this.stop=(this.stop+1)%kd.length}zoom(){this.lens=this.lens>=77?25:this.lens+13}},W0=`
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
`;var jh=class{constructor(){this.clear()}clear(){this.frames=this.total=this.slow=0}adapt(e,t){if(t<=0||t>.8)return e;this.frames++,this.total+=t,t>1/25&&this.slow++;let n=this.frames>=14&&this.slow>=this.frames*.8;if(!n&&this.frames<72)return e;let i=this.frames/this.total;return this.clear(),n?Math.max(.65,e-.2):i<41?Math.max(.65,e-.12):i>58?Math.min(1,e+.04):e}};function X0(s,e){let t=s.getContext();if(!t.getInternalformatParameter)return 0;let n=c=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,c,t.SAMPLES)||[]),i=n(e===nn?t.RGBA16F:t.RGBA8),r=n(t.DEPTH_COMPONENT24),o=c=>c.filter(l=>l>=2).sort((l,h)=>l-h)[0],a=o(i);return a&&a===o(r)?2:0}function q0(s,e,t,n,i,r){let o=i&&!n&&r==="MSAA"?2:0,a=o?Math.min(.66,Math.sqrt(136e4/(s*e))):t===2?.41:n?.49:.66;return{w:Math.max(1,Math.ceil(s*a)),h:Math.max(1,Math.ceil(e*a)),samples:o}}var ac={halfTrack:.7095,height:.31114,front:-1.22539,rear:1.1637,radius:.311};function Ud(s){return s.speed/ac.radius*Math.sign(s.gear)}function Nd(s,e,t){if(!e||t<=0)return s.set(1,0,0,0);let n=Math.PI/4,i=r=>Math.min(n,Math.max(-n,r*t));return s.set(Math.cos(e.steerAngle),Math.sin(e.steerAngle),i(Ud(e)),i(e.wheelSpin))}var j0=`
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
    vec2 hub=vx*side*${ac.halfTrack}+vz*(front?${ac.front}:${ac.rear});
    vec2 longitudinal=front?vz*roll.x+vx*roll.y:vz;
    vec2 wheel=offset-hub;
    vec2 axleDir=vec2(longitudinal.y,-longitudinal.x);
    float lateral=dot(wheel,axleDir);
    vec2 radial=vec2(p.y-${ac.height},dot(wheel,longitudinal));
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
`;function cc(s,e,t){let n=new Xi,i=new dt({name:s,uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:Ld,fragmentShader:t});return n.add(new We(new Tt(2,2),i)),n}function y3(s,{frameTex:e,depthTex:t,sunScreen:n}){let i=new Xt(1,1,{type:s,depthBuffer:!1}),r=i.clone(),o={frameTex:e,depthTex:t,sunScreen:n,disk:{value:new le},previous:{value:null},delta:{value:0},first:{value:!0}},a=cc("Eye adaptation",o,`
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
  `);return function(l,h,u,f,d){f&&(o.first.value=!0);let m=d.projectionMatrix.elements;o.disk.value.set(.00435*m[0],.00435*m[5]),o.previous.value=i.texture,o.delta.value=u,l.setRenderTarget(r),l.render(a,h),o.first.value=!1;let x=i;return i=r,r=x,i.texture}}function _3(s,e){if(s===bn)return{resize(){},apply(){return e.value}};let t=new Xt(1,1,{type:s,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut}),n=cc("Glare prefilter",{frameTex:e},`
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
  `);return{resize(i,r){t.setSize(Math.ceil(i/2),Math.ceil(r/2))},apply(i,r){return i.setRenderTarget(t),i.render(n,r),t.texture}}}var M3=`
  ${Fd}
  ${j0}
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
`,Y0=`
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
`;function K0(s,e,t,n,i,r,o){let a=X0(s,t),c=B0(t,a),l=new rc,h=new rc,u="\u0412\u044B\u043A\u043B",f=0,d=new Ws(1,1,Si),m=new Xt(1,1,{type:t,generateMipmaps:!0,minFilter:Ut,samples:e?0:a,depthTexture:d}),x=new Zi(-1,1,1,-1,0,1),g=U0(t,n,i,d,r,o),p={frameTex:{value:m.texture},time:{value:0},speed:{value:0},boost:{value:0},previousPhoto:{value:null},portion:{value:0},bladeRotation:{value:0},depthTex:{value:d},sunScreen:{value:new U},clip:{value:new le},glareMap:{value:null},glareShift:{value:t===bn?0:1},screen:{value:new le},fine:{value:!e},meter:{value:null},bokeh:{value:new le},clipToCabin:{value:new Ae},driverEye:{value:new U},windshield:{value:new le},shutterAngle:{value:0},viewToWorld:{value:new Ae},previousVP:{value:new Ae},currentVP:{value:new Ae},opticOrigin:{value:new U},rollMain:{value:new Ve},rollOther:{value:new Ve},bodyHistory:{value:l.project},motor:{value:l.frame},partnerHistory:{value:h.project},companion:{value:h.frame},spatial:{value:0},...g.uniforms},M=H0(cc,p,m.texture),_=y3(t,p),y=_3(t,p.frameTex),S=cc("Photo resolve",{previousPhoto:p.previousPhoto,time:p.time},`
    uniform sampler2D previousPhoto;
    uniform float time;
    varying vec2 st;
    void main(){
      vec3 c=texture2D(previousPhoto,st).rgb;
      ${Y0}
    }`),T=cc("Optics",p,`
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
    ${G0}
    ${k0}
    ${M3}
    ${Eg}
    ${W0}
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
      ${Y0}
    }
  `),A=new Ae,w=p.currentVP.value,v=!1,b=!1,E=0,R=[];function C(I,P){if(!P){p.portion.value=0,I.setRenderTarget(null),I.render(T,x);return}if(!R.length)for(let O=0;O<2;O++)R.push(new Xt(m.width,m.height,{type:t,depthBuffer:!1}));let L=R[E%2];p.portion.value=1/(E+1),p.previousPhoto.value=E?R[1-E%2].texture:null,I.setRenderTarget(L),I.render(T,x),p.previousPhoto.value=L.texture,I.setRenderTarget(null),I.render(S,x),E++}return{options:c,cut(){v=!1,f=0},invalidate(){E=0},meterCut(){b=!0,v=!1},quality(I,P,L){p.fine.value=I,u=V0(P,I,L,c),p.spatial.value=u==="TAA"?2:u==="FXAA"?1:0;let O=u==="MSAA"?a:0,z=u!=="TAA";return(m.samples!==O||m.texture.generateMipmaps!==z)&&(m.dispose(),m.samples=O,m.texture.generateMipmaps=z,m.texture.minFilter=z?Ut:ot),u},resize(I,P){v=!1,E=0,f=0,p.frameTex.value=m.texture,M.resize(I,P,u==="TAA");for(let L of R)L.dispose();R.length=0,p.previousPhoto.value=null,s.setSize(I,P,!1),m.setSize(I,P),y.resize(I,P),g.resize(I,P,p.fine.value)},render(I,P,L,O,z,ee,$,oe,ue,ce=null){let xe=oe.cockpit?oe.main:null,Re=ue&&oc(P,m.width,m.height,E,p.fine.value);p.bladeRotation.value=E*2.399963,ue||ce?.bokeh?p.bokeh.value.copy((ue||ce).bokeh):p.bokeh.value.set(0,0),p.time.value=L,p.speed.value=O,p.boost.value=z,p.clip.value.set(P.near,P.far),p.screen.value.set(P.aspect,1),P.updateMatrixWorld();let Q=p.sunScreen.value.copy(vn).transformDirection(P.matrixWorldInverse);Q.z<0?(Q.applyMatrix4(P.projectionMatrix).multiplyScalar(.5).addScalar(.5),Q.z=n.sun*Ze.smoothstep(Math.min(Q.x,Q.y,1-Q.x,1-Q.y),0,.071)):Q.z=0,l.update(oe.main,p.previousVP.value),h.update(oe.partner,p.previousVP.value);let ae=ce?.shutter??Math.min(.62,.0086/Math.max(1e-4,$))*Math.min(1,O*2.1+z);p.shutterAngle.value=v&&$>0?ae:0;let se=v&&!oe.still&&!ue&&$>0?ce?.shutter!=null?$*ce.shutter:Math.min(.0086,$*.62):0;Nd(p.rollMain.value,ee,se),Nd(p.rollOther.value,oe.otherCar,se),p.opticOrigin.value.copy(P.position),w.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),p.viewToWorld.value.copy(w).invert(),p.windshield.value.set(xe?n.glassWet:0,n.wipePhase),xe&&(p.clipToCabin.value.copy(xe).invert(),p.driverEye.value.copy(P.position).applyMatrix4(p.clipToCabin.value),p.clipToCabin.value.multiply(p.viewToWorld.value));let ye=u==="TAA"&&$>0;return ye&&(A.copy(P.projectionMatrix),oc(P,m.width,m.height,f++)),s.setRenderTarget(m),s.render(I,P),g.compute(s,P,x,ee,L,E),ye&&(P.projectionMatrix.copy(A),P.projectionMatrixInverse.copy(A).invert()),p.frameTex.value=M.apply(s,x,ye&&v),p.glareMap.value=y.apply(s,x),p.meter.value=_(s,x,$,b,P),b=!1,C(s,ue),p.previousVP.value.copy(w),v=$>0,Re}}}function w3(s){let e=s.attributes.position,t=s.attributes.normal,n=s.index.array,i=Array.from({length:e.count},(u,f)=>new U().fromBufferAttribute(e,f)),r=i.map(()=>[]),o=i.map(()=>new Set),a=new U,c=new U;for(let u=0;u<n.length;u+=3){let f=n[u],d=n[u+1],m=n[u+2],x=new U().crossVectors(a.subVectors(i[d],i[f]),c.subVectors(i[m],i[f])),g=x.length();if(g){x.multiplyScalar(1/g);for(let p=0;p<3;p++){let M=n[u+p],_=n[u+(p+1)%3],y=n[u+(p+2)%3];a.subVectors(i[_],i[M]),c.subVectors(i[y],i[M]);let S=Math.atan2(g,a.dot(c));r[M].push({face:x,weight:Math.sqrt(g)*S}),o[M].add(_),o[M].add(y)}}}let l=r.map((u,f)=>{if(!u.length)return new U().fromBufferAttribute(t,f).normalize();let d=u.reduce((x,g)=>g.weight>x.weight?g:x),m=new U;for(let{face:x,weight:g}of u){let p=d.face.dot(x);p>.87&&m.addScaledVector(x,g*Ze.smoothstep(p,.87,.99))}return m.normalize()}),h=new Ue(new Float32Array(l.length*3),3);for(let u=0;u<l.length;u++){let f=l[u],d=f.clone();for(let m of o[u]){let x=Ze.smoothstep(f.dot(l[m]),.977,.9999);d.addScaledVector(l[m],x*.51)}d.normalize(),h.setXYZ(u,d.x,d.y,d.z)}s.setAttribute("normal",h)}function S3(s){let t=Array.from({length:6},()=>new Float64Array(7));for(let[c,l,h]of s){let u=[1,c,l,c*c,c*l,l*l,h];for(let f=0;f<6;f++)for(let d=0;d<=6;d++)t[f][d]+=u[f]*u[d]}for(let c=0;c<6;c++){t[c][c]+=1e-8;let l=t[c][c];for(let h=c;h<=6;h++)t[c][h]/=l;for(let h=0;h<6;h++)if(h!==c){let u=t[h][c];for(let f=c;f<=6;f++)t[h][f]-=u*t[c][f]}}let[,n,i,r,o,a]=t.map(c=>c[6]);return(c,l)=>[n+2*r*c+o*l,i+o*c+2*a*l]}function T3(s,e){let t=s.attributes.position,n=s.index.array,i=new Uint32Array(t.count).map((g,p)=>p),r=g=>i[g]===g?g:i[g]=r(i[g]),o=Array.from(i,(g,p)=>new U().fromBufferAttribute(t,p).applyMatrix4(e));for(let g=0;g<n.length;g+=3){let p=r(n[g]);i[r(n[g+1])]=p,i[r(n[g+2])]=p}let a=new Map;for(let g=0;g<t.count;g++){let p=r(g);a.has(p)||a.set(p,[]),a.get(p).push(g)}let c=s.attributes.normal,l=new Ue(new Float32Array(t.count*3),3),h=new Ue(new Float32Array(t.count),1),u=new st().getNormalMatrix(e),f=u.clone().invert(),d=new U,m=new U,x=0;for(let g of a.values()){let p=new In().setFromPoints(g.map(v=>o[v])),M=p.getCenter(new U),_=p.getSize(new U);if(_.y<.16||_.z<.32){for(let v of g)m.fromBufferAttribute(c,v),l.setXYZ(v,m.x,m.y,m.z);continue}let y=_.x<.5,S=Math.sign(M.x),T=v=>{let{x:b,y:E,z:R}=o[v];return y?[E-M.y,R-M.z,S*b]:[b,R-M.z,E]},A=S3(g.map(T));d.setScalar(0);for(let v of g)d.add(m.fromBufferAttribute(c,v).applyMatrix3(u));let w=y?d.x*S>0:d.y>0;w&&x++;for(let v of g){let[b,E]=A(...T(v));y?m.set(S,-b,-E):m.set(-b,1,-E),m.applyMatrix3(f).normalize().multiplyScalar(w?1:-1),l.setXYZ(v,m.x,m.y,m.z),h.setX(v,w?1:0)}}s.setAttribute("normal",l),s.setAttribute("outerPane",h),s.userData.exteriorPanes=x}function Z0(s){s.updateWorldMatrix(!0,!0),s.traverse(e=>{if(!e.isMesh||!["Primary","Secondary","Windows"].includes(e.material.name))return;let t=e.geometry;t.userData.normalsRestored||(e.material.name==="Windows"?T3(t,e.matrixWorld):w3(t),t.userData.normalsRestored=!0)})}function A3(){let e=St(186927),t=new Uint8Array(512*512*4);for(let i=0;i<t.length;i+=4)t[i]=t[i+1]=128,t[i+2]=Math.floor(e()*256);for(let i=0;i<2150;i++){let r=512*e(),o=512*e(),a=1.3+5.3*e()**3;for(let c=Math.floor(r-a);c<r+a;c++)for(let l=Math.floor(o-a);l<o+a;l++){let h=(c-r)/a,u=(l-o)/a,f=h*h+u*u;if(f>=1)continue;let d=4*((l+512)%512*512+(c+512)%512);t[d]=128+Math.round(124*h),t[d+1]=128+Math.round(124*u),t[d+3]=Math.floor(255*(1-f*f))}}let n=new mn(t,512,512);return n.wrapS=n.wrapT=pn,n.generateMipmaps=!0,n.minFilter=Ut,n.magFilter=ot,n.anisotropy=4,n.needsUpdate=!0,n}var{lo:E3,hi:R3,side:J0}=Lt.hall,zd=`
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
    vec3 farBox=vec3(${J0},13.,${R3}.);
    vec3 nearBox=vec3(-${J0},0.,${E3}.);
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
`,C3=`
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
`,P3=`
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
`;function $0(s,e){let t=new le,n=new Ae,i={...s.uniforms||{localSky:{value:s},oldSky:{value:s},skyMix:{value:1},probeCenter:{value:new U},oldCenter:{value:new U}},droplets:{value:A3()},bodyToLocal:{value:n},filmWater:{value:t},coatTravel:{value:new U}},r=new dt({name:"Laminated glass",transparent:!0,side:bt,depthWrite:!1,forceSinglePass:!1,uniforms:{...i},vertexShader:`
      attribute float outerPane;
      varying float exterior;
      varying vec3 lacquerPoint,glassNormal;
      void main(){
        exterior=outerPane;
        glassNormal=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
        vec4 p=modelMatrix*vec4(position,1.);
        lacquerPoint=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:zd+`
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
      }`});function o(c,l,h,u){let f=new wn({color:c,metalness:u,roughness:h,clearcoat:.94,clearcoatRoughness:.143,envMapIntensity:.21,side:bt});return f.onBeforeCompile=d=>{Object.assign(d.uniforms,i,{polish:{value:l}}),d.vertexShader=`varying vec3 lacquerPoint;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lacquerPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=zd+d.fragmentShader.replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
`+C3).replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          vec3 coatX=dFdx(clearcoatNormal),coatY=dFdy(clearcoatNormal);
          float variance=dot(coatX,coatX)+dot(coatY,coatY);
          material.clearcoatRoughness=sqrt(sqrt(min(1.,pow4(material.clearcoatRoughness)+min(.009,.073*variance))));
          material.clearcoat*=1.-clamp(.96*hem+grime,0.,1.);
        `).replace("#include <opaque_fragment>",P3+`
#include <opaque_fragment>`)},f}function a(c,l){c.metalness=l?0:.76,c.roughness=l?.82:.91,l&&(c.color.setScalar(.72),c.metalnessMap=null),c.customProgramCacheKey=()=>l?"wheel-rubber":"wheel-gunmetal",c.onBeforeCompile=h=>{Object.assign(h.uniforms,i),h.fragmentShader=zd.replace("varying vec3 lacquerPoint;","")+h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        `)}}return{paint:o(15461608,.91,.218,.25),skirt:o(1382172,.54,.354,.18),glass:r,wheel:a,bodyToLocal:i.bodyToLocal,update(c,l,h){n.copy(c).invert();let u=Math.min(.018,.64*l);i.coatTravel.value.set((h?.vx||0)*u,0,(h?.vz||0)*u),t.x=Ze.damp(t.x,.035*e.wetness+.965*e.glassWet,.76,l),t.y=e.shelter}}}function I3(s){let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#eaeadd",t.fillRect(0,0,1024,512),t.fillStyle=t.strokeStyle="#123b30",t.lineWidth=13,t.strokeRect(18,18,988,476),t.textAlign="center",t.font="bold 134px sans-serif",t.fillText("\u6A2A\u6D5C  330",512,155),t.font="bold 115px sans-serif",t.fillText("\u305B",112,390),t.font="bold 328px Arial",t.fillText(s?"86-21":"86-07",562,445,771);for(let i of[143,881])t.beginPath(),t.arc(i,86,17,0,2*Math.PI),t.fill();let n=new Kt(e);return n.colorSpace=ft,n}function L3(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,i]of[[0,1],[.09,.66],[.23,.23],[.54,.057],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Kt(s)}function Od(s,e,t,n=new Ri,i=!1){let r=new rt,o=new rt;s.add(r),r.add(o),o.add(e),e.scale.setScalar(.01),e.rotation.y=Math.PI,e.position.y=-.006,Z0(e);let a=$0(t,n),{paint:c,skirt:l,glass:h}=a;i&&c.color.setHex(12982027),c.shadowSide=l.shadowSide=tn;let u={value:0},f={value:0};e.traverse(w=>{if(!w.isMesh)return;w.receiveShadow=!0,w.castShadow=!/Interior|SteeringWheel|Caliper|Brake Disc|RimMaterial|LampCovers|Reflector|LicensePlate/.test(w.name);let v=w.material;if(v.map&&(v.map.anisotropy=4),v.name==="Primary"&&(w.material=c),v.name==="Secondary"&&(w.material=l),v.name==="Windows"&&(w.material=h,w.castShadow=!1),/^(Interior|Seatbelt|SteeringWheel)/.test(v.name)&&(v.metalness=Math.min(v.metalness,.19),v.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=max(.42,roughnessFactor);`).replace("#include <lights_fragment_end>",`
            #include <lights_fragment_end>
            reflectedLight.directDiffuse*=.77;
            reflectedLight.directSpecular*=.57;
          `)}),v.name==="LicensePlate"&&(v.map=I3(i),v.normalMap=null,v.emissiveMap=v.map,v.emissive.setScalar(.17)),w.castShadow&&w.material.side===bt&&(w.material.shadowSide=tn),(v.name==="TireMaterial"||v.name==="RimMaterial")&&a.wheel(v,v.name==="TireMaterial"),w.name==="Headlights_Reflector_0"&&(w.material=new dt({name:"Prismatic headlamps",side:bt,uniforms:{bodyToLocal:a.bodyToLocal},vertexShader:`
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
          }`})),w.name==="CarBody_LampCovers_0"){let b=v.clone();w.material=b,b.metalness=.12,b.roughness=.24,b.opacity=.89,b.side=jn,b.onBeforeCompile=E=>{Object.assign(E.uniforms,{braking:u,reverseGear:f,bodyToLocal:a.bodyToLocal}),E.vertexShader=`uniform mat4 bodyToLocal;varying vec3 lensPosition;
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
          `)}}});let d=["FL","FR","RL","RR"].map(w=>{let v=e.getObjectByName(w+"_Wheel"),b=e.getObjectByName(w+"_Caliper"),E=new rt;E.position.copy(v.getWorldPosition(new U)),r.add(E),E.attach(v),E.attach(b);let R=new rt;return E.add(R),R.attach(v),{pivot:E,axle:R}}),m=L3();function x(w,v,b,E,R,C){let I=new Jr({map:m,color:w,blending:Fn,depthWrite:!1,transparent:!0,fog:!1}),P=new ia(I);return P.position.set(v,b,E),P.scale.set(R,C,1),o.add(P),P}let g=[];for(let w of[-1,1])g.push(x(16714244,w*.37,.68,2.073,.72,.56),x(16715778,w*.573,.68,2.065,.67,.54)),x(16770224,w*.515,.698,-1.995,.88,.72).material.opacity=.71,x(16766637,w*.515,.698,-1.995,1.34,.077).material.opacity=.47;let p=D3(),M=[-1,1].map(w=>{let v=new Ks(16773075,345,54,nc,.4,1.77);return v.position.set(.515*w,.697,-2.014),v.target.position.set(.96*w,-.14,-16),v.map=p,o.add(v,v.target),v}),_=Ag(o,e,h),y=x(2670591,-.469,.246,2.12,.43,.39),S=new We(new la(.046,.42,8),new ut({color:new me(1,2.2,7),blending:Fn,transparent:!0,depthWrite:!1}));S.rotation.x=Math.PI/2,S.position.set(-.469,.246,2.248),o.add(S);let T=0,A=1;return{rig:r,paint:c,suspension:o,cabinPose:o.matrixWorld,record(w){w.pitch=o.rotation.x,w.roll=o.rotation.z,w.frontRotation=d[0].axle.rotation.x,w.rearRotation=d[2].axle.rotation.x,w.flare=S.visible},update(w,v,b,E=!1){r.position.set(w.x,0,w.z),r.rotation.y=w.heading;let R=w.frontRotation!==void 0;o.rotation.z=w.roll??Ze.damp(o.rotation.z,ht(-w.lateralAccel*.0018,-.044,.044),10,b),o.rotation.x=w.pitch??Ze.damp(o.rotation.x,ht(w.accel*.00145,-.022,.014),12,b),o.updateWorldMatrix(!0,!1),_?.(w,b,E,n),a.update(o.matrixWorld,b,w);let C=Cd({night:n.night,shelter:ts(w.x,w.z)});for(let I of M)I.intensity=C;for(let I=0;I<4;I++){let{axle:P,pivot:L}=d[I];I<2&&(L.rotation.y=w.steerAngle),R?P.rotation.x=I>1?w.rearRotation:w.frontRotation:P.rotation.x-=b*(I>1?w.wheelSpin:Ud(w))}u.value=Math.max(v.handbrake,v.brake*(w.gear>0?1:0)),f.value=w.gear<0?1:0;for(let I of g)I.material.opacity=.34+u.value*.65;R||(A<w.gear&&A>0&&w.rpm>5e3&&(T=.09),A=w.gear,T=Math.max(T-b,0)),y.visible=S.visible=R?w.flare:w.boosting||T>0,y.visible&&b>0&&(y.material.color.set(w.boosting?3718143:16743203),S.material.color.copy(y.material.color).multiplyScalar(5),S.scale.y=.62+Math.random()*.47,y.scale.setScalar(.26+Math.random()*.58))}}}function D3(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=(i+.5)/128*2-1,o=(n+.5)/128*2-1,a=Math.round(255*Rd(r,o));e.set([a,a,a,255],(n*128+i)*4)}let t=new mn(e,128,128);return t.minFilter=t.magFilter=ot,t.needsUpdate=!0,t}function Bd(s,e,t){let n=new Uint32Array(e,0,2);if(n[0]!==943082564)throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n[1]))),r=8+n[1]+n[1]%2,o=!1,a=new Set;for(let[c,l,h,u]of i){let f=s.getObjectByName(c),d=f?.geometry;if(!d||d.attributes.position.count!==l||d.index.count!==h||a.has(f))throw Error("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 Toyota");a.add(f);let m=new Uint16Array(e,r,u);for(let p of m)if(p>=l)throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438");let x=d.index,g=new kt(m,1);r+=2*u,f.onBeforeRender=(p,M,_)=>{d.index=_===t&&!o?x:g},f.onBeforeShadow=()=>{d.index=g},f.onAfterRender=f.onAfterShadow=()=>{d.index=x}}if(r!==e.byteLength)throw Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0434\u043B\u0438\u043D\u044B \u0444\u0430\u0439\u043B\u0430 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438");return c=>{o=c}}function Q0(s){let e=[],t=new U,n=new Ae;s.updateMatrixWorld(!0),s.traverse(a=>{if(!a.isInstancedMesh||a.count<24||a.material.isMeshBasicMaterial||a.userData.mobile)return;let c=a.instanceMatrix.array.slice(),l=a.instanceColor?.array.slice(),h=a.geometry.attributes.steelChart,u=h?.array.slice(),f=a.count,d=new Float32Array(f),m=1/0;for(let g=0;g<f;g++){let p=16*g,M=S=>Math.hypot(c[p+S],c[p+S+1],c[p+S+2]),_=[M(0),M(4),M(8)].sort((S,T)=>S-T),y=_[1]+Math.min(.16,.011*_[2]);d[g]=y,m=Math.min(m,y)}if(m>1.1)return;a.computeBoundingSphere(),a.instanceMatrix.setUsage(kn),a.instanceColor?.setUsage(kn),h?.setUsage(kn);let x=(a.geometry.index?.count||a.geometry.attributes.position.count)/3;e.push({o:a,max:f,spans:d,original:c,colors:l,chart:h,lighting:u,retained:new Uint8Array(f).fill(1),cost:x})});let i=new U(1/0,0,1/0),r=-1,o=0;return function(c,l){if(r===l&&Math.hypot(i.x-c.x,i.z-c.z)<7)return o;let h=[1730,2790,970][l]||1730;r=l,i.set(c.x,1.38,c.z),o=0;for(let{o:u,original:f,max:d,spans:m,retained:x,colors:g,chart:p,lighting:M,cost:_}of e){t.copy(i).applyMatrix4(n.copy(u.matrixWorld).invert());let y=0,S=!1;for(let T=0;T<d;T++){let A=16*T,w=(t.x-f[A+12])**2+(t.z-f[A+14])**2,v=Math.max(78,h*m[T])+(x[T]?10:0),b=+(w<v*v);if(x[T]!==b&&(S=!0,x[T]=b),!!b){if(S){for(let E=0;E<16;E++)u.instanceMatrix.array[16*y+E]=f[A+E];if(g)for(let E=0;E<3;E++)u.instanceColor.array[3*y+E]=g[3*T+E];if(M)for(let E=0;E<4;E++)p.array[4*y+E]=M[4*T+E]}y++}}S&&(u.count=y,u.visible=!!y,u.instanceMatrix.needsUpdate=!0,g&&(u.instanceColor.needsUpdate=!0),p&&(p.needsUpdate=!0)),o+=(d-y)*_}return o}}var Yh=class{constructor(e,t){this.renderer=e,this.element=t,this.on=!1,this.samples=[],this.gpu=null,this.pending=[]}toggle(){if(this.on=!this.on,this.element.hidden=!this.on,!this.renderer.info)return;this.renderer.info.autoReset=!this.on;let e=this.renderer.getContext();if(!this.on){for(let t of this.pending)e.deleteQuery(t);this.pending=[];return}this.timer=e.getExtension?.("EXT_disjoint_timer_query_webgl2"),this.samples=[],this.gpu=null,this.element.textContent="\u0417\u0430\u043C\u0435\u0440 \u0447\u0430\u0441\u0442\u043E\u0442\u044B \u043A\u0430\u0434\u0440\u043E\u0432\u2026"}begin(){if(!this.on||!this.renderer.info||(this.renderer.info.reset(),!this.timer))return;let e=this.renderer.getContext(),t=this.timer,n=e.getParameter(t.GPU_DISJOINT_EXT);for(;this.pending.length;){let i=this.pending[0];if(!n&&!e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE))break;if(!n){let r=e.getQueryParameter(i,e.QUERY_RESULT)*1e-6;this.gpu=this.gpu===null?r:.84*this.gpu+.16*r}e.deleteQuery(i),this.pending.shift()}n&&(this.gpu=null),this.pending.length<5&&!e.getQuery(t.TIME_ELAPSED_EXT,e.CURRENT_QUERY)&&(this.current=e.createQuery(),this.current&&e.beginQuery(t.TIME_ELAPSED_EXT,this.current))}end(e,t){if(!this.on||!this.renderer.info)return;if(this.current&&(this.renderer.getContext().endQuery(this.timer.TIME_ELAPSED_EXT),this.pending.push(this.current),this.current=null),e<=0||e>.8){this.samples=[];return}this.samples.push(e);let n=this.samples.reduce((o,a)=>o+a,0);if(n<.66)return;let i=this.renderer.info.render,r=this.gpu===null?"":"  \xB7  GPU "+this.gpu.toFixed(1)+" \u043C\u0441";this.element.textContent=Math.round(this.samples.length/n)+" FPS"+r+"  \xB7  "+t.width+" \xD7 "+t.height+"  \xB7  "+i.calls+" \u0432\u044B\u0437\u043E\u0432\u043E\u0432  \xB7  "+Math.round(i.triangles/1e3)+" \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433.",this.samples=[]}};var e1=12,lc=4096,r1=["x","z","heading","vx","vz","speed","rpm","yawRate","slip","drift","accel","lateralAccel","steerAngle","wheelSpin","boost","frontRotation","rearRotation","pitch","roll"],o1=["gear","boosting","flare"],a1=["throttle","brake","steer","handbrake","boost"],t1=[.5,.25,1],n1=["\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u043D\u043E\u0432","\u0423 \u0442\u0440\u0430\u0441\u0441\u044B","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","\u041F\u0435\u0440\u0435\u0434 \u043C\u0430\u0448\u0438\u043D\u043E\u0439"],Vd=()=>({car:{},input:{},tandem:{active:!1,car:{},input:{}},time:0});function i1(s,e,t,n,i){for(let r of r1)n[r]=s[r]||0;for(let r of o1)n[r]=s[r];for(let r of a1)i[r]=e[r]||0;t?.record(n)}function s1(s,e,t,n,i){for(let r of r1)n[r]=s.car[r]+(e.car[r]-s.car[r])*t;for(let r of o1)n[r]=(t<.5?s:e).car[r];for(let r of a1)i[r]=s.input[r]+(e.input[r]-s.input[r])*t}var Kh=class{constructor(){this.buffer=new Array(lc),this.current=Vd(),this.ahead=Vd(),this.speed=0,this.mode=0,this.reset()}reset(){this.active=this.hold=!1,this.count=this.index=this.clock=this.end=this.begin=0}get length(){return this.end-this.begin}get available(){return this.length>=1}get rate(){return t1[this.speed]}get viewLabel(){return n1[this.mode]}get shot(){let e=Math.floor((this.clock-this.begin)/3);return this.mode||[1,2,3,1][Math.min(e,3)]}get cut(){return this.shot+" / "+Math.floor((this.clock-this.begin)/3)}at(e){return this.buffer[(this.index+lc-this.count+e)%lc]}record(e,t,n,i,r,o){var c,l;if(this.active||e<=this.end&&this.count)return;this.count&&i.active!==this.at(this.count-1).tandem.active&&this.reset();let a=(c=this.buffer)[l=this.index]??(c[l]=Vd());for(a.time=e,i1(t,n,r,a.car,a.input),a.tandem.active=i.active,i.active&&i1(i.car,i.input,o,a.tandem.car,a.tandem.input),this.index=(this.index+1)%lc,this.count=Math.min(lc,this.count+1);this.count>2&&this.at(1).time<e-e1;)this.count--;this.end=e,this.begin=Math.max(this.at(0).time,this.end-e1)}sample(e,t=this.current){if(!this.count)return null;let n=ht(e,this.begin,this.end),i=0,r=this.count-1;for(;r-i>1;){let l=i+r>>1;this.at(l).time<=n?i=l:r=l}let o=this.at(i),a=this.at(r),c=r===i?0:(n-o.time)/(a.time-o.time);return t.time=n,s1(o,a,c,t.car,t.input),t.tandem.active=o.tandem.active,o.tandem.active&&s1(o.tandem,a.tandem,c,t.tandem.car,t.tandem.input),t}start(){return this.available?(this.active=!0,this.hold=!1,this.clock=this.begin,this.sample(this.clock),!0):!1}toggle(){this.clock>=this.end?(this.clock=this.begin,this.hold=!1):this.hold=!this.hold}seek(e){return this.clock=this.begin+ht(e,0,1)*this.length,this.hold=!0,this.sample(this.clock)}advance(e){return this.hold||(this.clock=Math.min(this.end,this.clock+e*this.rate),this.clock>=this.end&&(this.hold=!0)),this.sample(this.clock)}angle(){this.mode=(this.mode+1)%n1.length}changeSpeed(){this.speed=(this.speed+1)%t1.length}direct(e,t){let n=this.current.car,i=e.position,r=this.clock-this.begin,o=Math.min(3,Math.floor(r/3)),a=n.heading-n.slip,c;if(this.shot===1){let h=this.begin+3*o+1.64,u=this.sample(h,this.ahead).car,f=t.nearest(u.x,u.z),d=f.lateral>.16?-1:f.lateral<-.16||o%2?1:-1,m=t.at(f.m,d*9.19);i.set(m.x,o%2?1.68:.81,m.z);let x=Math.hypot(n.x-m.x,n.z-m.z);i.y+=3.93*(1-ht((x-1)/3,0,1)),c=ht(7.1+.112*x,7.1,14)}else{let h=this.shot===2,u=Math.sin(r*.73),f=h?a-.795+u*.24:a+Math.PI+.36*u,d=h?5.66:6.14;i.set(n.x+d*Math.sin(f),h?.764+.23*u:1.19,n.z+d*Math.cos(f)),c=h?6.74:6.24}sc(t,i,n);let l=Math.hypot(i.x-n.x,i.y-.695,i.z-n.z);e.near=.29,e.fov=ht(Math.atan(c/(Math.min(e.aspect,2.15)*2*l))*360/Math.PI,8,91),e.lookAt(n.x,.695,n.z),e.updateProjectionMatrix()}};var F3=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyB"];function k3(s=0){let e=Math.max(0,Math.min(1,(Math.abs(s)-.115)/.885));return-Math.sign(s)*e*(.56+.44*e)||0}function c1(s,e){let t=new Set,n=new Map,i,r=0,o=!1,a=d=>i?.buttons?.[d]?.value||0;function c(){if(o||!globalThis.navigator?.getGamepads)return;if(document.hidden||document.hasFocus?.()===!1){i=null;return}try{i=Array.from(navigator.getGamepads()).find(x=>x?.connected&&x.mapping==="standard")}catch{o=!0,i=null;return}let d=(a(9)>.5?1:0)|(a(3)>.5?2:0)|(a(12)>.5?4:0),m=d&~r;r=d,m&1&&s.pause(),m&2&&s.camera(),m&4&&s.climate()}function l(){t.clear();for(let d of n.values())d.classList.remove("down");n.clear()}let h={KeyM:s.mute,KeyC:s.camera,KeyH:s.hide,KeyI:s.telemetry,KeyK:s.harbour,KeyR:s.restart,KeyV:s.replay,Escape:s.pause,KeyP:s.pause,KeyN:s.climate,KeyG:s.lighting,KeyF:s.photo,KeyE:s.aperture,KeyQ:s.focal,KeyT:s.tandem};window.addEventListener("keydown",d=>{d.ctrlKey||d.metaKey||d.altKey||!h[d.code]&&!F3.includes(d.code)||d.code==="Space"&&d.target.tagName==="BUTTON"||(d.preventDefault(),!d.repeat&&(e.unlock(),!(d.code==="Space"&&s.playClip())&&(h[d.code]?h[d.code]():t.add(d.code))))}),window.addEventListener("keyup",d=>t.delete(d.code));for(let d of document.querySelectorAll("[data-key]"))d.addEventListener("pointerdown",m=>{m.preventDefault(),d.setPointerCapture(m.pointerId),n.set(m.pointerId,d),d.classList.add("down"),e.unlock()}),d.addEventListener("lostpointercapture",m=>{n.delete(m.pointerId),d.classList.remove("down")});for(let[d,m]of Object.entries({pause:s.pause,resume:s.pause,restart:s.restart,camera:s.camera,sound:s.mute,paint:s.paint,quality:s.quality,alias:s.alias,climate:s.climate,lighting:s.lighting,tandem:s.tandem,harbour:s.harbour,photo:s.photo,exitPhoto:s.photo,aperture:s.aperture,focal:s.focal,studioGI:s.lighting,studioWeather:s.climate,replay:s.replay,exitReplay:s.replay,clipRate:s.focal,clipAngle:s.camera,clipPhoto:s.photo,playClip:s.playClip}))Oe(d).addEventListener("click",x=>{x.currentTarget.blur(),e.unlock(),m()});Oe("timeline").addEventListener("input",d=>s.seek(Number(d.currentTarget.value)*.001));function u(){l(),s.suspend()}window.addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{document.hidden&&u()});let f=(d,m)=>{if(t.has(d)||t.has(m))return 1;for(let x of n.values())if(x.dataset.key===d)return 1;return 0};return{clear:l,poll:c,read:()=>({throttle:f("KeyW","ArrowUp")||a(7),brake:f("KeyS","ArrowDown")||a(6),steer:f("KeyA","ArrowLeft")-f("KeyD","ArrowRight")||k3(i?.axes?.[0]),handbrake:f("Space")||a(0),boost:f("ShiftLeft","ShiftRight")||a(2),back:f("KeyB")||a(1)})}}var Zh=[["\u0416\u0435\u043C\u0447\u0443\u0433",15461608],["\u041A\u0430\u0440\u043C\u0438\u043D",12062741],["\u0421\u0438\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u043A",1465533],["\u041C\u0430\u043D\u0434\u0430\u0440\u0438\u043D",16738332],["\u0413\u0440\u0430\u0444\u0438\u0442",2698808]],Hd=["\u0410\u0432\u0442\u043E","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u0430\u044F"],cs=1/120,l1=()=>new Promise(s=>requestAnimationFrame(s));function U3(){try{let s=JSON.parse(localStorage.getItem("bayside-86-v1"))||{},e=(n,i)=>Number.isInteger(n)&&n>=0&&n<i?n:0,t=n=>Number.isFinite(n)&&n>0?n:0;return{quality:e(s.quality,Hd.length),paint:e(s.paint,Zh.length),aa:typeof s.aa=="string"?s.aa:"\u0410\u0432\u0442\u043E",climate:e(s.climate,Wa.length),muted:s.muted===!0,leviathan:s.leviathan!==!1,record:t(s.record),lap:t(s.lap),pairBest:t(s.pairBest)}}catch{return{}}}function N3(s){try{localStorage.setItem("bayside-86-v1",JSON.stringify(s))}catch{}}async function z3(s){let e=new js().setPath("/assets/"),t={asphalt:"asphalt_04_diff_2k",normal:"asphalt_04_nor_gl_2k",roughness:"asphalt_04_rough_2k",cracks:"asphalt_02_diff_1k",concrete:"cracked_concrete_wall_diff_1k",concreteNormal:"cracked_concrete_wall_nor_gl_1k",shutter:"painted_metal_shutter_diff_1k",shed:"shed-diff.png",shops:"shops-diff.png",office:"office-diff.png",homes:"homes-diff.png",quay:"quay-diff.png",chitin:"chitin-diff.png",bridge:"salt-diff.png",leaves:"quay-leaves-diff.png"},n=0;function i(m){return Oe("progress").style.transform="scaleX("+ ++n/(Object.keys(t).length+8)+")",m}let r=m=>new Ki().setResponseType("arraybuffer").loadAsync("/assets/"+m+".bin").then(i),[o,a,c,l,h,u,f,...d]=await Promise.all([new lh().setMeshoptDecoder(cg).loadAsync("/assets/trueno.glb").then(i),new uh().loadAsync("/assets/belfast.hdr").then(i),r("irradiance"),r("air"),r("trueno-lod"),r("trueno-light"),r("city-light"),...Object.entries(t).map(async([m,x])=>{let g=await e.loadAsync(x.includes(".")?x:x+".jpg");return x.includes("diff")&&(g.colorSpace=ft),g.wrapS=g.wrapT=pn,g.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),i([m,g])})]);return _0(o.scene,u),{model:o.scene,hdr:a,irradiance:c,volume:F0(l),lod:h,cityLight:f,maps:Object.fromEntries(d)}}async function h1(s,e=n=>new ah(n),t=null){let n=U3(),i=matchMedia("(pointer: coarse)").matches,r=new Xi,o=new Vt(45,1,.065,1220),a=Oe("world"),c=e({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1}),l=new Yh(c,Oe("telemetry"));c.toneMapping=xl,c.toneMappingExposure=.97,c.shadowMap.enabled=!0,c.shadowMap.type=ll;let h=c.extensions.has("EXT_color_buffer_float")||c.extensions.has("EXT_color_buffer_half_float")?nn:bn,{model:u,hdr:f,irradiance:d,volume:m,lod:x,cityLight:g,maps:p}=await z3(c);Oe("stage").textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u044F",await l1();let M=new fh,_=new vo,y=new dh(M,n.pairBest||0),S=new Ua(_),T=new Ua(y.car),A=Object.create(y);A.car=T.visible;let w=new mh;a.addEventListener("pointerdown",()=>w.unlock());let v=new xh(M.length,n.record,n.lap),b=new Kh,E=Gd(M),R=new Xh(o,a,M),C=!t&&new URLSearchParams(globalThis.location?.search).get("demo")==="lap",I=n.climate||0,P=null,L=new Ri(C?2:I),O=new Bh(M,i),z=new ic(d,M.length,p,O.lights),ee=Ig(r,f,p.normal,i,L);h===bn&&(r.environment=null);let $=Rg(r,M,p,L);$.mirror.texture.type=h;let oe=Lg(c,r,$.road,i,h,z,L);Vg(r,M,p);let ue=e0(),ce=new Lh(n.leviathan),xe=jg(r,L,{...p,hdr:f,cityLight:g,energy:z.uniforms.energy,useBake:z.uniforms.useBake},ue);s0(r,M,p.shutter),_g(r,p),u0(r,M,p,L),d0(r,M,p);let Re=p0(r,p),Q=g0(r,M,p,L);v0(r),kg(r);let ae=Q0(r),se=t0(r,L,p,ue,xe.children[0].material,i),ye=O0(r),Se=u.clone(!0);Se.traverse(Xe=>{Xe.isMesh&&(Xe.material=Xe.material.clone())});let De=Bd(u,x,o),He=Od(r,u,oe,L),F=Dg(He,oe,i,h);z.apply(r),z.apply($.road,"road"),z.apply(He.rig,"vehicle");let B=new Oa(r),H=z0(r,o,i,m,ee.sunLight),V=new gh(i),X=K0(c,i,h,L,ee.sunLight,m,V),K=M.at(0),j=!1,te=!1,fe=!1,pe=!0,N=!0,D=!1,W="",J={},Z=new qh(a,M,()=>{N=!0}),ne=M.nearest(K.x,K.z),Fe=0,de=0,Ie=0,Ne=-1,ve=0,we=n.quality||0,je=n.paint||0,ze=1,Ee=X.options.includes(n.aa)?n.aa:"\u0410\u0432\u0442\u043E",et={main:He.cabinPose,partner:null,cockpit:!1},G=new jh,ge=null,Te=null,ke=null,_e=!1;function he(){P&&(P=null,Oe("run").hidden=!1,v.join(ne.m),E.say("\u0422\u044B \u0437\u0430 \u0440\u0443\u043B\u0451\u043C"))}function Ge(Xe){he(),b.reset(),X.cut(),Xe&&!ge&&(Bd(Se,x,o)(!0),ge=Od(r,Se,oe,L,!0),Te=new ic(d,M.length,p,O.lights),Te.uniforms.useBake=z.uniforms.useBake,Te.apply(ge.rig,"vehicle"),ke=new Oa(r)),y.active=Xe,y.reset(_,ne),T.reset(),ge&&(ge.rig.visible=Xe),ke?.reset(),_e=!0,E.pair(y),N=!0,Ro()}function Ye(){N3({quality:we,aa:Ee,paint:je,muted:w.muted,record:v.record,lap:v.bestLap,climate:I,pairBest:y.best,leviathan:ce.enabled})}function yt(){let Xe=innerWidth||1,Bt=innerHeight||1,fn=t?.fullSize?Xe*Bt:we===1?4e6:we===2?76e4:i?105e4:244e4,_t=Z.active?1:ze,Ct=Math.min(devicePixelRatio,2,Math.sqrt(fn/(Xe*Bt)))*_t,Mt=Math.max(1,Math.floor(Xe*Ct)),yn=Math.max(1,Math.floor(Bt*Ct));o.aspect=Xe/Bt,De(!Z.active&&(we===2||we===0&&(i||ze<=.71)));let On=we===1||!i&&we===0&&_t>.71,k=X.quality(On,Ee,Z.active);Oe("aliasLabel").textContent=Ee==="\u0410\u0432\u0442\u043E"?"\u0410\u0432\u0442\u043E \xB7 "+k:Ee,X.resize(Mt,yn);let q=q0(Mt,yn,we,i,On,k);$.mirror.samples!==q.samples&&($.mirror.dispose(),$.mirror.samples=q.samples),$.mirror.setSize(q.w,q.h),Oe("qualityLabel").textContent=Hd[we],N=!0}function pt(){He.paint.color.setHex(Zh[je][1]),Oe("finish").textContent=Zh[je][0],Oe("weather").textContent=L.name,Oe("harbourLabel").textContent=ce.enabled?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",Oe("giLabel").textContent=z.uniforms.useBake.value?"\u0412\u043A\u043B\u044E\u0447\u0451\u043D":"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D",Oe("sound").classList.toggle("muted",w.muted),Oe("sound").setAttribute("aria-pressed",String(!w.muted)),N=!0}function zn(){if(Z.active){Rn();return}if(b.active){si();return}te=!te,ls.clear(),w.setPaused(te),Oe("menu").hidden=!te,Oe("hud").hidden=te||fe,E.records(v),E.pair(y),Ro(),te&&y.active&&Ye(),te||(Ie=0)}function Rn(){te&&zn(),Z.active?Z.active=!1:Z.begin(b.active?b.current.car:S.visible,o),R.drag=null,R.blocked=Z.active||b.active,ls.clear(),w.setPaused(Z.active||b.active&&b.hold),Oe("studio").hidden=!Z.active,Oe("hud").hidden=Z.active||fe||b.active,Oe("playback").hidden=Z.active||!b.active,pe=!0,Ie=0,yt()}function Ro(){Oe("replay").disabled=!b.available,Oe("replayLength").textContent=b.available?b.length.toFixed(1)+" \u0441 \xB7 V":"\u041D\u0443\u0436\u043D\u0430 1 \u0441 \u0437\u0430\u0435\u0437\u0434\u0430"}function si(){if(Z.active&&Rn(),b.active){let Xe=b.sample(b.end);He.update(Xe.car,Xe.input,0),y.active&&ge.update(Xe.tandem.car,Xe.tandem.input,0),B.resume(),ke?.resume(),b.active=!1}else{if(!b.start()){te||E.say("\u0414\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043F\u0440\u043E\u0435\u0434\u044C \u0435\u0449\u0451 \u0441\u0435\u043A\u0443\u043D\u0434\u0443");return}te&&(te=!1,Oe("menu").hidden=!0)}ls.clear(),R.drag=null,R.blocked=b.active,Oe("playback").hidden=!b.active,Oe("hud").hidden=b.active||fe,w.setPaused(!1),pe=N=!0,Ie=0,X.cut()}function Co(){Oe("clipTime").textContent=(b.clock-b.begin).toFixed(2)+" / "+b.length.toFixed(2)+" \u0441",Oe("timeline").value=String(Math.round((b.clock-b.begin)/b.length*1e3)),Oe("playClip").textContent=b.clock>=b.end?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":b.hold?"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",Oe("clipAngle").textContent=b.viewLabel,Oe("clipRate").textContent=String(b.rate).replace(".",",")+"\xD7",w.paused!==(b.hold||Z.active)&&w.setPaused(b.hold||Z.active)}function Po(Xe=!1){Z.active&&Rn(),b.active&&si(),te&&zn(),b.reset(),v.reset(),B.reset(),R.reset(),ce.reset(),P=Xe?new ph(M):null,Oe("run").hidden=Xe,_.reset(K.x,K.z,Xe?K.heading:0),S.reset(),ne=M.nearest(_.x,_.z),y.active&&Ge(!0),j=Xe,pe=!0,de=0,Ne=-1,X.cut(),Oe("notice").classList.remove("show"),R.mode!==0&&(R.preview=0)}let ls=c1({pause:zn,restart:Po,photo:Rn,replay:si,playClip(){return!b.active||Z.active?!1:(b.clock>=b.end&&(pe=!0,X.cut()),b.toggle(),N=!0,Ie=0,!0)},seek(Xe){!b.active||Z.active||(b.seek(Xe),pe=N=!0,X.cut())},telemetry(){l.toggle()},tandem(){Z.active||b.active||(Ge(!y.active),Ye(),te||E.say(y.active?"\u0422\u0430\u043D\u0434\u0435\u043C \xB7 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u0437\u0430\u043D\u043E\u0441 \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 24 \u043C":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u0435\u0437\u0434"))},aperture(){Z.active&&(Z.aperture(),N=!0)},focal(){Z.active?Z.zoom():b.active&&b.changeSpeed(),N=!0},suspend(){b.active?(b.hold=!0,N=!0,w.setPaused(!0)):j&&!te&&!Z.active&&zn()},mute(){w.setMuted(!w.muted),pt(),Ye()},camera(){Z.active||te||(b.active?(b.angle(),X.cut(),N=!0):E.say(R.change()))},hide(){Z.active?Oe("studio").hidden=!Oe("studio").hidden:b.active?Oe("playback").hidden=!Oe("playback").hidden:te||(fe=!fe,Oe("hud").hidden=fe)},paint(){je=(je+1)%Zh.length,pt(),Ye()},harbour(){b.active||Z.active||(ce.toggle(ne.m,Fe),pe=!0,X.cut(),pt(),Ye(),te||E.say(ce.enabled?"\u041B\u0435\u0432\u0438\u0430\u0444\u0430\u043D \u0432 \u043F\u043E\u0440\u0442\u0443":"\u041F\u043E\u0440\u0442 \u0441\u043F\u043E\u043A\u043E\u0435\u043D"))},climate(){L.next(),I=L.index,te||Z.active||b.active?(L.change=0,pe=!0,X.meterCut()):E.say(L.name),pt(),Ye()},lighting(){let Xe=z.uniforms.useBake;Xe.value=1-Xe.value,X.cut(),te||E.say(Xe.value?"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041D\u0435\u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"),pe=!0,pt()},alias(){Ee=X.options[(X.options.indexOf(Ee)+1)%X.options.length],yt(),Ye()},quality(){we=(we+1)%Hd.length,ze=1,G.clear(),yt(),Ye()}},w);w.setMuted(!!n.muted),pt(),yt(),Po(C),window.addEventListener("resize",yt),a.addEventListener("webglcontextlost",Xe=>{Xe.preventDefault(),s(new Error("\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0432\u0438\u0434\u0435\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C")),te=!0,w.setPaused(!0)});function Mr(Xe){P&&P.plan(_,ne,L.rain,cs),_.step(cs,Xe,L.rain*(1-.72*ts(_.x,_.z))),ne=M.nearest(_.x,_.z);let Bt=y.link>0,fn=y.car,_t=y.step(_,ne,L.rain*(1-.72*ts(fn.x,fn.z)),cs);y.active&&(ne=M.nearest(_.x,_.z)),Bt&&!y.link&&Ye();let Ct=Math.max(_t,M.contain(_,ne));if(Ct>1&&Fe-Ne>.17){let yn=_t>1?{x:(_.x+y.car.x)*.5,z:(_.z+y.car.z)*.5}:M.at(ne.m,(fi-.18)*Math.sign(ne.lateral));B.impact(yn.x,yn.z,_.vx,_.vz,Ct),w.crash(Ct),R.shake=ht(Ct/14,0,1),Ne=Fe}if(P)return;let Mt=v.update(_,ne.m,cs,Ct);Ct>3.3&&y.breakLink(),Mt.lapTime?E.say("\u041A\u0440\u0443\u0433 \u0437\u0430 "+hc(Mt.lapTime)):Mt.points?E.say("+"+Mt.points.toLocaleString("ru-RU")+" \u043E\u0447\u043A\u043E\u0432"):Mt.lost&&E.say("\u0421\u0432\u044F\u0437\u043A\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430"),(Mt.points||Mt.lapTime)&&Ye()}function Io(Xe){if(t){let{cut:k,time:q,dt:ie,input:re,inside:Y}=t.frame({track:M,car:_,weather:L,scene:r,toyota:He,camera:o});k&&(B.reset(),X.cut(),X.meterCut(),pe=N=!0),R.mode=Y?3:0,j=!0,ne=M.nearest(_.x,_.z),hs(_,ne,re,y,q,ie,ie,!1);return}ls.poll();let Bt=te||Z.active||b.active&&b.hold;if(Bt&&!N&&!D)return;N&&X.invalidate();let fn=Ie?(Xe-Ie)*.001:1/60,_t=Bt?0:Math.min(.09,fn);if(Ie=Xe,b.active){let k=b.advance(_t);Co();let q=M.nearest(k.car.x,k.car.z);hs(k.car,q,k.input,k.tandem,k.time,_t*b.rate,fn,Bt);return}let Ct=Bt?J:ls.read();P&&!Bt&&hg(Ct)&&he();let Mt=P?P.input:Ct;if(P&&!Bt&&(Mt.back=Ct.back),J=Mt,!Bt&&(Mt.throttle||Mt.brake)&&(j=!0),Fe+=_t,j)for(de+=_t;de>=cs;)de<2*cs&&(S.beforeStep(),y.active&&T.beforeStep()),Mr(Mt),de-=cs;let yn=S.at(de/cs);y.active&&T.at(de/cs);let On=M.nearest(yn.x,yn.z);Bt||ce.tick(On.m,Fe,j&&yn.speed>.1),hs(yn,On,Mt,A,Fe,_t,fn,Bt),j&&!Bt&&b.record(Fe,yn,Mt,A,He,ge)}function hs(Xe,Bt,fn,_t,Ct,Mt,yn,On){let k=L.change>0;L.update(Xe,Mt);let q=t?.eventTime??ce.at(Ct),ie=se(q,Ct,Xe,w,Mt);if(z.energy.set(L.day,L.electric),z.sampleBody(Xe,Bt),z.uniforms.useBake.value&&(!On||N)&&O.update(Xe,Bt,L,_t.active?_t.car:null,He.paint.color,ge?.paint.color),He.update(Xe,fn,Mt,!Z.active&&!b.active&&R.mode===3&&!fn.back),_t.active){let Le=_t.car;Te.energy.copy(z.energy),Te.sampleBody(Le,M.nearest(Le.x,Le.z)),ge.update(Le,_t.input,Mt),b.active||(ke.update(Le,_t.input,Mt,L),E.pair(_t))}b.active?(!On||N)&&(B.rewind(b.end-Ct),_t.active&&ke.rewind(b.end-Ct)):B.update(Xe,fn,Mt,L),(!On||N)&&V.update(Xe,B,_t.active?ke:null,_t.car),H(Xe,Ct,L),$.update(Xe,fn,Ct,_t);let re=Z.active?"still":b.active?b.cut:fn.back?"rear":R.mode;re!==W&&X.cut(),W=re,Z.active?(Z.update(Xe,o),R.inside=!1,Oe("studioGI").textContent=z.uniforms.useBake.value?"GI \u0432\u043A\u043B":"GI \u0432\u044B\u043A\u043B",Oe("studioWeather").textContent=L.name):b.active?(b.direct(o,M),R.inside=!1):R.update(Xe,Mt,Ct,j,fn.back,He.cabinPose,ce.enabled?n0(Bt.m):0),t&&t.scripted!==!1&&!R.inside&&t.place(o,Xe,M),Oe("meter").hidden=R.inside;let Y=ye(Ct);Re.spin(Ct),Q.wind(Ct);let Me=b.active?{position:o.position,heading:Math.atan2(o.position.x-Xe.x,o.position.z-Xe.z),fixed:b.shot===1,rate:b.rate}:null;if(w.update(Xe,fn,Mt,L,R.inside,Y,_t,Me),ee(Xe,Ct,_e||_t.active&&_t.car.speed>.08),_e=!1,ae(Xe,Z.active?1:we||(!i&&ze>.71?0:2)),l.begin(),pe||!On){let Le=pe&&ee.sunLight.shadow.needsUpdate;Le&&(c.shadowMap.needsUpdate=!0),ge&&(ge.rig.visible=!1),oe.refresh(He.rig,pe,k||ie,Xe,Mt,we===2||i),ge&&(ge.rig.visible=_t.active),Le&&(ee.sunLight.shadow.needsUpdate=!0)}F(Xe,R.inside&&o.aspect>1.03,ve,i||we===2,pe),pe=N=!1;let Ce=R.reduced||Z.active||On;if(et.cockpit=R.inside,et.still=Ce,et.otherCar=_t.active?_t.car:null,et.partner=_t.active?ge.cabinPose:null,D=X.render(r,o,Ct,Ce?0:ht((Xe.speed-25)/46,0,1),Ce||b.active?0:R.nitro,Xe,Mt,et,Z.active?Z:null,t),l.end(On?0:yn,a),!fe&&!Z.active&&!b.active&&E.update(Xe,v,j,_t),ve++,!we&&ve>16&&Mt){let Le=G.adapt(ze,yn);Le!==ze&&(ze=Le,yt())}}Oe("progress").style.transform="scaleX(.95)",await l1(),Io(performance.now()),Oe("hud").hidden=!1,Oe("loading").hidden=!0,C&&E.say(i?"\u0414\u0435\u043C\u043E \xB7 \u043A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0435\u0434\u0430\u043B\u0438, \u0447\u0442\u043E\u0431\u044B \u0435\u0445\u0430\u0442\u044C":"\u0414\u0435\u043C\u043E \xB7 WASD, \u0447\u0442\u043E\u0431\u044B \u0441\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C"),Ie=0,c.setAnimationLoop(Io)}function u1(s){console.error(s),Oe("loading").hidden=!1,Oe("stage").textContent=/WebGL/.test(s.message)?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443. "+s.message,Oe("retry").hidden=!1,Oe("retry").onclick=()=>location.reload()}var O3=eg();h1(u1).catch(u1).finally(O3);})();
