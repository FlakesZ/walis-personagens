var lf=0,_u=1,cf=2;var Hs=1,uf=2,Lr=3,Ss=0,Bn=1,Tn=2,Ws=0,Dr=1,Nr=2,vu=3,yu=4,_l=5;var ts=100,hf=101,ff=102,df=103,pf=104,mf=200,Ua=201,gf=202,xf=203,Mu=204,Su=205,_f=206,vf=207,yf=208,Mf=209,Sf=210,bf=211,Tf=212,wf=213,Af=214,Uo=0,Fo=1,Oo=2,xr=3,Bo=4,zo=5,ko=6,Go=7,bu=0,Ef=1,Cf=2,Oi=0,Tu=1,wu=2,Au=3,Eu=4,Cu=5,Ru=6,Iu=7,ru="attached",Rf="detached",Pu=300,ns=301,bs=302,Fa=303,Oa=304,_r=1e3,Li=1001,Vo=1002,ln=1003,vl=1004;var Lu=1005;var Fn=1006,If=1007;var is=1008;var Ln=1009,Du=1010,Nu=1011,Ur=1012,yl=1013,si=1014,Hn=1015,qn=1016,Ml=1017,Sl=1018,Xs=1020,Uu=35902,Fu=35899,Ou=1021,Bu=1022,fi=1023,Ui=1026,Bi=1027,bl=1028,Tl=1029,Ts=1030,wl=1031;var Al=1033,Ba=33776,za=33777,ka=33778,Ga=33779,El=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Va=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Gl=37812,Vl=37813,Hl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Jl=37820,$l=37821,Kl=36492,jl=36494,Ql=36495,ec=36283,tc=36284,Ha=36285,nc=36286;var ra=2300,Ho=2301,Do=2302,au=2303,ou=2400,lu=2401,cu=2402;var Pf=3200;var ic=0,Lf=1,ss="",ti="srgb",aa="srgb-linear",oa="linear",Gt="srgb";var No=7680;var Df=519,Nf=512,Uf=513,Ff=514,zu=515,Of=516,Bf=517,ku=518,Gu=519,zf=35044,zi=35048;var Vu="300 es",ci=2e3,vr=2001;function tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(np.Float16Array=Float16Array);function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=la("canvas");return i.style.display="block",i}var yh={},yr=null;function Hu(...i){let e="THREE."+i.shift();yr?yr("log",e,...i):console.log(e,...i)}function Gf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=Gf(i);let e="THREE."+i.shift();if(yr)yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Gf(i);let e="THREE."+i.shift();if(yr)yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in yh||(yh[e]=!0,lt(...i))}function Vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hf={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[xr]:zo,[Fo]:Fo,[ko]:Oo,[Go]:Go,[zo]:xr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Wo=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function sp(i,e){return(i%e+e)%e}function Pc(i,e,t){return(1-t)*i+t*e}function sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*y;m<0&&(h=-h,d=-d,g=-g,y=-y,m=-m);let x=1-o;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);x=Math.sin(x*_)/A,o=Math.sin(o*_)/A,l=l*x+h*o,c=c*x+d*o,u=u*x+g*o,f=f*x+y*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+g*o,f=f*x+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new z,Mh=new ui,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],y=s[0],m=s[3],x=s[6],_=s[1],A=s[4],v=s[7],E=s[2],M=s[5],p=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*m+o*A+l*M,r[6]=a*x+o*v+l*p,r[1]=c*y+u*_+f*E,r[4]=c*m+u*A+f*M,r[7]=c*x+u*v+f*p,r[2]=h*y+d*_+g*E,r[5]=h*m+d*A+g*M,r[8]=h*x+d*v+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=t*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new mt,Sh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),i}var It=op();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=la("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var cp=0,Uc=new z,Jn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Fn,a=is,o=fi,l=Ln,c=i.DEFAULT_ANISOTROPY,u=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=qs(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Pu;Jn.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(d+1)/2,E=(x+1)/2,M=(u+h)/4,p=(f+y)/4,w=(g+m)/4;return A>v&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=p/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,y,m)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,g,y,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,y=c*f;t[0]=h+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,y=c*f;t[0]=h-y*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-y*f}else if(e.order==="XZY"){let h=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,hp)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),us.crossVectors(n,Qn),us.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),us.crossVectors(n,Qn)),us.normalize(),to.crossVectors(Qn,us),s[0]=us.x,s[4]=to.x,s[8]=Qn.x,s[1]=us.y,s[5]=to.y,s[9]=Qn.y,s[2]=us.z,s[6]=to.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],y=n[6],m=n[10],x=n[14],_=n[3],A=n[7],v=n[11],E=n[15],M=s[0],p=s[4],w=s[8],N=s[12],P=s[1],F=s[5],O=s[9],U=s[13],X=s[2],q=s[6],K=s[10],G=s[14],te=s[3],Y=s[7],oe=s[11],Me=s[15];return r[0]=a*M+o*P+l*X+c*te,r[4]=a*p+o*F+l*q+c*Y,r[8]=a*w+o*O+l*K+c*oe,r[12]=a*N+o*U+l*G+c*Me,r[1]=u*M+f*P+h*X+d*te,r[5]=u*p+f*F+h*q+d*Y,r[9]=u*w+f*O+h*K+d*oe,r[13]=u*N+f*U+h*G+d*Me,r[2]=g*M+y*P+m*X+x*te,r[6]=g*p+y*F+m*q+x*Y,r[10]=g*w+y*O+m*K+x*oe,r[14]=g*N+y*U+m*G+x*Me,r[3]=_*M+A*P+v*X+E*te,r[7]=_*p+A*F+v*q+E*Y,r[11]=_*w+A*O+v*K+E*oe,r[15]=_*N+A*U+v*G+E*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],y=e[7],m=e[11],x=e[15],_=l*d-c*h,A=o*d-c*f,v=o*h-l*f,E=a*d-c*u,M=a*h-l*u,p=a*f-o*u;return t*(y*_-m*A+x*v)-n*(g*_-m*E+x*M)+s*(g*A-y*E+x*p)-r*(g*v-y*M+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],y=e[13],m=e[14],x=e[15],_=t*o-n*a,A=t*l-s*a,v=t*c-r*a,E=n*l-s*o,M=n*c-r*o,p=s*c-r*l,w=u*y-f*g,N=u*m-h*g,P=u*x-d*g,F=f*m-h*y,O=f*x-d*y,U=h*x-d*m,X=_*U-A*O+v*F+E*P-M*N+p*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/X;return e[0]=(o*U-l*O+c*F)*q,e[1]=(s*O-n*U-r*F)*q,e[2]=(y*p-m*M+x*E)*q,e[3]=(h*M-f*p-d*E)*q,e[4]=(l*P-a*U-c*N)*q,e[5]=(t*U-s*P+r*N)*q,e[6]=(m*v-g*p-x*A)*q,e[7]=(u*p-h*v+d*A)*q,e[8]=(a*O-o*P+c*w)*q,e[9]=(n*P-t*O-r*w)*q,e[10]=(g*M-y*v+x*_)*q,e[11]=(f*v-u*M-d*_)*q,e[12]=(o*N-a*F-l*w)*q,e[13]=(t*F-n*N+s*w)*q,e[14]=(y*A-g*E-m*_)*q,e[15]=(u*E-f*A+h*_)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,y=a*u,m=a*f,x=o*f,_=l*c,A=l*u,v=l*f,E=n.x,M=n.y,p=n.z;return s[0]=(1-(y+x))*E,s[1]=(d+v)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(h+x))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+A)*p,s[9]=(m-_)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,u=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===ci)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===vr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===ci)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===vr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new z,gi=new ft,up=new z(0,0,0),hp=new z(1,1,1),us=new z,to=new z,Qn=new z,Th=new ft,wh=new ui,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fp=0,Ah=new z,sr=new ui,Xi=new ft,no=new z,Zr=new z,dp=new z,pp=new ui,Eh=new z(1,0,0),Ch=new z(0,1,0),Rh=new z(0,0,1),Ih={type:"added"},mp={type:"removed"},rr={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,cn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Mi,n=new ui,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new mt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ch,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ch,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Zr,no,this.up):Xi.lookAt(no,Zr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Xi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),rr.child=e,this.dispatchEvent(rr),rr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mp),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=e}};cn.DEFAULT_UP=new z(0,1,0);var Pn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=sp(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zc(a,r,e+1/3),this.g=zc(a,r,e),this.b=zc(a,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=ti){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return It.workingToColorSpace(kn.copy(this),e),Math.round(At(kn.r*255,0,255))*65536+Math.round(At(kn.g*255,0,255))*256+Math.round(At(kn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(kn.copy(this),t);let n=kn.r,s=kn.g,r=kn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ti){It.workingToColorSpace(kn.copy(this),e);let t=kn.r,n=kn.g,s=kn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Ds),xi.s===0&&(xi.h=Ds.h),Ds.s===0&&(Ds.h=xi.h);let n=Pc(xi.h,Ds.h,t),s=Pc(xi.s,Ds.s,t),r=Pc(xi.l,Ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Fe;Fe.NAMES=Wf;var Bs=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new z,qi=new z,kc=new z,Yi=new z,ar=new z,or=new z,Ph=new z,Gc=new z,Vc=new z,Hc=new z,Wc=new Et,Xc=new Et,qc=new Et,ha=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),qi.subVectors(n,t),kc.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(qi),l=_i.dot(kc),c=qi.dot(qi),u=qi.dot(kc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(e,t),Xc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),qi.subVectors(e,t),_i.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),_i.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),Gc.subVectors(e,n);let l=ar.dot(Gc),c=or.dot(Gc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,s);let u=ar.dot(Vc),f=or.dot(Vc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ar,a);Hc.subVectors(e,r);let d=ar.dot(Hc),g=or.dot(Hc);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(or,o);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Ph.subVectors(r,s),o=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(Ph,o);let x=1/(m+y+h);return a=y*x,o=h*x,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Jr),so.subVectors(this.max,Jr),lr.subVectors(e.a,Jr),cr.subVectors(e.b,Jr),ur.subVectors(e.c,Jr),!Yc(xp,lr,cr,ur,so)))return!1;hs.subVectors(cr,lr),fs.subVectors(ur,cr),Ns.subVectors(lr,ur);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,fs.z,0,-fs.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-Ns.y,Ns.x,0];return Yc(t,lr,cr,ur,so)?(ro.crossVectors(hs,fs),t=[ro.x,ro.y,ro.z],Yc(t,lr,cr,ur,so)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new z,new z,new z,new z,new z,new z,new z,new z],vi=new z,io=new Si,lr=new z,cr=new z,ur=new z,hs=new z,fs=new z,Ns=new z,Jr=new z,so=new z,ro=new z,Us=new z,xp=[1,0,0,0,1,0,0,0,1];function Yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var bn=new z,ao=new xe,_p=0,tn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var br=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=new Si,$r=new z,Zc=new z,bi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Zc)),this.expandByPoint($r.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yp=0,li=new ft,Jc=new cn,hr=new z,ei=new Si,Kr=new Si,Ii=new z,oo=new z,lo=new z,Ot=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?Tr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,ei.min),lo.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(ei.min,Kr.min),lo.addVectors(ei.max,Kr.max),ei.expandByPoint(oo),ei.expandByPoint(lo)):(ei.expandByPoint(Kr.min),ei.expandByPoint(Kr.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ii.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),Ii.add(hr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,l[N]=new z;let u=new z,f=new z,h=new z,d=new xe,g=new xe,y=new xe,m=new z,x=new z;function _(N,P,F){c[N]=c[P]=c[F]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,F),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,F),f.sub(u),h.sub(u),g.sub(d),y.sub(d);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(O),x.copy(h).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(O),o[N].add(m),o[P].add(m),o[F].add(m),l[N].add(x),l[P].add(x),l[F].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,P=A.length;N<P;++N){let F=A[N],O=F.start,U=F.count;for(let X=O,q=Math.min(e.count,O+U);X<q;X+=3)_(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new z,E=new z,M=new z,p=new z;function w(N){M.fromBufferAttribute(s,N),p.copy(M);let P=o[N];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),E.crossVectors(p,P);let O=E.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,O)}for(let N=0,P=n.count;N<P;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let x=0;x<u;x++)h[g++]=c[d++]}return new tn(h,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new z,Mp=new z,Sp=new mt,yi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bp=0,Ki=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Dr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new z,Kc=new z,co=new z,uo=new z,wr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(co),o=uo.dot(this.direction),l=-uo.dot(co),c=uo.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let y=1/u;f*=y,h*=y,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(co,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,x=n.x-a.x,_=n.y-a.y,A=n.z-a.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(u),p,w,N,P,F,O,U,X,q,K,G,te;if(v>=E&&v>=M?(N=l,O=f,q=g,te=x,l>=0?(p=c,w=u,P=h,F=d,U=y,X=m,K=_,G=A):(p=u,w=c,P=d,F=h,U=m,X=y,K=A,G=_)):E>=M?(N=c,O=h,q=y,te=_,c>=0?(p=u,w=l,P=d,F=f,U=m,X=g,K=A,G=x):(p=l,w=u,P=f,F=d,U=g,X=m,K=x,G=A)):(N=u,O=d,q=m,te=A,u>=0?(p=l,w=c,P=f,F=h,U=g,X=y,K=x,G=_):(p=c,w=l,P=h,F=f,U=y,X=g,K=_,G=x)),N===0)return null;let Y=p/N,oe=w/N,Me=1/N,Ie=P-Y*O,Qe=F-oe*O,ne=U-Y*q,Ce=X-oe*q,ge=K-Y*te,Pe=G-oe*te,ve=ge*Ce-Pe*ne,He=Ie*Pe-Qe*ge,ce=ne*Qe-Ce*Ie;if(s){if(ve<0||He<0||ce<0)return null}else if((ve<0||He<0||ce<0)&&(ve>0||He>0||ce>0))return null;let Ze=ve+He+ce;if(Ze===0)return null;let Je=Me*(ve*O+He*q+ce*te);return(Ze>0?Je<0:Je>0)?null:this.at(Je/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lh=new ft,Fs=new wr,ho=new bi,Dh=new z,fo=new z,po=new z,mo=new z,Nh=new z,Uh=new z,Fh=new z,go=new xe,xo=new xe,_o=new xe,jc=new Et,vo=new Et,Oh=new z,yo=new z,an=class extends cn{constructor(e=new Ot,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){vo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(jc.fromBufferAttribute(a[c],t),o?vo.addScaledVector(jc,f):vo.addScaledVector(jc.sub(n),f))}n.add(vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(ho.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ho,Dh)===null||Fs.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],x=a[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=A;v<E;v+=3){let M=o.getX(v),p=o.getX(v+1),w=o.getX(v+2);s=Mo(this,x,e,n,c,u,f,M,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,x=y;m<x;m+=3){let _=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);s=Mo(this,a,e,n,c,u,f,_,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],x=a[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=A;v<E;v+=3){let M=v,p=v+1,w=v+2;s=Mo(this,x,e,n,c,u,f,M,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,x=y;m<x;m+=3){let _=m,A=m+1,v=m+2;s=Mo(this,a,e,n,c,u,f,_,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tp(i,e,t,n,s,r,a,o){let l;if(e.side===Bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ss,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fo),i.getVertexAttribute("position",l,po),i.getVertexAttribute("position",c,mo);let u=Tp(i,e,t,n,fo,po,mo,Oh);if(u){let f=new z;ha.getBarycoord(Oh,fo,po,mo,f),s&&(i.getVertexAttribute("uv",o,go),i.getVertexAttribute("uv",l,xo),i.getVertexAttribute("uv",c,_o),u.uv=new xe().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(_o,f.z)),r&&(i.getVertexAttribute("uv1",o,go),i.getVertexAttribute("uv1",l,xo),i.getVertexAttribute("uv1",c,_o),u.uv1=new xe().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(_o,f.z)),a&&(i.getVertexAttribute("normal",o,Nh),i.getVertexAttribute("normal",l,Uh),i.getVertexAttribute("normal",c,Fh),u.normal=new z().addScaledVector(Nh,f.x).addScaledVector(Uh,f.y).addScaledVector(Fh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};ha.getNormal(fo,po,mo,h.normal),u.face=h,u.barycoord=f}return u}var jr=new Et,Bh=new Et,zh=new Et,kh=new Et,Qr=new Et,So=new z,Qc=new bi,Gh=new ft,eu=new wr,fa=class extends an{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(s),e.ray.intersectsSphere(Qc)!==!1&&(Gh.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Gh),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qr),n.x=Qr.x,n.y=Qr.y,n.z=Qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Bh.fromBufferAttribute(s.attributes.skinIndex,e),zh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(jr.copy(t),t.set(0,0,0,0)):(jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zh.getComponent(r);if(a!==0){let o=Bh.getComponent(r);kh.copy(jr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(kh,a)}}return t.isVector4&&(t.w=jr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends Jn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ln,u=ln,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vh=new ft,wp=new ft,da=class i{constructor(e=[],t=[]){this.uuid=qs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:wp;Vh.multiplyMatrices(o,t[r]),Vh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ps(t,e,e,fi,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(lt("Skeleton: No bone found with UUID:",r),a=new Ar),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Vn=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new ft,Hh=new ft,bo=[],Wh=new Si,Ap=new ft,ea=new an,ta=new bi,hi=class extends an{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),Wh.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ta.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Hh.multiplyMatrices(n,fr),ea.matrixWorld=Hh,ea.raycast(e,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,bl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new bi,Ep=new xe(.5,.5),To=new z,ms=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],y=r[9],m=r[10],x=r[11],_=r[12],A=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,x-g,E-_).normalize(),s[1].setComponents(c+a,d+u,x+g,E+_).normalize(),s[2].setComponents(c+o,d+f,x+y,E+A).normalize(),s[3].setComponents(c-o,d-f,x-y,E-A).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,d-h,x-m,E-v).normalize();else if(s[4].setComponents(c-l,d-h,x-m,E-v).normalize(),t===ci)s[5].setComponents(c+l,d+h,x+m,E+v).normalize();else if(t===vr)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Ep.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new ft,Zo=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jo=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new ft,uu=new wr,wo=new bi,Ao=new z,pa=class extends cn{constructor(e=new Ot,t=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;qh.copy(s).invert(),uu.copy(e.ray).applyMatrix4(qh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,y=d;g<y;g++){let m=c.getX(g);Ao.fromBufferAttribute(f,m),Yh(Ao,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,y=d;g<y;g++)Ao.fromBufferAttribute(f,g),Yh(Ao,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(i,e,t,n,s,r,a){let o=uu.distanceSqToPoint(i);if(o<t){let l=new z;uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends Jn{constructor(e=[],t=ns,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ti=class extends Jn{constructor(e,t,n=si,s,r,a,o=ln,l=ln,c,u=Ui,f=1){if(u!==Ui&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends Ti{constructor(e,t=si,n=ns,s,r,a=ln,o=ln,l,c=Ui){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function g(y,m,x,_,A,v,E,M,p,w,N){let P=v/p,F=E/w,O=v/2,U=E/2,X=M/2,q=p+1,K=w+1,G=0,te=0,Y=new z;for(let oe=0;oe<K;oe++){let Me=oe*F-U;for(let Ie=0;Ie<q;Ie++){let Qe=Ie*P-O;Y[y]=Qe*_,Y[m]=Me*A,Y[x]=X,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[m]=0,Y[x]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(Ie/p),f.push(1-oe/w),G+=1}}for(let oe=0;oe<w;oe++)for(let Me=0;Me<p;Me++){let Ie=h+Me+q*oe,Qe=h+Me+q*(oe+1),ne=h+(Me+1)+q*(oe+1),Ce=h+(Me+1)+q*oe;l.push(Ie,Qe,Ce),l.push(Qe,ne,Ce),te+=6}o.addGroup(d,te,N),d+=te,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xs=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,y=[],m=n/2,x=0;_(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function _(){let v=new z,E=new z,M=0,p=(t-e)/n;for(let w=0;w<=r;w++){let N=[],P=w/r,F=P*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,X=U*l+o,q=Math.sin(X),K=Math.cos(X);E.x=F*q,E.y=-P*n+m,E.z=F*K,f.push(E.x,E.y,E.z),v.set(q,p,K).normalize(),h.push(v.x,v.y,v.z),d.push(U,1-P),N.push(g++)}y.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let P=y[N][w],F=y[N+1][w],O=y[N+1][w+1],U=y[N][w+1];(e>0||N!==0)&&(u.push(P,F,U),M+=3),(t>0||N!==r-1)&&(u.push(F,O,U),M+=3)}c.addGroup(x,M,0),x+=M}function A(v){let E=g,M=new xe,p=new z,w=0,N=v===!0?e:t,P=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let X=O/s*l+o,q=Math.cos(X),K=Math.sin(X);p.x=N*K,p.y=m*P,p.z=N*q,f.push(p.x,p.y,p.z),h.push(0,P,0),M.x=q*.5+.5,M.y=K*.5*P+.5,d.push(M.x,M.y),g++}for(let O=0;O<s;O++){let U=E+O,X=F+O;v===!0?u.push(X,X+1,U):u.push(X+1,X,U),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class i extends xs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new z,v=new z,E=new z;for(let M=0;M<t.length;M+=3)d(t[M+0],A),d(t[M+1],v),d(t[M+2],E),l(A,v,E,_)}function l(_,A,v,E){let M=E+1,p=[];for(let w=0;w<=M;w++){p[w]=[];let N=_.clone().lerp(v,w/M),P=A.clone().lerp(v,w/M),F=M-w;for(let O=0;O<=F;O++)O===0&&w===M?p[w][O]=N:p[w][O]=N.clone().lerp(P,O/F)}for(let w=0;w<M;w++)for(let N=0;N<2*(M-w)-1;N++){let P=Math.floor(N/2);N%2===0?(h(p[w][P+1]),h(p[w+1][P]),h(p[w][P])):(h(p[w][P+1]),h(p[w+1][P+1]),h(p[w+1][P]))}}function c(_){let A=new z;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(_),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function u(){let _=new z;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let v=m(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;a.push(v,1-E)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){let A=a[_+0],v=a[_+2],E=a[_+4],M=Math.max(A,v,E),p=Math.min(A,v,E);M>.9&&p<.1&&(A<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,A){let v=_*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function g(){let _=new z,A=new z,v=new z,E=new z,M=new xe,p=new xe,w=new xe;for(let N=0,P=0;N<r.length;N+=9,P+=6){_.set(r[N+0],r[N+1],r[N+2]),A.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),M.set(a[P+0],a[P+1]),p.set(a[P+2],a[P+3]),w.set(a[P+4],a[P+5]),E.copy(_).add(A).add(v).divideScalar(3);let F=m(E);y(M,P+0,_,F),y(p,P+2,A,F),y(w,P+4,v,F)}}function y(_,A,v,E){E<0&&_.x===1&&(a[A]=_.x-1),v.x===0&&v.z===0&&(a[A]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new ft;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(At(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(At(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ko=class extends Er{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zh=new z,Jh=new z,tu=new Xu,nu=new Xu,iu=new Xu,jo=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),tu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,y,m),nu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,y,m),iu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),nu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),iu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(tu.calc(l),nu.calc(l),iu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Rp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function ia(i,e,t,n){return Cp(i,e)+Rp(i,t)+Ip(i,n)}function Pp(i,e){let t=1-i;return t*t*t*e}function Lp(i,e){let t=1-i;return 3*t*t*i*e}function Dp(i,e){return 3*(1-i)*i*i*e}function Np(i,e){return i*i*i*e}function sa(i,e,t,n,s){return Pp(i,e)+Lp(i,t)+Dp(i,n)+Np(i,s)}var va=class extends ni{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends ni{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y),sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends ni{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends ni{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends ni{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends ni{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y),ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set($h(o,l.x,c.x,u.x,f.x),$h(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:jo,CubicBezierCurve:va,CubicBezierCurve3:Qo,EllipseCurve:Er,LineCurve:ya,LineCurve3:el,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:tl,SplineCurve:Sa}),nl=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ba=class extends nl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new va(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Er(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends ba{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ba().fromJSON(s))}return this}};function Up(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=kp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=i[h],g=i[h+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Ta(r,a,t,o,l,c,0),a}function Xf(i,e,t,n,s){let r;if(s===Kp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kh(a/n|0,i[a],i[a+1],r);return r&&Cr(r,r.next)&&(Aa(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cr(t,t.next)||on(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Op(i,n,s,r):Fp(i)){e.push(l.i,i.i,c.i),Aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bp(zs(i),e),Ta(i,e,t,n,s,r,2)):a===2&&zp(i,e,t,n,s,r):Ta(zs(i),e,t,n,s,r,1);break}}}function Fp(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&na(s,o,r,l,a,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Op(i,e,t,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),g=Math.min(u,f,h),y=Math.max(o,l,c),m=Math.max(u,f,h),x=fu(d,g,e,t,n),_=fu(y,m,e,t,n),A=i.prevZ,v=i.nextZ;for(;A&&A.z>=x&&v&&v.z<=_;){if(A.x>=d&&A.x<=y&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&na(o,u,l,f,c,h,A.x,A.y)&&on(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&na(o,u,l,f,c,h,v.x,v.y)&&on(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=x;){if(A.x>=d&&A.x<=y&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&na(o,u,l,f,c,h,A.x,A.y)&&on(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&na(o,u,l,f,c,h,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Bp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Cr(n,s)&&Yf(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Aa(t),Aa(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function zp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zp(a,o)){let l=Zf(a,o);a=zs(a,a.next),l=zs(l,l.next),Ta(a,e,t,n,s,r,0),Ta(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Xf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yp(c))}s.sort(Gp);for(let r=0;r<s.length;r++)t=Vp(s[r],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vp(i,e){let t=Hp(i,e);if(!t)return e;let n=Zf(t,i);return zs(n,n.next),zs(t,t.next)}function Hp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Cr(i,t))return t;do{if(Cr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Wp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Wp(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function Xp(i,e,t,n){let s=i;do s.z===0&&(s.z=fu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qp(s)}function qp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&qf(i,e,t,n,s,r,a,o)}function Zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jp(i,e)&&(wa(i,e)&&wa(e,i)&&$p(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||Cr(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cr(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let s=Co(on(i,e,t)),r=Co(on(i,e,n)),a=Co(on(t,n,i)),o=Co(on(t,n,e));return!!(s!==r&&a!==o||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||a===0&&Eo(t,i,n)||o===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Co(i){return i>0?1:i<0?-1:0}function Jp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function $p(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=du(i.i,i.x,i.y),n=du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(i,e,t,n){let s=du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pu=class{static triangulate(e,t,n=2){return Up(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jh(e),Qh(n,e);let a=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Qh(n,t[l]);let o=pu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ks=class i extends Ot{constructor(e=new Qi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:jp,A,v=!1,E,M,p,w;if(x){A=x.getSpacedPoints(u),v=!0,h=!1;let se=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,se),M=new z,p=new z,w=new z}h||(m=0,d=0,g=0,y=0);let N=o.extractPoints(c),P=N.shape,F=N.holes;!Ni.isClockWise(P)&&(P=P.reverse());for(let se=0,Te=F.length;se<Te;se++){let ye=F[se];Ni.isClockWise(ye)&&(F[se]=ye.reverse())}function U(se){let ye=10000000000000001e-36,Oe=se[0];for(let we=1;we<=se.length;we++){let je=we%se.length,We=se[je],rt=We.x-Oe.x,Ke=We.y-Oe.y,wt=rt*rt+Ke*Ke,B=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Oe.x),Math.abs(Oe.y)),jt=ye*B*B;if(wt<=jt){se.splice(je,1),we--;continue}Oe=We}}U(P),F.forEach(U);let X=F.length,q=P;for(let se=0;se<X;se++){let Te=F[se];P=P.concat(Te)}function K(se,Te,ye){return Te||ut("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Te,ye)}let G=P.length;function te(se,Te,ye){let Oe,we,je,We=se.x-Te.x,rt=se.y-Te.y,Ke=ye.x-se.x,wt=ye.y-se.y,B=We*We+rt*rt,jt=We*wt-rt*Ke;if(Math.abs(jt)>Number.EPSILON){let pt=Math.sqrt(B),Dt=Math.sqrt(Ke*Ke+wt*wt),Se=Te.x-rt/pt,Wt=Te.y+We/pt,et=ye.x-wt/Dt,ot=ye.y+Ke/Dt,C=((et-Se)*wt-(ot-Wt)*Ke)/(We*wt-rt*Ke);Oe=Se+We*C-se.x,we=Wt+rt*C-se.y;let S=Oe*Oe+we*we;if(S<=2)return new xe(Oe,we);je=Math.sqrt(S/2)}else{let pt=!1;We>Number.EPSILON?Ke>Number.EPSILON&&(pt=!0):We<-Number.EPSILON?Ke<-Number.EPSILON&&(pt=!0):Math.sign(rt)===Math.sign(wt)&&(pt=!0),pt?(Oe=-rt,we=We,je=Math.sqrt(B)):(Oe=We,we=rt,je=Math.sqrt(B/2))}return new xe(Oe/je,we/je)}let Y=[];for(let se=0,Te=q.length,ye=Te-1,Oe=se+1;se<Te;se++,ye++,Oe++)ye===Te&&(ye=0),Oe===Te&&(Oe=0),Y[se]=te(q[se],q[ye],q[Oe]);let oe=[],Me,Ie=Y.concat();for(let se=0,Te=X;se<Te;se++){let ye=F[se];Me=[];for(let Oe=0,we=ye.length,je=we-1,We=Oe+1;Oe<we;Oe++,je++,We++)je===we&&(je=0),We===we&&(We=0),Me[Oe]=te(ye[Oe],ye[je],ye[We]);oe.push(Me),Ie=Ie.concat(Me)}let Qe;if(m===0)Qe=Ni.triangulateShape(q,F);else{let se=[],Te=[];for(let ye=0;ye<m;ye++){let Oe=ye/m,we=d*Math.cos(Oe*Math.PI/2),je=g*Math.sin(Oe*Math.PI/2)+y;for(let We=0,rt=q.length;We<rt;We++){let Ke=K(q[We],Y[We],je);He(Ke.x,Ke.y,-we),Oe===0&&se.push(Ke)}for(let We=0,rt=X;We<rt;We++){let Ke=F[We];Me=oe[We];let wt=[];for(let B=0,jt=Ke.length;B<jt;B++){let pt=K(Ke[B],Me[B],je);He(pt.x,pt.y,-we),Oe===0&&wt.push(pt)}Oe===0&&Te.push(wt)}}Qe=Ni.triangulateShape(se,Te)}let ne=Qe.length,Ce=g+y;for(let se=0;se<G;se++){let Te=h?K(P[se],Ie[se],Ce):P[se];v?(p.copy(E.normals[0]).multiplyScalar(Te.x),M.copy(E.binormals[0]).multiplyScalar(Te.y),w.copy(A[0]).add(p).add(M),He(w.x,w.y,w.z)):He(Te.x,Te.y,0)}for(let se=1;se<=u;se++)for(let Te=0;Te<G;Te++){let ye=h?K(P[Te],Ie[Te],Ce):P[Te];v?(p.copy(E.normals[se]).multiplyScalar(ye.x),M.copy(E.binormals[se]).multiplyScalar(ye.y),w.copy(A[se]).add(p).add(M),He(w.x,w.y,w.z)):He(ye.x,ye.y,f/u*se)}for(let se=m-1;se>=0;se--){let Te=se/m,ye=d*Math.cos(Te*Math.PI/2),Oe=g*Math.sin(Te*Math.PI/2)+y;for(let we=0,je=q.length;we<je;we++){let We=K(q[we],Y[we],Oe);He(We.x,We.y,f+ye)}for(let we=0,je=F.length;we<je;we++){let We=F[we];Me=oe[we];for(let rt=0,Ke=We.length;rt<Ke;rt++){let wt=K(We[rt],Me[rt],Oe);v?He(wt.x,wt.y+A[u-1].y,A[u-1].x+ye):He(wt.x,wt.y,f+ye)}}}ge(),Pe();function ge(){let se=s.length/3;if(h){let Te=0,ye=G*Te;for(let Oe=0;Oe<ne;Oe++){let we=Qe[Oe];ce(we[2]+ye,we[1]+ye,we[0]+ye)}Te=u+m*2,ye=G*Te;for(let Oe=0;Oe<ne;Oe++){let we=Qe[Oe];ce(we[0]+ye,we[1]+ye,we[2]+ye)}}else{for(let Te=0;Te<ne;Te++){let ye=Qe[Te];ce(ye[2],ye[1],ye[0])}for(let Te=0;Te<ne;Te++){let ye=Qe[Te];ce(ye[0]+G*u,ye[1]+G*u,ye[2]+G*u)}}n.addGroup(se,s.length/3-se,0)}function Pe(){let se=s.length/3,Te=0;ve(q,Te),Te+=q.length;for(let ye=0,Oe=F.length;ye<Oe;ye++){let we=F[ye];ve(we,Te),Te+=we.length}n.addGroup(se,s.length/3-se,1)}function ve(se,Te){let ye=se.length;for(;--ye>=0;){let Oe=ye,we=ye-1;we<0&&(we=se.length-1);for(let je=0,We=u+m*2;je<We;je++){let rt=G*je,Ke=G*(je+1),wt=Te+Oe+rt,B=Te+we+rt,jt=Te+we+Ke,pt=Te+Oe+Ke;Ze(wt,B,jt,pt)}}}function He(se,Te,ye){l.push(se),l.push(Te),l.push(ye)}function ce(se,Te,ye){Je(se),Je(Te),Je(ye);let Oe=s.length/3,we=_.generateTopUV(n,s,Oe-3,Oe-2,Oe-1);tt(we[0]),tt(we[1]),tt(we[2])}function Ze(se,Te,ye,Oe){Je(se),Je(Te),Je(Oe),Je(Te),Je(ye),Je(Oe);let we=s.length/3,je=_.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);tt(je[0]),tt(je[1]),tt(je[3]),tt(je[1]),tt(je[2]),tt(je[3])}function Je(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function tt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hu[s.type]().fromJSON(s)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-f),new xe(h,1-g),new xe(y,1-x)]:[new xe(o,1-l),new xe(u,1-f),new xe(d,1-g),new xe(m,1-x)]}};function Qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gs=class i extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ea=class i extends Ot{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=At(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new z,h=new xe,d=new z,g=new z,y=new z,m=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,d.x=x*1,d.y=-m,d.z=x*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=t;_++){let A=n+_*u*s,v=Math.sin(A),E=Math.cos(A);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*E,a.push(f.x,f.y,f.z),h.x=_/t,h.y=M/(e.length-1),o.push(h.x,h.y);let p=l[3*M+0]*v,w=l[3*M+1],N=l[3*M+0]*E;c.push(p,w,N)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let v=A+_*e.length,E=v,M=v+e.length,p=v+e.length+1,w=v+1;r.push(E,M,w),r.push(p,w,M)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var es=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],y=[],m=[];for(let x=0;x<u;x++){let _=x*h-a;for(let A=0;A<c;A++){let v=A*f-r;g.push(v,-_,0),y.push(0,0,1),m.push(A/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let A=_+c*x,v=_+c*(x+1),E=_+1+c*(x+1),M=_+1+c*x;d.push(A,v,M),d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ca=class i extends Ot{constructor(e=new Qi([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,g=h.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=g.length;m<x;m++){let _=g[m];Ni.isClockWise(_)===!0&&(g[m]=_.reverse())}let y=Ni.triangulateShape(d,g);for(let m=0,x=g.length;m<x;m++){let _=g[m];d=d.concat(_)}for(let m=0,x=d.length;m<x;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,x=y.length;m<x;m++){let _=y[m],A=_[0]+f,v=_[1]+f,E=_[2]+f;n.push(A,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return em(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function em(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ra=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new z,h=new z,d=[],g=[],y=[],m=[];for(let x=0;x<=n;x++){let _=[],A=x/n,v=a+A*o,E=e*Math.cos(v),M=Math.sqrt(e*e-E*E),p=0;x===0&&a===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let N=w/t,P=s+N*r;f.x=-M*Math.cos(P),f.y=E,f.z=M*Math.sin(P),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(N+p,1-A),_.push(c++)}u.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let A=u[x][_+1],v=u[x][_],E=u[x+1][_],M=u[x+1][_+1];(x!==0||a>0)&&d.push(A,v,M),(x!==n-1||l<Math.PI)&&d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ia=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new z,d=new z,g=new z;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let x=0;x<=s;x++){let _=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(x,_,v),l.push(_,A,v)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ef(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var Jf={clone:Ys,merge:Wn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sl=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=e,o=2*t-n;break;case cu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:a=e,l=2*n-t;break;case cu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,x=-h*m+2*h*y-h*g,_=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,A=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let E=0;E!==o;++E)r[E]=x*a[u+E]+_*a[c+E]+A*a[l+E]+v*a[f+E];return r}},ol=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ll=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let h=o*2,d=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],x=d*h+g*2,_=f[x],A=f[x+1],v=e*h+g*2,E=u[v],M=u[v+1],p=rm(n,t,_,E,s);r[g]=$f(p,y,A,M,m)}return r}};function $f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=$f(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=sm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ip(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[h+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Ho;var ys=class extends ii{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ra;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="color";var hl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="number";var fl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ii{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ra;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Da=class extends La{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},su=new ft,sf=new z,rf=new z,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new z,Po=new ui,Pi=new z,Na=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Po,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Io,Po,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new z,af=new xe,of=new xe,Gn=class extends Na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,af,of),t.subVectors(of,af)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vs=class extends Na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mu=class extends gl{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pr=-90,mr=1,Pr=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Gn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Gn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Gn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Gn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Gn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yu="\\[\\]\\.:\\/",am=new RegExp("["+Yu+"]","g"),Zu="[^"+Yu+"]",om="[^"+Yu.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",Zu),cm=/(WCOD+)?/.source.replace("WCOD",om),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),fm=new RegExp("^"+lm+cm+um+hm+"$"),dm=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],gu=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=gu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ju(i,e,t,n){let s=pm(n);switch(t){case Ou:return i*e;case bl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Va:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(i){switch(i){case Ln:case Du:return{byteLength:1,components:1};case Ur:case Nu:case qn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case si:case yl:case Hn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sm(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let y=h[d],m=h[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let g=0,y=h.length;g<y;g++){let m=h[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,k0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ex=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:bm,alphahash_pars_fragment:Tm,alphamap_fragment:wm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Cm,aomap_fragment:Rm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:$m,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:eg,envmap_common_pars_fragment:tg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:ug,lights_lambert_fragment:hg,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:Mg,lights_fragment_maps:Sg,lights_fragment_end:bg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:Bg,morphtarget_vertex:zg,normal_fragment_begin:kg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:$g,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:e0,dithering_pars_fragment:t0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:u0,skinnormal_vertex:h0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:v0,uv_vertex:y0,worldpos_vertex:M0,background_vert:S0,background_frag:b0,backgroundCube_vert:T0,backgroundCube_frag:w0,cube_vert:A0,cube_frag:E0,depth_vert:C0,depth_frag:R0,distance_vert:I0,distance_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:k0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:q0,meshphysical_frag:Y0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:$0,points_frag:K0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:ex,sprite_frag:tx},qa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ws});r.uniforms.tEquirect.value=t;let a=new an(s,r),o=t.minFilter;return t.minFilter===is&&(t.minFilter=Fn),new Pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new an(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ns||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(i,e,t){return new qa(i,{minFilter:is,generateMipmaps:e,type:qn,colorSpace:aa,depthBuffer:t})}function Or(i,e,t){return new gn({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Bn,blending:Ws,depthTest:!1,depthWrite:!1})}function jf(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qf(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nx=256,ed=256,ix=512,ju=class{constructor(e){this._cubeMapGenerator=new oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sc(6/r),16),nx),o=Math.min(2*a,ed),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lc(a,!1,!1),n.texture.minFilter=Fn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ns||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sc(s),ed),ix);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sx(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Gi={basic:{uniforms:Wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Wn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Wn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Wn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Wn([Ne.points,Ne.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Wn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Wn([Ne.common,Ne.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Wn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Wn([Ne.sprite,Ne.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Wn([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Wn([Ne.lights,Ne.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Gi.physical={uniforms:Wn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var rc={r:0,b:0,g:0},rx=new ft,yd=new mt;yd.set(-1,0,0,0,1,0,0,0,1);function ax(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let p=M.mapping;(p===ns||p===bs||p===Fa||p===Oa)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,p=d.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(E,p));let w=E.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==w){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new ju(i)),p.renderTarget=g.fromTexture(M,w,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function x(E){let M=!1,p=y(E);p===null?A(a,o):p&&p.isColor&&(A(p,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let p=y(M);p&&p.isCubeTexture?(c===void 0&&(c=new an(new gs(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ys(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=It.getTransfer(p.colorSpace)!==Gt,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new an(new es(2,2),new gn({name:"BackgroundMaterial",uniforms:Ys(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=It.getTransfer(p.colorSpace)!==Gt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(rc,qu(i)),t.buffers.color.setClear(rc.r,rc.g,rc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:x,addToRenderList:_,dispose:v}}function ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,O,U,X,q){let K=!1,G=f(F,X,U,O);r!==G&&(r=G,c(r.object)),K=d(F,X,U,q),K&&g(F,X,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(F,O,U,X),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,O,U,X){let q=X.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let G=F.isInstancedMesh===!0?F.id:0,te=K[G];te===void 0&&(te={},K[G]=te);let Y=te[U.id];Y===void 0&&(Y={},te[U.id]=Y);let oe=Y[q];return oe===void 0&&(oe=h(l()),Y[q]=oe),oe}function h(F){let O=[],U=[],X=[];for(let q=0;q<t;q++)O[q]=0,U[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:X,object:F,attributes:{},index:null}}function d(F,O,U,X){let q=r.attributes,K=O.attributes,G=0,te=U.getAttributes();for(let Y in te)if(te[Y].location>=0){let Me=q[Y],Ie=K[Y];if(Ie===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Ie=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Ie=F.instanceColor)),Me===void 0||Me.attribute!==Ie||Ie&&Me.data!==Ie.data)return!0;G++}return r.attributesNum!==G||r.index!==X}function g(F,O,U,X){let q={},K=O.attributes,G=0,te=U.getAttributes();for(let Y in te)if(te[Y].location>=0){let Me=K[Y];Me===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));let Ie={};Ie.attribute=Me,Me&&Me.data&&(Ie.data=Me.data),q[Y]=Ie,G++}r.attributes=q,r.attributesNum=G,r.index=X}function y(){let F=r.newAttributes;for(let O=0,U=F.length;O<U;O++)F[O]=0}function m(F){x(F,0)}function x(F,O){let U=r.newAttributes,X=r.enabledAttributes,q=r.attributeDivisors;U[F]=1,X[F]===0&&(i.enableVertexAttribArray(F),X[F]=1),q[F]!==O&&(i.vertexAttribDivisor(F,O),q[F]=O)}function _(){let F=r.newAttributes,O=r.enabledAttributes;for(let U=0,X=O.length;U<X;U++)O[U]!==F[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function A(F,O,U,X,q,K,G){G===!0?i.vertexAttribIPointer(F,O,U,q,K):i.vertexAttribPointer(F,O,U,X,q,K)}function v(F,O,U,X){y();let q=X.attributes,K=U.getAttributes(),G=O.defaultAttributeValues;for(let te in K){let Y=K[te];if(Y.location>=0){let oe=q[te];if(oe===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor)),oe!==void 0){let Me=oe.normalized,Ie=oe.itemSize,Qe=e.get(oe);if(Qe===void 0)continue;let ne=Qe.buffer,Ce=Qe.type,ge=Qe.bytesPerElement,Pe=Ce===i.INT||Ce===i.UNSIGNED_INT||oe.gpuType===yl;if(oe.isInterleavedBufferAttribute){let ve=oe.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ce=oe.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ze=0;Ze<Y.locationSize;Ze++)x(Y.location+Ze,ve.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ze=0;Ze<Y.locationSize;Ze++)m(Y.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ze=0;Ze<Y.locationSize;Ze++)A(Y.location+Ze,Ie/Y.locationSize,Ce,Me,He*ge,(ce+Ie/Y.locationSize*Ze)*ge,Pe)}else{if(oe.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)x(Y.location+ve,oe.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ve=0;ve<Y.locationSize;ve++)m(Y.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ve=0;ve<Y.locationSize;ve++)A(Y.location+ve,Ie/Y.locationSize,Ce,Me,Ie*ge,Ie/Y.locationSize*ve*ge,Pe)}}else if(G!==void 0){let Me=G[te];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(Y.location,Me);break;case 3:i.vertexAttrib3fv(Y.location,Me);break;case 4:i.vertexAttrib4fv(Y.location,Me);break;default:i.vertexAttrib1fv(Y.location,Me)}}}}_()}function E(){N();for(let F in n){let O=n[F];for(let U in O){let X=O[U];for(let q in X){let K=X[q];for(let G in K)u(K[G].object),delete K[G];delete X[q]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let U in O){let X=O[U];for(let q in X){let K=X[q];for(let G in K)u(K[G].object),delete K[G];delete X[q]}}delete n[F.id]}function p(F){for(let O in n){let U=n[O];for(let X in U){let q=U[X];if(q[F.id]===void 0)continue;let K=q[F.id];for(let G in K)u(K[G].object),delete K[G];delete q[F.id]}}}function w(F){for(let O in n){let U=n[O],X=F.isInstancedMesh===!0?F.id:0,q=U[X];if(q!==void 0){for(let K in q){let G=q[K];for(let te in G)u(G[te].object),delete G[te];delete q[K]}delete U[X],Object.keys(U).length===0&&delete n[O]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function lx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==fi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==Hn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:v,maxSamples:E,samples:M}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yi,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,A=_*4,v=x.clippingState||null;l.value=v,v=u(g,h,A,d);for(let E=0;E!==A;++E)v[E]=t[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=d+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let A=0,v=d;A!==y;++A,v+=4)a.copy(f[A]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var td=256,hx=3,fx=20,Md=256,Sd=16,dx=3,px=new z,mx=new Fe,cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=px}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(mx));let m=new Pr(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(td,sc(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===bs?this._setSize(e.image.length===0?td:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),n=Math.log2(e)-hx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=xx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function gx(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xx(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _x(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Fa||d===Oa)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new qa(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Fa||d===Oa,y=d===ns||d===bs;if(g||y){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new cc(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new cc(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Fa?h.mapping=ns:d===Oa&&(h.mapping=bs),h}function l(h){let d=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,A=m.count>=65535?Tr:br,v=new A(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let p=y.array;x=y.version;for(let w=0,N=0;w<_;w+=3){let P=p[w+0],F=p[w+1],O=p[w+2];E[N++]=P,E[N++]=F,E[N++]=F,E[N++]=O,E[N++]=O,E[N++]=P}}else{x=m.version;for(let p=0,w=0;p<_;p+=3){let N=p+0,P=p+1,F=p+2;E[w++]=N,E[w++]=P,E[w++]=P,E[w++]=F,E[w++]=F,E[w++]=N}}v.version=x;let M=r.get(g);M&&e.remove(M),r.set(g,v)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Sx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let v=o.attributes.position.count*A,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*f),p=new ca(M,v,E,f);p.type=Hn,p.needsUpdate=!0;let w=A*4;for(let P=0;P<f;P++){let F=m[P],O=x[P],U=_[P],X=v*E*4*P;for(let q=0;q<F.count;q++){let K=q*w;d===!0&&(s.fromBufferAttribute(F,q),M[X+K+0]=s.x,M[X+K+1]=s.y,M[X+K+2]=s.z,M[X+K+3]=0),g===!0&&(s.fromBufferAttribute(O,q),M[X+K+4]=s.x,M[X+K+5]=s.y,M[X+K+6]=s.z,M[X+K+7]=0),y===!0&&(s.fromBufferAttribute(U,q),M[X+K+8]=s.x,M[X+K+9]=s.y,M[X+K+10]=s.z,M[X+K+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new xe(v,E)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function wx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ax={[Tu]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function Ex(i,e,t,n,s,r){let a=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ot;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let f=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new an(u,f),d=new Vs(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,_=null,A=[],v=!1,E=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let w=0;w<A.length;w++){let N=A[w];N.setSize&&N.setSize(M,p)}},this.setEffects=function(M){A=M,v=A.length>0&&A[0].isRenderPass===!0;let p=a.width,w=a.height;A.length>0&&o===null&&(o=new On(p,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new On(p,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&A.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ti(p,w),r===!0&&(c.format=Bi,c.type=Xs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<A.length;P++){let F=A[P];F.setSize&&F.setSize(p,w),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===Oi&&A.length===0)return!1;if(_=p,p!==null){let w=p.width,N=p.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return v===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,m=!0;let p=performance.now(),w=(p-E)/1e3;E=p;let N=a,P=o;for(let F=0;F<A.length;F++){let O=A[F];O.enabled!==!1&&(O.render(M,P,N,w),O.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,f.defines={},It.getTransfer(g)===Gt&&(f.defines.SRGB_TRANSFER="");let F=Ax[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(_),M.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var bd=new Jn,Td=new Ti(1,1),wd=new ga(1),Ad=new ca,Ed=new Yo,Cd=new ma,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function An(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),An(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),An(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),An(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),An(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),An(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(wn(t,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),An(t,n)}}function Ux(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),An(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),An(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),An(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),An(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),An(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),An(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=Gu,i.needsUpdate=!0),i}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(Td):r=bd,t.setTexture2D(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ed,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(wd):r=Cd,t.setTextureCube(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ad,s)}function Yx(i){switch(i){case 5126:return Cx;case 35664:return Rx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Gx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function Jx(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function Kx(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qx(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e_(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t_(i,e){i.uniform1iv(this.addr,e)}function n_(i,e){i.uniform2iv(this.addr,e)}function i_(i,e){i.uniform3iv(this.addr,e)}function s_(i,e){i.uniform4iv(this.addr,e)}function r_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function l_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fc(Td):a=bd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function u_(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ed,r[a])}function h_(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fc(wd):a=Cd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ad,r[a])}function d_(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return $x;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return f_}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function od(i,e){i.seq.push(e),i.map[e.id]=e}function p_(i,e,t){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),a=$u.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(t,c===void 0?new Qu(o,i,e):new eh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new th(o),od(t,f)),t=f}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);p_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m_=37297,g_=0;function x_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cd=new mt;function __(i){It._getMatrix(cd,It.workingColorSpace,i);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case oa:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x_(i.getShaderSource(e),o)}else return r}function v_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[Tu]:"Linear",[wu]:"Reinhard",[Au]:"Cineon",[Eu]:"ACESFilmic",[Ru]:"AgX",[Iu]:"Neutral",[Cu]:"Custom"};function M_(i,e){let t=y_[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new z;function S_(){It.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xa(i){return i!==""}function hd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(A_,E_)}function E_(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(C_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var I_={[Hs]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function P_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[bs]:"ENVMAP_MODE_REFRACTION"};function D_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[bu]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function U_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=P_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D_(t),f=U_(t),h=b_(t),d=T_(r),g=s.createProgram(),y,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(y=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=nh(a),a=hd(a,t),a=fd(a,t),o=nh(o),o=hd(o,t),o=fd(o,t),a=dd(a),o=dd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+y+a,A=x+m+o,v=ld(s,s.VERTEX_SHADER,_),E=ld(s,s.FRAGMENT_SHADER,A);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(E)||"",X=F.trim(),q=O.trim(),K=U.trim(),G=!0,te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let Y=ud(s,v,"vertex"),oe=ud(s,E,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+Y+`
`+oe)}else X!==""?lt("WebGLProgram: Program Info Log:",X):(q===""||K==="")&&(te=!1);te&&(P.diagnostics={runnable:G,programLog:X,vertexShader:{log:q,prefix:y},fragmentShader:{log:K,prefix:m}})}s.deleteShader(v),s.deleteShader(E),p=new Fr(s,g),w=w_(s,g)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,m_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var O_=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(i){return i===Ts||i===Va||i===Ha}function z_(i,e,t,n,s,r){let a=new ua,o=new ih,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,w,N,P,F,O){let U=P.fog,X=F.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=e.get(p.envMap||q,K),te=h[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&lt("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=oe!==void 0?oe.length:0,Ie=0;X.morphAttributes.position!==void 0&&(Ie=1),X.morphAttributes.normal!==void 0&&(Ie=2),X.morphAttributes.color!==void 0&&(Ie=3);let Qe,ne,Ce,ge;if(te){let de=Gi[te];Qe=de.vertexShader,ne=de.fragmentShader}else{Qe=p.vertexShader,ne=p.fragmentShader;let de=o.getVertexShaderStage(p),Ue=o.getFragmentShaderStage(p);o.update(p,de,Ue),Ce=de.id,ge=Ue.id}let Pe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,ce=F.isBatchedMesh===!0,Ze=!!p.map,Je=!!p.matcap,tt=!!G,se=tt&&G.isPMREMTexture===!0,Te=!!p.aoMap,ye=!!p.lightMap,Oe=!!p.bumpMap&&p.wireframe===!1,we=!!p.normalMap,je=!!p.displacementMap,We=!!p.emissiveMap,rt=!!p.metalnessMap,Ke=!!p.roughnessMap,wt=p.anisotropy>0,B=p.clearcoat>0,jt=p.diffuseRoughness>0,pt=p.dispersion>0,Dt=p.retroreflectivity>0,Se=p.iridescence>0,Wt=p.sheen>0,et=p.transmission>0,ot=wt&&!!p.anisotropyMap,C=B&&!!p.clearcoatMap,S=B&&!!p.clearcoatNormalMap,Z=B&&!!p.clearcoatRoughnessMap,ue=jt&&!!p.diffuseRoughnessMap,re=Se&&!!p.iridescenceMap,_e=Se&&!!p.iridescenceThicknessMap,be=Wt&&!!p.sheenColorMap,ee=Wt&&!!p.sheenRoughnessMap,ae=!!p.specularMap,Ae=!!p.specularColorMap,I=!!p.specularIntensityMap,T=et&&!!p.transmissionMap,L=et&&!!p.thicknessMap,W=!!p.gradientMap,H=!!p.alphaMap,ie=p.alphaTest>0,fe=!!p.alphaHash,Be=!!p.extensions,le=Oi;p.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=i.toneMapping);let $e=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,me={shaderID:te,shaderType:p.type,shaderName:p.name,vertexShader:Qe,fragmentShader:ne,defines:p.defines,customVertexShaderID:Ce,customFragmentShaderID:ge,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:ce,batchingColor:ce&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ze,matcap:Je,envMap:tt,envMapMode:tt&&G.mapping,envMapPMREM:se,envMapMaxLod:se?$e.length-1:null,envMapSize:se?$e[0].width:null,aoMap:Te,lightMap:ye,bumpMap:Oe,normalMap:we,displacementMap:je,emissiveMap:We,normalMapObjectSpace:we&&p.normalMapType===Lf,normalMapTangentSpace:we&&p.normalMapType===ic,packedNormalMap:we&&p.normalMapType===ic&&B_(p.normalMap.format),metalnessMap:rt,roughnessMap:Ke,anisotropy:wt,anisotropyMap:ot,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:jt,diffuseRoughnessMap:ue,dispersion:pt,retroreflection:Dt,iridescence:Se,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:Wt,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:ae,specularColorMap:Ae,specularIntensityMap:I,transmission:et,transmissionMap:T,thicknessMap:L,gradientMap:W,opaque:p.transparent===!1&&p.blending===Dr&&p.alphaToCoverage===!1,alphaMap:H,alphaTest:ie,alphaHash:fe,combine:p.combine,mapUv:Ze&&d(p.map.channel),aoMapUv:Te&&d(p.aoMap.channel),lightMapUv:ye&&d(p.lightMap.channel),bumpMapUv:Oe&&d(p.bumpMap.channel),normalMapUv:we&&d(p.normalMap.channel),displacementMapUv:je&&d(p.displacementMap.channel),emissiveMapUv:We&&d(p.emissiveMap.channel),metalnessMapUv:rt&&d(p.metalnessMap.channel),roughnessMapUv:Ke&&d(p.roughnessMap.channel),anisotropyMapUv:ot&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(p.sheenRoughnessMap.channel),specularMapUv:ae&&d(p.specularMap.channel),specularColorMapUv:Ae&&d(p.specularColorMap.channel),specularIntensityMapUv:I&&d(p.specularIntensityMap.channel),transmissionMapUv:T&&d(p.transmissionMap.channel),thicknessMapUv:L&&d(p.thicknessMap.channel),alphaMapUv:H&&d(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(we||wt),vertexNormals:!!X.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Ze||H),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||X.attributes.normal===void 0&&we===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ze&&p.map.isVideoTexture===!0&&It.getTransfer(p.map.colorSpace)===Gt,decodeVideoTextureEmissive:We&&p.emissiveMap.isVideoTexture===!0&&It.getTransfer(p.emissiveMap.colorSpace)===Gt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===Bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Be&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&p.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function y(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)w.push(N),w.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(w,p),x(w,p)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function x(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=h[p.type],N;if(w){let P=Gi[w];N=Jf.clone(P.uniforms)}else N=p.uniforms;return N}function A(p,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new F_(i,w,p,s),c.push(N),u.set(w,N)),N}function v(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function k_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,y,m,x){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:x},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=g,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=m,_.group=x),e++,_}function l(h,d,g,y,m,x,_){_.reversedDepth===!0&&(m=-m);let A=o(h,d,g,y,m,x);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(h,d,g,y,m,x){let _=o(h,d,g,y,m,x);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||G_),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function f(){for(let h=e,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function V_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function H_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X_=0;function q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y_(i){let e=new H_,t=W_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ft,a=new ft;function o(c){let u=0,f=0,h=0,d=0,g=0,y=0,m=0,x=0,_=0,A=0,v=0,E=0,M=0,p=0,w=0,N=0;c.sort(q_);for(let F=0,O=c.length;F<O;F++){let U=c[F],X=U.color,q=U.intensity,K=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=X.r*q,f+=X.g*q,h+=X.b*q;else if(U.isSunLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,oe=t.get(U);oe.shadowIntensity=Y.intensity,oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=oe,n.sunShadowMap[g]=G;let Me=Y.getViewportCount();for(let Ie=0;Ie<Me;Ie++)n.sunShadowMatrix[y+Ie]=Y.getMatrix(Ie),n.sunShadowCascade[y+Ie]=Y._cascadeData[Ie];y+=Me,g++}n.sun[d]=te,d++}else if(U.isDirectionalLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,oe=t.get(U);oe.shadowIntensity=Y.intensity,oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=te,m++}else if(U.isSpotLight){let te=e.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy(X).multiplyScalar(q),te.distance=K,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,n.spot[_]=te;let Y=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,Y.updateMatrices(U),U.castShadow&&N++),n.spotLightMatrix[_]=Y.matrix,U.castShadow){let oe=t.get(U);oe.shadowIntensity=Y.intensity,oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,n.spotShadow[_]=oe,n.spotShadowMap[_]=G,p++}_++}else if(U.isRectAreaLight){let te=e.get(U);te.color.copy(X).multiplyScalar(q),te.halfWidth.set(U.width*.5,0,0),te.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=te,A++}else if(U.isPointLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){let Y=U.shadow,oe=t.get(U);oe.shadowIntensity=Y.intensity,oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,oe.shadowCameraNear=Y.camera.near,oe.shadowCameraFar=Y.camera.far,n.pointShadow[x]=oe,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=U.shadow.matrix,M++}n.point[x]=te,x++}else if(U.isHemisphereLight){let te=e.get(U);te.skyColor.copy(U.color).multiplyScalar(q),te.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[v]=te,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==A||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==p||P.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=A,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,P.sunLength=d,P.directionalLength=m,P.pointLength=x,P.spotLength=_,P.rectAreaLength=A,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=p,P.numSpotMaps=w,n.version=X_++)}function l(c,u){let f=0,h=0,d=0,g=0,y=0,m=0,x=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let v=c[_];if(v.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),h++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function xd(i){let e=new Y_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xd(i),e.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,K_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],j_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_d=new ft,Wa=new z,Ku=new z;function Q_(i,e,t){let n=new ms,s=new xe,r=new xe,a=new Et,o=new sl,l=new rl,c={},u=t.maxTextureSize,f={[Ss]:Bn,[Bn]:Ss,[Tn]:Tn},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:J_,fragmentShader:$_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new an(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let x=this.type;this.render=function(M,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===uf&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=x!==this.type;U&&p.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(q=>q.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,q=M.length;X<q;X++){let K=M[X],G=K.shadow;if(G===void 0){lt("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let te=G.getFrameExtents();s.multiply(te),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Lr){if(K.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new On(s.x,s.y,{format:Ts,type:qn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new Ti(s.x,s.y,Hn),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=Ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln}else K.isPointLight?(G.map=new qa(s.x),G.map.depthTexture=new ga(s.x,si)):(G.map=new On(s.x,s.y),G.map.depthTexture=new Ti(s.x,s.y,si)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=Ui,this.type===Hs?(G.map.depthTexture.compareFunction=Y?ku:zu,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let oe=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,w);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Ie=0;Ie<oe;Ie++){let Qe=G.getCamera(Ie);if(K.isPointLight){let ne=G.camera,Ce=G.matrix,ge=K.distance||ne.far;ge!==ne.far&&(ne.far=ge,ne.updateProjectionMatrix()),Wa.setFromMatrixPosition(K.matrixWorld),ne.position.copy(Wa),Ku.copy(ne.position),Ku.add(K_[Ie]),ne.up.copy(j_[Ie]),ne.lookAt(Ku),ne.updateMatrixWorld(),Ce.makeTranslation(-Wa.x,-Wa.y,-Wa.z),_d.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_d,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(G.map),i.clear());let ne=G.getViewport(Ie);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),O.viewport(a)}n=G.getFrustum(Ie),v(p,w,Qe,K,Me,this.type)}G.isPointLightShadow!==!0&&this.type===Lr&&_(G,w),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,F)};function _(M,p){let w=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new On(s.x,s.y,{format:Ts,type:qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,w,h,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,w,d,y,null)}function A(M,p,w,N){let P=null,F=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)P=F;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=P.uuid,U=p.uuid,X=c[O];X===void 0&&(X={},c[O]=X);let q=X[U];q===void 0&&(q=P.clone(),X[U]=q,p.addEventListener("dispose",E)),P=q}if(P.visible=p.visible,P.wireframe=p.wireframe,N===Lr?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:f[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=w}return P}function v(M,p,w,N,P,F){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Lr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let X=e.update(M),q=M.material;if(Array.isArray(q)){let K=X.groups;for(let G=0,te=K.length;G<te;G++){let Y=K[G],oe=q[Y.materialIndex];if(oe&&oe.visible){let Me=A(M,oe,N,F);M.onBeforeShadow(i,M,p,w,X,Me,Y),i.renderBufferDirect(w,null,X,Me,M,Y),M.onAfterShadow(i,M,p,w,X,Me,Y)}}}else if(q.visible){let K=A(M,q,N,F);M.onBeforeShadow(i,M,p,w,X,K,null),i.renderBufferDirect(w,null,X,K,M,null),M.onAfterShadow(i,M,p,w,X,K,null)}}let U=M.children;for(let X=0,q=U.length;X<q;X++)v(U[X],p,w,N,P,F)}function E(M){M.target.removeEventListener("dispose",E);for(let w in c){let N=c[w],P=M.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function ev(i,e){function t(){let T=!1,L=new Et,W=null,H=new Et(0,0,0,0);return{setMask:function(ie){W!==ie&&!T&&(i.colorMask(ie,ie,ie,ie),W=ie)},setLocked:function(ie){T=ie},setClear:function(ie,fe,Be,le,$e){$e===!0&&(ie*=le,fe*=le,Be*=le),L.set(ie,fe,Be,le),H.equals(L)===!1&&(i.clearColor(ie,fe,Be,le),H.copy(L))},reset:function(){T=!1,W=null,H.set(-1,0,0,0)}}}function n(){let T=!1,L=!1,W=null,H=null,ie=null;return{setReversed:function(fe){if(L!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),L=fe;let le=ie;ie=null,this.setClear(le)}},getReversed:function(){return L},setTest:function(fe){fe?ve(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(fe){W!==fe&&!T&&(i.depthMask(fe),W=fe)},setFunc:function(fe){if(L&&(fe=Hf[fe]),H!==fe){switch(fe){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=fe}},setLocked:function(fe){T=fe},setClear:function(fe){ie!==fe&&(ie=fe,L&&(fe=1-fe),i.clearDepth(fe))},reset:function(){T=!1,W=null,H=null,ie=null,L=!1}}}function s(){let T=!1,L=null,W=null,H=null,ie=null,fe=null,Be=null,le=null,$e=null;return{setTest:function(me){T||(me?ve(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(me){L!==me&&!T&&(i.stencilMask(me),L=me)},setFunc:function(me,de,Ue){(W!==me||H!==de||ie!==Ue)&&(i.stencilFunc(me,de,Ue),W=me,H=de,ie=Ue)},setOp:function(me,de,Ue){(fe!==me||Be!==de||le!==Ue)&&(i.stencilOp(me,de,Ue),fe=me,Be=de,le=Ue)},setLocked:function(me){T=me},setClear:function(me){$e!==me&&(i.clearStencil(me),$e=me)},reset:function(){T=!1,L=null,W=null,H=null,ie=null,fe=null,Be=null,le=null,$e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],y=null,m=!1,x=null,_=null,A=null,v=null,E=null,M=null,p=null,w=new Fe(0,0,0),N=0,P=!1,F=null,O=null,U=null,X=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,te=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=te>=2);let oe=null,Me={},Ie=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ne=new Et().fromArray(Ie),Ce=new Et().fromArray(Qe);function ge(T,L,W,H){let ie=new Uint8Array(4),fe=i.createTexture();i.bindTexture(T,fe),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<W;Be++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(L+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return fe}let Pe={};Pe[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(xr),we(!1),je(_u),ve(i.CULL_FACE),ye(Ws);function ve(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function He(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function ce(T,L){return T===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===L&&h[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),h[i.DRAW_FRAMEBUFFER]=L,h[i.READ_FRAMEBUFFER]=L,!0):h[T]===L?!1:(i.bindFramebuffer(T,L),h[T]=L,!0)}function Ze(T){return T===i.FRAMEBUFFER&&(T=i.DRAW_FRAMEBUFFER),h[T]||null}function Je(T,L){let W=g,H=!1;if(T){W=d.get(L),W===void 0&&(W=[],d.set(L,W));let ie=T.textures;if(W.length!==ie.length||W[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=ie.length;fe<Be;fe++)W[fe]=i.COLOR_ATTACHMENT0+fe;W.length=ie.length,H=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,H=!0);H&&i.drawBuffers(W)}function tt(T){return y!==T?(i.useProgram(T),y=T,!0):!1}let se={[ts]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};se[df]=i.MIN,se[pf]=i.MAX;let Te={[mf]:i.ZERO,[Ua]:i.ONE,[gf]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(T,L,W,H,ie,fe,Be,le,$e,me){if(T===Ws){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),T!==_l){if(T!==x||me!==P){if((_!==ts||E!==ts)&&(i.blendEquation(i.FUNC_ADD),_=ts,E=ts),me)switch(T){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",T);break}else switch(T){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",T);break}A=null,v=null,M=null,p=null,w.set(0,0,0),N=0,x=T,P=me}return}ie=ie||L,fe=fe||W,Be=Be||H,(L!==_||ie!==E)&&(i.blendEquationSeparate(se[L],se[ie]),_=L,E=ie),(W!==A||H!==v||fe!==M||Be!==p)&&(i.blendFuncSeparate(Te[W],Te[H],Te[fe],Te[Be]),A=W,v=H,M=fe,p=Be),(le.equals(w)===!1||$e!==N)&&(i.blendColor(le.r,le.g,le.b,$e),w.copy(le),N=$e),x=T,P=!1}function Oe(T,L){T.side===Tn?He(i.CULL_FACE):ve(i.CULL_FACE);let W=T.side===Bn;L&&(W=!W),we(W),T.blending===Dr&&T.transparent===!1?ye(Ws):ye(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let H=T.stencilWrite;o.setTest(H),H&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),rt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(T){F!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),F=T)}function je(T){T!==lf?(ve(i.CULL_FACE),T!==O&&(T===_u?i.cullFace(i.BACK):T===cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),O=T}function We(T){T!==U&&(G&&i.lineWidth(T),U=T)}function rt(T,L,W){T?(ve(i.POLYGON_OFFSET_FILL),(X!==L||q!==W)&&(X=L,q=W,a.getReversed()&&(L=-L,W=-W),i.polygonOffset(L,W))):He(i.POLYGON_OFFSET_FILL)}function Ke(T){T?ve(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function wt(T){T===void 0&&(T=i.TEXTURE0+K-1),oe!==T&&(i.activeTexture(T),oe=T)}function B(T,L,W){W===void 0&&(oe===null?W=i.TEXTURE0+K-1:W=oe);let H=Me[W];H===void 0&&(H={type:void 0,texture:void 0},Me[W]=H),(H.type!==T||H.texture!==L)&&(oe!==W&&(i.activeTexture(W),oe=W),i.bindTexture(T,L||Pe[T]),H.type=T,H.texture=L)}function jt(){let T=Me[oe];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(T){ut("WebGLState:",T)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(T){ut("WebGLState:",T)}}function Se(){try{i.texSubImage2D(...arguments)}catch(T){ut("WebGLState:",T)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(T){ut("WebGLState:",T)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(T){ut("WebGLState:",T)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(T){ut("WebGLState:",T)}}function C(){try{i.texStorage2D(...arguments)}catch(T){ut("WebGLState:",T)}}function S(){try{i.texStorage3D(...arguments)}catch(T){ut("WebGLState:",T)}}function Z(){try{i.texImage2D(...arguments)}catch(T){ut("WebGLState:",T)}}function ue(){try{i.texImage3D(...arguments)}catch(T){ut("WebGLState:",T)}}function re(T){return f[T]!==void 0?f[T]:i.getParameter(T)}function _e(T,L){f[T]!==L&&(i.pixelStorei(T,L),f[T]=L)}function be(T){ne.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),ne.copy(T))}function ee(T){Ce.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Ce.copy(T))}function ae(T,L){let W=c.get(L);W===void 0&&(W=new WeakMap,c.set(L,W));let H=W.get(T);H===void 0&&(H=i.getUniformBlockIndex(L,T.name),i.uniformBlockBinding(L,H,H),W.set(T,H))}function Ae(T,L,W){let ie=c.get(L).get(T);l[ie]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,W),l[ie]=W)}function I(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,Me={},h={},l={},d=new WeakMap,g=[],y=null,m=!1,x=null,_=null,A=null,v=null,E=null,M=null,p=null,w=new Fe(0,0,0),N=0,P=!1,F=null,O=null,U=null,X=null,q=null,ne.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:He,bindFramebuffer:ce,getBoundFramebuffer:Ze,drawBuffers:Je,useProgram:tt,setBlending:ye,setMaterial:Oe,setFlipSided:we,setCullFace:je,setLineWidth:We,setPolygonOffset:rt,setScissorTest:Ke,activeTexture:wt,bindTexture:B,unbindTexture:jt,compressedTexImage2D:pt,compressedTexImage3D:Dt,texImage2D:Z,texImage3D:ue,pixelStorei:_e,getParameter:re,updateUBOMapping:ae,uniformBlockBinding:Ae,texStorage2D:C,texStorage3D:S,texSubImage2D:Se,texSubImage3D:Wt,compressedTexSubImage2D:et,compressedTexSubImage3D:ot,scissor:be,viewport:ee,reset:I}}function tv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return m?new OffscreenCanvas(C,S):la("canvas")}function _(C,S,Z){let ue=1,re=ot(C);if((re.width>Z||re.height>Z)&&(ue=Z/Math.max(re.width,re.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(ue*re.width),be=Math.floor(ue*re.height);h===void 0&&(h=x(_e,be));let ee=S?x(_e,be):h;return ee.width=_e,ee.height=be,ee.getContext("2d").drawImage(C,0,0,_e,be),lt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+be+")."),ee}else return"data"in C&&lt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function A(C){return C.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,Z,ue,re,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===i.RED&&(Z===i.FLOAT&&(ee=i.R32F),Z===i.HALF_FLOAT&&(ee=i.R16F),Z===i.UNSIGNED_BYTE&&(ee=i.R8),Z===i.UNSIGNED_SHORT&&be&&(ee=be.R16_EXT),Z===i.SHORT&&be&&(ee=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ee=i.R8UI),Z===i.UNSIGNED_SHORT&&(ee=i.R16UI),Z===i.UNSIGNED_INT&&(ee=i.R32UI),Z===i.BYTE&&(ee=i.R8I),Z===i.SHORT&&(ee=i.R16I),Z===i.INT&&(ee=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(ee=i.RG32F),Z===i.HALF_FLOAT&&(ee=i.RG16F),Z===i.UNSIGNED_BYTE&&(ee=i.RG8),Z===i.UNSIGNED_SHORT&&be&&(ee=be.RG16_EXT),Z===i.SHORT&&be&&(ee=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ee=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ee=i.RG16UI),Z===i.UNSIGNED_INT&&(ee=i.RG32UI),Z===i.BYTE&&(ee=i.RG8I),Z===i.SHORT&&(ee=i.RG16I),Z===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),Z===i.UNSIGNED_INT&&(ee=i.RGB32UI),Z===i.BYTE&&(ee=i.RGB8I),Z===i.SHORT&&(ee=i.RGB16I),Z===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ee=i.RGBA32UI),Z===i.BYTE&&(ee=i.RGBA8I),Z===i.SHORT&&(ee=i.RGBA16I),Z===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&be&&(ee=be.RGB16_EXT),Z===i.SHORT&&be&&(ee=be.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let ae=_e?oa:It.getTransfer(re);Z===i.FLOAT&&(ee=i.RGBA32F),Z===i.HALF_FLOAT&&(ee=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ee=ae===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&be&&(ee=be.RGBA16_EXT),Z===i.SHORT&&be&&(ee=be.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(C,S){let Z;return C?S===null||S===si||S===Xs?Z=i.DEPTH24_STENCIL8:S===Hn?Z=i.DEPTH32F_STENCIL8:S===Ur&&(Z=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===Xs?Z=i.DEPTH_COMPONENT24:S===Hn?Z=i.DEPTH_COMPONENT32F:S===Ur&&(Z=i.DEPTH_COMPONENT16),Z}function w(C,S){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function N(C){let S=new WeakRef(C);n.get(C).__ref=S,g.add(S),y.register(C,S,S)}function P(C){let S=n.get(C).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function F(C){U(C.target)}function O(C){X(C.target)}function U(C){C.removeEventListener("dispose",F),P(C),K(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function X(C){C.removeEventListener("dispose",O),P(C),te(C)}function q(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?X(S):U(S))}g.clear(),f.clear()}function K(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Z=C.source,ue=d.get(Z);if(ue){let re=ue[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&G(C),Object.keys(ue).length===0&&d.delete(Z)}n.remove(C)}function G(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Z=C.source,ue=d.get(Z);delete ue[S.__cacheKey],a.memory.textures--}function te(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&U(Z),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let _e=0;_e<S.__webglFramebuffer[re].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[re][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[re]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)i.deleteFramebuffer(S.__webglFramebuffer[re]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let re=0;re<S.__webglColorRenderbuffer.length;re++)S.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[re]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=C.textures;for(let re=0,_e=ue.length;re<_e;re++){let be=n.get(ue[re]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ue[re])}n.remove(C)}let Y=0;function oe(){Y=0}function Me(){return Y}function Ie(C){Y=C}function Qe(){let C=Y;return C>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function ne(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Ce(C,S){let Z=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let ue=C.image;if(ue===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Z,C,S);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function ge(C,S){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){ye(Z,C,S);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function Pe(C,S){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){ye(Z,C,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function ve(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Oe(Z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let He={[_r]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},ce={[ln]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[Lu]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[If]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Ze={[Nf]:i.NEVER,[Gu]:i.ALWAYS,[Uf]:i.LESS,[zu]:i.LEQUAL,[Ff]:i.EQUAL,[ku]:i.GEQUAL,[Of]:i.GREATER,[Bf]:i.NOTEQUAL};function Je(C,S){let Z=S.magFilter,ue=S.minFilter;if(S.type===Hn&&S.format!==Ui&&S.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((Z!==ln||ue!==ln&&ue!==vl)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=ln,ue=ue!==ln&&ue!==Fn&&S.mipmaps.length>0?vl:ln),i.texParameteri(C,i.TEXTURE_WRAP_S,He[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,He[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,He[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ce[Z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ce[ue]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ze[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Lu&&S.minFilter!==is||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F),N(S));let ue=S.source,re=d.get(ue);re===void 0&&(re={},d.set(ue,re));let _e=ne(S);if(_e!==C.__cacheKey){re[_e]===void 0&&(re[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),re[_e].usedTimes++;let be=re[C.__cacheKey];be!==void 0&&(re[C.__cacheKey].usedTimes--,be.usedTimes===0&&G(S)),C.__cacheKey=_e,C.__webglTexture=re[_e].texture}return Z}function se(C,S,Z){return Math.floor(Math.floor(C/Z)/S)}function Te(C,S,Z,ue){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,ue,S.data);else{_e.sort((I,T)=>I.start-T.start);let be=0;for(let I=1;I<_e.length;I++){let T=_e[be],L=_e[I],W=T.start+T.count,H=se(L.start,S.width,4),ie=se(T.start,S.width,4);L.start<=W+1&&H===ie&&se(L.start+L.count-1,S.width,4)===H?T.count=Math.max(T.count,L.start+L.count-T.start):(++be,_e[be]=L)}_e.length=be+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let I=0,T=_e.length;I<T;I++){let L=_e[I],W=Math.floor(L.start/4),H=Math.ceil(L.count/4),ie=W%S.width,fe=Math.floor(W/S.width),Be=H,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,ie,fe,Be,le,Z,ue,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function ye(C,S,Z){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let re=tt(C,S),_e=S.source;t.bindTexture(ue,C.__webglTexture,i.TEXTURE0+Z);let be=n.get(_e);if(_e.version!==be.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let le=It.getPrimaries(It.workingColorSpace),$e=S.colorSpace===ss?null:It.getPrimaries(S.colorSpace),me=S.colorSpace===ss||le===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=_(S.image,!1,s.maxTextureSize);ae=et(S,ae);let Ae=r.convert(S.format,S.colorSpace),I=r.convert(S.type),T=M(S.internalFormat,Ae,I,S.normalized,S.colorSpace,S.isVideoTexture);Je(ue,S);let L,W=S.mipmaps,H=S.isVideoTexture!==!0,ie=be.__version===void 0||re===!0,fe=_e.dataReady,Be=w(S,ae);if(S.isDepthTexture)T=p(S.format===Bi,S.type),ie&&(H?t.texStorage2D(i.TEXTURE_2D,1,T,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,T,ae.width,ae.height,0,Ae,I,null));else if(S.isDataTexture)if(W.length>0){H&&ie&&t.texStorage2D(i.TEXTURE_2D,Be,T,W[0].width,W[0].height);for(let le=0,$e=W.length;le<$e;le++)L=W[le],H?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,L.width,L.height,Ae,I,L.data):t.texImage2D(i.TEXTURE_2D,le,T,L.width,L.height,0,Ae,I,L.data);S.generateMipmaps=!1}else H?(ie&&t.texStorage2D(i.TEXTURE_2D,Be,T,ae.width,ae.height),fe&&Te(S,ae,Ae,I)):t.texImage2D(i.TEXTURE_2D,0,T,ae.width,ae.height,0,Ae,I,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,T,W[0].width,W[0].height,ae.depth);for(let le=0,$e=W.length;le<$e;le++)if(L=W[le],S.format!==fi)if(Ae!==null)if(H){if(fe)if(S.layerUpdates.size>0){let me=Ju(L.width,L.height,S.format,S.type);for(let de of S.layerUpdates){let Ue=L.data.subarray(de*me/L.data.BYTES_PER_ELEMENT,(de+1)*me/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,de,L.width,L.height,1,Ae,Ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,L.width,L.height,ae.depth,Ae,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,T,L.width,L.height,ae.depth,0,L.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,L.width,L.height,ae.depth,Ae,I,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,T,L.width,L.height,ae.depth,0,Ae,I,L.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{H&&ie&&t.texStorage2D(i.TEXTURE_2D,Be,T,W[0].width,W[0].height);for(let le=0,$e=W.length;le<$e;le++)L=W[le],S.format!==fi?Ae!==null?H?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,L.width,L.height,Ae,L.data):t.compressedTexImage2D(i.TEXTURE_2D,le,T,L.width,L.height,0,L.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,L.width,L.height,Ae,I,L.data):t.texImage2D(i.TEXTURE_2D,le,T,L.width,L.height,0,Ae,I,L.data)}else if(S.isDataArrayTexture)if(H){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,T,ae.width,ae.height,ae.depth),fe)if(S.layerUpdates.size>0){let le=Ju(ae.width,ae.height,S.format,S.type);for(let $e of S.layerUpdates){let me=ae.data.subarray($e*le/ae.data.BYTES_PER_ELEMENT,($e+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ae.width,ae.height,1,Ae,I,me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,I,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,T,ae.width,ae.height,ae.depth,0,Ae,I,ae.data);else if(S.isData3DTexture)H?(ie&&t.texStorage3D(i.TEXTURE_3D,Be,T,ae.width,ae.height,ae.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,I,ae.data)):t.texImage3D(i.TEXTURE_3D,0,T,ae.width,ae.height,ae.depth,0,Ae,I,ae.data);else if(S.isFramebufferTexture){if(ie)if(H)t.texStorage2D(i.TEXTURE_2D,Be,T,ae.width,ae.height);else{let le=ae.width,$e=ae.height;for(let me=0;me<Be;me++)t.texImage2D(i.TEXTURE_2D,me,T,le,$e,0,Ae,I,null),le>>=1,$e>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==le){le.appendChild(ae),f.add(S),le.onpaint=Ue=>{let _t=Ue.changedElements;for(let Nt of f)_t.includes(Nt.image)&&(Nt.needsUpdate=!0)},le.requestPaint();return}let $e;try{$e=le.getElementImageDefaultSize(ae)}catch(Ue){if(Ue.name!=="InvalidStateError")throw Ue;le.requestPaint();return}let me=Math.ceil($e.width),de=Math.ceil($e.height);if(me===0||de===0)return;(ie||C.__width!==me||C.__height!==de)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,me,de,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=me,C.__height=de),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:me,height:de}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(W.length>0){if(H&&ie){let le=ot(W[0]);t.texStorage2D(i.TEXTURE_2D,Be,T,le.width,le.height)}for(let le=0,$e=W.length;le<$e;le++)L=W[le],H?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ae,I,L):t.texImage2D(i.TEXTURE_2D,le,T,Ae,I,L);S.generateMipmaps=!1}else if(H){if(ie){let le=ot(ae);t.texStorage2D(i.TEXTURE_2D,Be,T,le.width,le.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,I,ae)}else t.texImage2D(i.TEXTURE_2D,0,T,Ae,I,ae);A(S)&&S.mipmapsAutoUpdate===!0&&v(ue),be.__version=_e.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Oe(C,S,Z){if(S.image.length!==6)return;let ue=tt(C,S),re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let _e=n.get(re);if(re.version!==_e.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);let be=It.getPrimaries(It.workingColorSpace),ee=S.colorSpace===ss?null:It.getPrimaries(S.colorSpace),ae=S.colorSpace===ss||be===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,T=[];for(let de=0;de<6;de++)!Ae&&!I?T[de]=_(S.image[de],!0,s.maxCubemapSize):T[de]=I?S.image[de].image:S.image[de],T[de]=et(S,T[de]);let L=T[0],W=r.convert(S.format,S.colorSpace),H=r.convert(S.type),ie=M(S.internalFormat,W,H,S.normalized,S.colorSpace),fe=S.isVideoTexture!==!0,Be=_e.__version===void 0||ue===!0,le=re.dataReady,$e=w(S,L);Je(i.TEXTURE_CUBE_MAP,S);let me;if(S.isDepthTexture){if(ie=p(S.format===Bi,S.type),Be)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,L.width,L.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ie,L.width,L.height,0,W,H,null)}else if(Ae){fe&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ie,L.width,L.height);for(let de=0;de<6;de++){me=T[de].mipmaps;for(let Ue=0;Ue<me.length;Ue++){let _t=me[Ue];S.format!==fi?W!==null?fe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,0,0,_t.width,_t.height,W,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,ie,_t.width,_t.height,0,_t.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,0,0,_t.width,_t.height,W,H,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue,ie,_t.width,_t.height,0,W,H,_t.data)}}}else{if(me=S.mipmaps,fe&&Be){me.length>0&&$e++;let de=ot(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ie,de.width,de.height)}for(let de=0;de<6;de++)if(I){fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,T[de].width,T[de].height,W,H,T[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ie,T[de].width,T[de].height,0,W,H,T[de].data);for(let Ue=0;Ue<me.length;Ue++){let Nt=me[Ue].image[de].image;fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,0,0,Nt.width,Nt.height,W,H,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,ie,Nt.width,Nt.height,0,W,H,Nt.data)}}else{fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,W,H,T[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ie,W,H,T[de]);for(let Ue=0;Ue<me.length;Ue++){let _t=me[Ue];fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,0,0,W,H,_t.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue+1,ie,W,H,_t.image[de])}}}A(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_e.__version=re.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function we(C,S,Z,ue,re,_e){let be=r.convert(Z.format,Z.colorSpace),ee=r.convert(Z.type),ae=M(Z.internalFormat,be,ee,Z.normalized,Z.colorSpace),Ae=n.get(S),I=n.get(Z);if(I.__renderTarget=S,!Ae.__hasExternalTextures){let T=Math.max(1,S.width>>_e),L=Math.max(1,S.height>>_e);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,ae,T,L,S.depth,0,be,ee,null):t.texImage2D(re,_e,ae,T,L,0,be,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,re,I.__webglTexture,0,Dt(S)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,re,I.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(C,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ue=S.depthTexture,re=ue&&ue.isDepthTexture?ue.type:null,_e=p(S.stencilBuffer,re),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),_e,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{let ue=S.textures;for(let re=0;re<ue.length;re++){let _e=ue[re],be=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),ae=M(_e.internalFormat,be,ee,_e.normalized,_e.colorSpace);Se(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(S),ae,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(C,S,Z){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(S.depthTexture);re.__renderTarget=S;let _e=ue?S.depthTexture.image[0]:S.depthTexture.image;(!re.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),ue?ve(S.depthTexture,0):Ce(S.depthTexture,0);let be=re.__webglTexture,ee=Dt(S),ae=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ae=S.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ui)Se(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,be,0);else if(S.depthTexture.format===Bi)Se(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ae,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ae,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(C){let S=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ue=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",re)};ue.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ue}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)We(S.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],C,0):We(S.__webglFramebuffer,C,0);else if(Z){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),je(S.__webglDepthbuffer[ue],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),je(S.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,S,Z){let ue=n.get(C);S!==void 0&&we(ue.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&rt(C)}function wt(C){let S=C.texture,Z=n.get(C),ue=n.get(S);C.addEventListener("dispose",O),N(C);let re=C.textures,_e=C.isWebGLCubeRenderTarget===!0,be=re.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),_e){Z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){Z.__webglFramebuffer[ee]=[];for(let ae=0;ae<S.mipmaps.length;ae++)Z.__webglFramebuffer[ee][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)Z.__webglFramebuffer[ee]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(be)for(let ee=0,ae=re.length;ee<ae;ee++){let Ae=n.get(re[ee]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let ae=re[ee];Z.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ee]);let Ae=r.convert(ae.format,ae.colorSpace),I=r.convert(ae.type),T=M(ae.internalFormat,Ae,I,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),L=Dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,T,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),je(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Je(i.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)we(Z.__webglFramebuffer[ee][ae],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ae);else we(Z.__webglFramebuffer[ee],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ee=0,ae=re.length;ee<ae;ee++){let Ae=re[ee],I=n.get(Ae),T=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(T=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(T,I.__webglTexture),Je(T,Ae),we(Z.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+ee,T,0),A(Ae)&&v(T)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ue.__webglTexture),Je(ee,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)we(Z.__webglFramebuffer[ae],C,S,i.COLOR_ATTACHMENT0,ee,ae);else we(Z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ee,0);A(S)?v(ee):S.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&rt(C)}function B(C){let S=C.textures;for(let Z=0,ue=S.length;Z<ue;Z++){let re=S[Z];if(A(re)&&re.mipmapsAutoUpdate===!0){let _e=E(C),be=n.get(re).__webglTexture;t.bindTexture(_e,be),v(_e),t.unbindTexture()}}}let jt=[];function pt(C){if(C.samples>0){if(Se(C)===!1){let S=C.textures,Z=C.width,ue=C.height,re=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),ee=S.length>1;if(ee)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ae]);let I=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,re,i.NEAREST),l===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&jt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ae]);let I=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function et(C,S){let Z=C.colorSpace,ue=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==aa&&Z!==ss&&(It.getTransfer(Z)===Gt?(ue!==fi||re!==Ln)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",Z)),S}function ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=oe,this.getTextureUnits=Me,this.setTextureUnits=Ie,this.setTexture2D=Ce,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=Ke,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Se,this.dispose=q}function nv(i,e){function t(n,s=ss){let r,a=It.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===fi)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ba||n===za||n===ka||n===Ga)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Cl||n===Rl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Va||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Ha||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new rh,x={},_=t.getContextAttributes(),A=null,v=null,E=[],M=[],p=new xe,w=null,N=null,P=new Gn;P.viewport=new Et;let F=new Gn;F.viewport=new Et;let O=[P,F],U=new xl,X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new Sr,E[ne]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new Sr,E[ne]=Ce),Ce.getGripSpace()},this.getHand=function(ne){let Ce=E[ne];return Ce===void 0&&(Ce=new Sr,E[ne]=Ce),Ce.getHandSpace()};function K(ne){let Ce=M.indexOf(ne.inputSource);if(Ce===-1)return;let ge=E[Ce];ge!==void 0&&(ge.update(ne.inputSource,ne.frame,c||a),ge.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",te);for(let ne=0;ne<E.length;ne++){let Ce=M[ne];Ce!==null&&(M[ne]=null,E[ne].disconnect(Ce))}X=null,q=null,m.reset();for(let ne in x)delete x[ne];if(e.setRenderTarget(A),d=null,h=null,f=null,s=null,v=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),N!==null){let ne=N.camera;ne.fov=N.fov,ne.zoom=N.zoom,ne.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",G),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?Bi:Ui,Pe=_.stencil?Xs:si);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new On(h.textureWidth,h.textureHeight,{format:fi,type:Ln,depthTexture:new Ti(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new On(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ne){for(let Ce=0;Ce<ne.removed.length;Ce++){let ge=ne.removed[Ce],Pe=M.indexOf(ge);Pe>=0&&(M[Pe]=null,E[Pe].disconnect(ge))}for(let Ce=0;Ce<ne.added.length;Ce++){let ge=ne.added[Ce],Pe=M.indexOf(ge);if(Pe===-1){for(let He=0;He<E.length;He++)if(He>=M.length){M.push(ge),Pe=He;break}else if(M[He]===null){M[He]=ge,Pe=He;break}if(Pe===-1)break}let ve=E[Pe];ve&&ve.connect(ge)}}function Y(ne,Ce){Ce===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ce.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ce=ne.near,ge=ne.far;m.texture!==null&&(m.depthNear>0&&(Ce=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),U.near=F.near=P.near=Ce,U.far=F.far=P.far=ge,(X!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,q=U.far),U.layers.mask=ne.layers.mask|6,P.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Pe=ne.parent,ve=U.cameras;Y(U,Pe);for(let He=0;He<ve.length;He++)Y(ve[He],Pe);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&ne.isPerspectiveCamera&&(N={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,U,Pe)};function oe(ne,Ce,ge){ge===null?ne.matrix.copy(Ce.matrixWorld):(ne.matrix.copy(ge.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ce.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ce.projectionMatrix),ne.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Wo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ne){return x[ne]};let Me=null;function Ie(ne,Ce){if(u=Ce.getViewerPose(c||a),g=Ce,u!==null){let ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Pe=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Pe=!0);for(let Ze=0;Ze<ge.length;Ze++){let Je=ge[Ze],tt=null;if(d!==null)tt=d.getViewport(Je);else{let Te=f.getViewSubImage(h,Je);tt=Te.viewport,Ze===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let se=O[Ze];se===void 0&&(se=new Gn,se.layers.enable(Ze),se.viewport=new Et,O[Ze]=se),se.matrix.fromArray(Je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(tt.x,tt.y,tt.width,tt.height),Ze===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pe===!0&&U.cameras.push(se)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ze=f.getDepthInformation(ge[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ze=0;Ze<ge.length;Ze++){let Je=ge[Ze].camera;if(Je){let tt=x[Je];tt||(tt=new xa,x[Je]=tt);let se=f.getCameraImage(Je);tt.sourceTexture=se}}}}for(let ge=0;ge<E.length;ge++){let Pe=M[ge],ve=E[ge];Pe!==null&&ve!==void 0&&ve.update(Pe,Ce,c||a)}Me&&Me(ne,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),g=null}let Qe=new vd;Qe.setAnimationLoop(Ie),this.setAnimationLoop=function(ne){Me=ne},this.dispose=function(){}}},rv=new ft,Rd=new mt;Rd.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,qu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,A,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,_,A):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Bn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Bn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=e.get(x),A=_.envMap,v=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,A){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=A*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Bn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let _=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,e,t,n){let s={},r={};function a(_,A){let v=A.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,A){let v=s[_.id];v===void 0&&(g(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let A=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,p=v.length;M<p;M++){let w=v[M];if(Array.isArray(w))for(let N=0,P=w.length;N<P;N++)u(w[N],M,N,E);else u(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,A,v,E){if(h(_,A,v,E)===!0){let M=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let N=0;N<p.length;N++){let P=p[N],F=y(P,!0);f(P,_.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,A,v){typeof _=="number"||typeof _=="boolean"?A[v]=_:_.isMatrix3?(A[v]=_.elements[0],A[v+1]=_.elements[1],A[v+2]=_.elements[2],A[v+3]=0,A[v+4]=_.elements[3],A[v+5]=_.elements[4],A[v+6]=_.elements[5],A[v+7]=0,A[v+8]=_.elements[6],A[v+9]=_.elements[7],A[v+10]=_.elements[8],A[v+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-v),v):_.toArray(A,v)}function h(_,A,v,E){let M=_.value,p=A+"_"+v;if(Array.isArray(M)){E[p]===void 0&&(E[p]=[]);let w=E[p],N=!1;for(let P=0;P<M.length;P++)d(M[P],w,P)===!0&&(N=!0);return N}return d(M,E,p)}function d(_,A,v){if(A[v]===void 0)return typeof _=="number"||typeof _=="boolean"?A[v]=_:ArrayBuffer.isView(_)?A[v]=_.slice():A[v]=_.clone(),!0;{let E=A[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let A=_.uniforms,v=0,E=16;for(let p=0,w=A.length;p<w;p++){let N=Array.isArray(A[p])?A[p]:[A[p]];for(let P=0,F=N.length;P<F;P++){let O=N[P],U=Array.isArray(O.value)?O.value:[O.value],X=Array.isArray(A[p])||Array.isArray(O.value),q=v;for(let G=0,te=U.length;G<te;G++){let Y=U[G],oe=y(Y,X),Me=v%E,Ie=Me%oe.boundary,Qe=Me+Ie;v+=Ie,Qe!==0&&E-Qe<oe.storage&&(v+=E-Qe),G===0&&(q=v),v+=oe.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((v-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function y(_,A){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let A=_.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function cv(){return ki===null&&(ki=new ps(lv,16,16,Ts,qn),ki.name="DFG_LUT",ki.minFilter=Fn,ki.magFilter=Fn,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var uc=class{constructor(e={}){let{canvas:t=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([Al,wl,Tl]),x=new Set([Ln,si,Ur,Xs,Ml,Sl]),_=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,p=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,O=null,U=null,X=null,q=null;this._outputColorSpace=ti;let K=0,G=0,te=null,Y=-1,oe=null,Me=new Et,Ie=new Et,Qe=null,ne=new Fe(0),Ce=0,ge=t.width,Pe=t.height,ve=1,He=null,ce=null,Ze=new Et(0,0,ge,Pe),Je=new Et(0,0,ge,Pe),tt=!1,se=new ms,Te=new Zo,ye=!1,Oe=!1,we=new ft,je=new z,We=new Et,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function wt(){return te===null?ve:1}let B=n;function jt(b,k){return t.getContext(b,k)}let pt,Dt,Se,Wt,et,ot,C,S,Z,ue,re,_e,be,ee,ae,Ae,I,T,L,W,H,ie,fe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){let k="webgl2";if(B=jt(k,b),B===null)throw jt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(b){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ut("WebGLRenderer: "+b.message),b}function Be(){pt=new yx(B),pt.init(),H=new nv(B,pt),Dt=new cx(B,pt,e,H),Se=new ev(B,pt),Dt.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),U=B.createFramebuffer(),X=B.createFramebuffer(),q=B.createFramebuffer(),Wt=new bx(B),et=new k_,ot=new tv(B,pt,Se,et,Dt,H,Wt),C=new vx(P),S=new Sm(B),ie=new ox(B,S),Z=new Mx(B,S,Wt,ie),ue=new wx(B,Z,S,ie,Wt),T=new Tx(B,Dt,ot),ae=new ux(et),re=new z_(P,C,pt,Dt,ie,ae),_e=new av(P,et),be=new V_,ee=new Z_(pt),I=new ax(P,C,Se,ue,g,l),Ae=new Q_(P,ue,Dt),fe=new ov(B,Wt,Dt,Se),L=new lx(B,pt,Wt),W=new Sx(B,pt,Wt),Wt.programs=re.programs,P.capabilities=Dt,P.extensions=pt,P.properties=et,P.renderLists=be,P.shadowMap=Ae,P.state=Se,P.info=Wt}y!==Ln&&(N=new Ex(y,t.width,t.height,o,s,r));let le=new ah(P,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b===void 0||b===ve||(ve=b,this.setSize(ge,Pe,!1))},this.getSize=function(b){return b.set(ge,Pe)},this.setSize=function(b,k,Q=!0){if(le.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,Pe=k,t.width=Math.floor(b*ve),t.height=Math.floor(k*ve),Q===!0&&(t.style.width=b+"px",t.style.height=k+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ge*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(b,k,Q){ge=b,Pe=k,ve=Q,t.width=Math.floor(b*Q),t.height=Math.floor(k*Q),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(y===Ln){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Me)},this.getViewport=function(b){return b.copy(Ze)},this.setViewport=function(b,k,Q,J){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,k,Q,J),Se.viewport(Me.copy(Ze).multiplyScalar(wt()).round())},this.getScissor=function(b){return b.copy(Je)},this.setScissor=function(b,k,Q,J){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,k,Q,J),Se.scissor(Ie.copy(Je).multiplyScalar(wt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){Se.setScissorTest(tt=b)},this.setOpaqueSort=function(b){He=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Q=!0){let J=0;if(b){let $=!1;if(te!==null){let Re=te.texture.format;$=m.has(Re)}if($){let Re=te.texture.type,ke=x.has(Re),Ee=I.getClearColor(),De=I.getClearAlpha(),nt=Ee.r,Ge=Ee.g,ct=Ee.b;ke?(_[0]=nt,_[1]=Ge,_[2]=ct,_[3]=De,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=nt,A[1]=Ge,A[2]=ct,A[3]=De,B.clearBufferiv(B.COLOR,0,A))}else J|=B.COLOR_BUFFER_BIT}k&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),N!==null&&N.dispose(),I.dispose(),be.dispose(),ee.dispose(),ot.dispose(),et.dispose(),C.dispose(),ue.dispose(),Z.dispose(),ie.dispose(),fe.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",D),le.removeEventListener("sessionend",$s),qt.stop()};function $e(b){b.preventDefault(),Hu("WebGLRenderer: Context Lost."),F=!0}function me(){Hu("WebGLRenderer: Context Restored."),F=!1;let b=Wt.autoReset,k=Ae.enabled,Q=Ae.autoUpdate,J=Ae.needsUpdate,$=Ae.type;Be(),Wt.autoReset=b,Ae.enabled=k,Ae.autoUpdate=Q,Ae.needsUpdate=J,Ae.type=$}function de(b){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ue(b){let k=b.target;k.removeEventListener("dispose",Ue),_t(k)}function _t(b){Nt(b),et.remove(b)}function Nt(b){let k=et.get(b).programs;k!==void 0&&(k.forEach(function(Q){re.releaseProgram(Q)}),(b.isShaderMaterial||b.isNodeMaterial)&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Q,J,$,Re){k===null&&(k=rt);let ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=Vr(b,k,Q,J,$);Se.setMaterial(J,ke);let De=Q.index,nt=1;if(J.wireframe===!0){if(De=Z.getWireframeAttribute(Q),De===void 0)return;nt=2}let Ge=Q.drawRange,ct=Q.attributes.position,Ve=Ge.start*nt,at=(Ge.start+Ge.count)*nt;Re!==null&&(Ve=Math.max(Ve,Re.start*nt),at=Math.min(at,(Re.start+Re.count)*nt)),De!==null?(Ve=Math.max(Ve,0),at=Math.min(at,De.count)):ct!=null&&(Ve=Math.max(Ve,0),at=Math.min(at,ct.count));let nn=at-Ve;if(nn<0||nn===1/0)return;ie.setup($,J,Ee,Q,De);let Ht,zt=L;if(De!==null&&(Ht=S.get(De),zt=W,zt.setIndex(Ht)),$.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*wt()),zt.setMode(B.LINES)):zt.setMode(B.TRIANGLES);else if($.isLine){let vt=J.linewidth;vt===void 0&&(vt=1),Se.setLineWidth(vt*wt()),$.isLineSegments?zt.setMode(B.LINES):$.isLineLoop?zt.setMode(B.LINE_LOOP):zt.setMode(B.LINE_STRIP)}else $.isPoints?zt.setMode(B.POINTS):$.isSprite&&zt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))zt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let vt=$._multiDrawStarts,Ye=$._multiDrawCounts,Rn=$._multiDrawCount,Rt=De?S.get(De).bytesPerElement:1,pn=et.get(J).currentProgram.getUniforms();for(let Ft=0;Ft<Rn;Ft++)pn.setValue(B,"_gl_DrawID",Ft),zt.render(vt[Ft]/Rt,Ye[Ft])}else if($.isInstancedMesh)zt.renderInstances(Ve,nn,$.count);else if(Q.isInstancedBufferGeometry){let vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ye=Math.min(Q.instanceCount,vt);zt.renderInstances(Ve,nn,Ye)}else zt.render(Ve,nn)};function as(b,k,Q,J){O!==null&&b.isNodeMaterial&&O.setObject(J,b),ye===!0&&ae.setState(b,Q,!1),b.transparent===!0&&b.side===Tn&&b.forceSinglePass===!1?(b.side=Bn,b.needsUpdate=!0,ls(b,k,J),b.side=Ss,b.needsUpdate=!0,ls(b,k,J),b.side=Tn):ls(b,k,J)}this.compile=function(b,k,Q=null){Q===null&&(Q=b),O!==null&&O.renderStart(b,k,Q),M=ee.get(Q),M.init(k),w.push(M),Q.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),b!==Q&&b.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Oe=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Oe),ye===!0&&ae.setGlobalState(this.clippingPlanes,k),O!==null&&Ae.render(M.state.shadowsArray,Q,k);let J=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Re=$.material;if(Re)if(Array.isArray(Re))for(let ke=0;ke<Re.length;ke++){let Ee=Re[ke];as(Ee,Q,k,$),J.add(Ee)}else as(Re,Q,k,$),J.add(Re)}),M=w.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(b,k,Q=null){let J=this.compile(b,k,Q);return new Promise($=>{function Re(){if(J.forEach(function(ke){let De=et.get(ke).currentProgram;(De===void 0||De.isReady())&&J.delete(ke)}),J.size===0){$(b);return}setTimeout(Re,10)}pt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Kn=null;function mi(b){Kn&&Kn(b)}function D(){qt.stop()}function $s(){qt.start()}let qt=new vd;qt.setAnimationLoop(mi),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){Kn=b,le.setAnimationLoop(b),b===null?qt.stop():qt.start()},le.addEventListener("sessionstart",D),le.addEventListener("sessionend",$s),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(b,k);let Q=le.enabled===!0&&le.isPresenting===!0,J=N!==null&&(te===null||Q)&&N.begin(P,te);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,k,te),M=ee.get(b,w.length),M.init(k),M.state.textureUnits=ot.getTextureUnits(),w.push(M),we.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Te.setFromArrayCamera(k):se.setFromProjectionMatrix(we,ci,k.reversedDepth),Oe=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Oe),E=be.get(b,p.length),E.init(),p.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let ke=P.xr.getDepthSensingMesh();ke!==null&&yn(ke,k,-1/0,P.sortObjects)}yn(b,k,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(He,ce),Ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ke&&I.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ae.beginShadows();let $=M.state.shadowsArray;if(Ae.render($,b,k),ye===!0&&ae.endShadows(),(J&&N.hasRenderPass())===!1){let ke=E.opaque,Ee=E.transmissive;if(M.setupLights(),k.isArrayCamera){let De=k.cameras;if(Ee.length>0)for(let nt=0,Ge=De.length;nt<Ge;nt++){let ct=De[nt];Es(ke,Ee,b,ct)}Ke&&I.render(b);for(let nt=0,Ge=De.length;nt<Ge;nt++){let ct=De[nt];As(E,b,ct,ct.viewport)}}else Ee.length>0&&Es(ke,Ee,b,k),Ke&&I.render(b),As(E,b,k)}te!==null&&G===0&&(ot.updateMultisampleRenderTarget(te),ot.updateRenderTargetMipmap(te)),J&&N.end(P),b.isScene===!0&&b.onAfterRender(P,b,k),ie.resetDefaultState(),Y=-1,oe=null,w.pop(),w.length>0?(M=w[w.length-1],ot.setTextureUnits(M.state.textureUnits),ye===!0&&ae.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,O!==null&&O.renderEnd()};function yn(b,k,Q,J){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let ke=k.isArrayCamera?Te:se;if(!b.frustumCulled||b.intersectsFrustum(ke)){J&&We.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let Ee=ue.update(b),De=b.material;De.visible&&E.push(b,Ee,De,Q,We.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=k.isArrayCamera?Te:se;if(!b.frustumCulled||b.intersectsFrustum(ke)){let Ee=ue.update(b),De=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),We.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(De)){let nt=Ee.groups;for(let Ge=0,ct=nt.length;Ge<ct;Ge++){let Ve=nt[Ge],at=De[Ve.materialIndex];at&&at.visible&&E.push(b,Ee,at,Q,We.z,Ve,k)}}else De.visible&&E.push(b,Ee,De,Q,We.z,null,k)}}}let Re=b.children;for(let ke=0,Ee=Re.length;ke<Ee;ke++)yn(Re[ke],k,Q,J)}function As(b,k,Q,J){let{opaque:$,transmissive:Re,transparent:ke}=b;M.setupLightsView(Q),ye===!0&&ae.setGlobalState(P.clippingPlanes,Q),J&&Se.viewport(Me.copy(J)),$.length>0&&os($,k,Q),Re.length>0&&os(Re,k,Q),ke.length>0&&os(ke,k,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Es(b,k,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ve=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new On(1,1,{generateMipmaps:!0,type:Ve?qn:Ln,minFilter:is,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Re=M.state.transmissionRenderTarget[J.id],ke=J.viewport||Me;Re.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);let Ee=P.getRenderTarget(),De=P.getActiveCubeFace(),nt=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(ne),Ce=P.getClearAlpha(),Ce<1&&P.setClearColor(16777215,.5),P.clear(),Ke&&I.render(Q);let Ge=P.toneMapping;P.toneMapping=Oi;let ct=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),ye===!0&&ae.setGlobalState(P.clippingPlanes,J),os(b,Q,J),ot.updateMultisampleRenderTarget(Re),ot.updateRenderTargetMipmap(Re),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let at=0,nn=k.length;at<nn;at++){let Ht=k[at],{object:zt,geometry:vt,material:Ye,group:Rn}=Ht;if(Ye.side===Tn&&zt.layers.test(J.layers)){let Rt=Ye.side;Ye.side=Bn,Ye.needsUpdate=!0,ja(zt,Q,J,vt,Ye,Rn),Ye.side=Rt,Ye.needsUpdate=!0,Ve=!0}}Ve===!0&&(ot.updateMultisampleRenderTarget(Re),ot.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ee,De,nt),P.setClearColor(ne,Ce),ct!==void 0&&(J.viewport=ct),P.toneMapping=Ge}function os(b,k,Q){let J=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Re=b.length;$<Re;$++){let ke=b[$],{object:Ee,geometry:De,group:nt}=ke,Ge=ke.material;Ge.allowOverride===!0&&J!==null&&(Ge=J),Ee.layers.test(Q.layers)&&ja(Ee,k,Q,De,Ge,nt)}}function ja(b,k,Q,J,$,Re){O!==null&&$.isNodeMaterial&&O.setObject(b,$),b.onBeforeRender(P,k,Q,J,$,Re),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(P,k,Q,J,b,Re),$.transparent===!0&&$.side===Tn&&$.forceSinglePass===!1?($.side=Bn,$.needsUpdate=!0,P.renderBufferDirect(Q,k,J,$,b,Re),$.side=Ss,$.needsUpdate=!0,P.renderBufferDirect(Q,k,J,$,b,Re),$.side=Tn):P.renderBufferDirect(Q,k,J,$,b,Re),b.onAfterRender(P,k,Q,J,$,Re)}function kr(b){let k=0;for(let Q of b)Q.texture!==null&&k++;return k}function ls(b,k,Q){k.isScene!==!0&&(k=rt);let J=et.get(b),$=M.state.lights,Re=M.state.shadowsArray,ke=$.state.version,Ee=re.getParameters(b,$.state,Re,k,Q,M.state.lightProbeGridArray),De=re.getProgramCacheKey(Ee),nt=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let Ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=C.get(b.envMap||J.environment,Ge),J.envMapRotation=J.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,nt===void 0&&(b.addEventListener("dispose",Ue),nt=new Map,J.programs=nt,J.programVariants=new Map);let ct=nt.get(De);if(ct!==void 0){if(J.currentProgram===ct&&J.lightsStateVersion===ke)return Gr(b,Ee),ct}else Ee.uniforms=re.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,Q,Ee),b.onBeforeCompile(Ee,P),ct=re.acquireProgram(Ee,De),nt.set(De,ct),J.uniforms=Ee.uniforms;let Ve=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ae.uniform),Gr(b,Ee),J.needsLights=Qa(b),J.lightsStateVersion=ke,J.needsLights&&(Ve.ambientLightColor.value=$.state.ambient,Ve.sunLights.value=$.state.sun,Ve.sunLightShadows.value=$.state.sunShadow,Ve.directionalLights.value=$.state.directional,Ve.directionalLightShadows.value=$.state.directionalShadow,Ve.spotLights.value=$.state.spot,Ve.spotLightShadows.value=$.state.spotShadow,Ve.rectAreaLights.value=$.state.rectArea,Ve.ltc_1.value=$.state.rectAreaLTC1,Ve.ltc_2.value=$.state.rectAreaLTC2,Ve.pointLights.value=$.state.point,Ve.pointLightShadows.value=$.state.pointShadow,Ve.hemisphereLights.value=$.state.hemi,Ve.sunShadowMatrix.value=$.state.sunShadowMatrix,Ve.sunShadowCascade.value=$.state.sunShadowCascade,Ve.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ve.spotLightMatrix.value=$.state.spotLightMatrix,Ve.spotLightMap.value=$.state.spotLightMap,Ve.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=kr(M.state.lightProbeGridArray),J.currentProgram=ct,J.uniformsList=null,ct}function Cs(b,k,Q,J,$){let Re=et.get(b),ke=Re.currentProgram.id+","+J+","+$,Ee=Re.programVariants.get(ke);return Ee===void 0?(Ee=ls(b,k,Q),Re.programVariants.set(ke,Ee)):(Re.currentProgram=Ee,Re.uniformsList=null,Re.outputColorSpace=J,Re.toneMapping=$),Ee}function Rs(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Fr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Gr(b,k){let Q=et.get(b);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Vr(b,k,Q,J,$){k.isScene!==!0&&(k=rt),ot.resetTextureUnits();let Re=k.fog,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ee=te===null?P.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:It.workingColorSpace,De=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,nt=C.get(J.envMap||ke,De),Ge=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ct=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,nn=!!Q.morphAttributes.color,Ht=Oi;J.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let zt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,vt=zt!==void 0?zt.length:0,Ye=et.get(J),Rn=M.state.lights;if(ye===!0&&(Oe===!0||b!==oe)){let Yt=b===oe&&J.id===Y;ae.setState(J,b,Yt)}let Rt=!1,pn=!1;J.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Rn.state.version||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==nt||J.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ae.numPlanes||Ye.numIntersection!==ae.numIntersection)||Ye.vertexAlphas!==Ge||Ye.vertexTangents!==ct||Ye.morphTargets!==Ve||Ye.morphNormals!==at||Ye.morphColors!==nn||Ye.morphTargetsCount!==vt||Ye.numLightProbeGrids!==kr(M.state.lightProbeGridArray)?Rt=!0:(Ye.outputColorSpace!==Ee||Ye.toneMapping!==Ht)&&(pn=!0):(Rt=!0,Ye.__version=J.version);let Ft=Ye.currentProgram;(Rt===!0||pn===!0)&&(Ft=pn===!0?Cs(J,k,$,Ee,Ht):ls(J,k,$),O&&J.isNodeMaterial&&O.onUpdateProgram(J,Ft,Ye));let Nn=!1,ai=!1,Ai=!1,Pt=Ft.getUniforms(),Mn=Ye.uniforms;if(Se.useProgram(Ft.program)&&(Nn=!0,ai=!0,Ai=!0),J.id!==Y&&(Y=J.id,ai=!0),Nn||oe!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Pt.setValue(B,"projectionMatrix",b.projectionMatrix),Pt.setValue(B,"viewMatrix",b.matrixWorldInverse);let Zt=Pt.map.cameraPosition;Zt!==void 0&&Zt.setValue(B,je.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&Pt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,ai=!0,Ai=!0)}if(Ye.needsLights&&(Rn.state.sunShadowMap.length>0&&Pt.setValue(B,"sunShadowMap",Rn.state.sunShadowMap,ot),Rn.state.directionalShadowMap.length>0&&Pt.setValue(B,"directionalShadowMap",Rn.state.directionalShadowMap,ot),Rn.state.spotShadowMap.length>0&&Pt.setValue(B,"spotShadowMap",Rn.state.spotShadowMap,ot),Rn.state.pointShadowMap.length>0&&Pt.setValue(B,"pointShadowMap",Rn.state.pointShadowMap,ot)),$.isSkinnedMesh){Pt.setOptional(B,$,"bindMatrix"),Pt.setOptional(B,$,"bindMatrixInverse");let Yt=$.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Pt.setValue(B,"boneTexture",Yt.boneTexture,ot))}$.isBatchedMesh&&(Pt.setOptional(B,$,"batchingTexture"),Pt.setValue(B,"batchingTexture",$._matricesTexture,ot),Pt.setOptional(B,$,"batchingIdTexture"),Pt.setValue(B,"batchingIdTexture",$._indirectTexture,ot),Pt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Pt.setValue(B,"batchingColorTexture",$._colorsTexture,ot));let jn=Q.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&T.update($,Q,Ft),(ai||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Pt.setValue(B,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=cv()),ai){if(Pt.setValue(B,"toneMappingExposure",P.toneMappingExposure),Ye.needsLights&&Hr(Mn,Ai),Re&&J.fog===!0&&_e.refreshFogUniforms(Mn,Re),_e.refreshMaterialUniforms(Mn,J,ve,Pe,M.state.transmissionRenderTarget[b.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Yt=v,Zt=0;for(let hn of M.state.lightProbeGridArray)hn.texture!==null&&(Yt.textures[Zt]=hn.texture,Yt.min[Zt]=hn.boundingBox.min,Yt.max[Zt]=hn.boundingBox.max,Yt.resolution[Zt]=hn.resolution,Yt.intensity[Zt]=hn.intensity,Zt++);for(let hn in Yt)Yt[hn].length=Zt;Mn.probesSH.value=Yt.textures,Mn.probesMin.value=Yt.min,Mn.probesMax.value=Yt.max,Mn.probesResolution.value=Yt.resolution,Mn.probesIntensity.value=Yt.intensity}Fr.upload(B,Rs(Ye),Mn,ot)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Fr.upload(B,Rs(Ye),Mn,ot),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pt.setValue(B,"center",$.center),Pt.setValue(B,"modelViewMatrix",$.modelViewMatrix),Pt.setValue(B,"normalMatrix",$.normalMatrix),Pt.setValue(B,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Yt=J.uniformsGroups;for(let Zt=0,hn=Yt.length;Zt<hn;Zt++){let js=Yt[Zt];fe.update(js,Ft),fe.bind(js,Ft)}}return Ft}function Hr(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Qa(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(b,k,Q){let J=et.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),et.get(b.texture).__webglTexture=k,et.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let Q=et.get(b);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Q=0){te=b,K=k,G=Q;let J=null,$=!1,Re=!1;if(b){let Ee=et.get(b);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),Me.copy(b.viewport),Ie.copy(b.scissor),Qe=b.scissorTest,Se.viewport(Me),Se.scissor(Ie),Se.setScissorTest(Qe),Y=-1;return}else if(Ee.__webglFramebuffer===void 0)ot.setupRenderTarget(b);else if(Ee.__hasExternalTextures)ot.rebindTextures(b,et.get(b.texture).__webglTexture,et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(Ee.__boundDepthTexture!==Ge){if(Ge!==null&&et.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(b)}}let De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);let nt=et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(nt[k])?J=nt[k][Q]:J=nt[k],$=!0):b.samples>0&&ot.useMultisampledRTT(b)===!1?J=et.get(b).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[Q]:J=nt,Me.copy(b.viewport),Ie.copy(b.scissor),Qe=b.scissorTest}else Me.copy(Ze).multiplyScalar(ve).round(),Ie.copy(Je).multiplyScalar(ve).round(),Qe=tt;if(Q!==0&&(J=U),Se.bindFramebuffer(B.FRAMEBUFFER,J)&&Se.drawBuffers(b,J),Se.viewport(Me),Se.scissor(Ie),Se.setScissorTest(Qe),$){let Ee=et.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,Q)}else if(Re){let Ee=k;for(let De=0;De<b.textures.length;De++){let nt=et.get(b.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,nt.__webglTexture,Q,Ee)}}else if(b!==null&&Q!==0){let Ee=et.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,Q)}Y=-1};function Ks(b){let k=et.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=Dt.textureFormatReadable(b.format),k.__typeReadable=Dt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,Q,J,$,Re,ke,Ee=0){if(!(b&&b.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De){let nt=Se.getBoundFramebuffer(B.READ_FRAMEBUFFER);Se.bindFramebuffer(B.READ_FRAMEBUFFER,De);try{let Ge=b.textures[Ee],ct=Ge.format,Ve=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);let at=Ks(Ge);if(at.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-J&&Q>=0&&Q<=b.height-$&&B.readPixels(k,Q,J,$,H.convert(ct),H.convert(Ve),Re)}finally{Se.bindFramebuffer(B.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(b,k,Q,J,$,Re,ke,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke]),Array.isArray(De)&&(De=De[0]),De)if(k>=0&&k<=b.width-J&&Q>=0&&Q<=b.height-$){let nt=Se.getBoundFramebuffer(B.READ_FRAMEBUFFER);Se.bindFramebuffer(B.READ_FRAMEBUFFER,De);let Ge=b.textures[Ee],ct=Ge.format,Ve=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);let at=Ks(Ge);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,nn),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(k,Q,J,$,H.convert(ct),H.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(B.READ_FRAMEBUFFER,nt);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vf(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,nn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(nn),B.deleteSync(Ht),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(b.image.width*J),Re=Math.floor(b.image.height*J),ke=k!==null?k.x:0,Ee=k!==null?k.y:0;ot.setTexture2D(b,0),Se.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,ke,Ee,$,Re),Se.unbindTexture()},this.copyTextureToTexture=function(b,k,Q=null,J=null,$=0,Re=0){let ke,Ee,De,nt,Ge,ct,Ve,at,nn,Ht=b.isCompressedTexture?b.mipmaps[Re]:b.image;if(Q!==null)ke=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,nt=Q.min.x,Ge=Q.min.y,ct=Q.isBox3?Q.min.z:0;else{let Pt=Math.pow(2,-$);ke=Math.floor(b.width*Pt),Ee=Math.floor(b.height*Pt),b.isDataArrayTexture?De=Ht.depth:b.isData3DTexture?De=Math.floor(Ht.depth*Pt):De=1,nt=0,Ge=0,ct=0}J!==null?(Ve=J.x,at=J.y,nn=J.z):(Ve=0,at=0,nn=0);let zt=H.convert(k.format),vt=H.convert(k.type),Ye;k.isData3DTexture?(ot.setTexture3D(k,0),Ye=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ot.setTexture2DArray(k,0),Ye=B.TEXTURE_2D_ARRAY):(ot.setTexture2D(k,0),Ye=B.TEXTURE_2D),Se.activeTexture(B.TEXTURE0),Se.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),Se.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Se.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=Se.getParameter(B.UNPACK_ROW_LENGTH),Rt=Se.getParameter(B.UNPACK_IMAGE_HEIGHT),pn=Se.getParameter(B.UNPACK_SKIP_PIXELS),Ft=Se.getParameter(B.UNPACK_SKIP_ROWS),Nn=Se.getParameter(B.UNPACK_SKIP_IMAGES);Se.pixelStorei(B.UNPACK_ROW_LENGTH,Ht.width),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht.height),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,nt),Se.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);let ai=b.isDataArrayTexture||b.isData3DTexture,Ai=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let Pt=et.get(b),Mn=et.get(k),jn=et.get(Pt.__renderTarget),Yt=et.get(Mn.__renderTarget);Se.bindFramebuffer(B.READ_FRAMEBUFFER,jn.__webglFramebuffer),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Zt=0;Zt<De;Zt++)ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.get(b).__webglTexture,$,ct+Zt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.get(k).__webglTexture,Re,nn+Zt)),B.blitFramebuffer(nt,Ge,nt+ke,Ge+Ee,Ve,at,Ve+ke,at+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||et.has(b)){let Pt=et.get(b),Mn=et.get(k);Se.bindFramebuffer(B.READ_FRAMEBUFFER,X),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let jn=0;jn<De;jn++)ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,$,ct+jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,$),Ai?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,Re,nn+jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,Re),$!==0?B.blitFramebuffer(nt,Ge,nt+ke,Ge+Ee,Ve,at,Ve+ke,at+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):Ai?B.copyTexSubImage3D(Ye,Re,Ve,at,nn+jn,nt,Ge,ke,Ee):B.copyTexSubImage2D(Ye,Re,Ve,at,nt,Ge,ke,Ee);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ai?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Ye,Re,Ve,at,nn,ke,Ee,De,zt,vt,Ht.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ye,Re,Ve,at,nn,Ht.width,Ht.height,De,zt,Ht.data):B.texSubImage3D(Ye,Re,Ve,at,nn,ke,Ee,De,zt,vt,Ht):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ve,at,ke,Ee,zt,vt,Ht.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ve,at,Ht.width,Ht.height,zt,Ht.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ve,at,ke,Ee,zt,vt,Ht);Se.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),Se.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt),Se.pixelStorei(B.UNPACK_SKIP_PIXELS,pn),Se.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),Se.pixelStorei(B.UNPACK_SKIP_IMAGES,Nn),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Ye),Se.unbindTexture()},this.initRenderTarget=function(b){et.get(b).__webglFramebuffer===void 0&&ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ot.setTextureCube(b,0):b.isData3DTexture?ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ot.setTexture2DArray(b,0):ot.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){K=0,G=0,te=null,Se.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};function Pd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Id(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][h]);let g=Id(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Id(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Hn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new tn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){let y=u.getComponent(h,g);o.setComponent(h+f,g,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var uv=new Float64Array(1),z1=new Int32Array(uv.buffer);var{sin:qe,cos:Xt,PI:yt,abs:Bt,min:dn,max:xn,hypot:Hi,random:gt,sign:V1,floor:En,sqrt:Za}=Math,Lt=(i,e,t)=>xn(e,dn(t,i)),it=(i,e,t)=>i+(e-i)*t,Ct=(i,e,t)=>(t=Lt((t-i)/(e-i),0,1),t*t*(3-2*t)),ri=(i,e)=>1-Math.exp(-i*e),rs=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},un="#fff3dc",Dd="#c79a68",j=(i=0,e=0,t=0,n=0,s=0,r=0,a=1,o=a,l=a)=>new ft().compose(new z(i,e,t),new ui().setFromEuler(new Mi(n,s,r)),new z(a,o,l)),kt=i=>{let e=Pd(i);return i.forEach(t=>t.dispose()),e},hv=i=>{let e=i.attributes.position,t=i.attributes.normal,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s+=3){let r=0,a=0,o=0;for(let l=0;l<3;l++)r+=t.getX(s+l),a+=t.getY(s+l),o+=t.getZ(s+l);r=Bt(r),a=Bt(a),o=Bt(o);for(let l=0;l<3;l++){let c=s+l,u=e.getX(c),f=e.getY(c),h=e.getZ(c);n[c*2]=r>=a&&r>=o?h:u,n[c*2+1]=a>r&&a>=o?h:f}}i.setAttribute("uv",new tn(n,2))},Xn=(i,e,t,n={})=>{typeof n=="string"&&(n={corte:n}),i=i.index?i.toNonIndexed():i;for(let h of Object.keys(i.attributes))h!=="position"&&!(n.liso&&h==="normal")&&i.deleteAttribute(h);n.liso||i.computeVertexNormals();let s=i.attributes.position,r=i.attributes.normal,a=s.count,o=new Float32Array(a*4),l=new Uint8Array(a*4),c=new Fe(e),u=new Fe(n.corte||e),f=typeof n.ve=="function"?n.ve:()=>n.ve||0;for(let h=0;h<a;h++){let d=n.corte&&Bt(r.getZ(h))<.7,g=d?u:c;o.set([g.r,g.g,g.b,d?0:n.tinta||0],h*4),l.set([(n.tr||0)*255,Lt(f(s.getX(h),s.getY(h),s.getZ(h)),0,1)*255,(n.em||0)*255,255],h*4)}return i.setAttribute("color",new tn(o,4)),i.setAttribute("aP",new tn(l,4,!0)),t&&i.applyMatrix4(t),n.liso||i.computeVertexNormals(),hv(i),i},Wi=(i,e)=>{let t=i.attributes.position,n=i.attributes.normal,s=i.attributes.aP;for(let r=0;r<t.count;r++)s.setW(r,s.getW(r)*Lt(e(t.getX(r),t.getY(r),t.getZ(r),n.getX(r),n.getY(r),n.getZ(r)),0,1));return i};var Nd=i=>{let e=new Qi;return i.forEach((t,n)=>e[n?"lineTo":"moveTo"](t[0],t[1])),e.closePath(),e},Tt=(i,e,t,n=.14,s={})=>(typeof s=="string"&&(s={corte:s}),Xn(new ks(Nd(i),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2),e,t,{corte:un,...s})),Dn=(i,e,t,n)=>Xn(new Ca(Nd(i)),e,t,n),ws=(i,e,t,n,s,r=1,a)=>Xn(new Gs(1,r).scale(i,e,t),n,s,a),Ja=(i,e,t,n,s,r)=>Xn(new _a(i,e,t),n,s,r),st=(i,e,t,n,s,r)=>Xn(new gs(i,e,t),n,s,r),Cn=(i,e,t,n,s,r,a)=>Xn(new xs(i,e,t,n),s,r,a),_n=(i,e,t=()=>1,n=0)=>Array.from({length:e},(s,r)=>{let a=n+r/e*2*yt,o=i*t(r,a);return[Xt(a)*o,qe(a)*o]}),di=(i,e,t,n,s)=>{let r=[];for(let o=0;o<i.length-1;o++)r.push(...i[o],...e[o],...e[o+1],...i[o],...e[o+1],...i[o+1]);let a=new Ot;return a.setAttribute("position",new xt(r,3)),Xn(a,t,n,s)},oh=(i,e,t)=>{let n=new Float32Array(i*i),s=1,r=0;for(let a=e[0];a<=e[1];a*=2,s*=.55){let o=Array.from({length:a*a},t);r+=s;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=c/i*a,f=l/i*a,h=En(u),d=En(f),g=u-h,y=f-d,m=g*g*(3-2*g),x=y*y*(3-2*y),_=(A,v)=>o[v%a*a+A%a];n[l*i+c]+=s*it(it(_(h,d),_(h+1,d),m),it(_(h,d+1),_(h+1,d+1),m),x)}}for(let a=0;a<n.length;a++)n[a]/=r;return n},Ld=(i,e,t,n,s)=>{let r=new Uint8Array(i*i*4),a=(l,c)=>e[(c+i)%i*i+(l+i)%i];for(let l=0;l<i;l++)for(let c=0;c<i;c++){let u=l*i+c;r[u*4]=Lt(128+(a(c-1,l)-a(c+1,l))*t,0,255),r[u*4+1]=Lt(128+(a(c,l-1)-a(c,l+1))*t,0,255),r[u*4+2]=Lt(n[u]*255,0,255),r[u*4+3]=Lt(s[u]*255,0,255)}let o=new ps(r,i,i);return o.wrapS=o.wrapT=_r,o.magFilter=Fn,o.minFilter=is,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o},Ud=()=>{let i=rs(41);{var e=512,t=oh(e,[32,256],i),n=new Float32Array(e*e).fill(.5);for(let u=0;u<1500;u++){let f=i()*e,h=i()*e,d=i()*6.283,g=.25+i()*.5,y=(i()-.42)*.5,m=10+i()*34;for(let x=0;x<m;x++){let _=(En(h)%e+e)%e*e+(En(f)%e+e)%e;t[_]+=.1*g,n[_]+=y*g,f+=Xt(d),h+=qe(d),d+=(i()-.5)*.22}}let c=oh(e,[4,16],i);for(let u=0;u<n.length;u++)n[u]=n[u]*.62+c[u]*.38}let s=Ld(e,t,300,n,t),r=256,a=new Float32Array(r*r),o=new Float32Array(r*r),l=Array.from({length:26},()=>[i(),i(),(i()-.5)*2,(i()-.5)*2]);for(let c=0;c<r;c++)for(let u=0;u<r;u++){let f=9,h=9,d=0;for(let g of l){let y=u/r-g[0],m=c/r-g[1];y-=Math.round(y),m-=Math.round(m);let x=y*y+m*m;x<f?(h=f,f=x,d=y*g[2]+m*g[3]):x<h&&(h=x)}{let g=Za(h)-Za(f);a[c*r+u]=d*Ct(0,.075,g)+.25*Za(f)}o[c*r+u]=1-Math.exp(-(Za(h)-Za(f))*42)}return{fib:s,ama:Ld(r,a,1500,oh(r,[3,12],i),o)}},Vi=8,Kt={uT:{value:0},uVento:{value:1},uNoite:{value:0},uLuz:{value:Array.from({length:Vi},()=>new Et(0,-99,0,1))},uLuzC:{value:Array.from({length:Vi},()=>new z)},uNL:{value:Vi},uSol:{value:new z(0,.5,-1)},uAstro:{value:new z(0,.1,-1)},uNev:{value:new Fe},uNevS:{value:new Fe},uNevP:{value:new Et(26,.017,.07,1.5)},uFib:{value:null},uAma:{value:null}},$a=`uniform vec3 uNev,uNevS,uAstro;uniform vec4 uNevP;
vec3 corNevoa(vec3 v){return mix(uNev,uNevS,pow(max(dot(v,uAstro),0.),5.));}
vec3 nevoa(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);v/=d;float a=1.-exp(-pow(max(d-uNevP.x,0.)*uNevP.y,1.6));
 float b=(1.-exp(-max(d-14.,0.)*uNevP.z*.35))*exp(-max(p.y+.4,0.)*.55)*.62*step(.01,uNevP.z);
 return mix(c,corNevoa(v),clamp(a+b*(1.-a),0.,.96));}`,lh=(i,e={})=>{let t={uTr:{value:e.tr||0},uTrM:{value:e.trMapa||null},uFi:{value:new Et(e.fibra??1,e.esc??.42,e.amassa??1,e.em??2.4)},uSempre:{value:e.sempre?1:0}};i.defines={...i.defines,...e.trMapa?{TR_MAPA:1}:{},...e.lanterna?{LANTERNA:1}:{},...e.chama?{CHAMA:1}:{}},i.userData.papel=t;let n=i.onBeforeCompile;return i.customProgramCacheKey=()=>"papel"+(e.trMapa?1:0)+(e.lanterna?1:0)+(e.chama?1:0)+(e.chave||""),i.onBeforeCompile=(s,r)=>{n.call(i,s,r),Object.assign(s.uniforms,Kt,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP;varying vec4 vP;varying vec3 vPM;varying vec2 vPU;varying vec3 vO;uniform float uT,uVento;uniform vec3 uSol;`).replace("#include <color_vertex>",`#include <color_vertex>
#if defined(USE_INSTANCING_COLOR)&&defined(USE_COLOR_ALPHA)
 vColor=vec4(color.rgb*mix(vec3(1.),instanceColor.rgb,color.a),1.);
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vP=aP;vPU=uv;
if(aP.y>0.){vec3 pi=vec3(0.);
#ifdef USE_INSTANCING
 pi=instanceMatrix[3].xyz;
#endif
 float f=uT*1.5+pi.x*.35-pi.z*.22+position.x*.55;float rj=.55+.45*sin(uT*.43+pi.z*.06);
 transformed+=aP.y*uVento*rj*vec3(.34*sin(f),.10*sin(f*1.7+position.y),.30*cos(f*1.31+position.y*.6));}`).replace("#include <shadowmap_vertex>",Mt.shadowmap_vertex.replace("shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias","shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias + uSol * aP.x * .55")).replace("#include <fog_vertex>",`vec4 pm4=vec4(transformed,1.);
#ifdef USE_INSTANCING
 pm4=instanceMatrix*pm4;
#endif
 vPM=(modelMatrix*pm4).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vP;varying vec3 vPM,vO;varying vec2 vPU;uniform float uT,uNoite,uTr,uSempre;uniform vec4 uFi;uniform sampler2D uFib,uAma;uniform vec4 uLuz[${Vi}];uniform vec3 uLuzC[${Vi}];uniform int uNL;
#ifdef TR_MAPA
uniform sampler2D uTrM;
#endif
float gTr;vec4 gA;${$a}`).replace("#include <color_fragment>",`#include <color_fragment>
gTr=uTr;
#ifdef TR_MAPA
 gTr*=texture2D(uTrM,vPU).r;
#endif
gTr=max(gTr,vP.x);vec4 fb=texture2D(uFib,vPU*uFi.y);gA=texture2D(uAma,vPU*uFi.y*.31+.17);
diffuseColor.rgb*=1.+uFi.x*((fb.b-.5)*.42+(gA.b-.5)*.16)-uFi.z*(1.-gA.a)*.05;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(fb.a-.5)*.25*uFi.x,.2,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 dn=(fb.rg-.502)*.75*uFi.x+(gA.rg-.502)*.55*uFi.z;vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(vPU),s1=dFdy(vPU);
 vec3 qp=cross(q1,normal),qn=cross(normal,q0);vec3 tt=qp*s0.x+qn*s1.x,bb=qp*s0.y+qn*s1.y;float dt=max(dot(tt,tt),dot(bb,bb));float sc=dt==0.?0.:inversesqrt(dt);
 float pt=1.-smoothstep(25.,70.,length(vViewPosition));normal=normalize(normal-(tt*dn.x+bb*dn.y)*sc*pt);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vP.z*max(uNoite,uSempre)*uFi.w;
#ifdef LANTERNA
 // papel de seda aceso por dentro: miolo claro, gomos e pontas mais fundos
 float mi=exp(-dot(vO*vec3(1.1,1.75,1.1),vO*vec3(1.1,1.75,1.1)));float fr=abs(dot(normalize(normal),normalize(vViewPosition)));e*=(.45+1.1*mi)*(.55+.6*fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.18),mi*.6);
#endif
#if defined(LANTERNA)||defined(CHAMA)
 totalEmissiveRadiance+=diffuseColor.rgb*e;
#else
 totalEmissiveRadiance+=vec3(1.,.56,.20)*e*(.8+.4*gA.b);
#endif
 }`).replace("#include <lights_physical_pars_fragment>",Mt.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`vec3 irradiance = dotNL * directLight.color;
 {float at=saturate(-dot(geometryNormal,directLight.direction)),fw=pow(saturate(-dot(geometryViewDir,directLight.direction)),6.);
 vec3 al=material.diffuseColor;reflectedLight.directDiffuse+=gTr*directLight.color*RECIPROCAL_PI*(al*al*.55+al*.45)*(at*1.15+fw*.9);}`)).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 nW=inverseTransformDirection(normal,viewMatrix),so=vec3(0.);for(int i=0;i<${Vi};i++){if(i>=uNL)break;vec3 d=uLuz[i].xyz-vPM;float r2=uLuz[i].w*uLuz[i].w,q=dot(d,d);if(q<r2){float a=1.-q/r2;a*=a/(1.+q*.16);float nl=dot(nW,d)*inversesqrt(q+.01);so+=uLuzC[i]*a*(max(nl*.72+.28,0.)+gTr*max(-nl,0.)*.8);}}
 reflectedLight.directDiffuse+=so*material.diffuseColor;}`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vP.w;reflectedLight.directDiffuse*=mix(1.,vP.w,.45);").replace("#include <fog_fragment>",`
#ifdef LANTERNA
 gl_FragColor.rgb=mix(gl_FragColor.rgb,nevoa(gl_FragColor.rgb,vPM),.55);
#else
 gl_FragColor.rgb=nevoa(gl_FragColor.rgb,vPM);
#endif
`)},i};var Vt=1480,Ka=i=>{let e=Bt(i);return e<22?-.55+(e/11)**2*1.15:4.05+(1-Math.exp(-(e-22)/16))*6.7},ch=-.4,wi=10,Yn=15,dc="#7d5138",uh="#cf5a3c",fv="#3f6fa3",Zs=(i,e=.9,t=.5)=>Wi(i,(n,s)=>it(t,1,Ct(-.1,e,s))),pc=(i,e,t,n,s={})=>{let r=[],a=s.k||12,o=s.ach||1;for(let c=0;c<e;c++){let u=[[0,-i*o]];for(let f=1;f<a;f++){let h=-yt/2+f/a*yt,d=i*(f%2?1:.86);u.push([Xt(h)*d,qe(h)*d*o])}u.push([0,i*o]),r.push(Wi(Dn(u,t,null,{tr:.8,tinta:1,ve:f=>.1+f*.1}),(f,h)=>it(.42,1,Ct(.1,.95,Hi(f,h)/i))*it(.72,1,Ct(-i,i*.5,h))).applyMatrix4(j(0,0,0,0,c/e*2*yt,0)))}let l=kt(r);return n?l.applyMatrix4(n):l},Fd=(i,e,t,n,s)=>{let r=Math.atan2(n-e,t-i),a=qe(r)*s,o=-Xt(r)*s;return[[i-a,e-o],[t-a*.5,n-o*.5],[t+a*.5,n+o*.5],[i+a,e+o]]},dv=()=>{let i={corte:"#a8764f"};return kt([...[0,1].flatMap(e=>[Tt([[-.2,0],[.2,0],[.11,1.3],[-.11,1.3]],dc,j(0,0,0,0,e*yt/2),.12,i),Tt(Fd(0,1.1,-.85,2.3,.08),dc,j(0,0,0,0,e*1.9),.1,i),Tt(Fd(0,1.1,.8,2.5,.08),dc,j(0,0,0,0,e*1.9),.1,i)]),pc(1.12,9,"#fff",j(-.85,2.85,.1)),pc(1,9,"#f4f0f0",j(.82,3,-.2,0,.3)),pc(1.05,9,"#fff",j(.05,3.7,.1,0,.6)),...Array.from({length:9},(e,t)=>Dn(_n(.13,5),"#fff",j(Xt(t*2.4)*(.5+t*.12),.16,qe(t*2.4)*(.5+t*.12),-yt/2),{tr:.3,tinta:1}))])},pv=()=>{let i=[Cn(.09,.2,5.2,6,dc,j(0,2.6,0))];for(let e=0;e<4;e++){let t=3.3+e*.62,n=[1.25,1.6,1.45,.95][e],s=20,r=[],a=[];for(let o=0;o<=s;o++){let l=o/s*2*yt+e*.4,c=o%2?1:.62;r.push([0,t-.18,0]),a.push([Xt(l)*n*c,t+(o%2?.42:.12),qe(l)*n*c])}i.push(Wi(di(r,a,e%2?"#3d8a63":"#2f7556",null,{tr:.45,ve:(o,l,c)=>Hi(o,c)*.09}),(o,l,c)=>it(.4,1,Ct(0,n,Hi(o,c)))))}return Zs(kt(i),1.2,.6)},mv=()=>{let i=[],e=0,t=0;for(let n=0;n<6;n++){let s=e+.05+n*.055;i.push(Cn(.12-.008*n,.15-.008*n,.78,6,n%2?"#a5785a":"#8f6348",j((e+s)/2,t+.36,0,0,0,-(s-e)/.72))),e=s,t+=.72}for(let n=0;n<9;n++){let s=n/9*2*yt+.2,r=1.9+n%3*.25,a=[],o=[],l=[];for(let f=0;f<=6;f++){let h=f/6,d=h*r,g=.55*qe(h*2)-h*h*1.15,y=(f%2?.34:.2)*(1-h*.75);a.push([d,g,0]),o.push([d+.1,g-y*.75,y]),l.push([d+.1,g-y*.75,-y])}let c={tr:.6,ve:f=>f*.22},u=j(e,t,0,0,s);i.push(di(a,o,n%2?"#69b05c":"#4f9a58",u,c),di(a,l,n%2?"#5fa556":"#468e52",u,c))}for(let n=0;n<4;n++)i.push(ws(.15,.17,.15,"#b98a3e",j(e+Xt(n*1.6)*.2,t-.12,qe(n*1.6)*.2),0));return Zs(kt(i),1,.6)},gv=()=>{let i=[Cn(.1,.16,1.2,6,"#8fae5a",j(0,.6,0))];for(let e=0;e<7;e++){let t=e/7*2*yt,n=1.5+e%2*.4,s=[],r=[],a=[];for(let c=0;c<=5;c++){let u=c/5,f=.1+u*n*.8,h=1.15+1.15*qe(u*1.9)-u*u*.9,d=.36*qe(.35+u*2.6)*(c%2?1:.86);s.push([f,h,0]),r.push([f,h+.12,d]),a.push([f,h+.12,-d])}let o=j(0,0,0,0,t),l={tr:.75,ve:c=>c*.16};i.push(di(s,r,e%2?"#86c25a":"#6bb356",o,l),di(s,a,e%2?"#7ab955":"#61a850",o,l))}return Zs(kt(i),1.2,.5)},xv=()=>kt(Array.from({length:6},(i,e)=>{let t=e*1.05,n=.42+e%3*.17,s=.055,r=.12+e%2*.1,a=new Ot;return a.setAttribute("position",new xt([-s,0,0,s,0,0,s*.7,n*.55,r*.3,-s,0,0,s*.7,n*.55,r*.3,-s*.7,n*.55,r*.3,-s*.7,n*.55,r*.3,s*.7,n*.55,r*.3,0,n,r],3)),Wi(Xn(a,"#fff",j(Xt(t)*.13,0,qe(t)*.13,0,-t+yt/2),{tr:.75,tinta:1,ve:(o,l)=>l*l*.5}),(o,l)=>it(.45,1,Ct(0,.45,l)))})),_v=()=>kt([Dn([[-.02,0],[.02,0],[.015,.62],[-.015,.62]],"#5b9a4e",null,{ve:(i,e)=>e*.22}),Dn([[0,.12],[.2,.3],[.03,.26]],"#6bb356",null,{tr:.6,ve:(i,e)=>e*.2}),...[0,1].map(i=>Dn(_n(i?.13:.21,12,e=>e%2?1:.5),i?"#fff":"#f2ecec",j(0,.64+i*.02,i*.03,-.55,0,i*.5),{tr:.5,tinta:1,ve:.13})),Dn(_n(.06,6),"#ffd76a",j(0,.67,.06,-.55),{ve:.13})]),vv=()=>kt(Array.from({length:7},(i,e)=>{let t=.9+e%3*.3,n=Xt(e*2.2)*.22,s=qe(e*2.2)*.22;return e%2?Xn(new xs(.045,.045,.26,5),"#8a5a3c",j(n,t,s),{ve:.3}):Dn([[-.05,0],[.05,0],[.02,t*.6],[.1,t*1.25],[-.02,t*.6]],"#7fb263",j(n,0,s,0,e),{tr:.7,ve:(r,a)=>a*.26})}).concat([1,3,5].map(i=>Dn([[-.015,0],[.015,0],[.015,.9+i%3*.3],[-.015,.9+i%3*.3]],"#6a9a52",j(Xt(i*2.2)*.22,0,qe(i*2.2)*.22),{ve:(e,t)=>t*.26})))),yv=()=>{let i=new Gs(.5,1),e=i.attributes.position,t=rs(9),n={};for(let s=0;s<e.count;s++){let r=[e.getX(s),e.getY(s),e.getZ(s)],a=n[r.map(o=>(o+0).toFixed(2))]??=.8+t()*.42;e.setXYZ(s,r[0]*a*1.25,r[1]*a*.72,r[2]*a)}return Zs(Xn(i,"#fff",j(0,.15,0),{tinta:1}),.4,.5)},Mv=()=>Zs(kt([...[-1.05,0,1.05].map((i,e)=>Tt([[-.09,-.3],[.09,-.3],[.09,.82+.05*e],[0,.96+.05*e],[-.09,.82+.05*e]],"#d9b184",j(0,0,i,0,yt/2,.03*(e-1)),.07)),st(.05,.11,2.7,"#c99e70",j(.06,.62,0,.02)),st(.05,.11,2.7,"#c99e70",j(.06,.3,0,-.025))]),.5,.55),zr=(i,e,t,n,s,r="#5b87b5")=>[st(n+.16,s+.16,.06,un,j(i,e,t)),st(n,s,.05,"#38557d",j(i,e,t+.02),{em:1}),st(.045,s,.04,un,j(i,e,t+.045)),st(n,.045,.04,un,j(i,e+s*.08,t+.045)),...[-1,1].map(a=>st(n*.5,s+.06,.035,r,j(i+a*(n*.5+.09+n*.22),e,t+.09,0,-a*.42)))],hh=(i,e,t,n,s=.34,r=15,a=uh)=>{let o=[];for(let l of[1,-1]){let c=[],u=[];for(let f=0;f<=r;f++){let h=it(-i/2-s,i/2+s,f/r),d=f%2?.09:0;c.push([h,t+n+d+.03,0]),u.push([h,t-s*n/(e/2)+d,l*(e/2+s)])}o.push(di(c,u,a),di(c.map(f=>[f[0],f[1]-.05,f[2]]),u.map(f=>[f[0],f[1]-.05,f[2]]),un))}return o.push(st(i+s*2,.1,.16,"#e07a55",j(0,t+n+.09,0))),o},fh=(i,e,t,n)=>Xn(new ks(new Qi([[-t/2,0],[t/2,0],[t/2,e],[0,e+n],[-t/2,e]].map(s=>new xe(...s))),{depth:i,bevelEnabled:!1}).translate(0,0,-i/2),"#fff",j(0,0,0,0,yt/2),{tinta:1}),Od=(i,e,t,n=un)=>Dn([[-i/2,e],...Array.from({length:29},(s,r)=>[it(-i/2,i/2,r/28),e-(r%2?.2:.07)]),[i/2,e]],n,j(0,0,t),{tr:.4}),mc=(i,e,t=1.2,n=fv)=>[Tt([[-.42,0],[.42,0],[.42,t],[.25,t+.16],[0,t+.22],[-.25,t+.16],[-.42,t]],un,j(i,0,e),.07),Tt([[-.32,0],[.32,0],[.32,t-.04],[.18,t+.07],[0,t+.12],[-.18,t+.07],[-.32,t-.04]],n,j(i,0,e+.04),.06,{corte:n}),st(.03,t,.03,"#2f5580",j(i,t/2,e+.075)),ws(.04,.04,.03,"#ffc93c",j(i+.12,t*.5,e+.09),0),st(1.1,.14,.5,"#d9c3a0",j(i,.07,e+.25))],Bd=(i,e,t)=>Wi(i,(n,s,r,a,o)=>it(.5,1,Ct(-.05,.8,s))*(Bt(o)<.3&&Bt(r)<t/2+.05?it(1,.66,Ct(e-.55,e,s)):1)),Sv=()=>Bd(kt([fh(3,1.95,2.3,.95),st(3.04,.34,2.34,"#5b87b5",j(0,.17,0)),...hh(3,2.3,1.95,.95),...mc(-.05,1.16),...zr(-1.02,1.12,1.16,.46,.62),...zr(.98,1.12,1.16,.46,.62),st(.05,.5,.5,"#38557d",j(1.51,1.15,0),{em:1}),st(.05,.5,.5,"#38557d",j(-1.51,1.15,0),{em:1}),Od(3.5,1.8,1.4),st(.34,.9,.34,"#e9d6b8",j(.85,2.95,-.45)),st(.42,.1,.42,uh,j(.85,3.42,-.45))]),1.95,2.3),bv=()=>Bd(kt([fh(3.3,3.55,2.5,1),st(3.34,.34,2.54,"#d98a4a",j(0,.17,0)),...hh(3.3,2.5,3.55,1,.36,17),...mc(-1,1.26,1.2,"#57a06a"),...mc(0,1.26,1.2,"#57a06a"),...zr(1.1,1.1,1.26,.44,.62,"#57a06a"),...[-1.05,0,1.05].flatMap(i=>zr(i,2.6,1.26,.42,.8,"#57a06a")),st(3.3,.09,.5,un,j(0,1.98,1.48)),st(3.3,.06,.05,"#57a06a",j(0,2.42,1.7)),...Array.from({length:17},(i,e)=>st(.035,.42,.035,"#57a06a",j(-1.62+e*.2025,2.2,1.7))),Od(3.8,3.36,1.52)]),3.55,2.5),Tv=()=>{let i="#e8a13c",e=[[-1.5,0],[1.5,0],[1.5,3.1],[1.62,3.25],[1.3,3.4],[1.15,3.8],[.7,3.95],[.55,4.4],[.2,4.62],[0,4.95],[-.2,4.62],[-.55,4.4],[-.7,3.95],[-1.15,3.8],[-1.3,3.4],[-1.62,3.25],[-1.5,3.1]];return Wi(kt([fh(3.4,2.9,2.7,1).applyMatrix4(j(0,0,-1.6,0,yt/2)),...hh(3.6,2.7,2.9,1,.2,15).map(t=>t.applyMatrix4(j(0,0,-1.75,0,yt/2))),Tt(e,"#fffaf0",j(0,0,.25),.22,i),Tt(e.map(t=>[t[0]*1.07,t[1]*1.035]),i,j(0,0,.1),.12,"#c9803a"),...[-1,1].flatMap(t=>[st(1.05,4.3,1.05,"#fffaf0",j(t*2,2.15,-.1)),st(1.2,.13,1.2,i,j(t*2,3.2,-.1)),st(1.2,.13,1.2,i,j(t*2,4.33,-.1)),st(.13,3.2,.05,i,j(t*2-.45,1.6,.44)),st(.13,3.2,.05,i,j(t*2+.45,1.6,.44)),Tt([[-.24,0],[.24,0],[.24,.45],[0,.68],[-.24,.45]],"#38557d",j(t*2,3.42,.43),.06,{em:1,corte:i}),Ja(.13,.26,6,"#ffc93c",j(t*2,3.72,.5)),Ja(.92,.95,8,uh,j(t*2,4.86,-.1)),ws(.1,.1,.1,"#ffc93c",j(t*2,5.4,-.1),0),...zr(t*2,1.9,.44,.36,.6,i).slice(0,4)]),...mc(0,.36,1.6),...[-1,1].flatMap(t=>zr(t*.86,2.45,.37,.34,.62,i).slice(0,4)),Tt(_n(.34,14),i,j(0,3.35,.37),.08),Tt(_n(.25,14),"#38557d",j(0,3.35,.42),.06,{em:1,corte:i}),st(.07,.62,.07,"#ffc93c",j(0,5.25,.25)),st(.36,.07,.07,"#ffc93c",j(0,5.35,.25)),st(3.2,.16,.9,"#d9c3a0",j(0,.08,.7)),st(2.6,.16,.6,"#e6d3b3",j(0,.22,.6))]),(t,n)=>it(.5,1,Ct(-.05,1.1,n)))},zd=["#ffc93c","#e2453a","#3f8fb5","#fff3dc","#57a567","#f2a7b5","#ff8f3c"],wv=()=>{let i=[],t=s=>9.1-1.25*(1-(s/9.6)**2);for(let s of[-1,1])i.push(Cn(.07,.11,9.9,6,"#e6d0ae",j(s*9.6,4.35,0)),ws(.17,.17,.17,"#ffc93c",j(s*9.6,9.35,0),0));let n=30;for(let s=0;s<n;s++){let r=it(-9.6,9.6,s/n),a=it(-9.6,9.6,(s+1)/n),o=t(r),l=t(a),c=Math.atan2(l-o,a-r),u=(r+a)/2,f=(o+l)/2;i.push(st(Hi(a-r,l-o)+.02,.03,.03,un,j(u,f,0,0,0,c))),s%6===3?i.push(ws(.12,.16,.12,"#ffe6b0",j(u,f-.18,0),1,{em:1}),st(.07,.09,.07,"#6b4a3a",j(u,f-.03,0))):i.push(Dn([[-.24,0],[.24,0],[.24,-.66],[0,-.44],[-.24,-.66]],zd[s%7],j(u,f,0,0,0,c*.6),{tr:.85,ve:(h,d)=>.02-d*.42}))}return kt(i)},Av=()=>{let i=[[.16,-1],[.62,-.35],[.86,.25],[.72,.72],[.32,1.02],[0,1.08]],e=8,t=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<e;s++){let r=s/e*2*yt,a=(s+1)/e*2*yt,[o,l]=i[n],[c,u]=i[n+1],f=(s+(n>1&&n<4?1:0))%2;t.push(di([[Xt(r)*o,l,qe(r)*o],[Xt(a)*o,l,qe(a)*o]],[[Xt(r)*c,u,qe(r)*c],[Xt(a)*c,u,qe(a)*c]],f?"#fff":"#ffe9b0",null,{tr:.7,em:1,tinta:f,ve:.25}))}return t.push(Cn(.17,.17,.1,8,"#8a5a3c",j(0,-1.04,0),{ve:.25}),...Array.from({length:6},(n,s)=>Dn([[-.05,0],[.05,0],[0,-.55]],zd[s],j(Xt(s)*.15,-1.08,qe(s)*.15,0,s),{tr:.6,ve:(r,a)=>.25-a*.5})),st(.022,16,.022,un,j(0,9.05,0))),kt(t)},Ev=[[0,1.9],[.28,1.15],[.55,.75],[.4,.25],[0,.1],[-.4,.25],[-.52,.7],[-.2,1.05]].reverse(),Cv=()=>kt([...[0,1].flatMap(i=>[-.5,.5].flatMap(e=>[st(1.6,.2,.2,"#9a6844",j(0,.12+.4*i,e)),st(1.6,.2,.2,"#8a5a3c",j(e,.32+.4*i,0,0,yt/2))])),...[0,1,2].flatMap(i=>[Dn(Ev,"#ff7a1e",j(0,.35,0,0,i*yt/3),{em:1,tr:1,ve:(e,t)=>t*.22}),Dn([[0,1.2],[-.24,.6],[-.2,.2],[0,.1],[.2,.2],[.25,.6]],"#ffd76a",j(0,.35,.05,0,i*yt/3+.3),{em:1,tr:1,ve:(e,t)=>t*.22})])]),Rv=()=>Zs(kt([Cn(.05,.1,3,6,"#3a4a63",j(0,1.5,0)),st(.7,.06,.06,"#3a4a63",j(.3,2.95,0)),Cn(.2,.13,.42,6,"#ffe6b0",j(.58,2.62,0),{em:1}),Ja(.28,.2,6,"#3a4a63",j(.58,2.93,0)),st(.1,.08,.1,"#3a4a63",j(.58,2.38,0))]),.9,.6),Iv=()=>Zs(kt([Tt([[-.85,.62],[-.5,.52],[.4,.58],[.66,.66],[.66,1.3],[.5,1.34],[-.8,1.28]],"#fffaf0",j(),.26),Tt([[.55,1.22],[.66,.96],[.9,1.08],[1.22,1.06],[1.32,1.2],[1.12,1.58],[.72,1.62]],"#fffaf0",j(),.2),Tt([[1.06,1.36],[1.02,1.08],[1.24,1.04],[1.34,1.22]],"#f2a7b5",j(),.23),Tt([[.8,1.6],[.92,1.63],[.74,1.86]],"#d9b184",j(),.08),Tt([[.62,1.55],[.42,1.62],[.66,1.42]],"#5a4038",j(),.1),Tt(_n(.24,7,i=>i%2?1:.8),"#5a4038",j(-.35,1.05,0),.29),Tt(_n(.17,7,i=>i%2?1:.75),"#5a4038",j(.22,.9,0),.29),Tt(_n(.035,6),"#2a2030",j(1,1.42,0),.24),...[[-.68,.08],[-.45,-.08],[.34,.08],[.52,-.08]].map(([i,e])=>st(.13,.66,.1,"#fffaf0",j(i,.33,e))),Tt([[-.84,1.2],[-1.02,.6],[-.94,.6],[-.8,1.1]],"#fffaf0",j(),.05)]),.6,.55),Pv=()=>{let e=(n,s)=>di([[-.95,.42,0],[-.42,.32,n*.3],[.42,.32,n*.3],[.95,.42,0]],[[-.55,-.05,0],[-.3,-.05,n*.1],[.3,-.05,n*.1],[.55,-.05,0]],s,null,{tinta:1,tr:.5,ve:.12}),t=(n,s)=>Dn([[-.42,.1],[.42,.1],[0,.86]],s,j(0,0,n,-n*2.5),{tr:.7,ve:.12});return kt([e(1,"#fff"),e(-1,"#f3efe6"),t(.04,"#fffaf0"),t(-.04,"#efe8da")])},Lv=()=>pc(.62,8,"#fff",j(0,.32,0),{ach:.8,k:8}),kd=(i,e,t,n)=>{let s=new Pn;i.add(s);let r=-40,a=Vt+170,o=new Float32Array(a-r+1);{let I=o.slice();for(let T=0;T<I.length;T++){let L=T+r,W=3.4*qe(L*.021+.6)+1.7*qe(L*.049);for(let H of n.l)if(H.t==="cx"){let ie=Ct(15,5,Bt(H.s-L));ie>0&&(W=it(W,Lt(H.x>0?H.x-5.4:H.x+5.4,-7,7),ie))}W=it(W,-3.2,Ct(26,6,L)),I[T]=it(W,8.2,Ct(Vt-46,Vt-16,L))}for(let T=0;T<I.length;T++){let L=0,W=0;for(let H=-5;H<=5;H++)I[T+H]!==void 0&&(L+=I[T+H],W++);o[T]=L/W}}let l=I=>{let T=Lt(I-r,0,o.length-1.01),L=En(T);return it(o[L],o[L+1],T-L)},c=I=>1.55+.35*qe(I*.11),u=(I,T)=>.8*qe(I*.33+T*2.1)+.42*qe(I*.93+T*1.3)+.16*qe(I*2.3+T),f=(I,T)=>{let L=Bt(I);return .2+.1*qe(I*.6+T*.17)+Ct(9,28,L)*(1.5*qe(T*.047+(I>0?1.7:0))*qe(I*.13+1)+.5*qe(T*.13+I*.2))},h=(I,T,L)=>{let W=Bt(T-l(L)),H=c(L);return W>H+1?I:it(-1.05,I,Ct(H-.45,H+.75,W))},d=(I,T,L)=>{let W=En(T/wi);T-W*wi<u(I,W)&&W--;let H=Lt((T-W*wi-u(I,W))/wi,0,1.1),ie=Ka(I)+f(I,T)+.26*(1-H);return L?ie:h(ie,I,T)},g=[];for(let I=-13;I<=13.01;I+=.65)g.push(I);for(let I=14.4,T=1.6;I<96;I+=T,T*=1.22)g.push(I),g.unshift(-I);let y=g.length,m=6,x=m+3,_=y*x,A=(y-1)*(x-2),v=new Ot,E=new Float32Array(Yn*_*3),M=new Float32Array(Yn*_*3),p=new Float32Array(Yn*_*4),w=new Float32Array(Yn*_*2),N=new Uint8Array(Yn*_*4),P=new Uint32Array(Yn*A*6);for(let I=0,T=0;I<Yn;I++)for(let L=0;L<x-1;L++)if(L!==m-1)for(let W=0;W<y-1;W++){let H=I*_+L*y+W,ie=H+y;P.set([H,H+1,ie,H+1,ie+1,ie],T),T+=6}let F=(I,T,L)=>new tn(I,T,L).setUsage(zi);v.setAttribute("position",F(E,3)),v.setAttribute("normal",F(M,3)),v.setAttribute("color",F(p,4)),v.setAttribute("uv",F(w,2)),v.setAttribute("aP",F(N,4,!0)),v.setIndex(new tn(P,1));let O=9,U=O*2,X=new Ot,q=new Float32Array(Yn*U*3),K=new Float32Array(Yn*U*2),G=[];for(let I=0;I<Yn;I++)for(let T=0;T<O-1;T++){let L=I*U+T*2;G.push(L,L+1,L+2,L+1,L+3,L+2)}X.setAttribute("position",F(q,3)),X.setAttribute("uv",F(K,2)),X.setIndex(G);let te=[["#7ba765","#689b60","#8ab069","#5d9064"],["#6b9a66","#588d62","#769f60","#4d8261"],["#5f9a68","#4d8a62","#6da262","#437d5e"]].map(I=>I.map(T=>new Fe(T))),Y=new Fe("#c2ab88"),oe=new Fe(un),Me=new Fe(Dd),Ie=new Fe,Qe=new z,ne=new Int32Array(Yn).fill(-9999),Ce=(I,T)=>{ne[T]=I;let L=Lt(I*wi/Vt*3,0,2.999),W=te[En(L)],H=te[dn(2,En(L)+1)],ie=(I*7%4+4)%4,fe=T*_,Be=(me,de,Ue,_t,Nt,as,Kn,mi)=>{E.set([me,de,-Ue],fe*3),M.set([_t.x,_t.y,_t.z],fe*3),p.set([Nt.r,Nt.g,Nt.b,0],fe*4),w.set([Kn,mi],fe*2),N.set([0,0,0,as*255],fe*4),fe++},le=(me,de,Ue)=>h(Ka(me)+f(me,de)+.26*(1-Ue),me,de);for(let me=0;me<m;me++)for(let de=0;de<y;de++){let Ue=g[de],_t=me/(m-1),Nt=I*wi+it(u(Ue,I),wi+u(Ue,I+1)+.5,_t),as=le(Ue,Nt,_t),Kn=.35;Qe.set(le(Ue-Kn,Nt,_t)-le(Ue+Kn,Nt,_t),2*Kn,le(Ue,Nt+Kn,_t)-le(Ue,Nt-Kn,_t)).normalize(),Ie.copy(W[ie]).lerp(H[ie],Ct(.75,1,L%1));let mi=Bt(Ue-l(Nt))-c(Nt);Bt(Ue)>17&&Bt(Ue)<46&&((I>>1)+(Ue>0?1:0))%3===0&&Ie.offsetHSL(de%2?.02:-.02,.06,de%2?.07:-.05),Ie.lerp(Y,Ct(1.1,0,mi)*.85),Be(Ue,as,Nt,Qe,Ie,it(1,.6,Ct(.8,.96,_t))*it(.62,1,Ct(-.6,.5,mi)),Ue,Nt)}Qe.set(0,.15,1).normalize();for(let me=0;me<3;me++)for(let de=0;de<y;de++){let Ue=g[de],_t=I*wi+u(Ue,I),Nt=le(Ue,_t,0);Be(Ue,Nt-(me===0?0:me===1?.1:.62),_t+(me===2?.06:0),Qe,me<2?oe:Me,me===2?.35:1,Ue,Nt+me*.2)}let $e=T*U;for(let me=0;me<O;me++){let de=I*wi+me/(O-1)*wi,Ue=l(de),_t=c(de)+.35;for(let Nt of[-1,1])q.set([Ue+Nt*_t,ch,-de],$e*3),K.set([Nt,de],$e*2),$e++}for(let[me,de]of[[v,_],[X,U]])for(let Ue of Object.values(me.attributes))Ue.addUpdateRange(T*de*Ue.itemSize,de*Ue.itemSize),Ue.needsUpdate=!0},ge=new an(v,e.chao);ge.receiveShadow=!0,ge.frustumCulled=!1,s.add(ge);let Pe={...Kt,...e.uCeu,uPl:{value:null},uPlM:{value:new ft},uPlF:{value:0},uSolC:{value:new Fe},uFundo:{value:new Fe("#1b9fb4")}},ve=new an(X,new gn({side:Tn,uniforms:Pe,vertexShader:"varying vec3 p;varying vec2 u;varying vec4 q;uniform mat4 uPlM;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;q=uPlM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;varying vec2 u;varying vec4 q;uniform sampler2D uPl,uAma;uniform float uPlF,uT,uNoite;uniform vec3 uSolC,uFundo;uniform vec4 uLuz[${Vi}];uniform vec3 uLuzC[${Vi}];uniform int uNL;${$a}${Gd}
  void main(){vec2 w=vec2(p.x,u.y);vec4 a=texture2D(uAma,w*vec2(.16,.09)+vec2(0.,uT*.012),1.2),b=texture2D(uAma,w*vec2(.41,.23)-vec2(uT*.02,-uT*.05),1.2);vec3 n=normalize(vec3((a.r-.5)*.6+(b.r-.5)*.32,1.6,(a.g-.5)*.5+(b.g-.5)*.26));
  vec3 v=normalize(p-cameraPosition),r=reflect(v,n);r.y=abs(r.y);float F=.12+.56*pow(1.-max(dot(-v,n),0.),3.);
  vec3 ce=ceuLiso(r);if(uPlF>0.){vec2 t=q.xy/q.w+n.xz*.05;ce=mix(ce,texture2D(uPl,clamp(t,.002,.998)).rgb,uPlF);}ce*=.68;
  vec3 fundo=uFundo*(.35+.65*(1.-uNoite*.75))*(.8+.4*a.b);
  float on=sin(u.y*1.15+sin(p.x*1.7+u.y*.3)*.8-uT*1.1),cr=smoothstep(.93,.97,on)*(1.-smoothstep(.985,1.,on));fundo=mix(fundo,fundo*1.55+.03,smoothstep(.2,.24,on)*.35);
  vec3 c=mix(fundo,ce,F)+cr*mix(vec3(.5,.55,.5),vec3(.10,.12,.2),uNoite)*.5;
  float g=max(dot(r,uAstro),0.);c+=uSolC*(pow(g,90.)*mix(1.5,.7,uNoite)+pow(g,14.)*.10);
  for(int i=0;i<${Vi};i++){if(i>=uNL)break;vec3 d=uLuz[i].xyz-p;float l=length(d),e=max(dot(r,d/l),0.);c+=uLuzC[i]*(pow(e,38.)*.55+pow(e,6.)*.05)*(1.-smoothstep(2.,uLuz[i].w*1.5,l));}
  c*=1.-.38*smoothstep(.70,.86,abs(u.x));gl_FragColor=vec4(nevoa(c,p),1.);}`}));ve.frustumCulled=!1,s.add(ve);let He={},ce=rs(1977),Ze=new Fe,Je=(I,T,L,W={})=>{He[I]={n:I,g:T,m:L,l:[],o:W}},tt=(I,T,L,W,H,ie,fe)=>{He[I].l.push({s:L,m:j(T,W,-L,0,H,0,ie),c:fe||"#fff"})},se=e.p;Je("ipe",dv(),se,{mancha:1.9,ref:1}),Je("arau",pv(),se,{mancha:1.3,ref:1}),Je("coq",mv(),se,{mancha:1.2,ref:1}),Je("ban",gv(),se,{mancha:1.1}),Je("casa",Sv(),se,{mancha:[2.7,2.3],ref:1}),Je("sob",bv(),se,{mancha:[2.9,2.4],ref:1}),Je("igr",Tv(),se,{mancha:[4.2,3.6],ref:1}),Je("var",wv(),se,{ref:1}),Je("bal",Av(),e.bal,{ref:1,som:0}),Je("fog",Cv(),e.fogo,{mancha:1.5,som:0,ref:1}),Je("lamp",Rv(),se,{mancha:.6}),Je("vaca",Iv(),se,{mancha:[1.5,.7]}),Je("barco",Pv(),se,{ref:1}),Je("cerca",Mv(),se),Je("arb",Lv(),se,{mancha:.95}),Je("ped",yv(),se,{mancha:.8}),Je("tab",vv(),se,{som:0}),Je("cap",xv(),se,{som:0,alc:74,denso:1}),Je("flo",_v(),se,{som:0,alc:70,denso:1});let Te=[],ye=["#fbe3a4","#a9d8ea","#f6b9c0","#fff6e4","#bfe0b0","#f7c08a","#d7c3ec"],Oe=["#ffc629","#ffd257","#f58fb4","#b98ae0","#ffc629"],we=["#6aa35e","#57935c","#86ab58","#4a8660"],je=I=>I[En(ce()*I.length)],We=[[],[]],rt=(I,T,L)=>We[I].every(W=>Bt(W[0]-T)>W[1]+L)&&!!We[I].push([T,L]),Ke=I=>I?1:-1,wt=(I,T,L,W="casa")=>{if(!rt(I,T,2.3))return;let H=Ke(I)*L;tt(W,H,T,d(H,T)-.18,-Ke(I)*(.72+ce()*.35),1.02+ce()*.16,je(ye)),Te.push({s:T-1.6,x:Ke(I)*(L-2.1),y:d(Ke(I)*(L-1.6),T-1.5)+1.5,cor:"#ffb45a",i:1.5,r:6.5,noite:1}),ce()<.6&&tt("ban",Ke(I)*(L+2.8),T+1.8,d(Ke(I)*(L+2.8),T+1.8)-.1,ce()*6,.9+ce()*.4),tt("arb",Ke(I)*(L-2.2),T+2.1,d(Ke(I)*(L-2.2),T+2.1)-.1,ce()*6,.7+ce()*.5,je(we))},B=(I,T,L,W,H,ie)=>{let fe=Ke(T)*W;tt(I,fe,L,d(fe,L)-.12,ce()*6.28,H,ie||(I==="ipe"?ce()<.62?je(Oe):je(we):"#fff"))};We[0].push([28,7],[Vt,9]),We[1].push([Vt,9]),B("ipe",0,30,10.4,1.5,"#ffc629"),tt("vaca",11.5,19,d(11.5,19)-.05,2.7,1.15),wt(1,33,12.4),rt(1,18,4);for(let[I,T]of[[770,1],[1330,0]])rt(T,I,7),tt("igr",Ke(T)*14.5,I,d(Ke(T)*14.5,I)-.35,-Ke(T)*.62,1.25),Te.push({s:I-3,x:Ke(T)*11.4,y:d(Ke(T)*11,I)+2.4,cor:"#ffb45a",i:2.2,r:9,noite:1});for(let I=44;I<Vt+120;I+=4.5){let T=Lt(I/Vt*3,0,2.999);for(let L of[0,1]){let W=ce();if(T<1)if(W<.1)wt(L,I,11.2+ce()*2.5);else if(W<.42&&rt(L,I,2.4))B(ce()<.72?"ipe":"coq",L,I,9.6+ce()*4,1+ce()*.5);else if(W<.47&&rt(L,I,2)){let H=Ke(L)*(10+ce()*3);tt("vaca",H,I,d(H,I)-.05,ce()*6,1.05)}else W<.6&&rt(L,I,2)&&B("ban",L,I,9+ce()*3,1.1+ce()*.4);else if(T<2)W<.44?wt(L,I,10.8+ce()*1.6,ce()<.35?"sob":"casa"):W<.62&&rt(L,I,2)&&B(ce()<.5?"ipe":"coq",L,I,9.4+ce()*4,.95+ce()*.4);else if(W<.26)wt(L,I,11+ce()*2.2,ce()<.4?"sob":"casa");else if(W<.34&&I<Vt-20&&rt(L,I,2.6)){let H=Ke(L)*(8.6+ce()),ie=d(H,I);tt("fog",H,I,ie-.05,ce()*3,1),Te.push({s:I,x:H,y:ie+1.6,cor:"#ff8a34",i:3.6,r:11,fogo:1})}else W<.55&&rt(L,I,2)&&B(ce()<.7?"ipe":"coq",L,I,9.6+ce()*4,1+ce()*.45);if(ce()<.42&&B(ce()<.42?"arau":ce()<.75?"ipe":"coq",L,I+ce()*4,17+ce()**1.3*24,1.05+ce()*.7),ce()<.1+.12*T){let H=Ke(L)*(17+ce()*9);rt(L,I+.01,.01)&&tt("casa",H,I,d(H,I)-.3,-Ke(L)*(.6+ce()*.4),1.05,je(ye))}if(T>=1&&ce()<.13){let H=Ke(L)*8.1,ie=d(H,I);tt("lamp",H,I,ie-.1,L?yt:0,1),Te.push({s:I,x:H-Ke(L)*.58,y:ie+2.5,cor:"#ffc070",i:2.4,r:8.5,noite:1})}}}for(let I of[0,1])for(let T=8;T<Vt-20;T+=30+ce()*46){let L=5+En(ce()*8),W=7.7+ce()*.5;for(let H=0;H<L;H++){let ie=T+H*2.62,fe=Ke(I)*(W+.25*qe(ie*.2));tt("cerca",fe,ie,d(fe,ie)-.12,.05*Xt(ie*.2)*Ke(I),1)}}for(let I=150;I<Vt-24;I+=I<Vt/3?88:I<Vt*2/3?48:27)tt("var",0,I,0,0,1);for(let I=Vt*.58;I<Vt+90;I+=9+ce()*9)tt("bal",(ce()<.5?-1:1)*(8+ce()*19),I,9.5+ce()*8,ce()*6,1+ce()*.7,je(["#ff6a3c","#ffb52e","#f2577a","#5aa7e0","#7ac25a"]));for(let I=30;I<Vt-40;I+=34+ce()*40)tt("barco",l(I)+(ce()-.5)*1.2,I,ch+.05,ce()*6,.95,je(["#fff","#ffd76a","#f2a7b5","#a9d8ea","#ff8f6a"]));for(let I=-12;I<Vt+100;I+=2.1){let T=l(I)+(ce()<.5?-1:1)*(c(I)+.35+ce()*.7);ce()<.5?tt("tab",T,I,d(T,I)-.1,ce()*6,.7+ce()*.5):ce()<.55&&tt("ped",T,I,d(T,I)-.1,ce()*6,.4+ce()*.7,je(["#d8d2c6","#c4c6cf","#e6dcc8"]))}let jt=(I,T)=>Bt(I-l(T))>c(T)+.55;for(let I=-14;I<Vt+70;I+=.082){let T=(ce()<.5?-1:1)*ce()**1.15*17,L=I+ce()*2;jt(T,L)&&tt("cap",T,L,d(T,L)-.03,ce()*6,.75+ce()*.85,je(we))}for(let I=-14;I<Vt+70;I+=3.2){let T=(ce()<.5?-1:1)*(1.5+ce()*9.5),L=je(["#ffffff","#ff8a5c","#ffd23e","#f58fb4","#c79be8","#ff6a5a"]),W=5+En(ce()*7);for(let H=0;H<W;H++){let ie=T+(ce()-.5)*3,fe=I+(ce()-.5)*3.4;jt(ie,fe)&&tt("flo",ie,fe,d(ie,fe)-.03,(ce()-.5)*1.2,.75+ce()*.6,L)}}for(let I=-10;I<Vt+80;I+=5){let T=(ce()<.5?-1:1)*(8.6+ce()*9);tt("arb",T,I,d(T,I)-.1,ce()*6,.7+ce()*.9,je(we))}let pt=1,Dt=-1e9,Se=[];for(let I of Object.values(He)){I.l.sort((H,ie)=>H.s-ie.s);let T=I.l.length;I.S=Float32Array.from(I.l,H=>H.s),I.A=new Float32Array(T*16),I.C=new Float32Array(T*3),I.l.forEach((H,ie)=>{let fe=H.m.elements;H.m.toArray(I.A,ie*16),Ze.set(H.c).toArray(I.C,ie*3);let Be=I.o.mancha;if(Be){let le=Hi(fe[0],fe[2]),[$e,me]=Array.isArray(Be)?Be:[Be,Be];Se.push({s:H.s,x:fe[12],a:$e*le*1.35,b:me*le*1.35,ry:Math.atan2(-fe[2],fe[0])})}}),I.alc=I.o.alc||124;let L=1;for(let H=0,ie=0;ie<T;ie++){for(;I.S[ie]-I.S[H]>I.alc+26;)H++;L=xn(L,ie-H+1)}let W=I.im=new hi(I.g,I.m,L);W.instanceColor=new Vn(new Float32Array(L*3).fill(1),3),W.instanceMatrix.setUsage(zi),W.instanceColor.setUsage(zi),W.frustumCulled=!1,W.castShadow=I.o.som!==0,W.receiveShadow=!0,I.o.ref&&W.layers.enable(1),s.add(W),delete I.l}Se.sort((I,T)=>I.s-T.s);let Wt=Se.map(I=>I.s),et=new Float32Array(Se.length*16),ot=new z,C=new ft,S=new ft,Z=new z,ue=new z(.01,0,1);Se.forEach((I,T)=>{let L=I.x,W=I.s;ot.set(d(L-1,W,1)-d(L+1,W,1),2,d(L,W+1,1)-d(L,W-1,1)).normalize(),C.lookAt(ot,Z,ue).setPosition(L,d(L,W,1)+.12,-W).multiply(S.makeRotationZ(I.ry)).multiply(S.makeScale(I.a,I.b,1)).toArray(et,T*16)});let re=new hi(new es(2,2),new gn({transparent:!0,depthWrite:!1,side:Tn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:"varying vec2 u;varying vec3 p;void main(){u=uv*2.-1.;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec2 u;varying vec3 p;void main(){float a=1.-smoothstep(.15,1.,length(u));gl_FragColor=vec4(.05,.04,.10,a*a*.62*(1.-smoothstep(45.,90.,distance(p,cameraPosition))));}"}),91);re.frustumCulled=!1,re.renderOrder=1,s.add(re);let _e=(I,T)=>{let L=0,W=I.length;for(;L<W;){let H=L+W>>1;I[H]<T?L=H+1:W=H}return L},be=0,ee=I=>{if(Bt(I-Dt)<8)return;Dt=I;for(let L of Object.values(He)){let W=_e(L.S,I-13),H=_e(L.S,I+L.alc+10),ie=L.im,fe=ie.instanceMatrix.array,Be=ie.instanceColor.array,le=ie.instanceMatrix.count,$e=dn(H-W,le);if(L.o.denso&&pt<1){$e=0;for(let me=W;me<H&&$e<le;me++)me*.6180339887%1<pt&&(fe.set(L.A.subarray(me*16,me*16+16),$e*16),Be.set(L.C.subarray(me*3,me*3+3),$e*3),$e++)}else fe.set(L.A.subarray(W*16,(W+$e)*16)),Be.set(L.C.subarray(W*3,(W+$e)*3));ie.count=$e,ie.visible=$e>0;for(let me of[ie.instanceMatrix,ie.instanceColor])me.clearUpdateRanges(),me.addUpdateRange(0,$e*me.itemSize),me.needsUpdate=!0}let T=_e(Wt,I-13);be=dn(_e(Wt,I+80)-T,90),re.instanceMatrix.array.set(et.subarray(T*16,(T+be)*16)),re.count=be,re.instanceMatrix.needsUpdate=!0};return{g:s,anda:I=>{s.position.z=I;let T=En((I-14)/wi);for(let L=T;L<T+Yn;L++){let W=(L%Yn+Yn)%Yn;ne[W]!==L&&Ce(L,W)}ee(I)},altura:d,rio:l,luzes:Te,agua:ve,uA:Pe,tipos:He,AGUA:ch,solo:ge,bolha:(I,T,L,W)=>{re.count=be+(I?1:0),I&&(C.makeRotationX(-yt/2).setPosition(T,d(T,L,1)+.16,-L).multiply(S.makeScale(W,W*.7,1)),re.setMatrixAt(be,C),re.instanceMatrix.needsUpdate=!0)},densidade:I=>{pt=I,Dt=-1e9}}},Gd=`uniform vec3 uCa,uCb,uCc;
vec3 rampa(float q,vec3 d){vec3 h=corNevoa(d);vec3 c=mix(uCc,uCb,smoothstep(.03,.24,q));c=mix(c,uCa,smoothstep(.17,.55,q));return mix(h,c,smoothstep(-.01,.17,d.y));}
vec3 ceuLiso(vec3 d){float a=acos(clamp(dot(d,uAstro),-1.,1.))/3.1416;return rampa(clamp(a*1.05+max(d.y-uAstro.y,0.)*.45,0.,1.),d);}`,Vd=i=>{let e={uCa:{value:new Fe},uCb:{value:new Fe},uCc:{value:new Fe}},t=new an(new Ra(180,32,20),new gn({side:Bn,depthWrite:!1,uniforms:{...Kt,...e},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uFib;${$a}${Gd}
 void main(){vec3 d=normalize(p),e=normalize(cross(uAstro,vec3(0.,1.,0.))),f=cross(e,uAstro);float a=acos(clamp(dot(d,uAstro),-1.,1.))/3.1416,g=atan(dot(d,f),dot(d,e));
 const float N=15.;float t=(a*1.05+max(d.y-uAstro.y,0.)*.45)*N,i0=floor(t);t+=(.16*sin(g*(5.+i0)+i0*1.7)+.05*sin(g*23.+i0*4.))*smoothstep(.6,2.5,t);float i=floor(t),k=fract(t);
 vec3 c=rampa(clamp((i+.5)/N,0.,1.),d);
 c*=1.-.13*exp(-k*7.)*step(.5,i);c*=1.+.10*smoothstep(.955,.985,k); // sombra da folha de cima e fio claro do corte
 c*=1.+(texture2D(uFib,vec2(g*3.,a*9.)).b-.5)*.16;c=mix(corNevoa(d),c,smoothstep(-.02,.10,d.y));gl_FragColor=vec4(c,1.);}`}));return t.frustumCulled=!1,t.renderOrder=-10,t.layers.enable(1),i.add(t),{m:t,uCeu:e}},Hd=(i,e)=>{let t=rs(12),n=[],s=[],r=(c,u,f,h,d)=>{n.push(c,u,f),s.push(h,d)};for(let c=0;c<4;c++){let u=-98-c*13,f=64,h=[7,10.5,14,18][c],d=t()*9,g=y=>{let m=y/f*2-1;return h+(2.2+c*1.1)*(qe(m*(5+c)+d)*.8+Bt(qe(m*(9-c)+d*2))*1.3+qe(m*27+d)*.18)+m*m*4};for(let y=0;y<f;y++){let m=E=>(E/f*2-1)*150,x=m(y),_=m(y+1),A=g(y),v=g(y+1);for(let[E,M,p]of[[x,-8,0],[_,-8,0],[_,v-.35,.9],[x,-8,0],[_,v-.35,.9],[x,A-.35,.9],[x,A-.35,2],[_,v-.35,2],[_,v,2],[x,A-.35,2],[_,v,2],[x,A,2]])r(E,M,u,c,p)}}let a=new Ot;a.setAttribute("position",new xt(n,3)),a.setAttribute("kv",new xt(s,2));let o={...Kt,...e,uSer:{value:new Fe}},l=new an(a,new gn({side:Tn,uniforms:o,vertexShader:"attribute vec2 kv;varying vec2 k;varying vec3 p;void main(){k=kv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 k;varying vec3 p;uniform vec3 uSer;uniform sampler2D uFib;${$a}void main(){vec3 n=corNevoa(normalize(p-cameraPosition));float fb=texture2D(uFib,p.xy*.03+k.x*.3).b-.5;vec3 c=uSer*(1.+fb*.5);if(k.y>1.5)c=mix(c,n*1.35,.7);float a=mix(.62,.16,k.x/3.)*smoothstep(-2.,11.+k.x*5.,p.y);gl_FragColor=vec4(mix(n,c,a),1.);}`}));return l.frustumCulled=!1,l.layers.enable(1),i.add(l),{m:l,u:o}},Wd=()=>{let i=[Cn(4.4,4.7,1,8,"#e8cf9e",j(0,.5,0)),Cn(4.75,4.85,.16,8,un,j(0,1,0)),Cn(4.2,4.2,.12,8,"#d8693c",j(0,1.12,0)),Cn(5.05,5.05,.18,16,un,j(0,5.1,0)),st(2.2,.35,.7,"#d9c3a0",j(0,.18,5)),st(1.9,.35,.6,"#e6d3b3",j(0,.5,4.7))],e=32;for(let t=0;t<e;t++){let n=t/e*2*yt,s=(t+1)/e*2*yt,r=t%2?.12:0,a=t%2?0:.12,o=(l,c,u)=>[Xt(l)*c,u,qe(l)*c];i.push(di([o(n,5.1,5.1+r),o(s,5.1,5.1+a)],[o(n,2.4,6.55+r),o(s,2.4,6.55+a)],(t>>1)%2?"#d8443c":un),di([o(n,2.5,6.5+r),o(s,2.5,6.5+a)],[o(n,.22,7.7),o(s,.22,7.7)],(t>>1)%2?un:"#d8443c"),Dn([[-.5,0],[.5,0],[.25,-.42],[0,-.56],[-.25,-.42]],(t>>1)%2?"#ffc93c":"#d8443c",j(Xt(n)*5.05,5.02,qe(n)*5.05,0,-n+yt/2),{tr:.7}))}for(let t=0;t<8;t++){let n=(t+.5)/8*2*yt;if(i.push(Cn(.12,.16,4,8,"#fffaf0",j(Xt(n)*3.9,3.1,qe(n)*3.9)),ws(.2,.14,.2,"#ffc93c",j(Xt(n)*3.9,4.95,qe(n)*3.9),0)),t!==1)for(let s=0;s<7;s++){let r=n+(s+.5)/7*yt/4;i.push(st(.06,.8,.06,"#3f8fb5",j(Xt(r)*3.75,1.6,qe(r)*3.75))),s===3&&i.push(st(2.8,.12,.12,"#3f8fb5",j(Xt(r)*3.65,2.05,qe(r)*3.65,0,-r+yt/2)))}}return i.push(Ja(.18,.9,6,"#ffc93c",j(0,8.1,0)),ws(.2,.2,.2,"#ffc93c",j(0,7.75,0),0)),Wi(kt(i),(t,n,s,r,a)=>it(.55,1,Ct(-.1,1,n))*(n>4.2&&a<-.3?.7:1))};var Dv="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Xd=(i,e={})=>{let t=i.getContext(),n=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),s=n?qn:Ln,r=(O={})=>new On(4,4,{type:s,depthBuffer:!1,generateMipmaps:!1,...O}),a=r({depthBuffer:!0,samples:4});a.depthTexture=new Ti(4,4,si);let o=r(),l=[r(),r(),r(),r()],c=r(),u=r(),f=new Vs(-1,1,1,-1,0,1),h=new Ot;h.setAttribute("position",new xt([-1,-1,0,3,-1,0,-1,3,0],3)),h.setAttribute("uv",new xt([0,0,2,0,0,2],2));let d=new an(h),g=new Bs;d.frustumCulled=!1,g.add(d);let y=(O,U,X={})=>new gn({vertexShader:Dv,fragmentShader:"varying vec2 u;"+O,uniforms:U,depthTest:!1,depthWrite:!1,...X}),m=O=>({value:O}),x=new xe,_=y(`uniform sampler2D t;uniform vec2 e;uniform float lim;void main(){vec3 a=texture2D(t,u+e*vec2(-1,-1)).rgb,b=texture2D(t,u+e*vec2(1,-1)).rgb,c=texture2D(t,u+e*vec2(-1,1)).rgb,d=texture2D(t,u+e).rgb;
  // media ponderada pelo inverso do brilho: ponto quente nao pisca
  vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 s=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);
  if(lim>0.){float m=max(s.r,max(s.g,s.b));s*=smoothstep(lim,lim*2.2,m);s=min(s,vec3(6.));}gl_FragColor=vec4(s,1.);}`,{t:m(null),e:m(x),lim:m(0)}),A=y("uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 s=texture2D(t,u).rgb*4.+(texture2D(t,u+e*vec2(1,0)).rgb+texture2D(t,u-e*vec2(1,0)).rgb+texture2D(t,u+e*vec2(0,1)).rgb+texture2D(t,u-e*vec2(0,1)).rgb)*2.+texture2D(t,u+e).rgb+texture2D(t,u-e).rgb+texture2D(t,u+e*vec2(1,-1)).rgb+texture2D(t,u+e*vec2(-1,1)).rgb;gl_FragColor=vec4(s/16.*k,1.);}",{t:m(null),e:m(x),k:m(1)},{blending:_l,blendSrc:Ua,blendDst:Ua,blendEquation:ts}),v=y("uniform sampler2D t,z;uniform vec2 sol;uniform float asp;void main(){float d=texture2D(z,u).r;vec2 q=(u-sol)*vec2(asp,1.);vec3 c=min(texture2D(t,u).rgb,vec3(2.5));gl_FragColor=vec4(c*step(.9985,d)*exp(-dot(q,q)*5.5),1.);}",{t:m(null),z:m(null),sol:m(new xe),asp:m(1)}),E=y("uniform sampler2D t;uniform vec2 sol;uniform float n;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 d=(sol-u)*.72/n,p=u+d*h(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.,k=0.;for(int i=0;i<24;i++){if(float(i)>=n)break;s+=texture2D(t,p).rgb*w;k+=w;w*=.955;p+=d;}gl_FragColor=vec4(s/k,1.);}",{t:m(null),sol:v.uniforms.sol,n:m(16)}),M={t:m(a.texture),t2:m(o.texture),tb:m(l[0].texture),tq:m(l[3].texture),tr:m(u.texture),z:m(a.depthTexture),nf:m(new xe(.1,220)),foco:m(new Et(3.5,9,42,130)),fF:m(0),bl:m(.5),ra:m(.5),raC:m(new Fe("#fff")),bo:m(0),ex:m(1),ct:m(1.05),sa:m(1.05),so:m(new Fe(0,0,0)),al:m(new Fe(1,1,1)),vi:m(.3),asp:m(1),tt:m(0),fl:m(0)},p=y(`uniform sampler2D t,t2,tb,tq,tr,z;uniform vec2 nf;uniform vec4 foco;uniform float fF,bl,ra,bo,ex,ct,sa,vi,asp,tt,fl;uniform vec3 raC,so,al;
 float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 // curva neutra: preserva a cor do papel ate .76 e so entao comprime
 vec3 curva(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.72)return c;float d=.28,n=1.-d*d/(p+d-.72);c*=n/p;float g=1.-1./(.07*(p-n)+1.);return mix(c,vec3(n),g);}
 void main(){vec2 q=u-.5;vec3 c=texture2D(t,u).rgb;
  if(bo>.001){float r=smoothstep(.12,.75,length(q*vec2(1.25,1.)));vec3 s=c;for(int i=1;i<5;i++)s+=texture2D(t,u-q*bo*r*.014*(float(i)+h(gl_FragCoord.xy))).rgb;c=s/5.;}
  if(fF>0.){float d=texture2D(z,u).r,e=nf.x*nf.y/(nf.y-d*(nf.y-nf.x));float k=max(1.-smoothstep(foco.x,foco.y,e),smoothstep(foco.z,foco.w,e)*.8)*fF;c=mix(c,texture2D(t2,u).rgb,smoothstep(0.,1.,k));}
  c+=texture2D(tb,u).rgb*bl;c+=texture2D(tr,u).rgb*raC*ra;
  c*=ex*(1.-vi*smoothstep(.25,1.05,length(q*vec2(mix(1.,asp,.35),1.))*1.3));
  float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sa),0.);c=c*al+so*(1.-smoothstep(0.,.35,l));c=pow(c/.18,vec3(ct))*.18;
  c=curva(c);c+=fl*vec3(.5,.12,.05)*smoothstep(.2,.8,length(q));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(h(gl_FragCoord.xy+tt)-.5)*.014;}`,M),w=(O,U)=>{d.material=O,i.setRenderTarget(U),i.render(g,f)},N=0,P=0,F={raios:16,foco:!0,bloom:!0};return{cena:a,uF:M,c:F,hdr:n,tam(O,U){O=Math.max(8,O|0),U=Math.max(8,U|0),!(O===N&&U===P)&&(N=O,P=U,a.setSize(O,U),o.setSize(O>>1,U>>1),l.forEach((X,q)=>X.setSize(Math.max(2,O>>q+2),Math.max(2,U>>q+2))),c.setSize(O>>2,U>>2),u.setSize(O>>2,U>>2),M.asp.value=v.uniforms.asp.value=O/U)},amostras(O){a.samples!==O&&(a.samples=O,a.dispose())},faz(O,U){let X=i.autoClear;i.autoClear=!1;let q=(G,te,Y=0)=>{_.uniforms.t.value=G.texture,_.uniforms.e.value.set(.5/G.width,.5/G.height).multiplyScalar(2),_.uniforms.lim.value=Y,w(_,te)};if(M.fF.value=F.foco?1:0,(F.bloom||F.foco)&&(q(a,o),F.bloom)){q(o,l[0],1.05);for(let G=1;G<4;G++)q(l[G-1],l[G]);for(let G=3;G>0;G--)A.uniforms.t.value=l[G].texture,A.uniforms.e.value.set(1/l[G].width,1/l[G].height),A.uniforms.k.value=.9,w(A,l[G-1])}F.bloom||(M.bl.value=0);let K=F.raios>0&&U>.01;M.ra.value=K?U:0,K&&(v.uniforms.t.value=F.foco||F.bloom?o.texture:a.texture,v.uniforms.z.value=a.depthTexture,v.uniforms.sol.value.copy(O),w(v,c),E.uniforms.t.value=c.texture,E.uniforms.n.value=F.raios,w(E,u)),w(p,null),i.autoClear=X},compila(){let O=[];for(let U of[_,A,v,E])d.material=U,i.setRenderTarget(o),i.compile(g,f);d.material=p,i.setRenderTarget(null),i.compile(g,f)},solta(){[a,o,...l,c,u].forEach(O=>O.dispose()),a.depthTexture.dispose(),h.dispose(),[_,A,v,E,p].forEach(O=>O.dispose())}}};var{sin:vn,cos:gc,PI:qd,min:Nv,max:pi,abs:Uv,exp:Fv,random:Ov}=Math,Js=(i,e,t)=>Nv(t,pi(e,i)),$n=(i,e,t)=>i+(e-i)*t,Yd=(i,e,t)=>(t=Js((t-i)/(e-i),0,1),t*t*(3-2*t)),Bv=`
 float dH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float dN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(dH(i),dH(i+vec3(1,0,0)),f.x),mix(dH(i+vec3(0,1,0)),dH(i+vec3(1,1,0)),f.x),f.y),mix(mix(dH(i+vec3(0,0,1)),dH(i+vec3(1,0,1)),f.x),mix(dH(i+vec3(0,1,1)),dH(i+vec3(1)),f.x),f.y),f.z);}
 float dP(vec3 p){return dN(p*vec3(9,26,11))*.45+dN(p*vec3(38,17,30)+7.)*.33+dN(p*vec3(70,90,64))*.22;}`;function Zd(i){let e=new DataView(i),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),s=4+t,r={luzB:{value:new Fe(1,.75,.45)},trans:{value:.85},brasa:{value:0}},a=(M,p)=>{let w=new _s({vertexColors:!0,roughness:.86,metalness:0,...M});return w.onBeforeCompile=N=>{Object.assign(N.uniforms,r),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRe=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRe;uniform vec3 luzB;uniform float trans,brasa;`+Bv).replace("#include <color_fragment>",`#include <color_fragment>
float fib=dP(vRe);diffuseColor.rgb*=.90+.20*fib;`+(p?"float vei=abs(dN(vRe*vec3(7,3,7)+3.)-.5);diffuseColor.rgb*=1.-.16*(1.-smoothstep(.0,.05,vei));":"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     {vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(fib),hy=dFdy(fib);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-.009*g);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(p?`#if NUM_DIR_LIGHTS>0
     {float k=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*diffuseColor.rgb*directionalLights[0].color*k*trans*.55;}
     #endif
     totalEmissiveRadiance+=diffuseColor.rgb*luzB*.05;`:"{float bo=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*luzB*bo*.35;}")+(p?"":`
totalEmissiveRadiance+=vec3(1.,.35,.06)*brasa*smoothstep(1.25,1.75,vRe.z)*smoothstep(.62,.5,vRe.y);`))},w.customProgramCacheKey=()=>"dragao"+(p?1:0),w},o={corpo:a({side:Tn}),asa:a({side:Tn,roughness:.72},!0),brilho:new _s({vertexColors:!0,roughness:.13}),luz:new ji({color:"#fff"})},l={},c=[];n.ossos.forEach(([M,p,w,N,P])=>{let F=new Ar;F.name=M;let O=p<0?[0,0,0]:n.ossos[p].slice(2);F.position.set(w-O[0],N-O[1],P-O[2]),F.userData.p=F.position.clone(),p>=0&&c[p].add(F),c.push(F),l[M]=F});let u=new Pn,f=new Pn;f.rotation.y=qd,u.add(f),f.add(c[0]),u.updateMatrixWorld(!0);let h=n.ossos.map(([,,M,p,w])=>new ft().makeTranslation(-M,-p,-w)),d=new da(c,h),g=[],y=M=>M<=.04045?M/12.92:((M+.055)/1.055)**2.4,m=new Float32Array(256).map((M,p)=>y(p/255));for(let M in n.g){let p=n.g[M],w=new Ot,N=(G,te,Y,oe,Me)=>w.setAttribute(G,new tn(te,Y,Me)),P=new Float32Array(p.n*3),F=new Int16Array(i,s+p.p,p.n*3),O=new Float32Array(p.n*3),U=new Uint8Array(i,s+p.c,p.n*4),X=new Float32Array(p.n*3),q=new Int8Array(i,s+p.N,p.n*4);for(let G=0;G<p.n*3;G++)P[G]=F[G]/8e3;for(let G=0;G<p.n;G++)for(let te=0;te<3;te++)O[G*3+te]=m[U[G*4+te]],X[G*3+te]=q[G*4+te]/127;N("position",P,3),N("normal",X,3),N("color",O,3),N("skinIndex",new Uint8Array(i,s+p.j,p.n*4),4),N("skinWeight",new Uint8Array(i,s+p.w,p.n*4),4,0,!0),w.setIndex(new tn(new Uint16Array(i,s+p.i,p.t),1));let K=new fa(w,o[M]);K.frustumCulled=!1,K.castShadow=M!=="luz",K.receiveShadow=M==="corpo",K.bind(d,new ft),f.add(K),g.push(K)}let x=new cn;x.position.set(0,0,.72),l.mandibula.add(x);let _={f:0,amp:.55,pl:0,vx:0,vy:0,fx:Array(8).fill(0),fy:Array(8).fill(0),olX:0,olY:0,bo:0,pis:2,pf:0,cabX:0,cabY:0,fe:0,me:0,ac:0,pvx:0,z:0},A=0,v=(M,p)=>1-Fv(-M*p);function E(M,p={}){A+=M;let w=-(p.vx||0),N=p.vy||0;_.vx=$n(_.vx,w,v(7,M)),_.vy=$n(_.vy,N,v(7,M)),_.ac=$n(_.ac,Js((w-_.pvx)/pi(M,.004)*.01,-1,1),v(6,M)),_.pvx=w;let P=Js(_.vy/6,-1,1),F=p.rapido||0,O=Yd(-.15,-.75,P)*.95;O=pi(O,F*.8),p.parado||(O=pi(O,Yd(.72,.9,vn(A*.63)+.12*vn(A*1.7))*(1-Uv(P))*.75)),_.pl=$n(_.pl,O,v(4,M)),_.amp=$n(_.amp,(.62+.22*pi(0,P))*(1-.86*_.pl),v(6,M)),_.f+=M*(6.6+3.6*pi(0,P)+(p.fogo?.8:0))*(1-.35*_.pl);let U=_.f+.38*vn(_.f),X=gc(U),q=vn(U),K=pi(0,-q)*(1-_.pl),G=_.amp,te=_.pl*.018*vn(A*21);for(let[ge,Pe]of[["D",1],["E",-1]]){let ve=Js(_.vx*.05*Pe,-.3,.3);l["asa1"+ge].rotation.set(-.1*q*(1-_.pl)-.05,Pe*(.16*K+.3*F-.05+.1*pi(0,-ve)),Pe*(.16+G*X+.12*_.pl+ve*.45),"ZYX"),l["asa2"+ge].rotation.set(0,Pe*(.42*K+.22*F-.03),Pe*(-.1+G*.62*gc(U-.95)-.1*_.pl),"ZYX");for(let ce=1;ce<=4;ce++){let Ze=(ce-1)/3;l[`dedo${ce}${ge}`].rotation.set(0,Pe*$n(.4,-.1,Ze)*(K+.35*F),Pe*(G*.42*gc(U-1.55-Ze*.25)-.05+te*(4-ce)*Pe),"ZYX")}l["orelha"+ge].rotation.set(0,Pe*(.1+.28*F+.35*(p.medo||0)+.05*vn(A*9+Pe)),Pe*(-.05-.45*(p.dano||0)-.3*(p.medo||0)+.14*(p.feliz||0)+.06*vn(_.f-.8)-Js(_.vy*.03,-.2,.2)),"ZYX"),l["braco"+ge].rotation.set(.18*vn(_.f-1.2)*(1-_.pl)-.25+_.vy*.03,0,Pe*(.05+.1*(p.feliz||0))+_.ac*.3),l["mao"+ge].rotation.x=-.35+.12*vn(_.f-1.8),l["perna"+ge].rotation.set(.1*vn(_.f-1.6+Pe*.4)+_.vy*.04-.05,_.ac*.35,0),l["pe"+ge].rotation.x=.14*vn(_.f-2.4+Pe*.4)+.15}let Y=(1-_.pl)*G;l.raiz.position.y=-.13*Y*gc(U-.35)*1,l.peito.rotation.set(-.05*Y*q-P*.1,_.vx*.018,0),l.quadril.rotation.set(.07*Y*q+P*.08,-_.vx*.022,0);let oe=_.vx*.055,Me=_.vy*.042;for(let ge=0;ge<8;ge++){let Pe=v(15-ge*1.2,M);_.fx[ge]=$n(_.fx[ge],oe,Pe),_.fy[ge]=$n(_.fy[ge],Me,Pe),oe=_.fx[ge],Me=_.fy[ge];let ve=ge/7;l["cauda"+ge].rotation.set(_.fy[ge]*(.35+ve*.4)+.055*(.4+ve)*vn(_.f-1-ge*.55)*(1-.5*_.pl),-_.fx[ge]*(.35+ve*.45)+.045*(.3+ve)*vn(A*2.1-ge*.6)+(p.feliz||0)*.16*vn(A*9-ge*.7),_.fx[ge]*.06)}let Ie=p.olho||[0,0],Qe=Js(-Ie[0],-1,1),ne=Js(Ie[1],-1,1);_.cabX=$n(_.cabX,ne,v(6,M)),_.cabY=$n(_.cabY,Qe,v(6,M)),_.olX=$n(_.olX,Qe,v(16,M)),_.olY=$n(_.olY,ne,v(16,M)),l.pescoco.rotation.set(-_.cabX*.16+.05*Y*q+(p.fogo||0)*.08,_.cabY*.22,0),l.cabeca.rotation.set(-_.cabX*.22+.05*Y*vn(U-.5)-(p.fogo||0)*.12+(p.dano||0)*.25*vn(A*30),_.cabY*.34,-_.cabY*.1+(p.rola||0)*.6+.04*vn(A*1.3));for(let ge of"DE")l["olho"+ge].rotation.set(-_.olY*.26,_.olX*.3,0);_.fe=$n(_.fe,p.fogo?1:0,v(p.fogo?26:9,M)),_.bo=$n(_.bo,pi(p.dano?.5:0,(p.feliz||0)*(.3+.1*vn(A*8)),p.boca||0),v(10,M)),l.mandibula.rotation.x=pi(_.fe*(.6+.05*vn(A*47)),_.bo),r.brasa.value=_.fe*(1.2+.4*vn(A*39)),_.pis-=M,_.pis<0&&(_.pf=1,_.pis=1.6+Ov()*3.4),_.pf=pi(0,_.pf-M*6);let Ce=pi(vn(_.pf*qd)*1.55,(p.dano||0)*1.35,(p.feliz||0)*.3,_.fe*.22)-(p.medo||0)*.28;l.palpD.rotation.x=l.palpE.rotation.x=Ce}return{g:u,O:l,mats:o,uni:r,malhas:g,boca:x,anima:E,E:_,solta(){g.forEach(M=>M.geometry.dispose()),Object.values(o).forEach(M=>M.dispose()),d.dispose()}}}var dh=["Fim de tarde","Lusco-fusco","Noite de festa"],St=(i,e=1)=>new Fe(i).multiplyScalar(e),ph=[{ca:St("#2f8fb8"),cb:St("#a9c9b8"),cc:St("#ffd994"),nev:St("#e3b48a",.92),nevS:St("#ffcf8c"),ser:St("#6f8794"),sol:St("#ffd8a4",3.9),hc:St("#c4dcec",1.15),hb:St("#a98a62",1.05),ref:St("#fff0dc",.95),luzB:St("#ffd9a0",.9),raC:St("#ffcf8c"),so:St("#160c08",.35),al:St("#fffbf4"),np:[28,.0155,.045,1.5],nt:0,ex:.94,ct:1.1,sa:.98,vi:.3,ra:.2,bl:.2},{ca:St("#40307f"),cb:St("#a9527f"),cc:St("#f0956c"),nev:St("#b06a86",.9),nevS:St("#f79a78"),ser:St("#553c74"),sol:St("#ffa57c",3),hc:St("#9a8ad8",1.4),hb:St("#8a5a5c",1.3),ref:St("#dccbff",.85),luzB:St("#ffa070",1.9),raC:St("#ff9a70"),so:St("#140a22",.6),al:St("#fff8f6"),np:[26,.0165,.06,1.5],nt:.5,ex:1,ct:1.08,sa:.98,vi:.36,ra:.2,bl:.26},{ca:St("#0b1036"),cb:St("#2c2c72"),cc:St("#7c86d0"),nev:St("#2e3070"),nevS:St("#6068b4"),ser:St("#1c1f52"),sol:St("#a4b6ff",2.1),hc:St("#6874cc",1.3),hb:St("#4a3f78",1.15),ref:St("#e2d0ea",1.25),luzB:St("#8fa8ff",3),raC:St("#98a8ff"),so:St("#070a24",.7),al:St("#fbf8ff"),np:[24,.0165,.08,1.5],nt:1,ex:1.12,ct:1.05,sa:1.06,vi:.42,ra:.18,bl:.32}],mh=[{dpr:1.75,am:4,sm:2048,nl:8,ref:1,foco:!0,raios:20,cap:1,po:260},{dpr:1.3,am:4,sm:1024,nl:5,ref:0,foco:!1,raios:12,cap:.6,po:160},{dpr:1,am:2,sm:0,nl:3,ref:0,foco:!1,raios:0,cap:.35,po:80}];function tS(i,e={}){if(!document.getElementById("dp-f")){let v=document.createElement("link");v.id="dp-f",v.rel="stylesheet",v.href="https://fonts.googleapis.com/css2?family=Londrina+Solid:wght@400;900&display=swap",document.head.append(v)}i.innerHTML='<style>.dp{position:fixed;inset:0;z-index:9999;background:#f0a36a;font:400 22px/1.25 "Londrina Solid",Impact,sans-serif;color:#3a2340;outline:none;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}.dp canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.dp button{font:400 21px/1 "Londrina Solid",Impact,sans-serif;color:#3a2340;background:#fff3dc;border:0;border-radius:4px;padding:12px 16px;cursor:pointer;box-shadow:0 3px 0 #0003;letter-spacing:.02em}.dp button:hover{background:#fff}.dp button:focus-visible{outline:3px solid #3a2340;outline-offset:2px}.dp-t{position:absolute;top:max(12px,env(safe-area-inset-top));left:14px;right:14px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;pointer-events:none}.dp-t>*{pointer-events:auto}.dp-h{display:flex;gap:10px;align-items:center;background:#fff3dc;padding:8px 14px;border-radius:4px;box-shadow:0 3px 0 #0003;font-size:25px;transform:rotate(-1.2deg);pointer-events:none}.dp-h svg{width:27px;height:27px;display:block}.dp-h .v{display:flex;gap:3px}.dp-h .v svg.x{opacity:.2}.dp-b{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.dp-r{position:absolute;left:50%;bottom:max(20px,env(safe-area-inset-bottom));width:min(300px,44vw);transform:translateX(-50%);height:18px;background:#3a234055;border-radius:3px;overflow:hidden}.dp-r i{display:block;height:100%;background:#ffb22e;transform-origin:0 50%}.dp-r.vz i{background:#d8443c}.dp .dp-fg{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));width:104px;height:104px;border-radius:50%;background:#ff7a2e;color:#fff;font-size:27px;display:none;touch-action:none}.dp.toque .dp-fg{display:block}.dp-a{position:absolute;left:50%;top:21%;transform:translate(-50%,0) rotate(-2deg);background:#fff3dc;padding:9px 20px;border-radius:4px;font-size:30px;box-shadow:0 3px 0 #0003;opacity:0;transition:opacity .25s;white-space:nowrap;pointer-events:none}.dp-a.on{opacity:1}.dp-m{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:70px max(6vw,22px) 26px;pointer-events:none}.dp-m>div{pointer-events:auto;max-width:430px}.dp-m h2{font:900 clamp(58px,9vw,118px)/.82 "Londrina Solid",Impact,sans-serif;margin:0 0 16px;color:#fff3dc;text-shadow:0 3px 0 #c9553a,0 6px 0 #3a234055;letter-spacing:0}.dp-m p{margin:0 0 14px;font-size:clamp(21px,2vw,25px);max-width:24em}.dp-m .cx{background:#fff3dc;padding:18px 20px;border-radius:4px;box-shadow:0 5px 0 #0003;transform:rotate(-.6deg)}.dp .go{background:#d8443c;color:#fff;font-size:30px;padding:15px 34px}.dp .go:hover{background:#ec5148}.dp-c{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#f3b679;transition:opacity .5s;z-index:3}.dp[data-t=carga] .dp-c,.dp-c.vai{display:flex}.dp-c.vai{opacity:0;pointer-events:none}.dp-c>div{background:#fff3dc;padding:18px 26px;border-radius:4px;box-shadow:0 5px 0 #0003;transform:rotate(-1deg);font-size:26px;text-align:center;max-width:300px}.dp-c button{margin-top:12px}.dp-c svg{display:block;margin:0 auto 8px;width:64px;height:64px;animation:dpd 1.3s ease-in-out infinite alternate}@keyframes dpd{to{transform:rotate(-10deg) translateY(-5px)}}@media(prefers-reduced-motion:reduce){.dp-c svg{animation:none}}.dp[data-t=carga] .dp-m,.dp[data-t=carga] .dp-t{z-index:4}.dp[data-t=carga] .dp-h,.dp[data-t=carga] [data-m=som],.dp[data-t=carga] [data-m=cheia]{display:none!important}@media(max-width:700px){.dp[data-t=joga] .dp-b{flex-wrap:nowrap}.dp[data-t=joga] .dp-b button{padding:11px 9px;font-size:16px}}.dp-e{display:flex;gap:4px;margin:0 0 10px}.dp-e svg{width:52px;height:52px}.dp[data-t=joga] .dp-m,.dp:not([data-t=joga]) .dp-h,.dp:not([data-t=joga]) .dp-r,.dp:not([data-t=joga]) .dp-fg{display:none!important}@media(max-width:700px){.dp-m{justify-content:flex-end}.dp button{padding:12px 11px;font-size:18px}.dp-h{font-size:21px;padding:7px 9px;gap:6px;white-space:nowrap}.dp-b{gap:6px}.dp[data-t=joga] [data-m=cheia]{display:none}.dp-h svg{width:22px;height:22px}.dp-a{font-size:25px}.dp-r{left:18px;transform:none;bottom:max(40px,env(safe-area-inset-bottom));width:46vw}}@media(max-height:480px){.dp-m{justify-content:center;padding-top:56px}.dp-m h2{font-size:52px;margin-bottom:8px}.dp-m p{font-size:18px;margin-bottom:8px}.dp-m .cx{padding:12px 14px}}</style><div class="dp" tabindex="0" data-t="carga" aria-label="Jogo Drag\xE3o de Papel"><div class="dp-t"><div class="dp-h"><span class="v"></span><svg viewBox="0 0 24 24"><path d="M9 2h6v3c4 1 6 4 6 7s-2 6-6 7v3H9v-3c-4-1-6-4-6-7s2-6 6-7z" fill="#ff9a2e"/></svg><span class="n">0</span></div><span></span><div class="dp-b"><button data-m="som">Som ligado</button><button data-m="cheia">Tela cheia</button><button data-m="sair">Sair</button></div></div><div class="dp-a" aria-live="polite"></div><div class="dp-r"><i></i></div><button class="dp-fg">Fogo</button><div class="dp-m"><div></div></div><div class="dp-c" role="status"><div></div></div></div>';let t=i.querySelector(".dp"),n=v=>t.querySelector(v),s=matchMedia("(prefers-reduced-motion:reduce)").matches,r;try{r=new uc({antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch(v){throw i.innerHTML="",v}t.prepend(r.domElement),r.shadowMap.enabled=!0,r.shadowMap.type=Hs,r.debug.checkShaderErrors=!!e.manual;let a=new Bs,o=new Gn(56,1,.1,220),l=[],c=(v,E,M,p)=>{v.addEventListener(E,M,p),l.push(()=>v.removeEventListener(E,M,p))},u=!0,f=0,h=null,d=null,g=[],y=()=>{u&&(u=!1,cancelAnimationFrame(f),l.forEach(v=>v()),d?.disconnect(),h?.close(),g.forEach(v=>v()),a.traverse(v=>{v.geometry?.dispose();for(let E of[].concat(v.material||[]))E.dispose?.();v.isInstancedMesh&&v.dispose()}),r.dispose(),r.forceContextLoss?.(),r.domElement.remove(),e.sair?e.sair():i.innerHTML="")};e.sair?n("[data-m=sair]").onclick=y:n("[data-m=sair]").hidden=!0,c(t,"keydown",v=>{v.key==="Escape"&&!document.fullscreenElement&&y()});let m={F:t,sai:y,R:r,S:a,cam:o},x=v=>n(".dp-c>div").innerHTML=v,_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 13 12 3l10 10-6 1-4 7-4-7z" fill="#e2453a"/><path d="M12 3v18l4-7 6-1z" fill="#a92f2b"/></svg>';m.pronto=(async()=>{let v;for(;;){x(_+"Dobrando o drag\xE3o\u2026");try{let E=await fetch(e.dragao||new URL("dragao.bin",import.meta.url));if(!E.ok)throw 0;v=await E.arrayBuffer();break}catch{if(!u)return;await new Promise(E=>{x("O drag\xE3o n\xE3o chegou. Confira a internet.<br><button>Tentar de novo</button>"),n(".dp-c button").onclick=E})}}if(await new Promise(E=>setTimeout(E,30)),!!u)return await A(v),m})(),t.focus({preventScroll:!0});let A=async v=>{let E=Ud();Kt.uFib.value=E.fib,Kt.uAma.value=E.ama,g.push(()=>{E.fib.dispose(),E.ama.dispose()}),Kt.uVento.value=s?.35:1;let M=(R={},V={})=>lh(new _s({vertexColors:!0,side:Tn,roughness:.88,metalness:0,...V}),R),p=M(),w=M({em:0,tr:.35}),N=M({em:.92,sempre:1,lanterna:1}),P=M({em:1.9,lanterna:1}),F=M({em:3.2,sempre:1,chama:1}),O=M({fibra:.6,em:0,tr:.25},{roughness:.42,metalness:.1,emissive:"#8fa0b8",emissiveIntensity:.42}),U=Vd(a),X=Hd(a,U.uCeu),q=M({amassa:1.5,esc:.3}),K=(R,V=p,he=!0)=>{let pe=new an(R,V);return pe.castShadow=he,pe.receiveShadow=!0,pe.layers.enable(1),pe},G=(()=>{let R=rs(2026),V=[],he=0,pe=3,Xe=0;for(let ht=70,dt=0;ht<Vt-70;ht+=27,dt++){let sn=dn(2,En(ht/Vt*3)),rn=(R()-.5)*8.6,Jt=1.7+R()*3.6,fn=3+(dt%4===3?1:0);if(dt%5!==4)for(let mn=0;mn<fn;mn++){let Sn=(mn+1)/fn;V.push({t:"lan",s:ht+mn*5.2,x:it(he,rn,Sn),y:it(pe,Jt,Sn)+.5*qe(Sn*yt),c:Xe++%3})}else V.push({t:"aro",s:ht+8,x:rn*.7,y:Lt(Jt,2.6,4.6)});let Ut=ht+19;if(dt>0){let mn=R(),Sn=rn>0?-1:1;sn===0?dt%2&&V.push({t:"cx",s:Ut,x:rn+Sn*(R()<.35?0:2.6),n:2+En(R()*2)}):sn===1?mn<.52?V.push({t:"nuv",s:Ut,x:Lt(rn+Sn*3.4,-5,5),y:4.2+R()*.5}):V.push({t:"cx",s:Ut,x:rn,n:3+En(R()*2)}):mn<.45?V.push({t:"tes",s:Ut,x:rn*.5,y:Lt(Jt+.6,2,4.8),a:2.2+R()*1.4,f:R()*6}):mn<.75?V.push({t:"nuv",s:Ut,x:Lt(rn+Sn*3.2,-5,5),y:4.3}):V.push({t:"cx",s:Ut,x:rn,n:4})}he=rn,pe=Jt}return{l:V.sort((ht,dt)=>ht.s-dt.s),n:Xe}})(),te=kd(a,{p,chao:q,bal:P,fogo:F,uCeu:U.uCeu},E,G),Y=new Rr("#fff",1),oe=new Rr("#fff",1),Me=new Da("#fff","#caa",1);Y.castShadow=!0,Object.assign(Y.shadow.camera,{left:-25,right:25,top:30,bottom:-24,near:1,far:95}),Y.shadow.bias=-9e-4,Y.shadow.normalBias=.05,Y.shadow.radius=2.6,Y.target.position.set(0,0,-14),oe.position.set(-5,9,14);for(let R of[Y,oe,Me])R.layers.enable(1);a.add(Y,Y.target,oe,oe.target,Me);let Ie=new ji({vertexColors:!0}),Qe=R=>(R.deleteAttribute("aP"),R),ne=new Pn;a.add(ne);let Ce=K(Qe(kt([Tt(_n(7,40),"#ffe9a8",j(),.5),Tt(_n(9.2,32,R=>R%2?1:.84),"#ffb64a",j(0,0,-.7),.4,"#ffd98a"),Tt(_n(11.4,24,R=>R%2?1:.86,.1),"#ff9a3c",j(0,0,-1.4),.4,"#ffc06a")])),Ie,!1),ge=K(Qe(kt([Tt(_n(7,40),"#f4ecd2",j(),.5),Tt(_n(1.5,16),"#d6cbb0",j(-2.4,1.8,.35),.3),Tt(_n(1,14),"#d6cbb0",j(2.2,-2,.35),.3),Tt(_n(.7,12),"#d6cbb0",j(1.6,3,.35),.3),Tt(_n(8.3,36,R=>R%2?1:.93),"#6f78b8",j(0,0,-.8),.3,"#98a2dc")])),Ie,!1);Ce.receiveShadow=ge.receiveShadow=!1,ne.add(Ce,ge);let Pe=(()=>{let R=Tt(_n(.55,10,Xe=>Xe%2?.42:1,yt/2),"#fff3c4",j(),.1),V=new hi(Qe(R),new ji({color:"#fff3c4",transparent:!0,opacity:0,depthWrite:!1}),60),he=rs(5),pe=new cn;for(let Xe=0;Xe<60;Xe++)pe.position.set((he()-.5)*230,20+he()*66,-150),pe.rotation.z=he()*3,pe.scale.setScalar(.6+he()*1.5),pe.updateMatrix(),V.setMatrixAt(Xe,pe.matrix);return V.frustumCulled=!1,V.renderOrder=-5,V.layers.enable(1),a.add(V),V})(),ve=(R,V=.55)=>Tt([...Array(33)].map((he,pe)=>{let Xe=pe/32*yt,ht=1+.16*Bt(qe(Xe*4.5));return[Xt(Xe)*2.6*ht,qe(Xe)*1.25*ht]}).concat([[-2.6,-.35],[2.6,-.35]]),R,j(),.16,{tr:V}),He=new hi(kt([ve("#fffaf0",.8),ve("#ffffff",.8).applyMatrix4(j(.7,-.25,.5,0,0,0,.72)),st(.03,22,.03,un,j(-.6,12,0))]),p,11);He.frustumCulled=!1,He.layers.enable(1),a.add(He);let ce=Zd(v),Ze=new Pn,Je=new Pn,tt=e.escala||.64;Ze.add(Je),Je.add(ce.g),ce.g.scale.setScalar(tt),a.add(Ze);for(let R in ce.mats)R!=="luz"&&lh(ce.mats[R],{fibra:0,amassa:0,em:0,tr:R==="asa"?.55:0,chave:"dr"+R});ce.malhas.forEach(R=>R.layers.enable(1)),g.push(()=>ce.solta());let se=[[0,-.62],[.27,-.62],...Array.from({length:13},(R,V)=>{let he=V/12,pe=it(-.56,.56,he);return[(.3+.42*Math.sqrt(xn(0,1-(pe/.66)**2)))*(V%2?1:.9),pe]}),[.27,.62],[0,.62]].map(R=>new xe(...R)),Te=R=>kt([Xn(new Ea(se,14),"#fff",j(),{em:1,tinta:1,tr:.4}),Cn(.27,.3,.13,10,"#d8443c",j(0,.68,0)),Cn(.3,.27,.13,10,"#d8443c",j(0,-.65,0)),Cn(.31,.31,.035,10,"#ffc93c",j(0,.6,0)),Cn(.31,.31,.035,10,"#ffc93c",j(0,-.58,0)),...[-.12,0,.12].map(V=>Dn([[V-.035,-.7],[V+.035,-.7],[V*1.7+.03,-1.22],[V*1.7-.03,-1.22]],"#ffc93c",null,{tr:.5,ve:(he,pe)=>xn(0,-pe-.7)*.5})),...R?[st(.028,14,.028,un,j(0,7.7,0))]:[]]),ye=(R,V,he,pe=!0)=>{let Xe=new hi(R,V,he);return Xe.instanceMatrix.setUsage(zi),Xe.instanceColor=new Vn(new Float32Array(he*3).fill(1),3),Xe.frustumCulled=!1,Xe.castShadow=pe,Xe.receiveShadow=!0,Xe.layers.enable(1),a.add(Xe),Xe},Oe=Te(1),we=ye(Oe,N,40),je=ye(Oe,w,40),We=ye(Te(0),N,14),rt=["#ff9a1c","#ff7420","#ffbe2c"].map(R=>new Fe(R)),Ke=new Fe("#8e97bb"),wt=["#d3a470","#c4915c","#dcb380"].map(R=>new Fe(R)),B=(R,V,he,pe)=>[-1,1].map(Xe=>st(R,.025,.04,"#f0d9ae",j(0,V+Xe*.06,he)).applyMatrix4(j(0,0,0,0,pe))).concat(Array.from({length:14},(Xe,ht)=>st(.02,.13,.03,"#8f6a40",j(-R/2+(ht+.5)*R/14,V,he,0,0,ht%2?.55:-.55)).applyMatrix4(j(0,0,0,0,pe)))),jt=Wi(kt([st(1.9,1.2,1.9,"#fff",j(),{tinta:1}),st(.34,1.22,1.92,"#f0dcae"),...B(1.9,.54,.965,0),...B(1.9,.54,.965,yt/2),...B(1.9,.54,.965,-yt/2),...[-1,1].map(R=>st(.92,.03,1.86,"#e9c68f",j(R*.5,.63+.05,0,0,0,R*.1),{tinta:1})),...[0,.3].map(R=>Tt([[-.05,-.17],[.05,-.17],[.05,.02],[.12,.02],[0,.2],[-.12,.02],[-.05,.02]],"#8a4a32",j(.48+R,-.14,.96),.02,"#8a4a32")),st(.5,.03,.02,"#8a4a32",j(.63,-.37,.96)),st(.55,.3,.02,un,j(-.58,-.22,.96)),st(.4,.03,.03,"#9a8a78",j(-.58,-.17,.96)),st(.3,.03,.03,"#9a8a78",j(-.63,-.25,.96))]),(R,V)=>it(.62,1,Ct(-.62,-.1,V))),pt=ye(jt,p,30),Dt=kt([ve("#6f7fa3").applyMatrix4(j(0,0,0,0,0,0,.86)),ve("#8d9cbd").applyMatrix4(j(.35,-.2,.45,0,0,0,.68)),ve("#5a688c").applyMatrix4(j(-.4,.15,-.45,0,0,0,.74)),st(.03,12,.03,un,j(0,7,0))]),Se=Tt([[0,.42],[.13,.02],[.1,-.13],[0,-.18],[-.1,-.13],[-.13,.02]].reverse(),"#4fa8e8",j(),.06,{tr:.6}),Wt=R=>kt([Tt([[-.17,-.1],[.2,-.1],[.2,.7],[.03,1.9]],"#dfe8f0",j(R*.02,.1,R*.05),.07,"#ffffff")]),et=R=>kt([Tt(_n(.42,18),"#e2453a",j(-R*.32,-.72,R*.05),.13),Tt(_n(.21,14),un,j(-R*.32,-.72,R*.05),.16),st(.16,.55,.1,"#e2453a",j(-R*.1,-.25,R*.05,0,0,-R*.4)),st(.02,12,.02,un,j(0,6.2,0))]),ot=[Wt(1),Wt(-1)],C=[et(1),et(-1)],S=Cn(.09,.09,.3,8,"#ffc93c",j(0,0,0,yt/2)),Z=kt([...Array(20)].map((R,V)=>{let he=V/20*2*yt;return Tt([[-.34,0],[0,-.62],[.34,0]],["#e2453a","#ffc93c","#3f8fb5","#57a567","#fff3dc"][V%5],j(Xt(he)*2.35,qe(he)*2.35,0,0,0,he-yt/2),.05,{tr:.7})}).concat([Xn(new Ia(2.4,.06,6,40),"#ffd76a")])),ue=K(Wd());ue.visible=!1,a.add(ue);let re=Array.from({length:14},(R,V)=>{let he=V/14*2*yt,pe=V%2?6.6:5.2;return[Xt(he)*pe,V%2?4.1:3.2,qe(he)*pe]}),_e=new Pn;_e.visible=!1;{let R=new hi(Se,p,1);_e.add(K(Dt),R,K(ot[0],O)),_e.children.forEach(V=>V.frustumCulled=!1)}a.add(_e);let be=(()=>{let R=new Ir;R.index=new tn(new Uint16Array([0,1,2,0,2,3]),1),R.setAttribute("position",new xt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));let V=72,he=new Vn(new Float32Array(V*4),4).setUsage(zi),pe=new Vn(new Float32Array(V*3),3).setUsage(zi);R.setAttribute("aO",he),R.setAttribute("aC",pe);let Xe=new an(R,new gn({transparent:!0,depthWrite:!1,blending:Nr,vertexShader:"attribute vec4 aO;attribute vec3 aC;varying vec2 u;varying vec3 c;void main(){u=position.xy;vec4 v=viewMatrix*vec4(aO.xyz,1.);float d=-v.z;c=aC*(1.-smoothstep(60.,115.,d))*smoothstep(1.,5.,d);v.xy+=position.xy*aO.w;v.z+=.5;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u),a=max(0.,1.-r);gl_FragColor=vec4(c*(a*a*.55+pow(a,6.)*.6),1.);}"}));Xe.frustumCulled=!1,Xe.renderOrder=5,Xe.layers.enable(1),a.add(Xe);let ht=0;return{zera(){ht=0},poe(dt,sn,rn,Jt,fn,Zn){ht<V&&Zn>.01&&(he.array.set([dt,sn,rn,Jt],ht*4),pe.array.set([fn.r*Zn,fn.g*Zn,fn.b*Zn],ht*3),ht++)},sobe(){R.instanceCount=ht;for(let dt of[he,pe])dt.clearUpdateRanges(),dt.addUpdateRange(0,ht*dt.itemSize),dt.needsUpdate=!0}}})(),ee={value:0},ae=(R,V,he)=>{let pe=new Ir;pe.setAttribute("position",V.attributes.position),pe.setAttribute("color",V.attributes.color),pe.setAttribute("normal",V.attributes.normal);let Xe=zi,ht=new Vn(new Float32Array(R*4).fill(-99),4).setUsage(Xe),dt=new Vn(new Float32Array(R*4).fill(1),4).setUsage(Xe),sn=new Vn(new Float32Array(R*4),4).setUsage(Xe),rn=new Vn(new Float32Array(R*3).fill(1),3);pe.setAttribute("aO",ht),pe.setAttribute("aV",dt),pe.setAttribute("aE",sn),pe.setAttribute("aK",rn),pe.instanceCount=R;let Jt=new an(pe,new gn({side:Tn,uniforms:{uR:ee,uNoite:Kt.uNoite},vertexShader:`attribute vec4 aO,aV,aE;attribute vec3 aK;attribute vec4 color;varying vec3 c;varying float f;varying vec2 u;uniform float uR,uNoite;
   mat3 rot(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y);}
   void main(){float t=uR-aO.w;f=t/aV.w;u=position.xy;if(f<0.||f>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=aO.xyz+aV.xyz*t;p.y-=.5*aE.z*t*t;float e=aE.x*${he?"(.45+1.5*f-1.35*f*f)":"(1.-f*f*.7)"};
   e*=1.-smoothstep(${he?"0.,2.6":"3.,4.6"},p.z);mat3 r=rot(vec3(${he?"0.,t*3.,":"aE.y+aE.w*t,aE.y*2.+aE.w*t*.7,"}aE.y+aE.w*t${he?"*.5":""}));vec3 n=r*normal;c=color.rgb*aK;${he?"":"c*=mix(vec3(1.05,1.,.92),vec3(.62,.6,.85),uNoite)*(.55+.45*abs(n.y))+.12;"}gl_Position=projectionMatrix*viewMatrix*vec4(p+r*(position*e),1.);}`,fragmentShader:he?"varying vec3 c;varying float f;varying vec2 u;void main(){vec3 k=mix(c,vec3(.95,.22,.06),smoothstep(.35,.95,f));gl_FragColor=vec4(k*k*mix(1.5,.95,smoothstep(.0,.9,f)),1.);}":"varying vec3 c;varying float f;varying vec2 u;void main(){gl_FragColor=vec4(c,1.);}"}));Jt.frustumCulled=!1,Jt.layers.enable(1),a.add(Jt);let fn=0,Zn=[ht,dt,sn];return{aK:rn,sai(Ut,mn,Sn,Ei,Is=he?0:7){fn=(fn+1)%R,ht.array.set([Ut.x,Ut.y,Ut.z,ee.value],fn*4),dt.array.set([mn.x,mn.y,mn.z,Sn],fn*4),sn.array.set([Ei,gt()*6,Is,(gt()-.5)*12],fn*4);for(let cs of Zn)cs.addUpdateRange(fn*4,4),cs.needsUpdate=!0},zera(){for(let Ut=0;Ut<R;Ut++)ht.array[Ut*4+3]=-99;ht.needsUpdate=!0}}},Ae=[[0,.62],[-.13,.2],[-.34,-.02],[-.24,-.35],[0,-.45],[.24,-.35],[.34,-.05],[.2,.25]],I=ae(140,kt([Tt(Ae,"#ff7a1e",j(),.08,"#ffb04a"),Tt(Ae,"#ffe08a",j(0,-.08,.06,0,0,0,.55),.08,"#fff3dc")]),1),T=ae(220,Xn(new es(.26,.17),"#ffffff"));{let R=new Fe;for(let V=0;V<220;V++)R.set(["#e2453a","#ffc93c","#57a567","#3f8fb5","#fff3dc","#f2a7b5"][V%6]).toArray(T.aK.array,V*3)}let L={value:0},W=(()=>{let R=mh[0].po,V=new Ot,he=rs(8);V.setAttribute("position",new xt(Array.from({length:R*3},he),3));let pe=new pa(V,new gn({transparent:!0,depthWrite:!1,blending:Nr,uniforms:{uT:Kt.uT,uNoite:Kt.uNoite,uD:L,uH:{value:720}},vertexShader:`uniform float uT,uNoite,uD,uH;varying vec3 c;void main(){vec3 s=position;float h=fract(s.x*91.7+s.y*37.1);vec3 p=vec3(s.x*36.-18.,mix(s.y*8.,s.y*s.y*4.6,uNoite)-.1,mod(s.z*54.+uD,54.)-48.);
   p+=vec3(sin(uT*(.4+h)+h*40.),.5*sin(uT*(.7+h*.5)+h*70.),cos(uT*.5+h*20.))*mix(.8,1.1,uNoite);p.y+=.012*p.x*p.x;vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;float pis=pow(.5+.5*sin(uT*(1.4+h*1.6)+h*60.),4.);
   c=mix(vec3(1.,.82,.5)*.5,vec3(1.5,1.7,.45)*pis*1.9,uNoite)*smoothstep(1.,6.,d)*(1.-smoothstep(34.,48.,d));gl_PointSize=min(mix(.085,.15,uNoite)*(.6+h)*uH/d,14.);gl_Position=projectionMatrix*v;}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(1.-smoothstep(.25,1.,r)),1.);}"}));return pe.frustumCulled=!1,pe.renderOrder=6,a.add(pe),pe})(),H=null,ie=!1,fe=0,Be=0;try{ie=localStorage.dragaoMudo==="1"}catch{}let le=(R,V,he,pe="triangle",Xe=.07,ht)=>{if(!H||ie)return;let dt=H.createOscillator(),sn=H.createGain();dt.type=pe,dt.frequency.setValueAtTime(R,V),ht&&dt.frequency.exponentialRampToValueAtTime(ht,V+he),sn.gain.setValueAtTime(1e-4,V),sn.gain.linearRampToValueAtTime(Xe,V+.008),sn.gain.exponentialRampToValueAtTime(6e-4,V+he),dt.connect(sn).connect(H.destination),dt.start(V),dt.stop(V+he+.03)},$e=null,me=(R,V,he,pe,Xe=1)=>{if(!H||ie)return;if(!$e){$e=H.createBuffer(1,H.sampleRate,H.sampleRate);let rn=$e.getChannelData(0);for(let Jt=0;Jt<rn.length;Jt++)rn[Jt]=gt()*2-1}let ht=H.createBufferSource(),dt=H.createBiquadFilter(),sn=H.createGain();ht.buffer=$e,dt.type="bandpass",dt.frequency.value=he,dt.Q.value=Xe,sn.gain.setValueAtTime(pe,R),sn.gain.exponentialRampToValueAtTime(6e-4,R+V),ht.connect(dt).connect(sn).connect(H.destination),ht.start(R,gt()*.5,V+.03)},de=R=>440*2**((R-69)/12),Ue=[72,74,76,79,81,84,86,88],_t={lan:R=>{let V=H?.currentTime||0;le(de(Ue[dn(7,R)]),V,.42,"triangle",.11),le(de(Ue[dn(7,R)]+12),V+.03,.3,"sine",.05)},bate:()=>{let R=H?.currentTime||0;for(let V=0;V<5;V++)me(R+V*.035,.07,1800+gt()*2200,.28,.7);le(170,R,.25,"triangle",.12,70)},fogo:()=>me(H?.currentTime||0,.16,700,.1,.6),aro:()=>[76,81,88].forEach((R,V)=>le(de(R),(H?.currentTime||0)+V*.05,.3,"triangle",.08)),cx:()=>{let R=H?.currentTime||0;me(R,.3,420,.25,.6),le(120,R,.2,"triangle",.1,60)},fim:()=>[60,64,67,72,76,79,84].forEach((R,V)=>le(de(R),(H?.currentTime||0)+V*.09,.7,"triangle",.09))},Nt=[72,0,76,79,0,81,79,76,74,0,79,0,76,74,72,0,69,0,72,76,0,79,76,72,74,72,69,0,67,0,69,71],as=[48,55,52,55,45,52,50,43],Kn=()=>{if(!(!H||H.state!=="running"||ie||D.t!=="joga"))for(Be<H.currentTime&&(Be=H.currentTime+.05);Be<H.currentTime+.18;){let R=.19-.012*D.e,V=fe%32;Nt[V]&&le(de(Nt[V]),Be,.34,"triangle",.032),V%4===0&&le(de(as[V>>2]),Be,.55,"sine",.09),V%4===2&&me(Be,.03,5200,.03,2),Be+=R,fe++}},mi=()=>{try{H??=new(window.AudioContext||window.webkitAudioContext),H.state==="suspended"&&H.resume()}catch{}},D,$s=(R=0,V)=>({t:"capa",e:R,d:R*Vt/3,ini:R*Vt/3,x:0,y:3.1,vx:0,vy:0,vida:3,ac:V?V.ac:0,ace:V?V.ace:new Set,comb:0,fol:1,sem:!1,inv:0,boost:0,i:0,obj:[],T:0,cam:0,tr:0,fimT:0,fl:0}),qt={x:0,y:3.1,on:!1},yn={},As=new Map,Es=!1,os=0,ja=(R,V)=>{let he=t.getBoundingClientRect(),pe=new z((R-he.left)/he.width*2-1,1-(V-he.top)/he.height*2,.5).unproject(o).sub(o.position).normalize(),Xe=-o.position.z/pe.z;return[o.position.x+pe.x*Xe,o.position.y+pe.y*Xe]},kr={arrowup:"c",arrowdown:"b",arrowleft:"e",arrowright:"d",w:"c",s:"b",a:"e",d:"d"," ":"f",z:"f",x:"f"};c(t,"keydown",R=>{if(R.target.closest("button")&&(R.key===" "||R.key==="Enter"))return;if(R.key.toLowerCase()==="m")return Hr.click();if(R.key==="Enter"&&D.t!=="joga")return n(".go")?.click();let V=kr[R.key.toLowerCase()];V&&(R.preventDefault(),yn[V]=1,qt.on=V==="f"?qt.on:!1)}),c(t,"keyup",R=>{let V=kr[R.key.toLowerCase()];V&&delete yn[V]});let ls=()=>{for(let R in yn)delete yn[R];Es=!1,As.clear()};c(window,"blur",ls),c(document,"visibilitychange",()=>{ls(),document.hidden?H?.suspend():H?.resume()});let Cs=r.domElement;c(Cs,"pointerdown",R=>{R.preventDefault(),t.focus({preventScroll:!0}),mi(),R.pointerType==="touch"?(t.classList.add("toque"),As.set(R.pointerId,{x:R.clientX,y:R.clientY})):Es=!0;try{Cs.setPointerCapture(R.pointerId)}catch{}});let Rs=[0,0];c(t,"pointermove",R=>{Rs[0]=R.clientX/t.clientWidth*2-1,Rs[1]=1-R.clientY/t.clientHeight*2}),c(Cs,"pointermove",R=>{if(R.pointerType==="touch"){let V=As.get(R.pointerId);if(!V)return;let he=11.5/dn(t.clientWidth,620);qt.on=!0,qt.x=Lt(qt.x+(R.clientX-V.x)*he,-5.2,5.2),qt.y=Lt(qt.y-(R.clientY-V.y)*he,1,6.4),V.x=R.clientX,V.y=R.clientY}else if(D.t==="joga"){let[V,he]=ja(R.clientX,R.clientY);qt.on=!0,qt.x=Lt(V,-5.2,5.2),qt.y=Lt(he,1,6.4)}});let Gr=R=>{R.pointerType==="touch"?As.delete(R.pointerId):Es=!1};c(Cs,"pointerup",Gr),c(Cs,"pointercancel",Gr),c(t,"contextmenu",R=>R.preventDefault());let Vr=n(".dp-fg");c(Vr,"pointerdown",R=>{R.preventDefault(),mi(),yn.f=1;try{Vr.setPointerCapture(R.pointerId)}catch{}});for(let R of["pointerup","pointercancel","lostpointercapture"])c(Vr,R,()=>delete yn.f);matchMedia("(pointer:coarse)").matches&&t.classList.add("toque");let Hr=n("[data-m=som]"),Qa=()=>Hr.textContent=ie?"Som desligado":"Som ligado";Qa(),Hr.onclick=()=>{ie=!ie;try{localStorage.dragaoMudo=ie?"1":"0"}catch{}Qa(),mi(),t.focus({preventScroll:!0})};let Ks=n("[data-m=cheia]");document.fullscreenEnabled&&t.requestFullscreen||(Ks.hidden=!0),Ks.onclick=()=>{document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(()=>{}),t.focus({preventScroll:!0})},c(document,"fullscreenchange",()=>Ks.textContent=document.fullscreenElement?"Sair da tela cheia":"Tela cheia");let k=n(".dp-m>div"),Q=R=>`<svg class="${R?"":"x"}" viewBox="0 0 24 24"><path d="M2 13 12 3l10 10-6 1-4 7-4-7z" fill="#e2453a"/><path d="M12 3v18l4-7 6-1z" fill="#a92f2b"/></svg>`,J=R=>`<svg viewBox="0 0 24 24"><path d="M12 1.500 15 8.700l7.700.6-5.900 5 1.800 7.500L12 17.700l-6.600 4.100 1.800-7.500-5.900-5L9 8.700z" fill="${R?"#ffb22e":"#3a234026"}"/></svg>`,$=()=>{n(".v").innerHTML=[1,2,3].map(R=>Q(R<=D.vida)).join(""),n(".n").textContent=`${D.ac} de ${G.n}`},Re=0,ke=(R,V=1.6)=>{let he=n(".dp-a");he.textContent=R,he.classList.add("on"),Re=V},Ee=R=>{if(D.t=R,t.dataset.t=R,R==="capa"&&(k.innerHTML=`<h2>Drag\xE3o de Papel</h2><div class="cx"><p>O vento apagou as lanternas da festa. Voe at\xE9 o coreto e acenda todas pelo caminho.</p><p>${t.classList.contains("toque")?"Arraste o dedo para voar e segure Fogo para soprar.":"Mouse ou setas para voar. Segure o clique ou o espa\xE7o para soprar fogo."} Caixa de papel\xE3o queima. Chuva e tesoura, melhor desviar.</p><button class="go">Voar</button></div>`),R==="caiu"&&(k.innerHTML=`<h2>Amassou!</h2><div class="cx"><p>Voc\xEA desdobra, alisa e tenta de novo. As lanternas que j\xE1 acendeu continuam acesas.</p><button class="go">Voltar a \u201C${dh[D.e]}\u201D</button></div>`),R==="fim"){let he=D.ac/G.n,pe=he>.9?3:he>.65?2:he>.3?1:0;k.innerHTML=`<h2>${pe===3?"Que festa!":pe?"Chegou!":"Quase no escuro"}</h2><div class="cx"><div class="dp-e" role="img" aria-label="${pe} de 3 estrelas">${[1,2,3].map(Xe=>J(Xe<=pe)).join("")}</div><p>Voc\xEA acendeu ${D.ac} das ${G.n} lanternas.${pe<3?" Com mais de 90% saem as tr\xEAs estrelas.":""}</p><button class="go">Voar de novo</button></div>`}let V=n(".go");V&&(V.onclick=()=>{mi();let he=D.t==="caiu",pe=D;for(De(),D=he?$s(pe.e,pe):$s(),D.t="joga",t.dataset.t="joga",D.cam=he?1:0,qt.x=0,qt.y=3.1,qt.on=!1,ue.visible=!1;D.i<G.l.length&&G.l[D.i].s<D.d+25;)D.i++;$(),ke(dh[D.e]),t.focus({preventScroll:!0})},R!=="capa"&&setTimeout(()=>V.focus({preventScroll:!0}),350)),$()},De=()=>{for(let R of D?.obj||[])a.remove(R.g)},nt=(R,V)=>{let he=new Pn,pe={...R,i:V,g:he,ok:!1,z:-999};if(R.t==="lan")pe.m=new cn,he.add(pe.m),D.ace.has(V)&&(pe.ok=!0);else if(R.t==="nuv")he.add(K(Dt)),pe.gt=new hi(Se,p,16),pe.gt.frustumCulled=!1,he.add(pe.gt);else if(R.t==="tes")pe.a1=K(ot[0],O),pe.a2=K(ot[1],O),pe.a1.add(K(C[0])),pe.a2.add(K(C[1])),he.add(pe.a1,pe.a2,K(S)),he.scale.setScalar(1.35);else if(R.t==="cx"){pe.hp=.32,pe.b=[];for(let Xe=0;Xe<R.n;Xe++){let ht=new cn;ht.position.set(((Xe*37+V*13)%7-3)*.06,Ka(R.x)+.3+.62+Xe*1.26,0),ht.rotation.y=((Xe*53+V*29)%9-4)*.07,ht.userData.k=(Xe+V)%3,he.add(ht),pe.b.push(ht)}pe.h=Ka(R.x)+.3+R.n*1.26}else R.t==="aro"&&he.add(K(Z));he.position.set(R.x,R.t==="cx"?0:R.y,-999),a.add(he),D.obj.push(pe)},Ge=new z,ct=new z,Ve=new z,at=new cn,nn=new Fe,Ht=(R,V)=>{for(let he=0;he<V;he++)I.sai(R,ct.set((gt()-.5)*5,1+gt()*4,3+(gt()-.5)*4),.7+gt()*.5,.1+gt()*.12,3)},zt=()=>{if(!(D.inv>0||D.t!=="joga")){D.vida--,D.inv=1.7,D.tr=1,D.comb=0,D.giro=0,D.tombo=1.15,_t.bate();for(let R=0;R<16;R++)T.sai(Ge.set(D.x,D.y,0),ct.set((gt()-.5)*8,gt()*6,(gt()-.5)*6),.9,1);$(),D.vida<=0&&(D.caindo=1.1)}},vt=Object.fromEntries(Object.entries(ph[0]).map(([R,V])=>[R,V.isColor?V.clone():Array.isArray(V)?V.slice():V])),Ye=(R,V,he)=>{for(let pe in vt){let Xe=vt[pe];Xe.isColor?Xe.copy(R[pe]).lerp(V[pe],he):Array.isArray(Xe)?Xe.forEach((ht,dt)=>Xe[dt]=it(R[pe][dt],V[pe][dt],he)):vt[pe]=it(R[pe],V[pe],he)}},Rn=0,Rt=R=>{D.T+=R,ee.value+=R,Kt.uT.value=ee.value;let V=D.t==="joga",he=D.caindo>0;Re>0&&(Re-=R)<=0&&n(".dp-a").classList.remove("on");let pe=Vt-26,Xe=V?(16.5+2.3*D.e+(D.boost>0?7:0))*(he?.25:1)*Ct(0,1.1,D.T)*Ct(-6,46,pe-D.d+2):0;if(V&&!he){D.d+=Xe*R;let Un=dn(2,En(D.d/Vt*3));Un>D.e&&(D.e=Un,ke(dh[Un],1.9),D.vida<3&&(D.vida++,$())),D.boost-=R,D.inv-=R}if(he&&(D.caindo-=R,D.y-=R*3.2,D.caindo<=0)){Ee("caiu");return}if(Rn=e.E??(V||D.t==="caiu"?Lt(D.d/Vt*3-.5,0,2):D.t==="fim"?2:.12),V&&!he){let Un=0,Le=0;yn.e||yn.d||yn.c||yn.b?(D.vx=it(D.vx,((yn.d?1:0)-(yn.e?1:0))*8.6,ri(9,R)),D.vy=it(D.vy,((yn.c?1:0)-(yn.b?1:0))*6.8,ri(9,R)),qt.x=D.x,qt.y=D.y):qt.on?(D.vx=it(D.vx,Lt((qt.x-D.x)*6.5,-12,12),ri(12,R)),D.vy=it(D.vy,Lt((qt.y-D.y)*7,-12,12),ri(12,R))):(D.vx*=1-ri(6,R),D.vy*=1-ri(6,R)),D.x=Lt(D.x+D.vx*R,-5.2,5.2),D.y=Lt(D.y+D.vy*R,1,6.4)}else if(!he){let Un=D.t==="fim"?3.6:3.1;D.vx=it(D.vx,0,ri(4,R)),D.x=it(D.x,D.t!=="capa"&&o.aspect>.9?3.2:0,ri(2,R)),D.y=it(D.y,Un,ri(2,R))}let ht=V&&!he&&(Es||yn.f);if(ht&&!D.sem&&D.fol>0){for(D.fol=xn(0,D.fol-R/1.7),D.fol<=0&&(D.sem=!0),os-=R;os<=0;){os+=.022;let Un=gt();I.sai(Ve,ct.set((D.x-Ve.x)*2.5+(gt()-.5)*5.4+D.vx*.3,(D.y-Ve.y)*2.5+(gt()-.42)*5+D.vy*.3,-36-gt()*6),.46,Un<.3?.14+gt()*.12:.62+gt()*.62)}(D.fl-=R)<=0&&(_t.fogo(),D.fl=.13)}else D.fol=dn(1,D.fol+R/1.25),D.fol>.3&&(D.sem=!1);let dt=ht&&!D.sem&&D.fol>0,sn=n(".dp-r");if(sn.firstChild.style.transform=`scaleX(${D.fol.toFixed(3)})`,sn.classList.toggle("vz",D.sem),D.ard=dt,V)for(;D.i<G.l.length&&G.l[D.i].s-D.d<112;)nt(G.l[D.i],D.i),D.i++;let rn=0,Jt=null;for(let Un=D.obj.length-1;Un>=0;Un--){let Le=D.obj[Un],$t=-(Le.s-D.d),Qd=Le.z===-999?$t:Le.z;if(Le.z=$t,Le.g.position.z=$t,D.t==="caiu"&&$t>-7&&Le.t!=="aro"&&(Le.g.visible=!1),$t>2.5&&Le.t!=="lan"&&Le.t!=="aro"&&Le.g.scale.setScalar(xn(.001,1-($t-2.5)/2.6)),$t>13){a.remove(Le.g),D.obj.splice(Un,1),Le.t==="lan"&&!Le.ok&&(D.comb=0);continue}let Ls=Le.g.position.x-D.x,Cc=Le.g.position.y-D.y,ep=Qd<0&&$t>=0;if(Le.t==="lan"&&!Le.ok&&$t<-1&&(!Jt||$t>Jt.z)&&(Jt=Le),(Le.t==="nuv"||Le.t==="tes")&&$t<1&&Bt(Ls)<4.5&&(rn=xn(rn,Ct(-24,-8,$t))),Le.t==="lan"){if(Le.g.rotation.z=.1*qe(D.T*1.7+Le.i),Le.m.rotation.y=D.T*.5+Le.i,!Le.ok&&dt&&$t<-.6&&$t>-17.5&&Bt(Ls-D.vx*.012*-$t)<1.35&&Bt(Cc)<1.4){if(Le.ok=!0,Le.pop=1,D.ace.has(Le.i)||(D.ace.add(Le.i),D.ac++),_t.lan(D.comb++),D.comb%6===0){D.giro=1,D.feliz=1.5,ke(D.comb>=12?"Festan\xE7a!":"Que sequ\xEAncia!",1.1);for(let Qt=0;Qt<18;Qt++)T.sai(Ge.set(D.x+(gt()-.5)*2,D.y+(gt()-.5)*2,-1),ct.set((gt()-.5)*8,1+gt()*5,(gt()-.5)*5),1,.9)}D.feliz=xn(D.feliz||0,.35),Ht(Le.g.position,9);for(let Qt=0;Qt<7;Qt++)T.sai(Le.g.position,ct.set((gt()-.5)*6,gt()*5,Xe*.6),.7,.7);$()}if(Le.pop>0){Le.pop-=R*2.4;let Qt=1+.5*qe(xn(0,Le.pop)*yt);Le.m.scale.setScalar(Qt)}}else if(Le.t==="nuv"){Le.g.position.x=Le.x+.5*qe(D.T+Le.i);for(let Qt=0;Qt<16;Qt++){let Rc=-.6-(Qt*.61+D.T*7+Qt*7%5)%6.2;at.position.set(-1.7+Qt*1.37%3.4,Rc,(Qt*5%7-3)*.22),at.updateMatrix(),Le.gt.setMatrixAt(Qt,at.matrix)}Le.gt.instanceMatrix.needsUpdate=!0,V&&Bt($t)<1&&Bt(Ls)<2.15&&D.y<Le.y+1.05&&zt()}else if(Le.t==="tes"){let Qt=.42+.36*qe(D.T*7+Le.f);Le.a1.rotation.z=Qt,Le.a2.rotation.z=-Qt,Le.g.position.x=Lt(Le.x+Le.a*qe(D.T*1.6+Le.f),-5.2,5.2),Le.g.rotation.z=.5*qe(D.T*1.1+Le.f),V&&Bt($t)<1&&Hi(Ls,Cc+.4)<1.7&&zt()}else if(Le.t==="cx")!Le.ok&&dt&&$t<-.6&&$t>-17.5&&Bt(Ls-D.vx*.012*-$t)<1.6&&D.y<Le.h+1.1&&(Le.hp-=R,gt()<.5&&I.sai(Ge.set(Le.x+(gt()-.5)*1.8,gt()*Le.h,$t+1),ct.set(0,3,Xe),.5,.9),Le.hp<=0&&(Le.ok=!0,Le.q=0,_t.cx(),Ht(Ge.set(Le.x,Le.h*.6,$t+.5),16))),Le.ok?(Le.q+=R,Le.b.forEach((Qt,Rc)=>{Qt.scale.setScalar(xn(.001,1-Le.q*2.2)),Qt.rotation.z+=R*(Rc%2?5:-5),Qt.position.y+=R*2}),Le.q<.4&&I.sai(Ge.set(Le.x+(gt()-.5)*2,gt()*Le.h,$t+.6),ct.set((gt()-.5)*3,4+gt()*3,Xe),.6,1)):V&&Bt($t)<1.2&&Bt(Ls)<1.4&&D.y<Le.h+.35&&zt();else if(Le.t==="aro"&&(Le.g.rotation.z=D.T*.5,ep&&Hi(Ls,Cc)<2.2&&V)){D.boost=1.1,_t.aro(),ke("Vento a favor!",.9);for(let Qt=0;Qt<20;Qt++)T.sai(Ge.set(D.x+(gt()-.5)*4,D.y+(gt()-.5)*4,-2),ct.set((gt()-.5)*6,gt()*4,10),.9,1)}}if(V&&D.d>Vt-120&&(ue.visible=!0),ue.position.set(0,.05,-(Vt-D.d)-1),V&&D.d>pe-1.5&&!he&&(Ee("fim"),_t.fim(),D.fimT=0,D.T=0,D.x0=D.x,D.y0=D.y),D.t==="fim"){D.fimT+=R;let Un=D.ac/G.n;gt()<R*(12+60*Un)&&T.sai(Ge.set((gt()-.5)*16,9+gt()*4,-10-gt()*18),ct.set((gt()-.5)*2,-1,0),4,1.3)}let fn=D.t==="capa",Zn=D.t==="fim",Ut=o.aspect<.9;D.giro=xn(0,(D.giro||0)-R/.72),D.tombo=xn(0,(D.tombo||0)-R),D.feliz=xn(0,(D.feliz||0)-R);let mn=2.1,Sn=Zn&&!s&&D.fimT<mn,Ei=Sn?Ct(0,1,D.fimT/mn)*2*yt:0,Is=2;D.vir=it(D.vir??(fn?1:0),!V&&!he&&!Sn?1:0,ri(V?5:3,R));let cs=1-D.giro,er=s||!D.giro?0:cs*cs*(3-2*cs)*2*yt*(D.vx>0?-1:1),Ci=D.tombo>0?D.tombo/1.15:0,ze=s?0:qe((1-Ci)*15)*Ci*Ci*1.15,bt=s?0:-qe((1-Ci)*yt)*Ci*.9;Ze.position.set(D.x,D.y+.12*qe(D.T*1.9)*(V?.5:1)+(Sn?Is*(1-Xt(Ei)):0)-Ci*.15*qe(D.T*30),Sn?-Is*qe(Ei)*1.3:0),Ze.rotation.set(Lt(D.vy*.075,-.7,.55)*(1-D.vir)+Ei+bt+(he?D.caindo*5:0),it(Lt(-D.vx*.035,-.4,.4),Ut?yt-.3:yt-(fn?.42:.34),D.vir),Lt(-D.vx*.105,-1.05,1.05)*(1-D.vir),"YXZ"),Je.rotation.z=er+ze,Je.visible=!(D.inv>0&&D.inv<1&&qe(D.T*32)>.45)||!V;let In=Jt?Lt((Jt.g.position.x-D.x)/3,-1,1):0,Ri=Jt?Lt((Jt.g.position.y-D.y)/2.5,-1,1):0;D.sorri=fn?xn(0,(D.sorri??1.4)-R):0,fn&&D.sorri<=0&&gt()<R*.16&&(D.sorri=1.6),ce.anima(R,{vx:V?D.vx:0,vy:V?D.vy:0,fogo:dt?1:0,dano:Ci>.25||he?1:0,medo:D.t==="caiu"?.8:Ci?0:rn,rapido:D.boost>0?1:Sn?.5:0,feliz:Zn?1:D.t==="caiu"?0:fn?D.sorri>0?.75:0:dn(1,D.feliz*3),olho:!V&&!he?[Lt(-Rs[0]*.7,-1,1),Lt(Rs[1]*.5-.12,-1,1)]:[In,Ri],parado:!V&&!he}),Ze.updateMatrixWorld(),ce.boca.getWorldPosition(Ve),V&&(D.cam=dn(1,D.cam+R/1.5));let Ps=Ct(0,1,D.cam),Mc=D.t==="caiu"||Zn&&!Sn?1:0;D.ab=it(D.ab||0,Mc,ri(1.8,R)),D.tr=xn(0,D.tr-R*2);let Yr=s?0:D.tr*.22,_h=Ut?0:-xn(0,o.aspect-1.78)*1.5,jd=Ut?0:-1.25,zv=Ut?0:.95,Sc=[_h+jd*.88+qe(D.T*.3)*.22,Ut?3.1:3.4,Ut?5.7:3.95],bc=[Ut?0:_h-.86,Ut?1.95:3.16,0],Tc=[D.x*.55,D.y*.62+2.75,Ut?11.2:8],wc=[D.x*.62,D.y*.72+.8,-11],Ac=[Ut?.2:.95,Ut?4:4.05,Ut?6.2:4.2],Ec=[Ut?0:1.35,Ut?2.85:3.75,-1],tr=(Un,Le,$t)=>it(it(Un,Le,Ps),$t,D.ab);o.position.set(tr(Sc[0],Tc[0],Ac[0])+(gt()-.5)*Yr,tr(Sc[1],Tc[1],Ac[1])+(gt()-.5)*Yr,tr(Sc[2],Tc[2],Ac[2])),Ge.set(tr(bc[0],wc[0],Ec[0]),tr(bc[1],wc[1],Ec[1]),tr(bc[2],wc[2],Ec[2])),o.up.set(s?0:qe(-D.vx*.009*Ps),1,0),o.lookAt(Ge);let vh=(fn?50:56)+(D.boost>0&&!s?8:0)+(Ut?8:0);Bt(o.fov-vh)>.05&&(o.fov=it(o.fov,vh,ri(5,R)),o.updateProjectionMatrix())},pn=Xd(r),Ft=pn.uF,Nn=new Gn,ai=new On(512,288,{type:pn.hdr?qn:Ln}),Ai=new xe,Pt=new ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);Nn.layers.set(1),te.uA.uPl.value=ai.texture,g.push(()=>{pn.solta(),ai.dispose()});let Mn=te.luzes.map(R=>({...R,c:new Fe(R.cor)})),jn=new Fe("#ffb04a"),Yt=new Fe("#ff8a30"),Zt=[],hn=mh[0],js=()=>{let R=Rn,V=En(dn(R,1.999)),he=Ct(.1,.9,R-V);Ye(ph[V],ph[V+1],he);let pe=D.t==="fim",Xe=pe?Ct(0,1.5,D.fimT):0,ht=D.t==="capa"?1:pe||D.t==="caiu"?.8:0,dt=vt.nt,sn=U.uCeu;sn.uCa.value.copy(vt.ca),sn.uCb.value.copy(vt.cb),sn.uCc.value.copy(vt.cc),Kt.uNev.value.copy(vt.nev),Kt.uNevS.value.copy(vt.nevS),Kt.uNevP.value.fromArray(vt.np),Kt.uNoite.value=dt,X.u.uSer.value.copy(vt.ser),Y.color.copy(vt.sol),Y.intensity=1,oe.color.copy(vt.ref).lerp(nn.set("#ffd2a0"),pe?.75*D.ab:0),oe.intensity=1+ht*1.7,Me.color.copy(vt.hc),Me.groundColor.copy(vt.hb),Me.intensity=1+.35*Xe,ce.uni.luzB.value.copy(vt.luzB),te.uA.uSolC.value.copy(vt.sol).multiplyScalar(.5);let rn=it(26,5,Ct(0,1.05,R))+31*Ct(1.15,1.9,R);Kt.uAstro.value.set(-24,rn-3,-112).normalize();let Jt=R>=1.12;Ce.visible=!Jt,ge.visible=Jt,ne.position.copy(o.position).addScaledVector(Kt.uAstro.value,152),ne.lookAt(o.position),ne.scale.setScalar(1.18),Ie.color.setRGB(...Jt?[1.2,1.25,1.45]:[1.9,1.7,1.5]),Kt.uSol.value.set(-.5,.62+.12*Ct(1.1,2,R),-.72).normalize(),Y.position.copy(Y.target.position).addScaledVector(Kt.uSol.value,46),Pe.material.opacity=Ct(1,1.9,R),Pe.visible=R>1.02,U.m.position.copy(o.position),te.anda(D.d),L.value=D.d;let fn=hn.sm>0;te.bolha(!fn,Ze.position.x,D.d-Ze.position.z,1.7);for(let ze=0;ze<11;ze++){let In=((D.d*.8+ze*13)%143+143)%143-143+10;at.position.set((ze%2?-1:1)*(8+ze*7%19)-D.x*.1,11.5+ze*5%7+.3*qe(ee.value*.6+ze),In),at.rotation.set(0,0,.04*qe(ee.value*.8+ze)),at.scale.setScalar(.9+ze%3*.35),at.updateMatrix(),He.setMatrixAt(ze,at.matrix)}He.instanceMatrix.needsUpdate=!0,be.zera(),Zt.length=0;let Zn=0,Ut=0,mn=0,Sn=(ze,bt,In,Ri,Ps,Mc)=>{let Yr=Ct(-62,-46,In)*Ct(13,6,In);Yr>0&&Zt.push({x:ze,y:bt,z:In,c:Ri,i:Ps*Yr,r:Mc,d:Hi(ze-D.x*.5,(In+9)*.8)})};for(let ze of D.obj)if(!(ze.t!=="lan"&&ze.t!=="cx")&&ze.g.visible){if(ze.t==="lan"){if(ze.z>5.5)continue;ze.g.position.y=ze.y+xn(0,ze.z-.4)**2*.42}if(ze.g.updateMatrixWorld(),ze.t==="lan"){let bt=ze.ok?we:je,In=ze.ok?Zn++:Ut++;if(In>=40)continue;if(bt.setMatrixAt(In,ze.m.matrixWorld),bt.setColorAt(In,ze.ok?rt[ze.c]:Ke),ze.ok){let Ri=ze.g.position,Ps=1+.07*qe(ee.value*7+ze.i*2);be.poe(Ri.x,Ri.y,Ri.z,it(2,2.9,dt),rt[ze.c],it(.22,.5,dt)*Ps),Sn(Ri.x,Ri.y-.2,Ri.z,rt[ze.c],it(1.6,4.6,dt)*Ps,it(7,11,dt))}}else for(let bt of ze.b)mn<30&&(pt.setMatrixAt(mn,bt.matrixWorld),pt.setColorAt(mn,wt[bt.userData.k]),mn++)}let Ei=ue.visible?re.filter((ze,bt)=>bt*5%14/14<D.ac/G.n):[];Ei.forEach((ze,bt)=>{at.position.set(ze[0]+ue.position.x,ze[1]+ue.position.y,ze[2]+ue.position.z),at.rotation.set(0,bt,.12*qe(ee.value*1.6+bt)),at.scale.setScalar(.85),at.updateMatrix(),We.setMatrixAt(bt,at.matrix),We.setColorAt(bt,rt[bt%3]),be.poe(at.position.x,at.position.y,at.position.z,2.2,rt[bt%3],.5)}),Ei.length&&Sn(0,4.2,ue.position.z+2,jn,9*Ei.length/14,16);for(let[ze,bt]of[[we,dn(Zn,40)],[je,dn(Ut,40)],[pt,mn],[We,Ei.length]])ze.count=bt,ze.visible=bt>0,ze.instanceMatrix.needsUpdate=ze.instanceColor.needsUpdate=!0;for(let ze of Mn){let bt=-(ze.s-D.d);if(bt>10||bt<-95)continue;let In=ze.i*(ze.noite?dt:1)*(ze.fogo?1+.18*qe(ee.value*11+ze.s)+.1*qe(ee.value*23):1);In>.02&&(Sn(ze.x,ze.y,bt,ze.c,In,ze.r),be.poe(ze.x,ze.y,bt,ze.r*.3,ze.c,In*.09))}D.ard&&Zt.push({x:it(Ve.x,D.x,.5),y:it(Ve.y,D.y,.5),z:-5.5,c:Yt,i:it(3,5.5,dt)*(1+.2*qe(ee.value*40)),r:11,d:-1}),Zt.sort((ze,bt)=>ze.d-bt.d);let Is=hn.nl,cs=Zt[Is]?.d??1e9;Kt.uNL.value=dn(Is,Zt.length);for(let ze=0;ze<Kt.uNL.value;ze++){let bt=Zt[ze],In=bt.d<0?1:Ct(0,5,cs-bt.d);Kt.uLuz.value[ze].set(bt.x,bt.y,bt.z,bt.r),Kt.uLuzC.value[ze].set(bt.c.r,bt.c.g,bt.c.b).multiplyScalar(bt.i*In)}be.sobe(),Ft.ex.value=vt.ex*(1+.06*Xe),Ft.ct.value=vt.ct,Ft.sa.value=vt.sa,Ft.so.value.copy(vt.so).multiplyScalar(.1),Ft.al.value.copy(vt.al),Ft.vi.value=vt.vi,Ft.bl.value=vt.bl,Ft.raC.value.copy(vt.raC),Ft.bo.value=s?0:it(Ft.bo.value,D.boost>.15?1:0,.15),Ft.fl.value=s?0:D.tr*.5,Ft.tt.value=ee.value*60%97|0;let er=ht>0&&D.cam<.5||D.ab>.5;Ft.foco.value.set(er?.4:2.6,er?1.4:6.5,it(Ft.foco.value.z,er?7:40,.08),it(Ft.foco.value.w,er?42:135,.08)),Ge.copy(o.position).addScaledVector(Kt.uAstro.value,100).project(o),Ai.set(Ge.x*.5+.5,Ge.y*.5+.5);let Ci=Ge.z<1?(1-Ct(.55,1.1,Bt(Ge.x)*.6))*(1-Ct(1,1.7,Bt(Ge.y))):0;return vt.ra*Ci*(Jt?.8:1-.9*Ct(1,1.12,R))},Jd=()=>{let R=te.AGUA,V=o.position;Nn.position.set(V.x,2*R-V.y,V.z),Ge.set(0,0,-1).transformDirection(o.matrixWorld),ct.set(0,1,0).transformDirection(o.matrixWorld),Nn.up.set(ct.x,-ct.y,ct.z),Nn.lookAt(V.x+Ge.x,2*R-V.y-Ge.y,V.z+Ge.z),Nn.near=o.near,Nn.far=o.far,Nn.projectionMatrix.copy(o.projectionMatrix),Nn.projectionMatrixInverse.copy(o.projectionMatrixInverse),Nn.updateMatrixWorld(),te.uA.uPlM.value.copy(Pt).multiply(Nn.projectionMatrix).multiply(Nn.matrixWorldInverse),r.shadowMap.autoUpdate=!1,r.setRenderTarget(ai),r.render(a,Nn),r.shadowMap.autoUpdate=!0},Wr=()=>{let R=js();o.updateMatrixWorld(),hn.ref?(te.uA.uPlF.value=.85,Jd()):te.uA.uPlF.value=0,r.setRenderTarget(pn.cena),r.render(a,o),pn.faz(Ai,R)},Qs=-1,oi=1,xc=0,_c=0,vc=0,eo=1,Xr=()=>{let R=t.clientWidth||1,V=t.clientHeight||1;r.setPixelRatio(dn(devicePixelRatio||1,hn.dpr)),r.setSize(R,V,!1);let he=r.domElement;pn.tam(he.width*oi,he.height*oi),W.material.uniforms.uH.value=he.height*oi,o.aspect=R/V,o.updateProjectionMatrix()},yc=R=>{if(R===Qs)return;Qs=R,hn=mh[R],pn.amostras(hn.am),pn.c.foco=hn.foco,pn.c.raios=hn.raios,te.densidade(hn.cap),W.geometry.setDrawRange(0,hn.po);let V=hn.sm;Y.castShadow=V>0,V&&Y.shadow.mapSize.x!==V&&(Y.shadow.mapSize.set(V,V),Y.shadow.map?.dispose(),Y.shadow.map=null),Xr()},$d=()=>{if(e.q!=null)return+e.q;let R=r.getContext().getExtension("WEBGL_debug_renderer_info"),V=R?r.getContext().getParameter(R.UNMASKED_RENDERER_WEBGL):"";return/swiftshader|llvmpipe|software|basic render/i.test(V)||!pn.hdr?2:matchMedia("(pointer:coarse)").matches?(navigator.deviceMemory||4)<4||(navigator.hardwareConcurrency||4)<6?2:1:/intel.*(hd|uhd) graphics/i.test(V)?1:0},Kd=R=>{if(R>.25||e.q!=null||(_c+=R,++xc<45))return;let V=_c/xc;xc=_c=0,V>.0205?(vc=0,oi>.7?(oi=xn(.64,oi-.12),eo=xn(.7,oi+.06),Xr()):Qs<2&&(Qs===0||D.t!=="joga"||V>.045)&&(yc(Qs+1),oi=.9,eo=1,Xr())):V<.0176&&oi<eo&&++vc>5&&(vc=0,oi=dn(eo,oi+.06),Xr())};if(D=$s(),Ee("capa"),t.dataset.t="carga",yc($d()),d=new ResizeObserver(Xr),d.observe(t),Rt(1/60),js(),r.setRenderTarget(pn.cena),await r.compileAsync(a,o),!u)return;pn.compila(),_e.visible=!0,_e.position.y=-60,ue.visible=!0,Wr(),_e.visible=ue.visible=!1,Wr(),Ee("capa");let gh=n(".dp-c");gh.classList.add("vai"),setTimeout(()=>gh.remove(),600);let qr=0,xh=R=>{if(!u)return;let V=qr?dn(.06,(R-qr)/1e3):.016,he=qr?(R-qr)/1e3:.016;qr=R;let pe=V;for(;pe>1e-4;){let Xe=dn(pe,.024);Rt(Xe),pe-=Xe}Kn(),Wr(),Kd(he),f=requestAnimationFrame(xh)};Object.defineProperty(m,"G",{get:()=>D,configurable:!0}),Object.assign(m,{alvo:qt,tecla:yn,fase:G,tela:Ee,mundo:te,dr:ce,op:e,nivel:yc,L:vt,pos:pn,passoSo:R=>{for(let V=0;V<R;V++)Rt(1/60)},passo:R=>{for(let V=0;V<R;V++)Rt(1/60);Wr()},desenha:Wr,cpu:R=>{let V=r.render,he=performance.now();for(let pe=0;pe<R;pe++)js();return+((performance.now()-he)/R).toFixed(3)},info:()=>({q:Qs,esc:oi,cham:r.info.render.calls})}),e.manual||(f=requestAnimationFrame(xh))};return m}export{tS as monta};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
